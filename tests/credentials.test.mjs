// npm test: the open credentials list (tools/credentials.mjs, catalog/credentials.csv, /credentials/).
// Every listing in the ladder files finds its record, different credentials stay apart, IDs are permanent,
// nothing is called confirmed without a confirmation on file, and the page and downloads match the registry.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { mkTmp } from './tmpdir.mjs';
import {
  buildCredentials, credentialKey, credentialName, credentialProblems, credentialsCsv, credentialGroups, newRecords,
  parseRegistry, resolver, COLUMNS, CONFIRMATION_COLUMNS, KINDS, REGISTRY, CONFIRMATIONS,
} from '../tools/credentials.mjs';
import { parseCsv, CSV_COLUMNS } from '../tools/institutions.mjs';
import { credentialMatches, CREDENTIALS_JS } from '../site/credentials.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const B = buildCredentials(ROOT);
const byId = new Map(B.credentials.map((c) => [c.id, c]));

test('the registry has no problems, and the records promised at the start are there', () => {
  assert.deepEqual(credentialProblems(ROOT).errors, []);
  const kind = (k) => B.credentials.filter((c) => c.kind === k && c.status === 'listed');
  assert.ok(kind('merit badge').length >= 142, 'every current merit badge');
  assert.ok(kind('AP exam').length >= 42, 'every AP exam');
  assert.equal(byId.get('scouting-america-citizenship-in-society-merit-badge').status, 'withdrawn');
  for (const c of B.credentials) assert.equal(c.waiting_for_ladder, c.status === 'listed' && !c.placements.length, c.id);
});

test('credentials that only look alike keep their own records', () => {
  const on = (id) => byId.get(id)?.placements.map((p) => p.ladder_id) ?? assert.fail(`${id} is missing`);
  assert.deepEqual(on('abrsm-grade-8-piano'), ['piano']);
  assert.deepEqual(on('abrsm-grade-8-guitar'), ['guitar']);
  const fe = B.credentials.filter((c) => /^Fundamentals of Engineering \(FE\) exam, /.test(c.name));
  assert.ok(fe.length >= 6, 'one record for each FE discipline');
  assert.ok(byId.get('nols-wilderness-first-aid') && byId.get('wilderness-medical-associates-wilderness-first-aid'), 'one per school');
});

test('a wording is reduced to the credential it names', () => {
  assert.equal(credentialName('AP Biology exam (score of 4 or 5)'), 'AP Biology');
  assert.equal(credentialKey('Cooking merit badge, Scouts BSA (camp cooking requirements only)'), credentialKey('Cooking merit badge'));
  assert.equal(credentialKey('Merit badge: Welding'), credentialKey('Welding merit badge'));
  assert.notEqual(credentialKey('ABRSM Grade 1 (Cello)'), credentialKey('ABRSM Grade 1 (Flute)'));
  assert.notEqual(credentialKey('CompTIA Network+'), credentialKey('CompTIA Network'));
});

test('matching: the narrowest alias wins, other institutions never match, merged records hand over', () => {
  const rec = (id, o) => ({ id, name: id, institution_ids: [], also_known_as: [], listed_as: [], replaced_by: '', ...o });
  const ladders = new Map([['cooking', { rungs: new Map([['stew', { slug: 'stew', order: 2 }], ['2', { slug: 'stew', order: 2 }]]) }]]);
  const find = resolver([
    rec('a', { name: 'Food Card', institution_ids: ['x'] }), rec('b', { name: 'Food Card', institution_ids: ['y'] }),
    rec('c', { name: 'Stew Card', institution_ids: ['x'], listed_as: ['Food Card @cooking/2'] }),
    rec('old', { name: 'Tea Card', institution_ids: ['x'], replaced_by: 'new' }), rec('new', { name: 'Tea Certificate', institution_ids: ['x'], also_known_as: ['Tea Card'] }),
  ], ladders);
  const at = (credential, ladder, rung, inst) => find({ credential, ladder, rung, institution_ids: inst }).map((r) => r.id);
  assert.deepEqual(at('Food Card', 'baking', 10, ['x']), ['a']);
  assert.deepEqual(at('Food Card', 'baking', 10, ['y']), ['b']);
  assert.deepEqual(at('Food Card', 'baking', 10, []), [], 'an unnamed issuer is not guessed');
  assert.deepEqual(at('Food Card', 'cooking', 'stew', ['x']), ['c'], 'a rung page uses the slug, ladder.yaml the order');
  assert.deepEqual(at('Tea Card', 'baking', 10, ['x']), ['new']);
});

// A small repository of its own, so the rules can be broken one at a time.
function fixture({ registry, confirmations = '', credential = 'Welding merit badge' }) {
  const dir = mkTmp('fr-cred-');
  const put = (f, t) => { fs.mkdirSync(path.dirname(path.join(dir, f)), { recursive: true }); fs.writeFileSync(path.join(dir, f), t); };
  put('ladders/welding/ladder.yaml', `id: welding\nname: Welding\nsize: field\nstatus: draft\ncredential_crosswalk:\n  - credential: ${credential}\n    issuer: Scouting America\n    rung: 20\n    note: A proposal.\n`);
  put('ladders/welding/rungs/020.md', '---\nrung: 20\ntitle: First beads\n---\n');
  put('catalog/institutions.csv', `${CSV_COLUMNS.join(',')}\nscouting-america,Scouting America,,https://www.scouting.org,1910,Irving,Youth organization,,no\n`);
  put(REGISTRY, `${COLUMNS.join(',')}\n${registry.join('\n')}\n`);
  put(CONFIRMATIONS, `${CONFIRMATION_COLUMNS.join(',')}\n${confirmations}\n`);
  return dir;
}
const WELD = 'weld,Welding merit badge,merit badge,Scouting America,scouting-america,https://www.scouting.org/w,listed,,,,';

test('a placement is confirmed only by a confirmation on file, and a broken one is an error', () => {
  const plain = buildCredentials(fixture({ registry: [WELD] })).credentials[0];
  assert.deepEqual([plain.placements[0].state, plain.placements[0].confirmed_by, plain.placements[0].rung_name], ['proposed', null, 'First beads']);
  const good = fixture({ registry: [WELD], confirmations: 'weld,welding,20,Scouting America,issuer,2027-01-05,https://example.org/letter' });
  assert.deepEqual(credentialProblems(good).errors, []);
  assert.equal(buildCredentials(good).credentials[0].placements[0].state, 'confirmed');
  const bad = credentialProblems(fixture({ registry: [WELD], confirmations: 'weld,welding,30,Someone,friend,soon,' })).errors.join('\n');
  assert.match(bad, /not a placement/); assert.match(bad, /role issuer or maintainer/); assert.match(bad, /evidence_url/);
  for (const c of B.credentials) for (const p of c.placements) if (p.state === 'confirmed') assert.ok(p.confirmed_by, c.id);
});

test('IDs: never used twice, never removed, and a merged record points at a live one', () => {
  const errs = (registry) => credentialProblems(fixture({ registry })).errors.join('\n');
  assert.match(errs([WELD, WELD]), /used twice/);
  assert.match(errs([WELD, 'old,Old badge,merit badge,Scouting America,scouting-america,,withdrawn,gone,,,']), /replaced_by "gone" is not in the registry/);
  assert.match(errs([WELD, 'old,Old badge,merit badge,Scouting America,scouting-america,,listed,weld,,,']), /must have status withdrawn/);
  assert.equal(errs([WELD, 'old,Old badge,merit badge,Scouting America,scouting-america,,withdrawn,weld,,,']), '');
  assert.match(errs([WELD.replace(',listed,', ',withdrawn,')]), /withdrawn but welding still lists it/);
  const dir = fixture({ registry: [WELD, 'old,Old badge,merit badge,Scouting America,scouting-america,,listed,,,,'] });
  const git = (...a) => execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@example.org', '-c', 'commit.gpgsign=false', ...a], { cwd: dir, stdio: 'pipe' });
  git('init', '-q'); git('add', '-A'); git('commit', '-qm', 'one');
  fs.writeFileSync(path.join(dir, REGISTRY), `${COLUMNS.join(',')}\n${WELD}\n`);
  assert.match(credentialProblems(dir, { baseRef: 'HEAD' }).errors.join('\n'), /old was removed/);
});

test('a new wording is a notice, not an error, and --add gives it an ID', () => {
  const dir = fixture({ registry: [WELD], credential: 'Metalwork merit badge (part)' });
  const p = credentialProblems(dir);
  assert.deepEqual(p.errors, []);
  assert.equal(p.unregistered.length, 1);
  const [r] = newRecords(dir);
  assert.deepEqual([r.id, r.name, r.kind], ['scouting-america-metalwork-merit-badge', 'Metalwork merit badge', 'merit badge']);
});

test('credentialGroups counts every listing once for each credential it names', () => {
  assert.ok(credentialGroups(ROOT).length <= B.credentials.length + B.unregistered.length);
});

test('the page, its index and the downloads hold the same list', () => {
  const dir = mkTmp('fr-site-');
  execFileSync(process.execPath, [path.join(ROOT, 'site', 'build.mjs')], { env: { ...process.env, FR_SITE_OUT: dir }, stdio: 'pipe' });
  const read = (f) => fs.readFileSync(path.join(dir, f), 'utf8');
  const json = JSON.parse(read('credentials/v1/credentials.json'));
  assert.equal(json.version, 1);
  assert.equal(json.count, B.credentials.length);
  assert.deepEqual(json.credentials, B.credentials);
  const csv = parseCsv(read('credentials/v1/credentials.csv'));
  assert.equal(csv.length, B.credentials.reduce((n, c) => n + Math.max(1, c.placements.length), 0));
  assert.equal(new Set(csv.map((r) => r.id)).size, B.credentials.length);
  const inst = JSON.parse(read('credentials/v1/institutions.json')).institutions;
  const ids = new Set(inst.map((i) => i.id));
  for (const c of B.credentials) for (const i of c.institution_ids) assert.ok(ids.has(i), `${c.id}: ${i} has a record`);
  // Every rung a placement names was built, so no link on the page is dead.
  for (const c of B.credentials) for (const p of c.placements) assert.ok(fs.existsSync(path.join(dir, new URL(p.rung_url).pathname, 'index.html')), p.rung_url);
  const text = read('search/credentials.json');
  const html = read('credentials/index.html');
  assert.ok(html.includes(`/search/credentials.json?v=${crypto.createHash('sha256').update(text).digest('hex').slice(0, 10)}`));
  assert.match(html, /Every placement is a proposal/);
  assert.match(html, /have not reviewed, approved or endorsed/);
  const idx = JSON.parse(text);
  const find = (f) => credentialMatches(idx, f).map((c) => c[0]);
  assert.equal(find({}).length, B.credentials.length);
  assert.deepEqual(find({ id: 'college-board-ap-research-exam' }), ['college-board-ap-research-exam']);
  assert.deepEqual(find({ q: 'WELD', kind: 'merit badge' }), ['scouting-america-welding-merit-badge']);
  assert.equal(find({ kind: 'AP exam' }).length, B.credentials.filter((c) => c.kind === 'AP exam').length);
  assert.equal(find({ ladder: 'waiting' }).length, B.credentials.filter((c) => c.waiting_for_ladder).length);
  assert.ok(find({ institution: 'college-board', ladder: 'biology' }).includes('college-board-ap-biology-exam'));
  assert.deepEqual(find({ q: 'zzzz' }), []);
  // The form on the site asks for the same things the server does.
  const form = read('contribute/credential/index.html');
  assert.match(form, /<select id="cf-rung" name="rung" required[^>]*data-rungs disabled>/);
  assert.match(form, /name="credential_url"[^>]* required/);
  assert.match(form, /querySelector\('select\[data-rungs\]'\)[\s\S]*fetch\('\/search\/rungs\.json'\)/, 'the script that fills the rung list is on the page');
});

test('the page script fetches only its own index, writes text and keeps nothing', () => {
  assert.deepEqual([...CREDENTIALS_JS.matchAll(/fetch\(([^)]*\))\)/g)].map((m) => m[1]), ["list.getAttribute('data-src')"]);
  assert.ok(!/innerHTML|insertAdjacentHTML|document\.write|localStorage|sessionStorage|cookie|sendBeacon|plausible/i.test(CREDENTIALS_JS));
});

test('CSV cells cannot run as formulas, and kinds are the published ones', () => {
  const c = { ...B.credentials[0], name: '=HYPERLINK("x")', placements: [] };
  assert.match(credentialsCsv([c]).split('\n')[1], /"'=HYPERLINK\(""x""\)"/);
  assert.equal(KINDS.length, 10);
  assert.equal(parseRegistry(fs.readFileSync(path.join(ROOT, REGISTRY), 'utf8')).length, B.credentials.length);
});
