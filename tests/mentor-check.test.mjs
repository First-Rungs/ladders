// npm test: the Mentor Check examples (Draft v0.1) match their schemas, their signatures verify,
// the record is bound to the request, and the schemas refuse kid data they should never carry.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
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

test('schemas refuse kid data and other evidence levels', () => {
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
