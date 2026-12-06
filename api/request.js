// Vercel serverless function: counts one "I want this" request (field ladder pages, career pages, and
// careers with no ladder yet on /careers/). Body: {"kind": "ladder" | "career", "id": "<ladder id or O*NET-SOC code>"}.
// Only known IDs are accepted (api/_ladders.js, api/_careers.js). Only the day's total for that page is kept
// (api/_requests.js); no IP address, name or time of day is stored or logged.
// Limits: the per-visitor rate limit of api/_guard.js (a salted hash in memory only) with a looser
// allowance than the forms, since anyone may request as many pages as they like, and a site-wide daily cap.
// The page also keeps one request per page per device per day (localStorage). Apache-2.0.
import { visitorWait, tooMany, waitText } from './_guard.js';
import { isKnown, dayOf, defaultRequestStore } from './_requests.js';

export const REQUEST_LIMITS = [
  { windowMs: 10 * 60 * 1000, max: 60 },      // 60 requests in 10 minutes
  { windowMs: 24 * 60 * 60 * 1000, max: 300 }, // 300 in a day
];
const ORIGIN = /^https:\/\/((www\.)?firstrungs\.org|ladders(-[a-z0-9-]+)?\.vercel\.app)$|^http:\/\/localhost(:\d+)?$/;

export default async function handler(req, res, { store = defaultRequestStore(), now = Date.now() } = {}) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Use POST.' });
  const h = req.headers || {};
  const origin = typeof h.get === 'function' ? h.get('origin') : h.origin;
  if (origin && !ORIGIN.test(String(origin))) return res.status(403).json({ ok: false, error: 'Not allowed.' });
  if (!process.env.GITHUB_TOKEN) return res.status(503).json({ ok: false, error: 'Requests are not switched on yet.' });

  let d = req.body;
  try { if (typeof d === 'string') d = JSON.parse(d); } catch { return res.status(400).json({ ok: false, error: 'Bad request.' }); }
  if (!d || typeof d !== 'object' || Array.isArray(d)) return res.status(400).json({ ok: false, error: 'Bad request.' });
  if (!isKnown(d.kind, d.id)) return res.status(400).json({ ok: false, error: 'Unknown page.' });

  const wait = visitorWait(req, now, 'request:', REQUEST_LIMITS);
  if (wait) return tooMany(res, wait, `Too many requests at once. Please try again in ${waitText(wait)}.`);

  try {
    const r = await store.add(dayOf(now), `${d.kind}:${d.id}`);
    if (r === 'full') return tooMany(res, 3600, 'Requests are paused for today. Please try again tomorrow.');
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error('request count failed', e.message);
    return res.status(502).json({ ok: false, error: 'The request could not be counted. Please try again later.' });
  }
}
