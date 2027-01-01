// Vercel serverless function for the website contribution forms (suggest a
// change, nominate an expert, propose a new ladder, map a credential, tell us
// you have adopted First Rungs), so no one
// needs a GitHub account. Each submission becomes a public issue on
// First-Rungs/ladders; anything private (email, a nominee's name and contact)
// goes only to the private intake repo, linked to the public issue. A privateOnly form (the interview video
// sign-up) files nothing public: one issue in the intake repo only.
// Env: GITHUB_TOKEN, INTAKE_REPO (default First-Rungs/intake); the thank-you email's settings are in api/_thanks.js.
// Limits: api/_guard.js (per-visitor rate limit, site-wide cap, ladder-ID allowlist). Apache-2.0.
import { FORMS, COMMON } from './_forms.js';
import { sendThanks } from './_thanks.js';
import { subscribeNewsletter } from './_kit.js';
import { peopleEnabled, recordPending } from './_people.js';
import { defaultStore } from './_people-store.js';
import { isKnownLadder, visitorWait, siteWideWait, tooMany, waitText } from './_guard.js';

const PUBLIC_REPO = 'First-Rungs/ladders';
const INTAKE_REPO = process.env.INTAKE_REPO || 'First-Rungs/intake';
const ID = /^[a-z0-9]+(-[a-z0-9]+)*$/;

// The rungs of a ladder, from the site's own feed, so a rung is always checked against the ladder as published.
// Returns the rung's address and title; '' when that ladder has no such rung (or no rungs yet); null when the
// feed could not be read.
const FEED = 'https://firstrungs.org/feed/v1/ladders/';
export async function findRung(ladder, rung) {
  let feed;
  try {
    const r = await fetch(`${FEED}${ladder}.json`, { signal: AbortSignal.timeout(6000) });
    if (r.status === 404) return '';
    if (!r.ok) return null;
    feed = await r.json();
  } catch { return null; }
  const want = String(rung).trim().toLowerCase().replace(/^rung\s+/, '');
  // `key` is the rung number on a field ladder and the slug on a skill ladder, whose rungs also have an order.
  const hit = (feed.rungs || []).find((x) => String(x.key).toLowerCase() === want || (x.slug && String(x.order) === want));
  return hit ? { key: String(hit.key), title: String(hit.title || ''), url: `https://firstrungs.org/ladders/${ladder}/${hit.key}/` } : '';
}

// Only strings and numbers count as text: an object such as {"toString":1} would throw in String().
const str = (v) => (typeof v === 'string' || typeof v === 'number' ? String(v) : '');
const clean = (v, max = 4000) => str(v).replace(/\r/g, '').slice(0, max).trim();
const safe = (v, max) => clean(v, max).replace(/@/g, '@​').replace(/</g, '&lt;');
const quote = (v) => safe(v).split('\n').map((l) => `> ${l}`).join('\n');
const titleSafe = (v, max = 80) => clean(v, max).replace(/[@<>]/g, '').replace(/\s+/g, ' ');

async function gh(method, path, body) {
  const r = await fetch(`https://api.github.com${path}`, {
    method,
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

// A private-only form (the interview video sign-up): one issue in the private intake repo, nothing public,
// no thank-you email and no credit record. The retention note travels with every submission.
async function privateOnly(req, res, form, values) {
  const wait = visitorWait(req);
  if (wait) return tooMany(res, wait, `You have sent several forms in a short time. Your answers are saved in this browser; please try again in ${waitText(wait)}.`);
  const busy = await siteWideWait(PUBLIC_REPO, process.env.GITHUB_TOKEN);
  if (busy) return tooMany(res, busy, `The forms are very busy right now. Your answers are saved in this browser; please try again in ${waitText(busy)}.`);
  const title = form.issueTitle(Object.fromEntries(Object.entries(values).map(([k, v]) => [k, titleSafe(v)])));
  const parts = Object.entries(form.fields).filter(([k, f]) => values[k] || f.type === 'checkbox').map(([k, f]) => `**${f.label}:** ${values[k] || 'no'}`);
  if (form.newsletterField) parts.push('Follow-ups: only about interviews for the page above, plus the newsletter only if ticked. Every email carries an unsubscribe link.');
  parts.push('---\nRetention: delete this issue after the season it was sent for, or sooner on the parent\'s request. Never copy it into a public file.');
  try {
    await gh('POST', `/repos/${INTAKE_REPO}/issues`, { title: titleSafe(title, 200), body: parts.join('\n\n'), labels: [...form.labels, ...(form.keyLabels ? form.keyLabels(values) : [])] });
  } catch (e) {
    console.error('intake failed', e.message);
    return res.status(502).json({ ok: false, error: 'This could not be saved just now. Please try again in a minute.' });
  }
  // Newsletter hook (api/_kit.js): only when ticked, skipped until KIT_API_KEY and KIT_FORM_ID exist. Never blocks the sign-up.
  if (form.newsletterField && values[form.newsletterField] === 'yes') {
    try { await subscribeNewsletter(values.parent_email); } catch (e) { console.error('newsletter failed', e.message); }
  }
  return res.status(200).json({ ok: true });
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Use POST.' });
  if (!process.env.GITHUB_TOKEN) return res.status(503).json({ ok: false, error: 'This form is not switched on yet. Please try again soon.' });

  let d = req.body;
  try { if (typeof d === 'string') d = JSON.parse(d); } catch { return res.status(400).json({ ok: false, error: 'Bad request.' }); }
  if (!d || typeof d !== 'object' || Array.isArray(d)) return res.status(400).json({ ok: false, error: 'Bad request.' });
  if (JSON.stringify(d).length > 40000) return res.status(413).json({ ok: false, error: 'That is too long to send in one go.' });
  if (clean(d.website)) return res.status(200).json({ ok: true }); // hidden field people never fill
  if (!(Number(str(d.elapsedSeconds)) >= 8)) return res.status(400).json({ ok: false, error: 'Please take a moment before sending.' });

  const form = Object.hasOwn(FORMS, str(d.kind)) ? FORMS[d.kind] : null;
  if (!form) return res.status(400).json({ ok: false, error: 'Unknown form.' });
  // A Draft form stays closed until its switch is set in Vercel (for example VIDEO_SIGNUP_OPEN=1).
  if (form.openWhen && process.env[form.openWhen] !== '1') return res.status(503).json({ ok: false, error: 'Sign-ups are not open yet. Thank you for your interest.' });

  const values = {};
  for (const [key, f] of Object.entries(form.fields)) {
    if (f.type === 'checkbox') { values[key] = d[key] === true ? 'yes' : ''; continue; } // unticked unless sent as true
    const v = clean(d[key], f.max || 200);
    if (f.required && !v) return res.status(400).json({ ok: false, error: `Please fill in "${f.label}".` });
    if (f.type === 'ladder' && v && (!ID.test(v) || v.length > 43 || !isKnownLadder(v))) return res.status(400).json({ ok: false, error: 'Unknown ladder.' });
    if (f.type === 'select' && v && !f.options.includes(v)) return res.status(400).json({ ok: false, error: `Please choose an option for "${f.label}".` });
    if (f.type === 'url' && v && !/^https?:\/\/\S+$/.test(v)) return res.status(400).json({ ok: false, error: 'That link should start with https://' });
    if (f.type === 'email' && v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return res.status(400).json({ ok: false, error: 'That email address looks incomplete.' });
    values[key] = v;
  }
  const problem = (form.check ? form.check(values) : '') || (/^ladder:/.test(values.page_id || '') && !isKnownLadder(values.page_id.slice(7)) ? 'Unknown page.' : '');
  if (problem) return res.status(400).json({ ok: false, error: problem });
  if (form.privateOnly) return privateOnly(req, res, form, values);
  // A rung field names a rung of the chosen ladder: checked against that ladder, and published with its title and link.
  const rungField = Object.keys(form.fields).find((k) => form.fields[k].type === 'rung');
  let rungLine = '';
  if (rungField) {
    const rung = await findRung(values.ladder, values[rungField]);
    if (rung === null) return res.status(503).json({ ok: false, error: 'We could not check that rung just now. Your answers are saved in this browser; please try again in a minute.' });
    if (!rung) return res.status(400).json({ ok: false, error: 'That rung is not on this ladder. Please choose one from the list.' });
    values[rungField] = rung.key;
    rungLine = `${rung.key}: ${safe(rung.title, 200)}\n> ${rung.url}`;
  }
  const name = clean(d.name, COMMON.name.max);
  const email = clean(d.email, COMMON.email.max);
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ ok: false, error: 'That email address looks incomplete.' });
  const credit = Boolean(name) && d.credit !== false;
  const ladderName = titleSafe(d.ladderName || values.ladder || '', 80);

  const publicParts = [`**From:** ${credit ? safe(name, 120) : 'Someone (not named)'}`];
  const privateParts = [];
  for (const [key, f] of Object.entries(form.fields)) {
    const v = values[key];
    if (!v) continue;
    if (f.private) privateParts.push(`**${f.label}:** ${v}`);
    else publicParts.push(`**${f.label}:**\n${f.type === 'ladder' ? `> ${safe(ladderName)} (\`${v}\`)` : key === rungField ? `> ${rungLine}` : quote(v)}`);
  }
  if (privateParts.length) publicParts.push('_Private details are with the maintainers._');
  publicParts.push(`---\nSent through the ${form.title.toLowerCase()} form on firstrungs.org. ${credit ? 'They agreed to be credited by name.' : 'Do not credit them by name.'}`);

  const labels = [...form.labels, 'from-website'];
  if (values.ladder) labels.push(`ladder:${values.ladder}`);
  const title = form.issueTitle({ ...Object.fromEntries(Object.entries(values).map(([k, v]) => [k, titleSafe(v)])), ladderName });

  // Counted only once the request is valid, so a mistake in the form doesn't use up a visitor's sends.
  const wait = visitorWait(req);
  if (wait) return tooMany(res, wait, `You have sent several forms in a short time. Your answers are saved in this browser; please try again in ${waitText(wait)}.`);
  const busy = await siteWideWait(PUBLIC_REPO, process.env.GITHUB_TOKEN);
  if (busy) return tooMany(res, busy, `The forms are very busy right now. Your answers are saved in this browser; please try again in ${waitText(busy)}.`);

  let issue;
  try {
    issue = await gh('POST', `/repos/${PUBLIC_REPO}/issues`, { title: titleSafe(title, 200), body: publicParts.join('\n\n'), labels });
  } catch (e) {
    console.error(e.message);
    return res.status(502).json({ ok: false, error: 'This could not be sent just now. Please try again in a minute.' });
  }

  if (privateParts.length || email || (name && !credit)) {
    try {
      await gh('POST', `/repos/${INTAKE_REPO}/issues`, {
        title: `Contact: ${titleSafe(title, 150)} (#${issue.number})`,
        body: [`Public issue: ${issue.html_url}`, `Name: ${name || '(none given)'}`, `Email: ${email || '(none given)'}`, `Credit by name: ${credit ? 'yes' : 'no'}`, ...privateParts].join('\n\n'),
        labels: ['contact', ...form.labels],
      });
    } catch (e) {
      console.error('intake failed', e.message);
      if (privateParts.length) {
        // The private part is the point of this submission: don't leave a public issue without it.
        try { await gh('PATCH', `/repos/${PUBLIC_REPO}/issues/${issue.number}`, { state: 'closed', state_reason: 'not_planned' }); } catch {}
        return res.status(502).json({ ok: false, error: 'This could not be saved privately just now. Please try again in a minute.' });
      }
    }
  }
  // Email-verified credit (docs/PEOPLE.md), off unless PEOPLE_ENABLED=1.
  let confirmUrl = null;
  if (email && peopleEnabled()) {
    const r = await recordPending(defaultStore(), { email, name, credit, kind: d.kind, ladder: values.ladder, issue: issue.number, units: 1, text: Object.values(values).join('\n') });
    confirmUrl = r.confirmUrl;
    if (r.flagged) { try { await gh('POST', `/repos/${PUBLIC_REPO}/issues/${issue.number}/labels`, { labels: ['check-originality'] }); } catch (e) { console.error('label failed', e.message); } }
  }
  if (email) await sendThanks({ email, kind: d.kind, issueUrl: issue.html_url, issueNumber: issue.number, confirmUrl });
  return res.status(200).json({ ok: true, url: issue.html_url });
}
