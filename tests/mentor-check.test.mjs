// npm test: the Mentor Check examples (Draft v0.1) match their schemas, their signatures verify,
// the record is bound to the request, and the schemas refuse data about the child they should never carry.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';
import { fileURLToPath } from 'node:url';
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const load = (rel) => JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8'));

const ajv = new Ajv2020({ allErrors: true, strict: false });
addFormats(ajv);
ajv.addSchema(load('schema/mentor-check-request.schema.json'), 'mentor-check-request.schema.json');
ajv.addSchema(load('schema/mentor-check-record.schema.json'), 'mentor-check-record.schema.json');
const validRequest = ajv.getSchema('mentor-check-request.schema.json');
const validRecord = ajv.getSchema('mentor-check-record.schema.json');

const request = load('docs/examples/mentor-check-request.example.json');
const record = load('docs/examples/mentor-check-record.example.json');

// Canonical JSON as the spec defines it: object keys sorted, no whitespace.
const canon = (v) => Array.isArray(v) ? '[' + v.map(canon).join(',') + ']'
  : v && typeof v === 'object' ? '{' + Object.keys(v).sort().map((k) => JSON.stringify(k) + ':' + canon(v[k])).join(',') + '}'
  : JSON.stringify(v);
const verify = (doc, jwk) => {
  const { proof, ...body } = doc;
  const key = crypto.createPublicKey({ key: jwk, format: 'jwk' });
  return crypto.verify(null, Buffer.from(canon(body)), key, Buffer.from(proof.signature, 'base64url'));
};
const clone = (o) => JSON.parse(JSON.stringify(o));

test('example request matches its schema', () => {
  assert.ok(validRequest(request), JSON.stringify(validRequest.errors));
});

test('example record matches its schema', () => {
  assert.ok(validRecord(record), JSON.stringify(validRecord.errors));
});

test('signatures verify, and fail when content changes', () => {
  assert.ok(verify(request, request.issuer_app.public_key));
  assert.ok(verify(record, record.mentor.public_key));
  const tampered = clone(record);
  tampered.results[1].result = 'yes';
  assert.equal(verify(tampered, record.mentor.public_key), false);
});

test('example record carries a card_proof over its notes-free card form, and no future dates', () => {
  const { proof, card_proof, ...body } = record;
  assert.ok(card_proof, 'the record has a note, so it carries card_proof');
  const form = { ...body, results: body.results.map(({ note, ...r }) => r) };
  assert.ok(verify({ ...form, proof: card_proof }, record.mentor.public_key), 'card_proof verifies over the card form');
  assert.equal(verify({ ...form, proof }, record.mentor.public_key), false, 'proof covers the full record, not the card form');
  const changed = clone(form); changed.results[0].result = 'not-yet';
  assert.equal(verify({ ...changed, proof: card_proof }, record.mentor.public_key), false);
  const clock = Date.parse('2026-12-04T17:00:00Z');
  for (const d of JSON.stringify([request, record]).match(/\d{4}-\d{2}-\d{2}T[\d:]+Z/g).filter((x) => x !== request.expires_at)) {
    assert.ok(Date.parse(d) <= clock, `future date ${d}`);
  }
});

test('record is bound to its request', () => {
  assert.equal(record.request_hash, 'sha256:' + crypto.createHash('sha256').update(canon(request)).digest('hex'));
  assert.equal(record.request_id, request.request_id);
  assert.deepEqual(record.ladder, request.ladder);
  const asked = new Set(request.can_do_ids);
  for (const r of record.results) assert.ok(asked.has(r.can_do_id), `${r.can_do_id} was not requested`);
});

test('example can-do IDs exist on the named ladder', () => {
  const dir = path.join(ROOT, 'ladders', request.ladder.id, 'rungs');
  const text = fs.readdirSync(dir).map((f) => fs.readFileSync(path.join(dir, f), 'utf8')).join('\n');
  for (const id of request.can_do_ids) assert.match(text, new RegExp(`id: ${id}\\b`));
});

test('schemas refuse data about the child and other evidence levels', () => {
  const r1 = clone(request); r1.kid_birthdate = '2015-01-01';
  assert.equal(validRequest(r1), false);
  const r2 = clone(request); r2.kid_nickname = 'A'.repeat(25);
  assert.equal(validRequest(r2), false);
  const r3 = clone(request); r3.return = { methods: ['https'] };
  assert.equal(validRequest(r3), false, 'https return needs a url');
  const c1 = clone(record); c1.evidence_level = 'credentialed';
  assert.equal(validRecord(c1), false);
  const c2 = clone(record); c2.results[0].photo_url = 'https://example.org/p.jpg';
  assert.equal(validRecord(c2), false);
  const c3 = clone(record); c3.results[0].safety_gate = { affirmed: false, statement: 'x' };
  assert.equal(validRecord(c3), false);
});

test('every object in both schemas forbids extra fields', () => {
  const open = [];
  const walk = (node, at) => {
    if (Array.isArray(node)) return node.forEach((n, i) => walk(n, `${at}/${i}`));
    if (!node || typeof node !== 'object') return;
    if ((node.type === 'object' || node.properties) && node.additionalProperties !== false && !node.$ref) open.push(at);
    for (const [k, v] of Object.entries(node)) if (k !== 'if' && k !== 'then') walk(v, `${at}/${k}`);
  };
  walk(load('schema/mentor-check-request.schema.json'), 'request');
  walk(load('schema/mentor-check-record.schema.json'), 'record');
  assert.deepEqual(open, [], `objects that allow extra fields: ${open.join(', ')}`);
  for (const [doc, valid, ptr] of [[request, validRequest, ['issuer_app']], [request, validRequest, ['ladder']], [record, validRecord, ['mentor']], [record, validRecord, ['mentor', 'public_key']]]) {
    const c = clone(doc); ptr.reduce((o, k) => o[k], c).kid_school = 'x';
    assert.equal(valid(c), false, `extra field allowed in ${ptr.join('.')}`);
  }
});

test('return URL cannot carry a query string or fragment', () => {
  for (const url of ['https://family-app.example.org/r?name=Bear', 'https://family-app.example.org/r#kid']) {
    const r = clone(request); r.return.url = url;
    assert.equal(validRequest(r), false, url);
  }
});

// A reference version of the parent app's checks in docs/MENTOR-CHECKS.md section 6 and 8.
const gatedOn = (ladderId) => {
  const dir = path.join(ROOT, 'ladders', ladderId, 'rungs');
  const ids = new Set();
  for (const f of fs.readdirSync(dir)) {
    const fm = YAML.parse(fs.readFileSync(path.join(dir, f), 'utf8').split(/^---$/m)[1] || '') || {};
    // Only Safety Gates (tier "gate", or no tier) are gated; parent notes are not.
    for (const s of fm.safety || []) if ((s.tier || 'gate') === 'gate') ids.add(s.can_do);
  }
  return ids;
};
const sha = (doc) => 'sha256:' + crypto.createHash('sha256').update(canon(doc)).digest('hex');
function checkRecord(rec, issued, { receivedAt = rec.created_at, answered = new Set() } = {}) {
  if (!validRecord(rec)) return 'schema';
  if (!verify(rec, rec.mentor.public_key)) return 'signature';
  const req = issued.find((q) => sha(q) === rec.request_hash);
  if (!req || req.request_id !== rec.request_id) return 'unknown request';
  if (answered.has(req.request_id)) return 'already answered';
  if (rec.issuer_app_id !== req.issuer_app.id || rec.kid_nickname !== req.kid_nickname || JSON.stringify(rec.ladder) !== JSON.stringify(req.ladder)) return 'does not match request';
  if (rec.results.some((r) => !req.can_do_ids.includes(r.can_do_id))) return 'not requested';
  if (rec.created_at < req.created_at || rec.created_at > req.expires_at || receivedAt > req.expires_at) return 'expired';
  const gated = gatedOn(rec.ladder.id);
  if (rec.results.some((r) => gated.has(r.can_do_id) && !(r.safety_gate && r.safety_gate.affirmed === true))) return 'safety gate';
  return 'ok';
}
const keys = () => {
  const { publicKey, privateKey } = crypto.generateKeyPairSync('ed25519');
  const { kty, crv, x } = publicKey.export({ format: 'jwk' });
  return { jwk: { kty, crv, x }, privateKey };
};
const sign = (doc, privateKey) => {
  const { proof, ...body } = doc;
  return { ...body, proof: { alg: 'Ed25519', created: body.created_at, signature: crypto.sign(null, Buffer.from(canon(body)), privateKey).toString('base64url') } };
};

test('reference checks accept the example and refuse replays, late records and unrequested can-dos', () => {
  assert.equal(checkRecord(record, [request]), 'ok');
  assert.equal(checkRecord(record, [request], { answered: new Set([request.request_id]) }), 'already answered');
  assert.equal(checkRecord(record, [request], { receivedAt: '2026-12-20T00:00:00Z' }), 'expired');
  const other = clone(request); other.request_id = crypto.randomUUID();
  assert.equal(checkRecord(record, [other]), 'unknown request', 'a record fits one request only');
  const mentor = keys();
  const extra = clone(record); extra.mentor.public_key = mentor.jwk; extra.results.push({ can_do_id: 'skiing-3-head-1', result: 'yes', checked_at: '2026-12-04T15:41:00Z' });
  assert.equal(checkRecord(sign(extra, mentor.privateKey), [request]), 'not requested');
});

test('a gated can-do without an affirmed Safety Gate is refused', () => {
  const gated = [...gatedOn('skiing')];
  assert.ok(gated.includes('skiing-2-hands-2'), 'skiing-2-hands-2 should be gated (lift riding)');
  const parent = keys(); const mentor = keys();
  const req = sign({ ...clone(request), request_id: crypto.randomUUID(), can_do_ids: ['skiing-2-hands-2'], issuer_app: { ...request.issuer_app, public_key: parent.jwk } }, parent.privateKey);
  req.return.url = `https://family-app.example.org/mentor-checks/return/${req.request_id}`;
  const signedReq = sign(req, parent.privateKey);
  assert.ok(validRequest(signedReq), JSON.stringify(validRequest.errors));
  const base = { ...clone(record), request_id: signedReq.request_id, request_hash: sha(signedReq), mentor: { display_name: 'Coach Dana', public_key: mentor.jwk } };
  const noGate = sign({ ...base, results: [{ can_do_id: 'skiing-2-hands-2', result: 'yes', checked_at: '2026-12-04T15:20:00Z' }] }, mentor.privateKey);
  assert.equal(checkRecord(noGate, [signedReq]), 'safety gate');
  const withGate = sign({ ...base, results: [{ can_do_id: 'skiing-2-hands-2', result: 'yes', checked_at: '2026-12-04T15:20:00Z', safety_gate: { affirmed: true, statement: 'I am a parent or instructor and watched them ride the lift.' } }] }, mentor.privateKey);
  assert.equal(checkRecord(withGate, [signedReq]), 'ok');
});
