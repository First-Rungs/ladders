// Where "I want this" requests are counted: one small JSON file a day, requests/YYYY-MM-DD.json, in the
// private intake repo (INTAKE_REPO, default First-Rungs/intake), through GitHub's contents API. Each file
// holds only totals, {"ladder:welding": 3, "career:15-1252.00": 1}: no IP address, no time of day,
// nothing that identifies who asked. One file a day keeps two writers from often colliding; when they do,
// the write is retried. tools/request-counts.mjs sums the files at build time.
// Env: GITHUB_TOKEN (Contents read and write on the intake repo), INTAKE_REPO.
// Files starting with "_" are not Vercel functions. Apache-2.0.
import { LADDER_IDS } from './_ladders.js';
import { CAREER_IDS } from './_careers.js';
import { coalescingStore } from './_request-throttle.js';

export const REQUEST_DIR = 'requests';
export const KINDS = { ladder: LADDER_IDS, career: CAREER_IDS };
export const isKnown = (kind, id) => typeof kind === 'string' && Object.hasOwn(KINDS, kind) && typeof id === 'string' && KINDS[kind].has(id);
// Site-wide ceiling on requests counted in one day, so a flood cannot grow the files without end.
export const DAY_CAP = 20000;
export const dayOf = (now = Date.now()) => new Date(now).toISOString().slice(0, 10);

const headers = () => ({
  Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
  Accept: 'application/vnd.github+json',
  'X-GitHub-Api-Version': '2022-11-28',
  'Content-Type': 'application/json',
  'User-Agent': 'firstrungs.org',
});

// A store has addMany(day, {key: n}) → 'ok' | 'full' (one read and one write for the whole batch; see
// coalescingStore in api/_request-throttle.js) and add(day, key) for one. It retries when someone else wrote first.
// dir and cap let another counter (api/adopt.js: adopt/, ADOPT_DAY_CAP) use the same files-of-totals pattern.
export function githubRequestStore({ repo = process.env.INTAKE_REPO || 'First-Rungs/intake', fetchFn = (...a) => fetch(...a), dir = REQUEST_DIR, cap = DAY_CAP } = {}) {
  return {
    add(day, key) { return this.addMany(day, { [key]: 1 }); },
    async addMany(day, deltas) {
      const url = `https://api.github.com/repos/${repo}/contents/${dir}/${day}.json`;
      for (let attempt = 0; attempt < 5; attempt++) {
        const r = await fetchFn(url, { method: 'GET', headers: headers(), signal: AbortSignal.timeout(5000) });
        if (!r.ok && r.status !== 404) throw new Error(`requests read ${r.status}`);
        const j = r.status === 404 ? null : await r.json();
        const counts = j ? JSON.parse(Buffer.from(j.content || '', 'base64').toString('utf8') || '{}') : {};
        const total = Object.values(counts).reduce((a, b) => a + (Number(b) || 0), 0);
        if (total >= cap) return 'full';
        for (const [key, n] of Object.entries(deltas)) counts[key] = (Number(counts[key]) || 0) + n;
        const sorted = Object.fromEntries(Object.entries(counts).sort(([a], [b]) => a.localeCompare(b)));
        const body = { message: `${dir === REQUEST_DIR ? 'Requests' : `Counts (${dir})`} ${day}`, content: Buffer.from(`${JSON.stringify(sorted, null, 1)}\n`).toString('base64'), ...(j ? { sha: j.sha } : {}) };
        const w = await fetchFn(url, { method: 'PUT', headers: headers(), body: JSON.stringify(body), signal: AbortSignal.timeout(8000) });
        if (w.ok) return 'ok';
        if (w.status !== 409 && w.status !== 422) throw new Error(`requests write ${w.status}`);
        await new Promise((ok) => setTimeout(ok, 150 + Math.random() * 400)); // someone wrote first: read again
      }
      throw new Error('requests busy');
    },
  };
}

// For tests and local runs.
export function memoryRequestStore({ cap = DAY_CAP } = {}) {
  const days = {};
  return {
    add(day, key) { return this.addMany(day, { [key]: 1 }); },
    async addMany(day, deltas) {
      const d = (days[day] ||= {});
      if (Object.values(d).reduce((a, b) => a + b, 0) >= cap) return 'full';
      for (const [key, n] of Object.entries(deltas)) d[key] = (d[key] || 0) + n;
      return 'ok';
    },
    _peek: () => days,
  };
}

let store = null;
export const defaultRequestStore = () => (store ||= coalescingStore(githubRequestStore()));
export const _setRequestStore = (s) => { store = s; }; // tests only
