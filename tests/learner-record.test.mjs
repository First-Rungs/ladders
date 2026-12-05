// npm test: the learner record and parent check examples (Draft v0.1) match their schemas, every signature
// verifies, parent checks stay at or below the parent ceiling (rung 30), the mentor record answers its request,
// and the schemas refuse data about the child they should never carry. See docs/LEARNER-RECORD.md.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';
import matter from 'gray-matter';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const load = (rel) => JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8'));

const ajv = new Ajv2020({ allErrors: true, strict: false });
addFormats(ajv);
for (const s of ['mentor-check-request', 'mentor-check-record', 'parent-check', 'learner-record']) ajv.addSchema(load(`schema/${s}.schema.json`), `${s}.schema.json`);
const validCheck = ajv.getSchema('parent-check.schema.json');
const validLearner = ajv.getSchema('learner-record.schema.json');
const validRequest = ajv.getSchema('mentor-check-request.schema.json');

const check = load('docs/examples/parent-check.example.json');
const lr = load('docs/examples/learner-record.example.json');
const clone = (o) => JSON.parse(JSON.stringify(o));

const canon = (v) => Array.isArray(v) ? '[' + v.map(canon).join(',') + ']'
  : v && typeof v === 'object' ? '{' + Object.keys(v).sort().map((k) => JSON.stringify(k) + ':' + canon(v[k])).join(',') + '}'
  : JSON.stringify(v);
const verify = (doc, jwk) => {
  const { proof, ...body } = doc;
  return crypto.verify(null, Buffer.from(canon(body)), crypto.createPublicKey({ key: jwk, format: 'jwk' }), Buffer.from(proof.signature, 'base64url'));
};
const sha = (doc) => 'sha256:' + crypto.createHash('sha256').update(canon(doc)).digest('hex');

// The rung each can-do sits on, read from the ladder source (the feed is built after tests run in CI).
const rungOf = (ladderId, canDoId) => {
  const dir = path.join(ROOT, 'ladders', ladderId, 'rungs');
  for (const f of fs.readdirSync(dir)) {
    const fm = matter(fs.readFileSync(path.join(dir, f), 'utf8')).data;
    if ((fm.can_dos || []).some((c) => c.id === canDoId)) return fm;
  }
  return null;
};

test('parent check example matches its schema and its signature verifies', () => {
  assert.ok(validCheck(check), JSON.stringify(validCheck.errors));
  assert.ok(verify(check, check.issuer_app.public_key));
});

test('learner record example matches its schema and its signature verifies', () => {
  assert.ok(validLearner(lr), JSON.stringify(validLearner.errors));
  assert.ok(verify(lr, lr.holder.public_key));
});

test('the parent check inside the learner record is the published example', () => {
  assert.deepEqual(lr.parent_checks[0], check);
  assert.equal(check.learner_id, lr.learner.learner_id);
  assert.equal(check.nickname, lr.learner.nickname);
});

test('parent checks stay at or below the parent ceiling (rung 30), on real can-dos', () => {
  for (const pc of lr.parent_checks) for (const r of pc.results) {
    const rung = rungOf(pc.ladder.id, r.can_do_id);
    assert.ok(rung, `${r.can_do_id} is not on ${pc.ladder.id}`);
    assert.ok(rung.rung <= 30, `${r.can_do_id} is on rung ${rung.rung}, above the parent ceiling`);
  }
});

test('the mentor record answers its request and covers a rung above the ceiling', () => {
  const { request } = lr.requests[0];
  const rec = lr.mentor_records[0];
  assert.ok(validRequest(request), JSON.stringify(validRequest.errors));
  assert.ok(verify(request, request.issuer_app.public_key));
  assert.ok(verify(rec, rec.mentor.public_key));
  assert.equal(rec.request_hash, sha(request));
  assert.equal(rec.kid_nickname, lr.learner.nickname);
  for (const r of rec.results) {
    assert.ok(request.can_do_ids.includes(r.can_do_id));
    assert.ok(rungOf(rec.ladder.id, r.can_do_id).rung > 30);
  }
  assert.ok(lr.mentors.some((m) => m.public_key.x === rec.mentor.public_key.x));
});

test('a request that offers link must say where the link goes', () => {
  const r = clone(lr.requests[0].request);
  delete r.return.link;
  assert.equal(validRequest(r), false);
});

test('schemas refuse data about the child they should never carry', () => {
  for (const extra of ['birthdate', 'age', 'name', 'school', 'photo', 'location']) {
    const bad = clone(lr); bad.learner[extra] = 'x';
    assert.equal(validLearner(bad), false, `learner.${extra} accepted`);
    const badCheck = clone(check); badCheck[extra] = 'x';
    assert.equal(validCheck(badCheck), false, `parent check ${extra} accepted`);
  }
  const noted = clone(check); noted.results[0].note = 'Did well.';
  assert.equal(validCheck(noted), false, 'parent check note accepted');
  const mentorLevel = clone(check); mentorLevel.evidence_level = 'mentor-attested';
  assert.equal(validCheck(mentorLevel), false, 'parent check claimed mentor-attested');
  const long = clone(lr); long.learner.nickname = 'x'.repeat(25);
  assert.equal(validLearner(long), false);
});

test('a changed parent check no longer verifies', () => {
  const t = clone(check); t.results[2].result = 'yes';
  assert.equal(verify(t, t.issuer_app.public_key), false);
});
