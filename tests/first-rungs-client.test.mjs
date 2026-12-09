// npm test: the client library for app makers (clients/js/first-rungs.mjs) and the runnable family app example
// (docs/examples/family-os-quickstart.mjs) against a local feed built from the ladder files, never the network.
// When site/dist has been built, getLadder is also checked against the real built feed. Apache-2.0.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';
import YAML from 'yaml';
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';
import * as fr from '../clients/js/first-rungs.mjs';
import { main as quickstart } from '../docs/examples/family-os-quickstart.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const load = (rel) => JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8'));
const clone = (o) => JSON.parse(JSON.stringify(o));
const ajv = new Ajv2020({ allErrors: true, strict: false });
addFormats(ajv);
for (const s of ['mentor-check-request', 'mentor-check-record', 'parent-check', 'learner-record']) ajv.addSchema(load(`schema/${s}.schema.json`), `${s}.schema.json`);
const schemaCheck = ajv.getSchema('parent-check.schema.json');
const schemaRecord = ajv.getSchema('learner-record.schema.json');

// ---------- a local feed in the shape site/build.mjs publishes (docs/FEED.md) ----------
const BASE = 'https://feed.test';
const feedDoc = (id) => {
  const dir = path.join(ROOT, 'ladders', id);
  const ladder = YAML.parse(fs.readFileSync(path.join(dir, 'ladder.yaml'), 'utf8'));
  const rungs = fs.readdirSync(path.join(dir, 'rungs')).sort().map((f) => {
    const { data } = matter(fs.readFileSync(path.join(dir, 'rungs', f), 'utf8'));
    const key = ladder.size === 'skill' ? data.slug : String(data.rung);
    return { ...data, can_dos: data.can_dos || [], key, page_url: `https://firstrungs.org/ladders/${id}/${key}/`, sections: {} };
  });
  return { feed_version: 1, ladder, icon_url: `https://firstrungs.org/icons/${id}.svg`, page_url: `https://firstrungs.org/ladders/${id}/`, rungs, rescale_map: null, changelog: '' };
};
const hashOf = (text) => `sha256:${crypto.createHash('sha256').update(text).digest('hex')}`;
function makeFeed(docs) {
  const files = new Map();
  const ladders = docs.map((doc) => {
    const text = JSON.stringify(doc, null, 2);
    files.set(`/feed/v1/ladders/${doc.ladder.id}.json`, text);
    const l = doc.ladder;
    return { id: l.id, name: l.name, size: l.size, kind: l.kind, status: l.status, version: l.version, family: 'Test', can_do_count: doc.rungs.reduce((n, r) => n + r.can_dos.length, 0), icon_url: doc.icon_url, page_url: doc.page_url, json_url: `https://firstrungs.org/feed/v1/ladders/${l.id}.json`, content_hash: hashOf(text) };
  });
  files.set('/feed/v1/index.json', JSON.stringify({ feed_version: 1, generated_at: '2026-12-09T00:00:00Z', docs: '', license: '', ladders }, null, 2));
  const calls = [];
  const fetch = async (url) => {
    calls.push(url);
    const p = new URL(url).pathname;
    return files.has(p) ? new Response(files.get(p), { status: 200 }) : new Response('not found', { status: 404 });
  };
  return { fetch, files, calls, base: BASE };
}
const speaking = feedDoc('public-speaking');
const chess = feedDoc('chess');
const skiing = feedDoc('skiing');

const opts = (feed) => ({ base: feed.base, fetch: feed.fetch });
const newApp = async () => ({ id: 'org.example.family-app', name: 'Example Family App', keys: await fr.newAppKeys() });

test('fetchIndex and getLadder read the feed; getLadder works out the same content_hash as the index', async () => {
  const feed = makeFeed([speaking, chess]);
  const index = await fr.fetchIndex(opts(feed));
  assert.deepEqual(index.ladders.map((l) => l.id), ['public-speaking', 'chess']);
  const l = await fr.getLadder('public-speaking', opts(feed));
  assert.equal(l.content_hash, index.ladders[0].content_hash);
  assert.deepEqual(fr.ladderRef(l), { id: 'public-speaking', version: speaking.ladder.version, content_hash: index.ladders[0].content_hash });
  await assert.rejects(fr.getLadder('../index', opts(feed)), /Not a ladder id/);
  await assert.rejects(fr.getLadder('not-a-ladder', opts(feed)), /HTTP 404/);
});

test('syncLadders adds, skips unchanged, fetches only changed ladders and marks withdrawn ones', async () => {
  const store = fr.memoryStore();
  let feed = makeFeed([speaking, chess]);
  const first = await fr.syncLadders(store, opts(feed));
  assert.deepEqual(first.added.map((a) => a.id), ['public-speaking', 'chess']);
  assert.equal((await fr.storedLadder(store, 'chess')).ladder.id, 'chess');

  feed = makeFeed([speaking, chess]);
  const again = await fr.syncLadders(store, opts(feed));
  assert.deepEqual(again.unchanged, ['public-speaking', 'chess']);
  assert.equal(feed.calls.length, 1, 'only index.json is fetched when nothing changed');

  const minor = clone(speaking); minor.ladder.version = '1.1.0'; minor.rungs[1].can_dos[0].text += ' Again.';
  feed = makeFeed([minor]);
  const third = await fr.syncLadders(store, opts(feed));
  assert.deepEqual(third.changed.map((c) => [c.id, c.from, c.to, c.change]), [['public-speaking', speaking.ladder.version, '1.1.0', 'minor']]);
  assert.deepEqual(third.withdrawn, [{ id: 'chess', version: chess.ladder.version }]);
  assert.ok(await fr.storedLadder(store, 'chess'), 'a withdrawn ladder keeps its stored copy, so credit stays on record');
  assert.equal((await fr.syncLadders(store, opts(feed))).withdrawn.length, 0, 'withdrawn is reported once');
  assert.equal(fr.changeKind('1.4.2', '2.0.0'), 'major');
  assert.equal(fr.changeKind('1.4.2', '1.4.3'), 'patch');
  assert.equal(fr.changeKind('1.4.2', '1.4.2'), 'content');
});

test('syncLadders with ids touches only those ladders, and never stores a file whose hash does not match the index', async () => {
  const store = fr.memoryStore();
  const feed = makeFeed([speaking, chess, skiing]);
  const r = await fr.syncLadders(store, { ids: ['chess'], ...opts(feed) });
  assert.deepEqual(r.added.map((a) => a.id), ['chess']);
  assert.equal(await fr.storedLadder(store, 'public-speaking'), undefined);
  feed.files.set('/feed/v1/ladders/skiing.json', feed.files.get('/feed/v1/ladders/skiing.json').replace('Skiing', 'Skiing!'));
  const bad = await fr.syncLadders(store, { ids: ['skiing'], ...opts(feed) });
  assert.equal(bad.errors.length, 1);
  assert.match(bad.errors[0].reason, /content_hash/);
  assert.equal(await fr.storedLadder(store, 'skiing'), undefined);
});

test('canDos lists every can-do in climbing order with rung, gate and the parent ceiling', async () => {
  const feed = makeFeed([speaking, skiing]);
  const l = await fr.getLadder('public-speaking', opts(feed));
  const list = fr.canDos(l);
  assert.equal(list.length, speaking.rungs.reduce((n, r) => n + r.can_dos.length, 0));
  const rungs = [...new Set(list.map((c) => Number(c.rung)))];
  assert.deepEqual(rungs, [...rungs].sort((a, b) => a - b));
  for (const c of list) assert.equal(c.parent_may_check, Number(c.rung) <= fr.PARENT_CEILING, c.id);
  // Skiing is a skill ladder counting toward Skiing (field) rung 40: every can-do needs a mentor.
  const ski = fr.canDos(await fr.getLadder('skiing', opts(feed)));
  assert.ok(ski.length > 0 && ski.every((c) => !c.parent_may_check));
  assert.deepEqual([...new Set(ski.map((c) => c.rung))], skiing.ladder.rungs.map((r) => r.slug));
});

test('newLearnerRecord holds a random learner_id and a nickname, nothing else', () => {
  const a = fr.newLearnerRecord({ nickname: '  Wren ' });
  const b = fr.newLearnerRecord({ nickname: 'Wren' });
  assert.match(a.learner.learner_id, /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
  assert.notEqual(a.learner.learner_id, b.learner.learner_id);
  assert.deepEqual(Object.keys(a.learner), ['learner_id', 'nickname']);
  assert.equal(a.learner.nickname, 'Wren');
  assert.throws(() => fr.newLearnerRecord({ nickname: '' }), /1 to 24/);
  assert.throws(() => fr.newLearnerRecord({ nickname: 'x'.repeat(25) }), /1 to 24/);
  assert.equal(fr.validate(a, { draft: true }).ok, true);
  assert.equal(fr.validate(a).ok, false, 'a full record needs holder, exported_at and proof');
});

test('addParentCheck signs a schema-valid parent check and enforces the parent ceiling', async () => {
  const feed = makeFeed([speaking, skiing]);
  const l = await fr.getLadder('public-speaking', opts(feed));
  const app = await newApp();
  const rec0 = fr.newLearnerRecord({ nickname: 'Wren' });
  const rec = await fr.addParentCheck(rec0, l, 'public-speaking-10-hands-1', { app });
  assert.equal(rec0.parent_checks.length, 0, 'the record passed in is not changed');
  const pc = rec.parent_checks[0];
  assert.ok(schemaCheck(pc), JSON.stringify(schemaCheck.errors));
  assert.equal(pc.evidence_level, 'parent-attested');
  assert.equal(pc.learner_id, rec.learner.learner_id);
  assert.deepEqual(pc.ladder, fr.ladderRef(l));
  assert.deepEqual(await fr.verifyParentCheck(pc, rec, l), []);

  const above = fr.canDos(l).find((c) => Number(c.rung) > 30);
  await assert.rejects(fr.addParentCheck(rec, l, above.id, { app }), (e) => e.code === 'ABOVE_CEILING');
  const ski = await fr.getLadder('skiing', opts(feed));
  await assert.rejects(fr.addParentCheck(rec, ski, fr.canDos(ski)[0].id, { app }), (e) => e.code === 'ABOVE_CEILING');
  await assert.rejects(fr.addParentCheck(rec, l, 'public-speaking-10-hands-99', { app }), (e) => e.code === 'NOT_ON_LADDER');
  await assert.rejects(fr.addParentCheck(rec, l, 'public-speaking-10-hands-1', {}), (e) => e.code === 'APP');

  const tampered = clone(pc); tampered.results[0].result = 'not-yet';
  assert.match((await fr.verifyParentCheck(tampered, rec, l)).join(), /signature/);
  const other = fr.newLearnerRecord({ nickname: 'Wren' });
  assert.match((await fr.verifyParentCheck(pc, other, l)).join(), /another learner/);
});

test('a gated can-do at or below the ceiling needs an affirmed Safety Gate; a parent note does not', async () => {
  const gated = clone(speaking);
  const r10 = gated.rungs.find((r) => r.key === '10');
  r10.safety = [{ can_do: 'public-speaking-10-hands-1', why: 'Test gate.' }, { can_do: 'public-speaking-10-hands-2', why: 'Test note.', tier: 'note' }];
  const feed = makeFeed([gated]);
  const l = await fr.getLadder('public-speaking', opts(feed));
  const app = await newApp();
  const rec = fr.newLearnerRecord({ nickname: 'Wren' });
  await assert.rejects(fr.addParentCheck(rec, l, 'public-speaking-10-hands-1', { app }), (e) => e.code === 'SAFETY_GATE');
  const ok = await fr.addParentCheck(rec, l, 'public-speaking-10-hands-1', { app, safetyGate: { affirmed: true, statement: fr.gateStatement('Test gate.') } });
  assert.equal(ok.parent_checks[0].results[0].safety_gate.affirmed, true);
  assert.ok(schemaCheck(ok.parent_checks[0]));
  const noted = await fr.addParentCheck(rec, l, 'public-speaking-10-hands-2', { app });
  assert.equal(noted.parent_checks[0].results[0].safety_gate, undefined);
  const c = fr.canDos(l).find((x) => x.id === 'public-speaking-10-hands-2');
  assert.equal(c.gated, false); assert.equal(c.note, 'Test note.');
  // A check made before the gate was added still fails against the current ladder.
  const before = await fr.addParentCheck(rec, await fr.getLadder('public-speaking', opts(makeFeed([speaking]))), 'public-speaking-10-hands-1', { app });
  assert.match((await fr.verifyParentCheck(before.parent_checks[0], before, l)).join(), /Safety Gate/);
});

test('exportRecord signs a file that passes the learner record schema; validate agrees with the schema', async () => {
  const feed = makeFeed([speaking]);
  const l = await fr.getLadder('public-speaking', opts(feed));
  const app = await newApp();
  let rec = fr.newLearnerRecord({ nickname: 'Wren' });
  rec = await fr.addParentCheck(rec, l, 'public-speaking-10-hands-1', { app });
  rec = await fr.addParentCheck(rec, l, 'public-speaking-20-heart-1', { app, result: 'not-yet' });
  const file = await fr.exportRecord(rec, app);
  assert.ok(schemaRecord(file), JSON.stringify(schemaRecord.errors));
  assert.deepEqual(fr.validate(file), { ok: true, errors: [] });
  assert.equal(await fr.verifyExport(file), true);
  assert.match(fr.recordFileName(file), /^learner-[0-9a-f]{8}\.firstrungs\.json$/);
  const changed = clone(file); changed.learner.nickname = 'Robin';
  assert.equal(await fr.verifyExport(changed), false);

  const example = load('docs/examples/learner-record.example.json');
  assert.equal(fr.validate(example).ok, true, fr.validate(example).errors.join('\n'));
  const broken = [
    (r) => { r.learner.birthdate = '2015-01-01'; },
    (r) => { r.learner.nickname = 'x'.repeat(25); },
    (r) => { r.learner.learner_id = 'wren'; },
    (r) => { r.protocol = 'first-rungs-learner-record/9'; },
    (r) => { r.parent_checks[0].evidence_level = 'mentor-attested'; },
    (r) => { r.parent_checks[0].results = []; },
    (r) => { r.parent_checks[0].results[0].result = 'maybe'; },
    (r) => { r.parent_checks[0].results[0].can_do_id = 'public-speaking-10'; },
    (r) => { r.mentors.push({ display_name: 'A', public_key: { kty: 'OKP', crv: 'Ed25519', x: 'short' }, status: 'trusted', first_seen_at: '2026-12-01T00:00:00Z' }); },
    (r) => { r.cards.push({ card_id: 'x', created_at: 'now', expires_at: 'later' }); },
    (r) => { delete r.proof; },
    (r) => { r.school = 'Anywhere'; },
  ];
  for (const breakIt of broken) {
    const r = clone(example); breakIt(r);
    assert.equal(schemaRecord(r), false, `schema should refuse: ${breakIt}`);
    assert.equal(fr.validate(r).ok, false, `validate should refuse: ${breakIt}`);
  }
});

test('migrateRecord moves credit through rescale_map on a major version and re-applies the ceiling', async () => {
  const app = await newApp();
  const v1 = clone(speaking); v1.ladder.version = '1.0.1';
  const l1 = await fr.getLadder('public-speaking', opts(makeFeed([v1])));
  let rec = fr.newLearnerRecord({ nickname: 'Wren' });
  for (const id of ['public-speaking-10-hands-1', 'public-speaking-10-head-1', 'public-speaking-20-hands-1']) rec = await fr.addParentCheck(rec, l1, id, { app });
  rec = await fr.addParentCheck(rec, l1, 'public-speaking-20-heart-1', { app, result: 'not-yet' });

  assert.deepEqual(fr.migrateRecord(rec, l1).parent_checked.sort(), ['public-speaking-10-hands-1', 'public-speaking-10-head-1', 'public-speaking-20-hands-1']);

  // 2.0.0: 10-hands-1 split into 10-hands-1 and 10-hands-2; 10-head-1 retired; 20-hands-1 moved up to rung 40.
  const v2 = clone(speaking); v2.ladder.version = '2.0.0';
  v2.rescale_map = [
    { old_id: 'public-speaking-10-hands-1', new_id: 'public-speaking-10-hands-1', wording: 'unchanged' },
    { old_id: 'public-speaking-10-hands-1', new_id: 'public-speaking-10-hands-2', wording: 'reworded (split)' },
    { old_id: 'public-speaking-10-head-1', new_id: 'retired', wording: 'retired' },
    { old_id: 'public-speaking-20-hands-1', new_id: 'public-speaking-40-hands-1', wording: 'unchanged (old rung 20 is new 40)' },
    { old_id: 'public-speaking-20-heart-1', new_id: 'public-speaking-20-heart-1', wording: 'unchanged' },
  ];
  const l2 = await fr.getLadder('public-speaking', opts(makeFeed([v2])));
  const m = fr.migrateRecord(rec, l2);
  assert.deepEqual(m.parent_checked.sort(), ['public-speaking-10-hands-1', 'public-speaking-10-hands-2']);
  assert.deepEqual(m.parent_above_ceiling, ['public-speaking-40-hands-1'], 'parent credit above rung 30 stays on file but does not count');
  assert.deepEqual(m.retired, ['public-speaking-10-head-1']);
  assert.ok(!m.parent_checked.includes('public-speaking-20-heart-1'), 'not-yet is not migrated');
  assert.equal(rec.parent_checks[0].ladder.version, '1.0.1', 'signed checks are never edited');

  // Two majors behind: chain the kept maps; without one, credit is reported unmapped.
  const v3 = clone(speaking); v3.ladder.version = '3.0.0';
  v3.rescale_map = [{ old_id: 'public-speaking-10-hands-2', new_id: 'public-speaking-10-heart-1', wording: 'unchanged' }];
  const l3 = await fr.getLadder('public-speaking', opts(makeFeed([v3])));
  assert.deepEqual(fr.migrateRecord(rec, l3, { maps: { 2: v2.rescale_map } }).parent_checked, ['public-speaking-10-heart-1']);
  assert.ok(fr.migrateRecord(rec, l3).unmapped.includes('public-speaking-10-hands-1'));
});

test('progress counts a rung reached only when every can-do on it is checked, and shows status', async () => {
  const app = await newApp();
  const l = await fr.getLadder('public-speaking', opts(makeFeed([speaking])));
  let rec = fr.newLearnerRecord({ nickname: 'Wren' });
  const r0 = fr.canDos(l).filter((c) => c.rung === '0');
  for (const c of r0.slice(0, -1)) rec = await fr.addParentCheck(rec, l, c.id, { app });
  assert.equal(fr.progress(rec, l).rung_reached, null);
  rec = await fr.addParentCheck(rec, l, r0.at(-1).id, { app });
  const p = fr.progress(rec, l);
  assert.equal(p.rung_reached, '0');
  assert.equal(p.can_dos_checked, r0.length);
  assert.equal(p.status, 'Draft');
});

test('the family app example syncs two ladders, adds a parent check and writes a valid, signed record', async () => {
  const feed = makeFeed([speaking, chess]);
  const lines = [], written = {};
  const r = await quickstart({ ...opts(feed), log: (s) => lines.push(s), write: (n, t) => { written[n] = t; } });
  assert.equal(r.sync.added.length, 2);
  const [name] = Object.keys(written);
  assert.match(name, /\.firstrungs\.json$/);
  const file = JSON.parse(written[name]);
  assert.ok(schemaRecord(file), JSON.stringify(schemaRecord.errors));
  assert.equal(file.parent_checks.length, 1);
  assert.equal(await fr.verifyExport(file), true);
  assert.ok(lines.some((s) => s.includes('(Draft, v')), 'the status is shown');
  assert.ok(lines.some((s) => s.includes(fr.CREDIT)), 'the credit line is shown');
  assert.ok(lines.some((s) => /^Progress: 1 of \d+ can-dos/.test(s)));
});

test('countMeIn is opt-in: it sends only what it is given, and nothing calls it on its own', async () => {
  let sent = null;
  const fetch = async (url, init) => { sent = { url, init }; return new Response('{"ok":true,"counted":true}', { status: 200 }); };
  const r = await fr.countMeIn({ type: 'family-system', base: BASE, fetch });
  assert.deepEqual(r, { ok: true, counted: true });
  assert.equal(sent.url, `${BASE}/api/adopt/`);
  assert.equal(sent.init.method, 'POST');
  assert.equal(sent.init.headers['Content-Type'], 'text/plain');
  assert.deepEqual(JSON.parse(sent.init.body), { type: 'family-system' });
  await fr.countMeIn({ type: 'public-app', name: 'An App', url: 'https://app.example', base: BASE, fetch });
  assert.deepEqual(JSON.parse(sent.init.body), { type: 'public-app', name: 'An App', url: 'https://app.example' });
  await assert.rejects(fr.countMeIn({ type: 'everyone', fetch }), /type is one of/);
  await assert.rejects(fr.countMeIn({ type: 'family-system', name: 'Us', fetch }), /only for a public app/);
  const busy = await fr.countMeIn({ type: 'other', base: BASE, fetch: async () => new Response('{"ok":false,"error":"Too many"}', { status: 429 }) });
  assert.equal(busy.ok, false); assert.equal(busy.status, 429);

  const lib = fs.readFileSync(path.join(ROOT, 'clients/js/first-rungs.mjs'), 'utf8');
  assert.equal(lib.match(/countMeIn\(/g).length, 1, 'the library only defines countMeIn and never calls it');
  assert.ok(!/countMeIn\s*\(/.test(fs.readFileSync(path.join(ROOT, 'docs/examples/family-os-quickstart.mjs'), 'utf8')), 'the example never calls countMeIn');
});

test('the library is served at /clients/first-rungs.mjs with CORS, and has no imports beyond node:crypto for Node 18', () => {
  const build = fs.readFileSync(path.join(ROOT, 'site/build.mjs'), 'utf8');
  assert.match(build, /path\.join\(root, 'clients', 'js', 'first-rungs\.mjs'\), path\.join\(out, 'clients', 'first-rungs\.mjs'\)/);
  const v = load('vercel.json').headers.find((h) => h.source === '/clients/(.*)');
  assert.ok(v.headers.some((h) => h.key === 'Access-Control-Allow-Origin' && h.value === '*'));
  const lib = fs.readFileSync(path.join(ROOT, 'clients/js/first-rungs.mjs'), 'utf8');
  assert.deepEqual([...lib.matchAll(/import\s*\(?\s*['"]([^'"]+)['"]/g)].map((m) => m[1]), ['node:crypto']);
  assert.ok(!/^import /m.test(lib), 'no static imports');
});

const DIST = path.join(ROOT, 'site', 'dist', 'feed', 'v1');
test('getLadder matches the built feed (when site/dist exists)', { skip: !fs.existsSync(path.join(DIST, 'index.json')) && 'site not built' }, async () => {
  const fetch = async (url) => {
    const p = path.join(ROOT, 'site', 'dist', new URL(url).pathname);
    return fs.existsSync(p) ? new Response(fs.readFileSync(p)) : new Response('', { status: 404 });
  };
  const index = await fr.fetchIndex({ base: BASE, fetch });
  for (const e of index.ladders.filter((x) => ['public-speaking', 'reading', 'skiing'].includes(x.id))) {
    const l = await fr.getLadder(e.id, { base: BASE, fetch });
    assert.equal(l.content_hash, e.content_hash, e.id);
    assert.ok(fr.canDos(l).length > 0);
  }
});
