// "Count me in" totals (Jordan, 9 Dec 2026): how many developers chose to say they have built First Rungs
// into their own system. api/adopt.js keeps one totals file a day, adopt/YYYY-MM-DD.json, in the private
// intake repo; nothing ties a count to a person. This step sums those files into catalog/adopt-counts.json,
// which site/build.mjs shows as one line on /developers/ and in the homepage adopters band, hidden at zero.
// Without GITHUB_TOKEN (Vercel has it at build time) it skips and changes nothing.
// Usage: GITHUB_TOKEN=… node tools/adopt-counts.mjs   (site/build.mjs also runs it first). Apache-2.0.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const ADOPT_FILE = (root = ROOT) => path.join(root, 'catalog', 'adopt-counts.json');
// The same list as api/adopt.js ADOPT_TYPES (tests/adopt-counts.test.mjs keeps them equal).
export const ADOPT_TYPES = ['family-system', 'program', 'public-app', 'other'];
const EMPTY = () => ({ as_of: null, types: {} });

// Sum day files ({"family-system": 2, "public-app": 1}). Unknown types and non-positive numbers are dropped.
export function sumAdoptDays(days) {
  const types = {};
  for (const day of days || []) for (const [k, v] of Object.entries(day || {})) {
    const n = Math.floor(Number(v));
    if (ADOPT_TYPES.includes(k) && n > 0) types[k] = (types[k] || 0) + n;
  }
  return Object.fromEntries(ADOPT_TYPES.filter((k) => types[k]).map((k) => [k, types[k]]));
}

export function loadAdoptCounts(root = ROOT) {
  try { const j = JSON.parse(fs.readFileSync(ADOPT_FILE(root), 'utf8')); return { ...EMPTY(), ...j, types: sumAdoptDays([j.types]) }; } catch { return EMPTY(); }
}
export const adoptTotal = (counts) => Object.values(counts?.types || {}).reduce((a, b) => a + b, 0);

// The one public line. Empty below 1, so the page shows nothing until someone has counted themselves in.
export function adoptersLine(total) {
  const n = Math.floor(Number(total) || 0);
  if (n < 1) return '';
  if (n === 1) return 'Used by 1 family, school or app';
  const shown = n < 20 ? String(n) : `${(Math.floor(n / 10) * 10).toLocaleString('en-US')}+`;
  return `Used by ${shown} families, schools and apps`;
}

const gh = (token) => ({ Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', 'User-Agent': 'firstrungs.org build' });
const DAY_FILE = /^\d{4}-\d{2}-\d{2}\.json$/;

// Never throws: a missing token or a failed call leaves the file as it is.
export async function refreshAdoptCounts({ root = ROOT, env = process.env, fetchFn = globalThis.fetch, log = console.log, now = new Date() } = {}) {
  const token = String(env.GITHUB_TOKEN || '').trim();
  if (!token) { log('adopt counts: GITHUB_TOKEN not set; skipped'); return { status: 'skipped' }; }
  const repo = env.INTAKE_REPO || 'First-Rungs/intake';
  try {
    const list = await fetchFn(`https://api.github.com/repos/${repo}/contents/adopt`, { headers: gh(token), signal: AbortSignal.timeout(10000) });
    let files = [];
    if (list.status !== 404) {
      if (!list.ok) { log(`adopt counts: GitHub answered ${list.status}; skipped`); return { status: 'error', code: list.status }; }
      files = (await list.json()).filter((f) => f && f.type === 'file' && DAY_FILE.test(f.name));
    }
    const days = [];
    for (const f of files) {
      const r = await fetchFn(`https://api.github.com/repos/${repo}/contents/adopt/${f.name}`, { headers: { ...gh(token), Accept: 'application/vnd.github.raw+json' }, signal: AbortSignal.timeout(10000) });
      if (!r.ok) { log(`adopt counts: could not read ${f.name} (${r.status}); skipped`); return { status: 'error', code: r.status }; }
      days.push(JSON.parse(await r.text()));
    }
    const counts = { as_of: now.toISOString().slice(0, 10), types: sumAdoptDays(days) };
    fs.writeFileSync(ADOPT_FILE(root), `${JSON.stringify(counts, null, 2)}\n`);
    log(`adopt counts: ${adoptTotal(counts)} from ${days.length} days`);
    return { status: 'ok', counts };
  } catch (e) {
    log(`adopt counts: ${e.name === 'TimeoutError' ? 'GitHub timed out' : 'could not read the counts'}; skipped`);
    return { status: 'error' };
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await refreshAdoptCounts();
