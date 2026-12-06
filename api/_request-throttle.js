// Per-visitor throttle for /api/request, the "I want this" buttons. The buttons share GITHUB_TOKEN with the
// website forms, so a flood of presses must not use up that token's GitHub rate limit and block form intake.
//
// Limits (per visitor, where a visitor is a salted hash of the IP address, IPv6 counted by its /64):
//   - REQUEST_PER_ID: at most one COUNTED request per page (kind:id) per visitor per UTC day. A repeat is
//     answered 200 {counted: false} and never reaches GitHub.
//   - REQUEST_PER_HOUR: at most 20 requests an hour (repeats included); over it the function answers 429.
//   - REQUEST_PER_DAY: at most 100 requests a day; over it, 429.
// Best effort: the memory lives in one serverless instance only. Vercel may run several instances and
// recycle them at any time, so a determined visitor can sometimes get past these limits; the site-wide
// DAY_CAP in api/_requests.js and the write collapsing in coalescingStore still bound what reaches GitHub.
//
// Privacy: no raw IP address is stored or logged. Keys are visitorKey() (salted SHA-256, salt random per
// instance and never leaves it) plus the page id; entries are dropped after a day, and the map is capped.
// Files starting with "_" are not Vercel functions. Apache-2.0.
import { visitorKey } from './_guard.js';

const HOUR = 60 * 60 * 1000;
const DAY = 24 * HOUR;
export const REQUEST_PER_ID = 1;
export const REQUEST_PER_HOUR = 20;
export const REQUEST_PER_DAY = 100;
const MAX_VISITORS = 20000; // hard cap on remembered visitors per instance (a few MB at most)
const MAX_IDS_PER_VISITOR = 200; // more pages than this in a day is not a person reading the site

// visitor hash → { times: [ms, oldest first], ids: Map<'kind:id', 'YYYY-MM-DD'> }
const visitors = new Map();

function prune(now) {
  if (visitors.size > 5000) for (const [k, v] of visitors) if (!v.times.length || now - v.times[v.times.length - 1] > DAY) visitors.delete(k);
  if (visitors.size >= MAX_VISITORS) for (const k of visitors.keys()) { visitors.delete(k); if (visitors.size < MAX_VISITORS / 2) break; }
}

// Decides one press. Returns { wait } (seconds, > 0 means answer 429) or { count } (true: count it;
// false: this visitor already counted this page today). Records the press when it is not refused.
export function requestDecision(req, pageKey, day, now = Date.now()) {
  prune(now);
  const key = visitorKey(req);
  const v = visitors.get(key) || { times: [], ids: new Map() };
  v.times = v.times.filter((t) => now - t < DAY);
  const hour = v.times.filter((t) => now - t < HOUR);
  let wait = 0;
  if (hour.length >= REQUEST_PER_HOUR) wait = Math.ceil((hour[0] + HOUR - now) / 1000);
  if (v.times.length >= REQUEST_PER_DAY) wait = Math.max(wait, Math.ceil((v.times[0] + DAY - now) / 1000));
  if (wait) { visitors.set(key, v); return { wait }; }
  v.times.push(now);
  for (const [id, d] of v.ids) if (d !== day) v.ids.delete(id);
  const count = v.ids.get(pageKey) !== day && v.ids.size < MAX_IDS_PER_VISITOR;
  if (count) v.ids.set(pageKey, day);
  visitors.set(key, v);
  return { count };
}
// Undoes the per-page mark when the count could not be written, so the visitor may try again.
export function forgetRequest(req, pageKey) {
  const v = visitors.get(visitorKey(req));
  if (v) v.ids.delete(pageKey);
}
export const _resetRequestVisitors = () => visitors.clear(); // tests only
export const _requestVisitorKeys = () => [...visitors.keys()]; // tests only

// Collapses concurrent increments: presses that arrive while a write is waiting or running join one batch,
// and each batch is one read and one write to GitHub (store.addMany). Writes for the same day run one at a
// time. Per instance only; separate instances still write separately (and retry on conflict).
export function coalescingStore(store, { delayMs = 40 } = {}) {
  const open = new Map(); // day → batch not yet started
  const tail = new Map(); // day → promise of the last started write
  return {
    add(day, key) {
      let b = open.get(day);
      if (!b) {
        const prev = tail.get(day);
        b = { counts: {} };
        b.done = new Promise((resolve) => setTimeout(resolve, delayMs))
          .then(() => prev)
          .catch(() => {})
          .then(() => { open.delete(day); return store.addMany(day, b.counts); });
        tail.set(day, b.done);
        b.done.catch(() => {}).then(() => { if (tail.get(day) === b.done) tail.delete(day); });
        open.set(day, b);
      }
      b.counts[key] = (b.counts[key] || 0) + 1;
      return b.done;
    },
  };
}
