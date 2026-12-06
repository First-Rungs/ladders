// Vercel serverless function: counts one "I want this" request (field ladder pages, career pages, and
// careers with no ladder yet on /careers/). Body: {"kind": "ladder" | "career", "id": "<ladder id or O*NET-SOC code>"}.
// Only known IDs are accepted (api/_ladders.js, api/_careers.js). Only the day's total for that page is kept
// (api/_requests.js); no IP address, name or time of day is stored or logged.
// Limits (api/_request-throttle.js; the buttons share GITHUB_TOKEN with the forms, so a flood of presses must
// not use up its GitHub rate limit): per visitor (a salted hash of the IP address, in memory only) one counted
// request per page per day (a repeat answers 200 {counted: false} and never reaches GitHub), at most 20 requests
// an hour and 100 a day (over that: 429 with Retry-After); presses arriving together are collapsed into one
// GitHub write; and a site-wide daily cap (api/_requests.js). The memory is per serverless instance, so these
// are best effort. The page also keeps one request per page per device per day (localStorage). Apache-2.0.
import { tooMany, waitText } from './_guard.js';
import { isKnown, dayOf, defaultRequestStore } from './_requests.js';
import { requestDecision, forgetRequest, REQUEST_PER_HOUR, REQUEST_PER_DAY } from './_request-throttle.js';

export const REQUEST_LIMITS = { perIdPerDay: 1, perHour: REQUEST_PER_HOUR, perDay: REQUEST_PER_DAY };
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

  const day = dayOf(now);
  const pageKey = `${d.kind}:${d.id}`;
  const { wait, count } = requestDecision(req, pageKey, day, now);
  if (wait) return tooMany(res, wait, `Too many requests at once. Please try again in ${waitText(wait)}.`);
  if (!count) return res.status(200).json({ ok: true, counted: false }); // already counted today: no GitHub call

  try {
    const r = await store.add(day, pageKey);
    if (r === 'full') { forgetRequest(req, pageKey); return tooMany(res, 3600, 'Requests are paused for today. Please try again tomorrow.'); }
    return res.status(200).json({ ok: true, counted: true });
  } catch (e) {
    forgetRequest(req, pageKey);
    console.error('request count failed', e.message);
    return res.status(502).json({ ok: false, error: 'The request could not be counted. Please try again later.' });
  }
}
