// Where email-verified contributor records are kept (api/_people.js): one JSON
// file, people/store.json, in the private intake repo (INTAKE_REPO, default
// First-Rungs/intake), read and written through GitHub's contents API. Only
// maintainers can open that repo. Chosen by the founder over a hosted database
// (6 Dec 2026): no new account, no cost, and fine for thousands of contributions.
// A database can replace it later by providing the same two methods.
//
// Env: GITHUB_TOKEN (needs Contents read and write on the intake repo), INTAKE_REPO.
// Files starting with "_" are not Vercel functions. Apache-2.0.
import { emptyState } from './_people.js';

export const STORE_PATH = 'people/store.json';

const headers = () => ({
  Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
  Accept: 'application/vnd.github+json',
  'X-GitHub-Api-Version': '2022-11-28',
  'Content-Type': 'application/json',
  'User-Agent': 'firstrungs.org',
});

// Every store has read() → state and update(fn): fn changes the state in place,
// or returns false to leave it unchanged. update retries when someone else wrote
// first, so two confirmations at once never overwrite each other.
export function githubStore({ repo = process.env.INTAKE_REPO || 'First-Rungs/intake', path = STORE_PATH } = {}) {
  const url = `https://api.github.com/repos/${repo}/contents/${path}`;
  async function load() {
    const r = await fetch(url, { method: 'GET', headers: headers(), signal: AbortSignal.timeout(5000) });
    if (r.status === 404) return { state: emptyState(), sha: null };
    if (!r.ok) throw new Error(`store read ${r.status}`);
    const j = await r.json();
    let content = j.content;
    if (!content || j.encoding === 'none') {
      // Over 1 MB the contents API returns no content: read the blob instead (up to 100 MB).
      const b = await fetch(j.git_url, { method: 'GET', headers: headers(), signal: AbortSignal.timeout(8000) });
      if (!b.ok) throw new Error(`store blob read ${b.status}`);
      content = (await b.json()).content;
    }
    const state = JSON.parse(Buffer.from(content || '', 'base64').toString('utf8'));
    if (!state || state.version !== 1 || typeof state.people !== 'object' || typeof state.contributions !== 'object') throw new Error('store file is not version 1');
    return { state, sha: j.sha };
  }
  return {
    async read() { return (await load()).state; },
    async update(fn) {
      for (let attempt = 0; attempt < 4; attempt++) {
        const { state, sha } = await load();
        if (fn(state) === false) return state;
        const body = { message: 'Update contributor records', content: Buffer.from(`${JSON.stringify(state, null, 1)}\n`).toString('base64'), ...(sha ? { sha } : {}) };
        const r = await fetch(url, { method: 'PUT', headers: headers(), body: JSON.stringify(body), signal: AbortSignal.timeout(8000) });
        if (r.ok) return state;
        if (r.status !== 409 && r.status !== 422) throw new Error(`store write ${r.status}`);
        await new Promise((ok) => setTimeout(ok, 200 + Math.random() * 400)); // someone wrote first: read again
      }
      throw new Error('store busy');
    },
  };
}

// For tests and local runs.
export function memoryStore(initial = emptyState()) {
  let state = structuredClone(initial);
  return {
    async read() { return structuredClone(state); },
    async update(fn) {
      const next = structuredClone(state);
      if (fn(next) === false) return next;
      state = next;
      return structuredClone(state);
    },
    _peek: () => state,
  };
}

let store = null;
export const defaultStore = () => (store ||= githubStore());
export const _setStore = (s) => { store = s; }; // tests only
