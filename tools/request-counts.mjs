// Request counts: how many times people pressed "I want this ladder" (field ladder pages), "I want this
// career" (career pages) or "Request a ladder" (careers with no ladder yet on /careers/). api/request.js keeps
// one totals file a day, requests/YYYY-MM-DD.json, in the private intake repo; nothing ties a request to a person.
// This step sums those files and writes catalog/request-counts.json, which site/build.mjs shows as approximate
// counts. Without GITHUB_TOKEN (Vercel has it at build time) it skips and changes nothing.
// Usage: GITHUB_TOKEN=… node tools/request-counts.mjs   (site/build.mjs also runs it first). Apache-2.0.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const COUNTS_FILE = (root = ROOT) => path.join(root, 'catalog', 'request-counts.json');
export const KINDS = ['ladder', 'career'];
// The last 8 weeks' totals, for the Field of the week demand score (tools/field-of-week.mjs): same shape, plus `since`.
export const RECENT_FILE = (root = ROOT) => path.join(root, 'catalog', 'request-counts-8w.json');
export const RECENT_DAYS = 56;
// The day files (by name, YYYY-MM-DD.json) that fall in the RECENT_DAYS days up to and including `now`.
export const recentSince = (now) => new Date(now.getTime() - (RECENT_DAYS - 1) * 86400000).toISOString().slice(0, 10);
export function loadRecentCounts(root = ROOT) {
  try { const j = JSON.parse(fs.readFileSync(RECENT_FILE(root), 'utf8')); return { as_of: null, since: null, ...j, ladder: j.ladder || {}, career: j.career || {} }; }
  catch { return { as_of: null, since: null, ladder: {}, career: {} }; }
}
const EMPTY = () => ({ as_of: null, ladder: {}, career: {} });

// Approximate count for a page: nothing at 0, "A few requests" under 5, then rounded down ("120+ requests").
export function formatRequests(count) {
  const c = Math.floor(Number(count) || 0);
  if (c <= 0) return '';
  if (c < 5) return 'A few requests';
  const step = c < 10 ? 5 : c < 1000 ? 10 : 100;
  return `${(Math.floor(c / step) * step).toLocaleString('en-US')}+ requests`;
}

// Sum day files ({"ladder:welding": 3, "career:15-1252.00": 1}) into { ladder: {id: n}, career: {id: n} }.
// Unknown kinds, odd ids and non-positive numbers are dropped.
export function sumDays(days) {
  const out = { ladder: {}, career: {} };
  for (const day of days || []) {
    for (const [key, v] of Object.entries(day || {})) {
      const i = key.indexOf(':');
      const kind = key.slice(0, i), id = key.slice(i + 1);
      const n = Math.floor(Number(v));
      if (i < 1 || !KINDS.includes(kind) || !/^[A-Za-z0-9._-]{1,80}$/.test(id) || !(n > 0)) continue;
      out[kind][id] = (out[kind][id] || 0) + n;
    }
  }
  for (const k of KINDS) out[k] = Object.fromEntries(Object.entries(out[k]).sort(([a], [b]) => a.localeCompare(b)));
  return out;
}

// Reads catalog/request-counts.json; an empty set when the file is missing or unreadable.
export function loadRequestCounts(root = ROOT) {
  try {
    const j = JSON.parse(fs.readFileSync(COUNTS_FILE(root), 'utf8'));
    return { ...EMPTY(), ...j, ladder: j.ladder || {}, career: j.career || {} };
  } catch { return EMPTY(); }
}
export const requestsFor = (counts, kind, id) => Number(counts?.[kind]?.[id]) || 0;

// Tie-breaker for choosing a featured field (Field of the week): more career appearances first, then more requests.
export const byAppearancesThenRequests = (counts) => (a, b) => (b.appearances || 0) - (a.appearances || 0) || requestsFor(counts, 'ladder', b.id) - requestsFor(counts, 'ladder', a.id);

const gh = (token) => ({ Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', 'User-Agent': 'firstrungs.org build' });
const DAY_FILE = /^\d{4}-\d{2}-\d{2}\.json$/;

// Reads every day file and writes the totals. Never throws: a missing token or a failed call leaves the file as it is.
export async function refreshRequestCounts({ root = ROOT, env = process.env, fetchFn = globalThis.fetch, log = console.log, now = new Date() } = {}) {
  const token = String(env.GITHUB_TOKEN || '').trim();
  if (!token) { log('request counts: GITHUB_TOKEN not set; skipped (pages show the counts already in catalog/request-counts.json)'); return { status: 'skipped' }; }
  const repo = env.INTAKE_REPO || 'First-Rungs/intake';
  try {
    const list = await fetchFn(`https://api.github.com/repos/${repo}/contents/requests`, { headers: gh(token), signal: AbortSignal.timeout(10000) });
    let files = [];
    if (list.status !== 404) {
      if (!list.ok) { log(`request counts: GitHub answered ${list.status}; skipped`); return { status: 'error', code: list.status }; }
      files = (await list.json()).filter((f) => f && f.type === 'file' && DAY_FILE.test(f.name));
    }
    const days = [], recent = [], since = recentSince(now);
    for (const f of files) {
      const r = await fetchFn(`https://api.github.com/repos/${repo}/contents/requests/${f.name}`, { headers: { ...gh(token), Accept: 'application/vnd.github.raw+json' }, signal: AbortSignal.timeout(10000) });
      if (!r.ok) { log(`request counts: could not read ${f.name} (${r.status}); skipped`); return { status: 'error', code: r.status }; }
      const day = JSON.parse(await r.text());
      days.push(day);
      if (f.name.slice(0, 10) >= since) recent.push(day);
    }
    const counts = { as_of: now.toISOString().slice(0, 10), ...sumDays(days) };
    fs.writeFileSync(COUNTS_FILE(root), `${JSON.stringify(counts, null, 2)}\n`);
    fs.writeFileSync(RECENT_FILE(root), `${JSON.stringify({ as_of: counts.as_of, since, ...sumDays(recent) }, null, 2)}\n`);
    const total = KINDS.reduce((m, k) => m + Object.values(counts[k]).reduce((a, b) => a + b, 0), 0);
    log(`request counts: ${total} requests on ${Object.keys(counts.ladder).length + Object.keys(counts.career).length} pages, from ${days.length} days`);
    return { status: 'ok', counts };
  } catch (e) {
    log(`request counts: ${e.name === 'TimeoutError' ? 'GitHub timed out' : 'could not read the counts'}; skipped`);
    return { status: 'error' };
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await refreshRequestCounts();

// The request buttons' script, inlined by site/build.mjs. A press marks the button "Requested" at once and
// keeps it for the day (localStorage). If /api/request answers 429 (the per-visitor throttle in
// api/_request-throttle.js, or the site-wide daily cap), the button is released and reads "Please try
// again later", so the press is not lost silently and nothing is retried automatically.
export const REQUEST_JS = `(function(){var d=new Date(),day=d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
function key(b){return 'fr-req:'+b.getAttribute('data-req-kind')+':'+b.getAttribute('data-req-id')}
function label(b,t){var s=b.querySelector('[data-req-label]');if(s)s.textContent=t}
function done(b){b.setAttribute('aria-pressed','true');label(b,'Requested')}
function later(b){b.setAttribute('aria-pressed','false');label(b,'Please try again later');try{localStorage.removeItem(key(b))}catch(e){}}
[].forEach.call(document.querySelectorAll('.reqbtn'),function(b){var v=null;try{v=localStorage.getItem(key(b))}catch(e){}if(v===day)done(b);
b.addEventListener('click',function(){if(b.getAttribute('aria-pressed')==='true')return;done(b);try{localStorage.setItem(key(b),day)}catch(e){}
try{fetch('/api/request/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({kind:b.getAttribute('data-req-kind'),id:b.getAttribute('data-req-id')}),keepalive:true}).then(function(r){if(r&&r.status===429)later(b)}).catch(function(){})}catch(e){}
try{if(typeof window.plausible==='function')window.plausible('Request',{props:{kind:b.getAttribute('data-req-kind'),id:b.getAttribute('data-req-id')}})}catch(e){}})})})();`;
