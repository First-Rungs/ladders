// npm test: the First Rungs app's protocol code (site/app/protocol.js) reads and verifies the published
// examples, signs what Node verifies, enforces the parent ceiling (rung 30) on real ladders, verifies
// returned records the way MENTOR-CHECKS.md section 6 says, and merges learner records by ID.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';
import matter from 'gray-matter';
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';
import * as P from '../site/app/protocol.js';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const load = (rel) => JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8'));
const ajv = new Ajv2020({ allErrors: true, strict: false });
addFormats(ajv);
for (const s of ['mentor-check-request', 'mentor-check-record', 'parent-check', 'learner-record']) ajv.addSchema(load(`schema/${s}.schema.json`), `${s}.schema.json`);
const valid = (s, d) => { const v = ajv.getSchema(`${s}.schema.json`); assert.ok(v(d), JSON.stringify(v.errors)); };

// A ladder in the feed's shape, read from source (the feed is built after tests in CI).
const ladderOf = (id) => {
  const ladder = YAML.parse(fs.readFileSync(path.join(ROOT, 'ladders', id, 'ladder.yaml'), 'utf8'));
  const dir = path.join(ROOT, 'ladders', id, 'rungs');
  const rungs = fs.readdirSync(dir).map((f) => matter(fs.readFileSync(path.join(dir, f), 'utf8')).data);
  return { ladder, rungs };
};
const LADDERS = { 'public-speaking': ladderOf('public-speaking') };
const entry = (l) => ({ id: l.ladder.id, version: l.ladder.version, content_hash: 'sha256:' + '0'.repeat(64) });
const firstCanDo = (l, pred) => l.rungs.filter(pred).flatMap((r) => r.can_dos || []).find((c) => !P.isGated(l, c.id));

test('reads the published learner record example and keeps everything in it', async () => {
  const { child, problems } = await P.readLearnerRecord(load('docs/examples/learner-record.example.json'), { ladders: LADDERS });
  assert.deepEqual(problems, []);
  assert.equal(child.parent_checks.length, 1);
  assert.equal(child.mentor_records.length, 1);
});

test('a changed learner record is reported, and a changed check inside it is left out', async () => {
  const doc = load('docs/examples/learner-record.example.json');
  doc.parent_checks[0].results[2].result = 'yes';
  const { child, problems } = await P.readLearnerRecord(doc, { ladders: LADDERS });
  assert.equal(child.parent_checks.length, 0);
  assert.ok(problems.length >= 2);
});

test('the parent ceiling: field rungs up to 30; skill ladders by counts_toward', () => {
  const ps = ladderOf('public-speaking');
  assert.equal(P.parentMayCheckRung(ps, ps.rungs.find((r) => r.rung === 30)), true);
  assert.equal(P.parentMayCheckRung(ps, ps.rungs.find((r) => r.rung === 40)), false);
  const skill = ladderOf('3d-printing'); // counts toward 3d-fabrication 20
  assert.equal(P.parentMayCheckRung(skill, skill.rungs[0]), true);
  const high = { ...skill, ladder: { ...skill.ladder, counts_toward: [{ ladder: '3d-fabrication', rung: 40 }] } };
  assert.equal(P.parentMayCheckRung(high, skill.rungs[0]), false);
});

test('signs parent checks that match the schema, and refuses them above the ceiling', async () => {
  const family = await P.newKeys();
  const ps = ladderOf('public-speaking');
  const learner = { learner_id: P.uuid(), nickname: 'Wren' };
  const low = firstCanDo(ps, (r) => r.rung <= 30);
  const pc = await P.makeParentCheck({ family, learner, ladderEntry: entry(ps), ladder: ps, results: [{ can_do_id: low.id, result: 'yes' }] });
  valid('parent-check', pc);
  assert.deepEqual(await P.verifyParentCheck(pc, learner.learner_id, ps), []);
  assert.deepEqual(await P.verifyParentCheck(pc, P.uuid(), ps), ['made for another child']);
  const high = firstCanDo(ps, (r) => r.rung > 30);
  await assert.rejects(P.makeParentCheck({ family, learner, ladderEntry: entry(ps), ladder: ps, results: [{ can_do_id: high.id, result: 'yes' }] }));
});

test('a request goes out and a record comes back by link, and the parent app verifies it', async () => {
  const family = await P.newKeys();
  const mk = await P.newKeys();
  const mentor = { display_name: 'Ms. Okafor', ...mk };
  const ps = ladderOf('public-speaking');
  const learner = { learner_id: P.uuid(), nickname: 'Wren' };
  const ids = ps.rungs.find((r) => r.rung === 40).can_dos.map((c) => c.id).slice(0, 2);
  const request = await P.makeRequest({ family, learner, ladderEntry: entry(ps), canDoIds: ids, link: 'https://firstrungs.org/app/' });
  valid('mentor-check-request', request);
  const back = P.unpackRequest(P.packRequest(request));
  assert.equal(await P.checkRequest(back), null);
  const record = await P.makeRecord({ mentor, request: back, results: [{ can_do_id: ids[0], result: 'yes', note: 'Steady and clear.' }, { can_do_id: ids[1], result: 'not-yet' }] });
  valid('mentor-check-record', record);
  assert.ok(await P.verifySig(record, mk.jwk, 'card_proof'));
  const got = await P.unpackRecord(await P.packRecord(record));
  const requests = [{ status: 'open', request }];
  const v = await P.verifyRecord(got, requests, { ladder: ps });
  assert.deepEqual(v.problems, []);
  assert.equal((await P.verifyRecord(got, [{ status: 'answered', request }], { ladder: ps })).ok, false);
  assert.equal((await P.verifyRecord(got, requests, { ladder: ps, revokedKeys: [mk.jwk] })).ok, false);
  const tampered = { ...got, kid_nickname: 'Other' };
  assert.equal((await P.verifyRecord(tampered, requests, { ladder: ps })).ok, false);
  const child = { learner, parent_checks: [], requests: [{ status: 'answered', request }], mentor_records: [got], mentors: [{ display_name: mentor.display_name, public_key: mk.jwk, status: 'trusted', first_seen_at: P.now() }], cards: [] };
  const exported = await P.exportLearnerRecord(child, family);
  valid('learner-record', exported);
  const read = await P.readLearnerRecord(exported, { ladders: { 'public-speaking': ps } });
  assert.deepEqual(read.problems, []);
  const prog = P.progress(read.child, ps);
  assert.deepEqual(prog.state[ids[0]].mentors, ['Ms. Okafor']);
});

test('a tampered request is refused on the mentor side', async () => {
  const family = await P.newKeys();
  const ps = ladderOf('public-speaking');
  const request = await P.makeRequest({ family, learner: { learner_id: P.uuid(), nickname: 'Wren' }, ladderEntry: entry(ps), canDoIds: [ps.rungs[2].can_dos[0].id], link: 'https://firstrungs.org/app/' });
  assert.match(await P.checkRequest({ ...request, kid_nickname: 'Other' }), /changed/);
  assert.match(await P.checkRequest(request, P.plusDays(request.created_at, 15)), /expired/);
});

test('mentor fields include skill ladders that count toward them', () => {
  const skill = ladderOf('3d-printing');
  assert.equal(P.inMentorFields(skill, ['3d-fabrication']), true);
  assert.equal(P.inMentorFields(skill, ['public-speaking']), false);
});

test('merging keeps every check once and revocation wins', () => {
  const base = { learner: { learner_id: 'a', nickname: 'Wren' }, parent_checks: [{ check_id: '1' }], requests: [], mentor_records: [], mentors: [{ display_name: 'M', public_key: { x: 'k' }, status: 'trusted', first_seen_at: '2026-12-01T00:00:00Z' }], cards: [] };
  const other = { ...base, parent_checks: [{ check_id: '1' }, { check_id: '2' }], mentors: [{ display_name: 'M', public_key: { x: 'k' }, status: 'revoked', first_seen_at: '2026-12-02T00:00:00Z' }] };
  const m = P.mergeLearner(base, other);
  assert.equal(m.parent_checks.length, 2);
  assert.equal(m.mentors[0].status, 'revoked');
  assert.throws(() => P.mergeLearner(base, { ...other, learner: { learner_id: 'b', nickname: 'Wren' } }));
});

test('records and requests of the wrong shape are refused before anything uses them', async () => {
  const rec = load('docs/examples/learner-record.example.json').mentor_records[0];
  assert.equal(P.validRecord(rec), true);
  assert.equal(P.validRecord({ ...rec, results: { length: '<img src=x onerror=alert(1)>' } }), false);
  assert.equal(P.validRecord({ ...rec, mentor: { display_name: '<b>x</b>'.repeat(20), public_key: rec.mentor.public_key } }), false);
  assert.equal(P.validRecord({ ...rec, results: [rec.results[0], rec.results[0]] }), false);
  const req = load('docs/examples/learner-record.example.json').requests[0].request;
  assert.equal(P.validRequest(req), true);
  assert.equal(P.validRequest({ ...req, return: { methods: ['link'], link: 'javascript:alert(1)' } }), false);
  assert.equal(P.validRequest({ ...req, return: { methods: ['link'], link: 'https://evil.example/?x=1' } }), false);
  assert.equal(P.validRequest({ ...req, expires_at: P.plusDays(req.created_at, 31) }), false);
  const v = await P.verifyRecord({ ...rec, results: 'x' }, [{ status: 'open', request: req }]);
  assert.equal(v.ok, false);
});

test('without its ladder, a record is not accepted (Safety Gates must be checked)', async () => {
  const doc = load('docs/examples/learner-record.example.json');
  const v = await P.verifyRecord(doc.mentor_records[0], doc.requests, { imported: true });
  assert.equal(v.ok, false);
  const { child } = await P.readLearnerRecord(doc, { ladders: {} });
  assert.equal(child.parent_checks.length, 0);
  assert.equal(child.mentor_records.length, 0);
});

test('a changed card signature is caught', async () => {
  const family = await P.newKeys(), mk = await P.newKeys();
  const ps = LADDERS['public-speaking'];
  const ids = ps.rungs.find((r) => r.rung === 40).can_dos.map((c) => c.id).slice(0, 1);
  const request = await P.makeRequest({ family, learner: { learner_id: P.uuid(), nickname: 'Wren' }, ladderEntry: entry(ps), canDoIds: ids, link: 'https://firstrungs.org/app/' });
  const rec = await P.makeRecord({ mentor: { display_name: 'M', ...mk }, request, results: [{ can_do_id: ids[0], result: 'yes', note: 'Good.' }] });
  const other = await P.makeRecord({ mentor: { display_name: 'M', ...mk }, request, results: [{ can_do_id: ids[0], result: 'not-yet', note: 'Not yet.' }] });
  const forged = { ...rec, card_proof: other.card_proof };
  assert.equal((await P.verifyRecord(forged, [{ status: 'open', request }], { ladder: ps })).ok, false);
});

test('an imported file cannot bring in parent checks above the ceiling or extra details about the child', async () => {
  const family = await P.newKeys();
  const ps = LADDERS['public-speaking'];
  const learner = { learner_id: P.uuid(), nickname: 'Wren' };
  const high = ps.rungs.find((r) => r.rung === 40).can_dos[0].id;
  const forged = await P.sign({ protocol: 'first-rungs-parent-check/0.1', type: 'parent-check', check_id: P.uuid(), learner_id: learner.learner_id, nickname: 'Wren', issuer_app: { ...P.APP, public_key: family.jwk }, ladder: entry(ps), results: [{ can_do_id: high, result: 'yes', checked_at: P.now() }], evidence_level: 'parent-attested', created_at: P.now() }, family.privateKey);
  const doc = await P.sign({ protocol: 'first-rungs-learner-record/0.1', type: 'learner-record', learner: { ...learner, birthdate: '2015-01-01' }, holder: { ...P.APP, public_key: family.jwk }, parent_checks: [forged], requests: [], mentor_records: [], mentors: [{ display_name: 7 }], cards: [], exported_at: P.now() }, family.privateKey);
  const { child, problems } = await P.readLearnerRecord(doc, { ladders: { 'public-speaking': ps } });
  assert.equal(child.parent_checks.length, 0);
  assert.deepEqual(Object.keys(child.learner).sort(), ['learner_id', 'nickname']);
  assert.equal(child.mentors.length, 0);
  assert.ok(problems.length >= 1);
});

test('Safety Gate tiers: a note is not gated; tier gate or a "Safety Gate." why is high-risk; untagged gates are standard', () => {
  const L = { ladder: { id: 'x', size: 'field' }, rungs: [{ rung: 10, can_dos: [{ id: 'a' }, { id: 'b' }, { id: 'c' }, { id: 'd' }, { id: 'e' }], safety: [
    { can_do: 'a', why: 'An adult sets up the tablet.' },
    { can_do: 'b', why: 'Water.', tier: 'gate' },
    { can_do: 'c', why: 'Safety Gate. First time on the printer.' },
    { can_do: 'd', why: 'Keep the volume low.', tier: 'note' },
  ] }] };
  assert.deepEqual(['a', 'b', 'c', 'd', 'e'].map((id) => P.isGated(L, id)), [true, true, true, false, false]);
  assert.deepEqual(['a', 'b', 'c', 'd', 'e'].map((id) => P.isHighRisk(L, id)), [false, true, true, false, false]);
  assert.equal(P.noteOf(L, 'd'), 'Keep the volume low.');
  assert.equal(P.gateWhy(L, 'd'), null);
  assert.ok(P.gateStatement('x'.repeat(400)).length <= 280);
});
