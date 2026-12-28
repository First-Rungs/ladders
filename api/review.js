// Vercel serverless function: turns a website ladder review into a GitHub issue,
// so experts never need a GitHub account.
// Public issue (First-Rungs/ladders): the review itself, credited by name if the reviewer agreed.
// Private issue (INTAKE_REPO, maintainers only): contact details, linked to the public issue.
// Env: GITHUB_TOKEN (fine-grained, Issues read/write on both repos), INTAKE_REPO (default First-Rungs/intake);
// the thank-you email's settings are in api/_thanks.js.
// Limits: api/_guard.js (per-visitor rate limit, site-wide cap, ladder-ID allowlist).
// Apache-2.0.
import { sendThanks } from './_thanks.js';
import { peopleEnabled, recordPending } from './_people.js';
import { defaultStore } from './_people-store.js';
import { isKnownLadder, visitorWait, siteWideWait, tooMany, waitText } from './_guard.js';

const PUBLIC_REPO = 'First-Rungs/ladders';
const INTAKE_REPO = process.env.INTAKE_REPO || 'First-Rungs/intake';
const MAX_BYTES = 60000;
const ID = /^[a-z0-9]+(-[a-z0-9]+)*$/; // ladder IDs; capped at 43 chars so `ladder:<id>` fits GitHub's 50-char label limit
const CANDO = /^[a-z0-9]+(-[a-z0-9]+)*-(head|hands|heart)-[1-9][0-9]*$/;
const WAY = /^[a-z0-9]+(-[a-z0-9]+)*$/; // an activity in ways-to-climb/
const VERDICTS = new Set(['keep', 'change', 'remove']);
const PITCH = { easy: 'pitched too low', right: 'about right', hard: 'pitched too high' };

const str = (s) => (typeof s === 'string' || typeof s === 'number' ? String(s) : '');
const clean = (s, max = 4000) => str(s).replace(/\r/g, '').slice(0, max).trim();
// Neutralise mentions and HTML so a submission can't ping people or inject markup.
const safe = (s, max) => clean(s, max).replace(/@/g, '@​').replace(/</g, '&lt;');
// Issue titles are plain text: just drop characters that could mention or mark up.
const plain = (s, max) => clean(s, max).replace(/[@<>\n]/g, '');
const quote = (s) => safe(s).split('\n').map((l) => `> ${l}`).join('\n');

async function gh(path, body) {
  const r = await fetch(`https://api.github.com${path}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'Content-Type': 'application/json',
      'User-Agent': 'firstrungs.org',
    },
    body: JSON.stringify(body),
  });
  if (!r.ok) throw new Error(`GitHub ${r.status}: ${(await r.text()).slice(0, 300)}`);
  return r.json();
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Use POST.' });
  if (!process.env.GITHUB_TOKEN) return res.status(503).json({ ok: false, error: 'Reviews are not switched on yet. Please try again soon.' });

  let d = req.body;
  try { if (typeof d === 'string') d = JSON.parse(d); } catch { return res.status(400).json({ ok: false, error: 'Bad request.' }); }
  if (!d || typeof d !== 'object') return res.status(400).json({ ok: false, error: 'Bad request.' });
  if (JSON.stringify(d).length > MAX_BYTES) return res.status(413).json({ ok: false, error: 'That review is too long to send in one go.' });

  // Spam guards: a hidden field people never fill, and a minimum time on the page.
  if (clean(d.website)) return res.status(200).json({ ok: true });
  if (!(Number(d.elapsedSeconds) >= 20)) return res.status(400).json({ ok: false, error: 'Please take a moment with the ladder before sending.' });

  const ladder = clean(d.ladder, 80);
  const ladderName = plain(d.ladderName, 120) || ladder;
  if (ladder.length > 43 || !ID.test(ladder) || !isKnownLadder(ladder)) return res.status(400).json({ ok: false, error: 'Unknown ladder.' });
  const name = clean(d.name, 120);
  const expertise = clean(d.expertise, 3000);
  const email = clean(d.email, 200);
  const credit = d.credit !== false;
  // Who referred them: private, like the email. Never in the public issue; a maintainer adds it
  // to community/contributors.yaml (referred_by) only once both people have consented to be named.
  const referredBy = clean(d.referredBy, 120).replace(/\s+/g, ' ');
  if (!name || !expertise) return res.status(400).json({ ok: false, error: 'Please add your name and your experience in this field.' });
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ ok: false, error: 'That email address looks incomplete.' });

  const rungs = Array.isArray(d.rungs) ? d.rungs.slice(0, 40) : [];
  let kept = 0, changed = 0, removed = 0, unreviewed = 0;
  const ways = { keep: 0, change: 0, remove: 0 };
  const sections = [];
  const written = []; // only the reviewer's own words, for the repeat check
  for (const r of rungs) {
    if (!r || typeof r !== 'object') continue;
    const lines = [];
    const cds = Array.isArray(r.canDos) ? r.canDos.slice(0, 12) : [];
    for (const c of cds) {
      if (!c || typeof c !== 'object') continue;
      if (!CANDO.test(clean(c.id, 120))) continue;
      const note = clean(c.note, 2000);
      if (note) written.push(note);
      // No choice and no note: reported as not reviewed, never counted as kept.
      // A note with no choice is treated as a suggested change.
      const verdict = c.verdict || (note ? 'change' : '');
      if (!verdict) { unreviewed++; continue; }
      if (!VERDICTS.has(verdict)) continue;
      if (verdict === 'keep') kept++; else if (verdict === 'change') changed++; else removed++;
      if (verdict === 'keep' && !note) continue;
      lines.push(`- **${verdict.toUpperCase()}** \`${c.id}\`: ${safe(c.text, 400)}${note ? `\n${quote(note)}` : ''}`);
    }
    // Activities (docs/WAYS-TO-CLIMB.md). Each kept one is named, so maintainers can see which an expert has read.
    const wayLines = [];
    for (const w of Array.isArray(r.ways) ? r.ways.slice(0, 40) : []) {
      if (!w || typeof w !== 'object') continue;
      const id = clean(w.id, 80);
      if (!WAY.test(id)) continue;
      const note = clean(w.note, 2000);
      if (note) written.push(note);
      const verdict = w.verdict || (note ? 'change' : '');
      if (!VERDICTS.has(verdict)) continue;
      ways[verdict]++;
      wayLines.push(`- **${verdict.toUpperCase()}** \`${id}\`: ${safe(w.name, 160)}${note ? `\n${quote(note)}` : ''}`);
    }
    const pitch = PITCH[r.pitch];
    const missing = clean(r.missing, 2000);
    if (missing) written.push(missing);
    if (!lines.length && !wayLines.length && !missing && (!pitch || r.pitch === 'right')) continue;
    sections.push(`### ${safe(r.label, 40)} — ${safe(r.title, 160)}\n${pitch ? `Rung is **${pitch}**.\n` : ''}${lines.join('\n')}${missing ? `\n\n**Missing at this rung:**\n${quote(missing)}` : ''}${wayLines.length ? `\n\n**Ways to climb:**\n${wayLines.join('\n')}` : ''}`);
  }
  const overall = clean(d.overall, 6000);
  const waysReviewed = ways.keep + ways.change + ways.remove;
  const shownName = credit ? safe(name, 120) : 'An expert reviewer (asked not to be named)';

  const body = [
    `**Reviewer:** ${shownName}`,
    `**Experience in this field:**\n${quote(expertise)}`,
    `**Summary:** ${kept} kept, ${changed} to change, ${removed} to remove${unreviewed ? `, ${unreviewed} not reviewed (left blank)` : ''}.`,
    waysReviewed ? `**Ways to climb:** ${ways.keep} kept, ${ways.change} to change, ${ways.remove} to remove.` : '',
    sections.length ? `## By rung\n\n${sections.join('\n\n')}` : '_No rung-level changes suggested._',
    overall ? `## Overall\n\n${quote(overall)}` : '',
    `---\nSent through the review form on firstrungs.org. Ladder Maintainers: reply here; the reviewer's contact details, if they left any, are in the private intake repo. ${credit ? 'They agreed to be credited by name.' : 'Do not credit them by name.'}`,
  ].filter(Boolean).join('\n\n');

  // Counted only once the request is valid, so a mistake in the form doesn't use up a visitor's sends.
  const wait = visitorWait(req);
  if (wait) return tooMany(res, wait, `You have sent several reviews in a short time. Your answers are saved in this browser; please try again in ${waitText(wait)}.`);
  const busy = await siteWideWait(PUBLIC_REPO, process.env.GITHUB_TOKEN);
  if (busy) return tooMany(res, busy, `The review form is very busy right now. Your answers are saved in this browser; please try again in ${waitText(busy)}.`);

  try {
    const issue = await gh(`/repos/${PUBLIC_REPO}/issues`, {
      title: `[Review] ${ladderName} — ${credit ? plain(name, 80) : 'expert reviewer'}`,
      body,
      labels: ['review', 'from-website', `ladder:${ladder}`, ...(waysReviewed ? ['ways-to-climb'] : [])],
    });
    if (email || !credit || referredBy) {
      try {
        await gh(`/repos/${INTAKE_REPO}/issues`, {
          title: `Contact: review of ${ladderName} (#${issue.number})`,
          body: `Public review: ${issue.html_url}\n\nName: ${clean(name, 120)}\nEmail: ${email || '(none given)'}\nCredit by name: ${credit ? 'yes' : 'no'}\nReferred by: ${referredBy || '(none given)'}`,
          labels: ['contact', 'review'],
        });
      } catch (e) { console.error('intake failed', e.message); }
    }
    // Email-verified credit (docs/PEOPLE.md), off unless PEOPLE_ENABLED=1. A review's units are the can-dos it reviewed.
    let confirmUrl = null;
    if (email && peopleEnabled()) {
      const r = await recordPending(defaultStore(), { email, name, credit, referredBy, kind: 'review', ladder, issue: issue.number, units: kept + changed + removed, text: [expertise, ...written, overall].join('\n') });
      confirmUrl = r.confirmUrl;
      if (r.flagged) { try { await gh(`/repos/${PUBLIC_REPO}/issues/${issue.number}/labels`, { labels: ['check-originality'] }); } catch (e) { console.error('label failed', e.message); } }
    }
    if (email) await sendThanks({ email, kind: 'review', issueUrl: issue.html_url, issueNumber: issue.number, confirmUrl });
    return res.status(200).json({ ok: true, url: issue.html_url });
  } catch (e) {
    console.error(e.message);
    return res.status(502).json({ ok: false, error: 'Your review could not be sent just now. Your answers are saved in this browser; please try again in a minute.' });
  }
}
