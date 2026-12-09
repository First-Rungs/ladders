// Vercel serverless function: "Count me in" (Jordan, 9 Dec 2026). A developer who has built First Rungs into
// their own system may choose to be counted, from the form on /developers/ or the client library's countMeIn().
// Opt-in only: nothing is ever counted without someone pressing the button or calling the function.
// Body: {"type": "family-system" | "program" | "public-app" | "other"}, plus, for "public-app" only, an
// optional "name" and "url" for an app that wants to be considered for /apps/.
//
// What is kept: one totals file a day, adopt/YYYY-MM-DD.json in the private intake repo, {"public-app": 1, ...}
// (the same pattern as api/request.js and api/_requests.js). No email, no IP address, no time of day, nothing
// about any child. A public app's name and URL go only to one issue in the private intake repo, labelled for
// review against /apps/submit/#criteria; nothing is ever listed automatically.
// Limits: the per-visitor throttle of the request buttons (api/_request-throttle.js: a salted hash of the IP
// address kept in memory only, never stored), so one visitor counts at most once a day and at most 20 presses
// an hour; and a site-wide daily cap (ADOPT_DAY_CAP). Approximate by design.
// Other origins may call it (a developer's own app or script), so it answers CORS and accepts a text/plain
// body, which needs no preflight. Apache-2.0.
import { tooMany, waitText, siteWideWait } from './_guard.js';
import { dayOf, githubRequestStore } from './_requests.js';
import { requestDecision, forgetRequest, coalescingStore } from './_request-throttle.js';

export const ADOPT_TYPES = ['family-system', 'program', 'public-app', 'other'];
export const ADOPT_DIR = 'adopt';
export const ADOPT_DAY_CAP = 500;
const INTAKE_REPO = () => process.env.INTAKE_REPO || 'First-Rungs/intake';

let store = null;
const defaultAdoptStore = () => (store ||= coalescingStore(githubRequestStore({ dir: ADOPT_DIR, cap: ADOPT_DAY_CAP })));

// The one issue a named public app files in the private intake repo, for review before any listing.
async function githubIntake({ name, url, type }) {
  // The same site-wide cap as the website forms (api/_guard.js): over it, the count stands but no issue is opened.
  if (await siteWideWait(INTAKE_REPO(), process.env.GITHUB_TOKEN)) throw new Error('intake busy');
  const r = await fetch(`https://api.github.com/repos/${INTAKE_REPO()}/issues`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.GITHUB_TOKEN}`, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', 'Content-Type': 'application/json', 'User-Agent': 'firstrungs.org' },
    body: JSON.stringify({
      title: `[Count me in] ${name}`.slice(0, 120),
      body: `**App:** ${name}\n\n**Public page:** ${url || 'not given'}\n\n**Type:** ${type}\n\n---\nFrom "Count me in" on /developers/. Review against https://firstrungs.org/apps/submit/#criteria and ask the maker to submit the full form before any listing. Never add it to community/apps.yaml without the maker's consent.`,
      labels: ['app-review', 'count-me-in', 'from-website'],
    }),
    signal: AbortSignal.timeout(8000),
  });
  if (!r.ok) throw new Error(`intake ${r.status}`);
}

// Checks the body. Returns { type, name, url } or { error }.
export function readAdopt(d) {
  if (!d || typeof d !== 'object' || Array.isArray(d)) return { error: 'Bad request.' };
  const keys = Object.keys(d);
  if (keys.some((k) => !['type', 'name', 'url'].includes(k))) return { error: 'Only type, name and url are accepted.' };
  if (typeof d.type !== 'string' || !ADOPT_TYPES.includes(d.type)) return { error: `type must be one of: ${ADOPT_TYPES.join(', ')}.` };
  const name = typeof d.name === 'string' ? d.name.replace(/[\u0000-\u001f<>@]/g, '').replace(/\s+/g, ' ').trim() : '';
  const url = typeof d.url === 'string' ? d.url.trim() : '';
  if ((d.name !== undefined && typeof d.name !== 'string') || (d.url !== undefined && typeof d.url !== 'string')) return { error: 'Bad request.' };
  if ((name || url) && d.type !== 'public-app') return { error: 'A name and URL are only for a public app that wants to be considered for /apps/.' };
  if (name.length > 60) return { error: 'The name is at most 60 characters.' };
  if (url && (url.length > 200 || !/^https:\/\/[^\s/?#]+\.[^\s?#]+(\/[^\s]*)?$/i.test(url))) return { error: 'The URL starts with https:// and is at most 200 characters.' };
  if (url && !name) return { error: 'Add the app\'s name with its URL.' };
  return { type: d.type, name, url };
}

export default async function handler(req, res, { store: s = defaultAdoptStore(), intake = githubIntake, now = Date.now() } = {}) {
  if (typeof res.setHeader === 'function') {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  }
  if (req.method === 'OPTIONS') return res.status(204).json({});
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Use POST.' });
  if (!process.env.GITHUB_TOKEN) return res.status(503).json({ ok: false, error: 'Counting is not switched on yet.' });

  let d = req.body;
  try { if (typeof d === 'string') d = JSON.parse(d); } catch { return res.status(400).json({ ok: false, error: 'Bad request.' }); }
  const a = readAdopt(d);
  if (a.error) return res.status(400).json({ ok: false, error: a.error });

  const day = dayOf(now);
  const { wait, count } = requestDecision(req, 'adopt', day, now);
  if (wait) return tooMany(res, wait, `Too many requests at once. Please try again in ${waitText(wait)}.`);
  if (!count) return res.status(200).json({ ok: true, counted: false }); // already counted today

  try {
    const r = await s.add(day, a.type);
    if (r === 'full') { forgetRequest(req, 'adopt'); return tooMany(res, 3600, 'Counting is paused for today. Please try again tomorrow.'); }
  } catch (e) {
    forgetRequest(req, 'adopt');
    console.error('adopt count failed', e.message);
    return res.status(502).json({ ok: false, error: 'You could not be counted just now. Please try again later.' });
  }
  let review = false;
  if (a.name) {
    try { await intake(a); review = true; } catch (e) { console.error('adopt intake failed', e.message); }
  }
  return res.status(200).json({ ok: true, counted: true, ...(a.name ? { review } : {}) });
}
