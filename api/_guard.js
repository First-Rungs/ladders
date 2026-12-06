// Shared guards for the website form functions (api/review.js, api/submit.js):
// a per-visitor rate limit, a site-wide cap counted from GitHub itself, and the
// ladder-ID allowlist. Files starting with "_" are not Vercel functions.
//
// Privacy: no IP address is stored or logged. The per-visitor limit keeps only a
// salted hash of the address, in this function instance's memory, for at most a
// day; the salt is random per instance and never leaves it. Apache-2.0.
import { createHash, randomBytes } from 'node:crypto';
import { LADDER_IDS } from './_ladders.js';

export const isKnownLadder = (id) => typeof id === 'string' && LADDER_IDS.has(id);

// ---------- per visitor (per instance, in memory) ----------
export const PER_VISITOR = [
  { windowMs: 10 * 60 * 1000, max: 5 },     // 5 sends in 10 minutes
  { windowMs: 24 * 60 * 60 * 1000, max: 20 }, // 20 sends in a day
];
const DAY = 24 * 60 * 60 * 1000;
const SALT = randomBytes(16);
const seen = new Map(); // hashed visitor → send times (ms), newest last

const MAX_VISITORS = 20000; // hard cap on remembered visitors per instance (a few MB at most)

// One person on IPv6 usually holds a whole /64, so count the /64, not the single address.
export function ipPrefix(ip) {
  if (!ip.includes(':') || ip.includes('.')) return ip; // IPv4 (or IPv4-mapped): the address itself
  const [head, tail = ''] = ip.split('::');
  const a = head ? head.split(':') : [];
  const b = ip.includes('::') && tail ? tail.split(':') : [];
  const groups = [...a, ...Array(Math.max(0, 8 - a.length - b.length)).fill('0'), ...b];
  return groups.slice(0, 4).map((g) => (parseInt(g, 16) || 0).toString(16)).join(':') + '::/64';
}

// Salted hash of the visitor's address (IPv6: its /64). Exported for api/_request-throttle.js.
export function visitorKey(req) {
  const h = (req && req.headers) || {};
  const get = (k) => (typeof h.get === 'function' ? h.get(k) : h[k]);
  // On Vercel, x-real-ip and the first x-forwarded-for entry are set by the edge to the client address.
  const ip = String(get('x-real-ip') || String(get('x-forwarded-for') || '').split(',')[0] || 'unknown').trim().toLowerCase();
  return createHash('sha256').update(SALT).update(ipPrefix(ip)).digest('base64url').slice(0, 22);
}

// Returns 0 when this visitor may send now, else the seconds to wait. Records the send when allowed.
export function visitorWait(req, now = Date.now(), scope = '', limits = PER_VISITOR) {
  if (seen.size > 5000) for (const [k, t] of seen) if (!t.length || now - t[t.length - 1] > DAY) seen.delete(k);
  // Still too many (e.g. someone cycling addresses): forget the earliest-seen visitors.
  // The site-wide cap below still bounds what reaches GitHub.
  if (seen.size >= MAX_VISITORS) for (const k of seen.keys()) { seen.delete(k); if (seen.size < MAX_VISITORS / 2) break; }
  const key = scope + visitorKey(req);
  const times = (seen.get(key) || []).filter((t) => now - t < DAY);
  let wait = 0;
  for (const { windowMs, max } of limits) {
    const inWindow = times.filter((t) => now - t < windowMs);
    if (inWindow.length >= max) wait = Math.max(wait, Math.ceil((inWindow[0] + windowMs - now) / 1000));
  }
  if (!wait) times.push(now);
  if (times.length) seen.set(key, times); else seen.delete(key);
  return wait;
}
export const _resetVisitors = () => seen.clear(); // tests only

// ---------- site-wide (counted from GitHub, so it holds across instances) ----------
export const SITE_WIDE = { perHour: 40, perDay: 100 };

// Counts issues the website opened in the last hour and day (label from-website).
// Returns 0 when under the caps, else the seconds to wait. If GitHub can't be asked,
// it lets the send through (the per-visitor limit still applies) and logs why.
export async function siteWideWait(repo, token, now = Date.now()) {
  const since = new Date(now - DAY).toISOString();
  try {
    const r = await fetch(`https://api.github.com/repos/${repo}/issues?labels=from-website&state=all&sort=created&direction=desc&per_page=100&since=${encodeURIComponent(since)}`, {
      method: 'GET',
      headers: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', 'User-Agent': 'firstrungs.org' },
    });
    if (!r.ok) throw new Error(`GitHub ${r.status}`);
    const list = await r.json();
    const created = (Array.isArray(list) ? list : []).map((i) => Date.parse(i && i.created_at)).filter((t) => now - t < DAY);
    const hour = created.filter((t) => now - t < 60 * 60 * 1000);
    if (created.length >= SITE_WIDE.perDay) return Math.ceil((Math.min(...created) + DAY - now) / 1000);
    if (hour.length >= SITE_WIDE.perHour) return Math.ceil((Math.min(...hour) + 60 * 60 * 1000 - now) / 1000);
    return 0;
  } catch (e) {
    console.error('site-wide count failed', e.message);
    return 0;
  }
}

// "about a minute", "12 minutes", "about 3 hours": plain words for a wait in seconds.
export function waitText(seconds) {
  const m = Math.ceil(Math.max(1, seconds) / 60);
  if (m <= 1) return 'about a minute';
  if (m < 90) return `${m} minutes`;
  return `about ${Math.round(m / 60)} hours`;
}

// Sends the 429 answer. `res.setHeader` is missing in the tests' fake response.
export function tooMany(res, seconds, error) {
  if (typeof res.setHeader === 'function') res.setHeader('Retry-After', String(Math.max(1, seconds)));
  return res.status(429).json({ ok: false, error });
}
