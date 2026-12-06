// Contributions measured from the repository's git history: lines changed (added plus
// deleted) per person, overall and per ladder. Used to order maintainers and expert
// reviewers on ladder pages and on /reviewers/.
//
// Contributors are the people who submit the forms (reviews, nominations, suggested
// changes); those are credited in each ladder's contributors_and_reviewers, not here.
// This file adds the lines a person changed by hand in their own commits. A commit
// drafted with an AI assistant (any "Co-authored-by:" trailer for one, or a bot
// author) credits nobody: the account that merges it did not write it. Other commits
// credit their author and every person named in a "Co-authored-by:" trailer, in full
// to each. Generated files (package-lock.json, api/_ladders.js) and binary
// files are not counted. Lines under ladders/<id>/ or in articles/<id>.md also
// count toward ladder <id>.
//
// The build reads the history directly when the clone is complete. When it is
// shallow (as on some hosts), it tries to fetch the public history once, and failing
// that uses the snapshot in community/contributions.json, which
// `node tools/contributions.mjs --write` refreshes. Apache-2.0.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const PUBLIC_REPO = 'https://github.com/First-Rungs/ladders.git';
export const SNAPSHOT = path.join('community', 'contributions.json');
const SKIP_FILES = [/^package-lock\.json$/, /^api\/_ladders\.js$/, /^site\/dist\//];
// Bots and AI assistants: GitHub apps, Anthropic's Claude, the project's own automation.
export const isBot = (name, email) => /\[bot\]/i.test(`${name} ${email}`)
  || /^(noreply@anthropic\.com|noreply@firstrungs\.org)$/i.test(String(email).trim())
  || /^(first rungs coordinator|github|dependabot|copilot)$/i.test(String(name).trim())
  || /\+copilot@users\.noreply\.github\.com$/i.test(String(email).trim());
const nameKey = (s) => String(s ?? '').normalize('NFKC').replace(/\s+/g, ' ').trim().toLowerCase();
// A GitHub login from a GitHub noreply address: 123+login@users.noreply.github.com.
export const loginFromEmail = (email) => (String(email).match(/^(?:\d+\+)?([A-Za-z0-9-]+)@users\.noreply\.github\.com$/i) || [])[1]?.toLowerCase() || null;

const git = (root, args, opts = {}) => execFileSync('git', ['-C', root, '-c', 'core.quotePath=false', ...args], { env: { ...process.env, GIT_TERMINAL_PROMPT: '0' }, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'], ...opts });

export function isShallow(root = ROOT) {
  try { return git(root, ['rev-parse', '--is-shallow-repository']).trim() === 'true'; } catch { return null; }
}

// Reads the history. Returns [{ name, email, login, lines, ladders: { id: lines } }], one per identity.
export function historyContributions(root = ROOT) {
  const RS = '\x1e'; const US = '\x1f';
  const out = git(root, ['log', '--no-merges', '--numstat', `--format=${RS}%aN${US}%aE${US}%B${US}`]);
  const ids = new Map();
  const credit = (name, email, files) => {
    if (!name || isBot(name, email)) return;
    const k = nameKey(name);
    if (!ids.has(k)) ids.set(k, { name: name.trim(), email: email.trim(), login: loginFromEmail(email), lines: 0, ladders: {} });
    const p = ids.get(k);
    if (!p.login) p.login = loginFromEmail(email);
    for (const [file, n] of files) {
      p.lines += n;
      const m = file.match(/^ladders\/([a-z0-9-]+)\//) || file.match(/^articles\/([a-z0-9-]+)\.md$/);
      if (m) p.ladders[m[1]] = (p.ladders[m[1]] || 0) + n;
    }
  };
  for (const rec of out.split(RS).slice(1)) {
    const [aName, aEmail, body, stats = ''] = rec.split(US);
    const files = [];
    for (const line of stats.split('\n')) {
      const m = line.match(/^(\d+|-)\t(\d+|-)\t(.+)$/);
      if (!m || m[1] === '-' || m[2] === '-') continue; // binary
      const file = m[3].includes(' => ') ? m[3].replace(/\{([^}]*) => ([^}]*)\}/, '$2').replace(/^.* => /, '') : m[3];
      if (SKIP_FILES.some((re) => re.test(file))) continue;
      files.push([file, Number(m[1]) + Number(m[2])]);
    }
    if (!files.length) continue;
    const people = [[aName, aEmail]];
    for (const t of String(body).matchAll(/^co-authored-by:\s*(.+?)\s*<([^>]+)>\s*$/gim)) people.push([t[1], t[2]]);
    if (people.some(([n, e]) => isBot(n, e))) continue; // drafted by AI or automation: nobody's hand-written lines
    const seen = new Set();
    for (const [n, e] of people) { const k = nameKey(n); if (seen.has(k)) continue; seen.add(k); credit(n, e, files); }
  }
  return [...ids.values()].sort((a, b) => b.lines - a.lines || a.name.localeCompare(b.name));
}

// The build's entry point: live history when complete, else one fetch of the public
// history, else the snapshot. Returns { source, people }.
export function loadContributions(root = ROOT, { fetchHistory = !!(process.env.VERCEL || process.env.FR_FETCH_HISTORY) } = {}) {
  let shallow = isShallow(root);
  if (shallow && fetchHistory) {
    try { git(root, ['fetch', '--quiet', '--unshallow', PUBLIC_REPO, 'HEAD'], { timeout: 90000 }); } catch { /* fall back below */ }
    shallow = isShallow(root);
  }
  if (shallow === false) {
    try { return { source: 'history', people: historyContributions(root) }; } catch { /* fall back below */ }
  }
  const snap = path.join(root, SNAPSHOT);
  if (fs.existsSync(snap)) return { source: 'snapshot', people: JSON.parse(fs.readFileSync(snap, 'utf8')).people || [] };
  return { source: 'none', people: [] };
}

// Matches a contributors.yaml person to their history: by GitHub login when the
// entry gives one, else by name.
export function contributionsFor(person, people) {
  const login = person.github ? String(person.github).toLowerCase() : null;
  const hits = people.filter((p) => (login && p.login === login) || nameKey(p.name) === nameKey(person.name));
  const ladders = {};
  for (const h of hits) for (const [id, n] of Object.entries(h.ladders || {})) ladders[id] = (ladders[id] || 0) + n;
  return { lines: hits.reduce((s, h) => s + h.lines, 0), ladders };
}

// Top 10% of the ranked list (can-dos reviewed, then lines changed), at least one
// person, only people with some contribution.
export function topTenPercent(ranked) {
  const active = ranked.filter((r) => r.lines > 0 || r.reviewed > 0);
  return new Set(active.slice(0, Math.max(1, Math.ceil(active.length * 0.1))).map((r) => nameKey(r.name)));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url) && process.argv.includes('--write')) {
  if (isShallow(ROOT) !== false) { console.error('This clone is shallow. Run git fetch --unshallow first.'); process.exit(1); }
  const people = historyContributions(ROOT).map(({ name, login, lines, ladders }) => ({ name, login, lines, ladders }));
  fs.writeFileSync(path.join(ROOT, SNAPSHOT), `${JSON.stringify({ note: 'Lines changed per person from git history. Refresh: node tools/contributions.mjs --write', commit: git(ROOT, ['rev-parse', 'HEAD']).trim(), people }, null, 1)}\n`);
  console.log(`Wrote ${SNAPSHOT}: ${people.length} people.`);
}
