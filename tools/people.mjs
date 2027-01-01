// Email-verified contributors: the maintainer tools (docs/PEOPLE.md).
//
//   node tools/people.mjs export [--from store.json] [--out community/form-contributions.json]
//     Reads the private store (people/store.json in the intake repo, or a local
//     copy with --from), asks GitHub whether each contribution's public issue was
//     accepted, and writes the public file: names only for people who agreed to be
//     credited, never an email address.
//
//   node tools/people.mjs migrate [--write | --send [--limit 90]]
//     Turns the existing "Contact:" issues in the private intake repo into pending
//     contributions in the store, keyed by the email each one gave. Dry run by
//     default: it prints counts only. --write saves them; --send also emails each
//     address its confirm link, at most --limit a run (default 90, under Resend's
//     free 100 a day). Only with the founder's go-ahead: it emails people.
//
//   node tools/people.mjs revoke <issue> | revoke-person <person id>
//     Takes credit back: labels the issue "credit-revoked", or marks the person
//     revoked and keeps a keyed hash of their address so starting over does not
//     restore credit.
//
//   node tools/people.mjs set-maintainer <person id> <ladder id> [--remove]
//     Marks a verified person as a maintainer of a ladder in the public file.
//     Set by a maintainer to match ladder.yaml; never taken from a typed name.
//
//   node tools/people.mjs set-verified <person id> <field ladder id> [--remove]
//     Marks a person as a verified Reviewer in one field of the review portal, after
//     someone has looked at their public professional record (docs/MAINTAINERS.md, Criteria 1).
//
// Env: GITHUB_TOKEN (intake repo: Issues read, Contents read/write), INTAKE_REPO,
// PEOPLE_SECRET and PEOPLE_ENABLED=1 for migrate --write. Apache-2.0.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { publicExport, recordPending, emptyState, emailKey } from '../api/_people.js';
import { githubStore, memoryStore } from '../api/_people-store.js';
import { setVerified } from '../api/_accounts.js';
import { supabaseDb } from '../api/_accounts-db.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const OUT = path.join('community', 'form-contributions.json');
const PUBLIC_REPO = 'First-Rungs/ladders';
const INTAKE_REPO = process.env.INTAKE_REPO || 'First-Rungs/intake';

// Labels the forms put on public issues → contribution kinds.
export const KIND_OF_LABEL = { review: 'review', 'suggest-a-change': 'change', nomination: 'nominate', 'new-ladder': 'new-ladder', 'credential-mapping': 'credential' };

// Whether a maintainer accepted a public issue: label "accepted", or closed as
// completed. "credit-revoked" always wins.
export function issueStatus(issue) {
  const labels = (issue?.labels || []).map((l) => (typeof l === 'string' ? l : l?.name));
  if (labels.includes('credit-revoked')) return 'revoked';
  if (labels.includes('accepted')) return 'accepted';
  if (issue?.state === 'closed' && issue?.state_reason === 'completed') return 'accepted';
  return 'open';
}

export const ladderIds = (root = ROOT) => new Set(fs.readdirSync(path.join(root, 'ladders')).filter((id) => fs.existsSync(path.join(root, 'ladders', id, 'ladder.yaml'))));

// Reads one "Contact:" issue body from the intake repo (written by api/submit.js and api/review.js).
export function parseContact(body) {
  const get = (label) => (String(body || '').match(new RegExp(`^${label}:\\s*(.+)$`, 'm')) || [])[1]?.trim() || '';
  const url = get('Public (?:issue|review)');
  const issue = Number((url.match(/^https:\/\/github\.com\/First-Rungs\/ladders\/issues\/(\d+)$/) || [])[1]) || null;
  const email = get('Email');
  return { issue, email: /^\(none/.test(email) ? '' : email, name: /^\(none/.test(get('Name')) ? '' : get('Name'), credit: /^yes$/i.test(get('Credit by name')) };
}
// A review's units: can-dos it reviewed, from the public issue's summary line.
export function reviewUnits(body) {
  const m = String(body || '').match(/\*\*Summary:\*\* (\d+) kept, (\d+) to change, (\d+) to remove/);
  return m ? Number(m[1]) + Number(m[2]) + Number(m[3]) : 1;
}

async function gh(method, p, body) {
  const r = await fetch(`https://api.github.com${p}`, {
    method,
    headers: { ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}), Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', 'User-Agent': 'firstrungs.org', 'Content-Type': 'application/json' },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  if (!r.ok) throw new Error(`GitHub ${r.status} ${p}`);
  return r.json();
}
async function pages(p) {
  const out = [];
  for (let page = 1; page < 50; page++) {
    const list = await gh('GET', `${p}${p.includes('?') ? '&' : '?'}per_page=100&page=${page}`);
    out.push(...list);
    if (list.length < 100) break;
  }
  return out;
}

async function doExport(args) {
  const from = args[args.indexOf('--from') + 1];
  const state = args.includes('--from') ? JSON.parse(fs.readFileSync(from, 'utf8')) : await githubStore().read();
  const issues = {};
  for (const n of new Set(Object.values(state.contributions).filter((c) => c.status === 'confirmed' && c.issue).map((c) => c.issue))) {
    issues[n] = issueStatus(await gh('GET', `/repos/${PUBLIC_REPO}/issues/${n}`));
  }
  const out = publicExport(state, { issues });
  const file = path.join(ROOT, args.includes('--out') ? args[args.indexOf('--out') + 1] : OUT);
  fs.writeFileSync(file, `${JSON.stringify(out, null, 1)}\n`);
  console.log(`${out.people.length} credited people, ${out.anonymous.contributions} unnamed contributions → ${path.relative(ROOT, file)}`);
}

async function doMigrate(args) {
  const write = args.includes('--write') || args.includes('--send');
  const contacts = await pages(`/repos/${INTAKE_REPO}/issues?labels=contact&state=all`);
  const plan = [];
  for (const c of contacts) {
    const p = parseContact(c.body);
    if (!p.email || !p.issue) continue;
    const pub = await gh('GET', `/repos/${PUBLIC_REPO}/issues/${p.issue}`);
    const labels = (pub.labels || []).map((l) => l.name);
    const kind = labels.map((l) => KIND_OF_LABEL[l]).find(Boolean);
    if (!kind) continue;
    const ladder = (labels.find((l) => l.startsWith('ladder:')) || '').slice(7) || null;
    plan.push({ ...p, kind, ladder, units: kind === 'review' ? reviewUnits(pub.body) : 1, issueUrl: pub.html_url, sentAt: pub.created_at, bulk: true });
  }
  const addresses = new Set(plan.map((p) => p.email.toLowerCase()));
  console.log(`${plan.length} past contributions with an email, from ${addresses.size} addresses.`);
  if (!write) return console.log('Dry run: nothing saved. Add --write to save them as pending, or --send to also email confirm links.');
  const store = githubStore();
  const existing = new Set(Object.values((await store.read()).contributions).map((c) => c.issue));
  const { sendThanks } = await import('../api/_thanks.js');
  const limit = args.includes('--limit') ? Number(args[args.indexOf('--limit') + 1]) || 0 : 90;
  let saved = 0, sent = 0;
  for (const p of plan) {
    if (existing.has(p.issue)) continue; // already migrated
    const r = await recordPending(store, p);
    if (r.confirmUrl) saved++;
    if (args.includes('--send') && r.confirmUrl && sent < limit && await sendThanks({ email: p.email, kind: p.kind, issueUrl: p.issueUrl, issueNumber: p.issue, confirmUrl: r.confirmUrl })) sent++;
  }
  console.log(`Saved ${saved} pending contributions; sent ${sent} confirm emails.`);
}

async function main() {
  const [cmd, ...args] = process.argv.slice(2);
  if (cmd === 'export') return doExport(args);
  if (cmd === 'migrate') return doMigrate(args);
  if (cmd === 'revoke' && /^\d+$/.test(args[0] || '')) {
    await gh('POST', `/repos/${PUBLIC_REPO}/issues/${args[0]}/labels`, { labels: ['credit-revoked'] });
    return console.log(`Issue ${args[0]} labelled credit-revoked. Run export to update the public file.`);
  }
  if (cmd === 'revoke-person' && /^p_[a-z0-9]+$/.test(args[0] || '')) {
    let found = false;
    await githubStore().update((s) => {
      const p = s.people[args[0]];
      if (!p) return false;
      p.revoked = true; found = true;
      s.revoked_emails = [...new Set([...(s.revoked_emails || []), emailKey(p.email)])];
    });
    return console.log(found ? `${args[0]} revoked. Run export to update the public file.` : 'No such person.');
  }
  if (cmd === 'set-maintainer' && /^p_[a-z0-9]+$/.test(args[0] || '') && ladderIds().has(args[1])) {
    let found = false;
    await githubStore().update((s) => {
      const p = s.people[args[0]];
      if (!p) return false;
      found = true;
      const set = new Set(p.maintainer_of || []);
      if (args.includes('--remove')) set.delete(args[1]); else set.add(args[1]);
      p.maintainer_of = [...set].sort();
    });
    return console.log(found ? `${args[0]} updated. Run export to update the public file.` : 'No such person.');
  }
  if (cmd === 'set-verified' && /^p_[a-z0-9]+$/.test(args[0] || '') && ladderIds().has(args[1])) {
    const { error } = await setVerified(supabaseDb(), { id: args[0], field: args[1], verified: !args.includes('--remove'), looked: true, by: null });
    return console.log(error || `${args[0]} updated.`);
  }
  console.log('Usage: node tools/people.mjs export | migrate [--write | --send [--limit n]] | revoke <issue> | revoke-person <id> | set-maintainer <id> <ladder> [--remove] | set-verified <id> <field> [--remove]');
  process.exitCode = 1;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main().catch((e) => { console.error(e.message); process.exitCode = 1; });
export { memoryStore, emptyState };
