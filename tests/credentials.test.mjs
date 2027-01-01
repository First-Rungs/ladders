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
  buildCredentials, credentialKey, credentialName, credentialProblems, credentialsCsv, credentialGroups, newRecords, addRecords, REMOVALS, REMOVAL_COLUMNS,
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
function fixture({ registry, confirmations = '', credential = 'Welding merit badge', issuer = 'Scouting America', institutions = '', rungPage = '' }) {
  const dir = mkTmp('fr-cred-');
  const put = (f, t) => { fs.mkdirSync(path.dirname(path.join(dir, f)), { recursive: true }); fs.writeFileSync(path.join(dir, f), t); };
  put('ladders/welding/ladder.yaml', `id: welding\nname: Welding\nsize: field\nstatus: draft\ncredential_crosswalk:\n  - credential: ${credential}\n    issuer: ${issuer}\n    rung: 20\n    note: A proposal.\n`);
  put('ladders/welding/rungs/020.md', '---\nrung: 20\ntitle: First beads\n' + rungPage + '---\n');
  put('catalog/institutions.csv', `${CSV_COLUMNS.join(',')}\nscouting-america,Scouting America,,https://www.scouting.org,1910,Irving,Youth organization,,no,\n${institutions}`);
  put(REMOVALS, `${REMOVAL_COLUMNS.join(',')}\n`);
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

// Commits the fixture, so a later edit can be compared with it.
function committed(o) {
  const dir = fixture(o);
  const git = (...a) => execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@example.org', '-c', 'commit.gpgsign=false', ...a], { cwd: dir, stdio: 'pipe' });
  git('init', '-q'); git('add', '-A'); git('commit', '-qm', 'one');
  const edit = (f, from, to) => { const p = path.join(dir, f); const s = fs.readFileSync(p, 'utf8'); assert.ok(s.includes(from)); fs.writeFileSync(p, s.replace(from, to)); };
  return { dir, edit, errors: () => credentialProblems(dir, { baseRef: 'HEAD' }).errors.join('\n'), add: (answers) => addRecords(dir, { baseRef: 'HEAD', ...answers }) };
}
const INST = 'catalog/institutions.csv';
const LADDER = 'ladders/welding/ladder.yaml';

test('naming an institution that had no record keeps its credentials and links them', () => {
  const t = committed({ registry: ['guild,Guild card,certificate,Guild of Welders,,,listed,,,,'], credential: 'Guild card', issuer: 'Guild of Welders' });
  fs.appendFileSync(path.join(t.dir, INST), 'guild-of-welders,Guild of Welders,,https://example.org,—,—,—,,no,\n');
  const [c] = buildCredentials(t.dir).credentials;
  assert.deepEqual([c.placements.length, c.institution_ids], [1, ['guild-of-welders']]);
  assert.equal(t.errors(), '');
  assert.deepEqual(newRecords(t.dir), []);
});

test('an institution change that does break a match fails the check, and --add asks instead of making a second ID', () => {
  // The record and the ladder word the issuer differently, and only the ladder's words name the new institution.
  const t = committed({ registry: ['guild,Guild card,certificate,A welding guild,,,listed,,,,'], credential: 'Guild card', issuer: 'Guild of Welders' });
  assert.equal(t.errors(), '');
  fs.appendFileSync(path.join(t.dir, INST), 'guild-of-welders,Guild of Welders,,https://example.org,—,—,—,,no,\n');
  assert.match(t.errors(), /guild lost welding 20: the ladder still lists "Guild card"/);
  const before = fs.readFileSync(path.join(t.dir, REGISTRY), 'utf8');
  const r = t.add();
  assert.deepEqual(r.asked.map((a) => a.close), [['guild']]);
  assert.equal(fs.readFileSync(path.join(t.dir, REGISTRY), 'utf8'), before, 'nothing was written');
  assert.equal(t.add({ same: { [r.asked[0].row.id]: 'guild' } }).filed.length, 1);
  assert.equal(t.errors(), '');
});

test('a reworded credential fails the check until it is filed under its record or given its own ID', () => {
  for (const words of ['Welding badge for Scouts', 'Metal joining award']) {
    const t = committed({ registry: [WELD] });
    t.edit(LADDER, 'Welding merit badge', words);
    assert.match(t.errors(), /weld was listed at welding 20, where .* no ID/, words);
    const [a] = t.add().asked;
    assert.deepEqual(a.close, ['weld'], words);
    assert.match(t.add({ same: { [a.row.id]: 'nobody' } }).errors.join(), /not a current record/);
    t.add({ same: { [a.row.id]: 'weld' } });
    assert.equal(t.errors(), '');
    assert.equal(buildCredentials(t.dir).credentials.length, 1, 'still one record');
  }
  const t = committed({ registry: [WELD] });
  t.edit(LADDER, 'Welding merit badge', 'Metal joining award');
  t.add({ fresh: [t.add().asked[0].row.id] });
  assert.match(t.errors(), /weld is on no ladder now/, 'a new ID does not excuse the old record');
});

test('rewording only ladder.yaml is caught even while the rung page keeps the old words', () => {
  const t = committed({ registry: [WELD], rungPage: 'credentials:\n  - credential: Welding merit badge\n    issuer: Scouting America\n' });
  t.edit(LADDER, 'Welding merit badge', 'Metal joining award');
  assert.equal(buildCredentials(t.dir).credentials[0].placements.length, 1, 'the rung page still places it');
  assert.match(t.errors(), /weld was listed at welding 20/);
  assert.deepEqual(t.add().asked[0].close, ['weld']);
});

test('a credential may leave its last ladder only on purpose', () => {
  const t = committed({ registry: [WELD] });
  t.edit(LADDER, /credential_crosswalk[\s\S]*/.exec(fs.readFileSync(path.join(t.dir, LADDER), 'utf8'))[0], '');
  assert.match(t.errors(), /weld is on no ladder now \(it was on welding\)/);
  fs.appendFileSync(path.join(t.dir, REMOVALS), 'weld,2027-01-02,It did not fit the rung\n');
  assert.equal(t.errors(), '');
  const w = committed({ registry: [WELD] });
  w.edit(LADDER, /credential_crosswalk[\s\S]*/.exec(fs.readFileSync(path.join(w.dir, LADDER), 'utf8'))[0], '');
  w.edit(REGISTRY, ',listed,', ',withdrawn,');
  assert.equal(w.errors(), '');
});

test('institution IDs: never removed, and a merged one hands its credentials over', () => {
  const t = committed({ registry: [WELD], institutions: 'scouts-of-america,Scouts of America,Old Scouts,https://example.org,—,—,—,,no,\n' });
  const row = fs.readFileSync(path.join(t.dir, INST), 'utf8').split('\n')[2];
  t.edit(INST, `${row}\n`, '');
  assert.match(t.errors(), /scouts-of-america was removed/);
  const m = committed({ registry: [WELD], institutions: 'scouts-of-america,Scouts of America,Old Scouts,https://example.org,—,—,—,,no,\n' });
  m.edit(INST, 'Youth organization,,no,', 'Youth organization,,no,scouts-of-america');
  assert.equal(m.errors(), '');
  const b = buildCredentials(m.dir);
  assert.deepEqual([b.credentials[0].institution_ids, b.credentials[0].placements.length], [['scouts-of-america'], 1]);
  assert.deepEqual(b.institutions.map((i) => [i.id, i.replaced_by, i.credentials]), [['scouting-america', 'scouts-of-america', 0], ['scouts-of-america', null, 1]]);
  m.edit(INST, 'scouts-of-america\n', 'nobody\n');
  assert.match(m.errors(), /replaced_by "nobody" is not in the file/);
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
