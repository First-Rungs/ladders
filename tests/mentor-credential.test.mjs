// npm test: organization-issued mentor credentials (Mentor Checks DRAFT v0.2, docs/MENTOR-CHECKS.md section 18).
// The example matches the draft schema, its eddsa-jcs-2022 proof verifies with the key in the issuer's published
// document, its subject is the mentor's own key, and the schema refuses personal data. v0.1 is unchanged.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';
import { jcs, verifyJcs2022, jwkFromMultikey, jwkFromDidKey, didKeyFromJwk, signJcs2022, categorySlug } from '../tools/mentor-credential-lib.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const load = (rel) => JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8'));
const clone = (o) => JSON.parse(JSON.stringify(o));

const ajv = new Ajv2020({ allErrors: true, strict: false });
addFormats(ajv);
const schema = load('schema/mentor-credential.schema.json');
ajv.addSchema(schema, 'mentor-credential.schema.json');
ajv.addSchema(load('schema/mentor-check-request.schema.json'), 'mentor-check-request.schema.json');
ajv.addSchema(load('schema/mentor-check-record.schema.json'), 'mentor-check-record.schema.json');
const valid = ajv.getSchema('mentor-credential.schema.json');
const validIssuer = ajv.getSchema('mentor-credential.schema.json#/$defs/issuerDocument');
const validMentor = ajv.getSchema('mentor-credential.schema.json#/$defs/recordMentor');
const validRecordV01 = ajv.getSchema('mentor-check-record.schema.json');

const cred = load('docs/examples/mentor-credential.example.json');
const issuer = load('docs/examples/mentor-credential-issuer.example.json');
const keyFor = (c, doc) => {
  const vm = doc.verificationMethod.find((m) => m.id === c.proof.verificationMethod);
  return vm && jwkFromMultikey(vm.publicKeyMultibase);
};

test('the schema says Draft, not final', () => {
  assert.match(schema.title, /DRAFT v0\.2, not final/);
  assert.match(schema.description, /^DRAFT, NOT FINAL\./);
});

test('example credential and issuer document match the draft schema', () => {
  assert.ok(valid(cred), JSON.stringify(valid.errors));
  assert.ok(validIssuer(issuer), JSON.stringify(validIssuer.errors));
});

test('the proof verifies with the key the issuer publishes, on the issuer\'s own origin, and fails on any change', () => {
  assert.equal(cred.issuer.id, issuer.id);
  assert.ok(cred.proof.verificationMethod.startsWith(`${cred.issuer.id}#`));
  assert.equal(new URL(cred.proof.verificationMethod).origin, new URL(cred.issuer.id).origin);
  const key = keyFor(cred, issuer);
  assert.ok(key, 'verificationMethod is listed in the issuer document');
  assert.ok(verifyJcs2022(cred, key));
  for (const change of [
    (c) => { c.credentialSubject.mentorScope.categories = ['outdoors', 'athletics']; },
    (c) => { c.validUntil = '2030-12-01T00:00:00Z'; },
    (c) => { c.credentialSubject.mentorDisplayName = 'Someone Else'; },
    (c) => { c.proof.created = '2026-12-05T17:00:00Z'; },
  ]) {
    const t = clone(cred); change(t);
    assert.equal(verifyJcs2022(t, key), false);
  }
  const other = crypto.generateKeyPairSync('ed25519').publicKey.export({ format: 'jwk' });
  assert.equal(verifyJcs2022(cred, { kty: other.kty, crv: other.crv, x: other.x }), false);
});

test('the subject is an Ed25519 did:key that round-trips to the JWK a check record carries', () => {
  const jwk = jwkFromDidKey(cred.credentialSubject.id);
  assert.equal(jwk.kty, 'OKP'); assert.equal(jwk.crv, 'Ed25519');
  assert.equal(didKeyFromJwk(jwk), cred.credentialSubject.id);
});

test('eddsa-jcs-2022 helper signs and verifies, and canonical JSON refuses numbers', () => {
  const { publicKey, privateKey } = crypto.generateKeyPairSync('ed25519');
  const { kty, crv, x } = publicKey.export({ format: 'jwk' });
  const doc = { '@context': ['https://www.w3.org/ns/credentials/v2'], b: 'é', a: ['z', { y: '1' }] };
  const secured = { ...doc, proof: signJcs2022(doc, { verificationMethod: 'https://example.org/i#k', created: '2026-12-04T17:00:00Z' }, privateKey) };
  assert.ok(verifyJcs2022(secured, { kty, crv, x }));
  assert.equal(jcs({ b: '1', a: ['x'] }), '{"a":["x"],"b":"1"}');
  assert.throws(() => jcs({ n: 1 }));
  assert.equal(categorySlug('Trades & making'), 'trades-and-making');
});

test('validity: validUntil is required and the example lasts at most three years', () => {
  const from = Date.parse(cred.validFrom); const until = Date.parse(cred.validUntil);
  assert.ok(until > from);
  assert.ok(until - from <= 3 * 366 * 864e5);
  const t = clone(cred); delete t.validUntil;
  assert.equal(valid(t), false);
});

test('the schema refuses personal data and anything about a child', () => {
  const tries = [
    (c) => { c.credentialSubject.email = 'dana@example.org'; },
    (c) => { c.credentialSubject.image = 'https://example.org/dana.jpg'; },
    (c) => { c.credentialSubject.identifier = [{ type: 'IdentityObject', identityHash: 'x', identityType: 'emailAddress', hashed: false }]; },
    (c) => { c.credentialSubject.dateOfBirth = '1980-01-01'; },
    (c) => { c.issuer.email = 'office@example.org'; },
    (c) => { c.evidence = [{ narrative: 'Background check cleared 2026-11-30' }]; },
    (c) => { c.credentialSubject.child = 'Sam'; },
    (c) => { c.credentialSubject.achievement.criteria.result = 'clear'; },
  ];
  for (const t of tries) { const c = clone(cred); t(c); assert.equal(valid(c), false, JSON.stringify(c.credentialSubject).slice(0, 80)); }
});

test('scope is either every ladder or named ladders and categories, never empty', () => {
  const withScope = (s) => { const c = clone(cred); c.credentialSubject.mentorScope = s; return valid(c); };
  assert.ok(withScope({ all: true }));
  assert.ok(withScope({ ladders: ['skiing'] }));
  assert.ok(withScope({ categories: ['trades-and-making'] }));
  assert.equal(withScope({}), false);
  assert.equal(withScope({ all: true, ladders: ['skiing'] }), false);
  assert.equal(withScope({ ladders: [] }), false);
  assert.equal(withScope({ categories: ['Trades & making'] }), false);
});

test('revocation uses a Bitstring Status List entry with purpose revocation', () => {
  assert.equal(cred.credentialStatus.type, 'BitstringStatusListEntry');
  const t = clone(cred); t.credentialStatus.statusPurpose = 'suspension';
  assert.equal(valid(t), false);
  const u = clone(cred); delete u.credentialStatus;
  assert.equal(valid(u), false);
});

test('a v0.2 record mentor names its path; v0.1 records are unchanged', () => {
  const jwk = jwkFromDidKey(cred.credentialSubject.id);
  const orgMentor = { display_name: 'Coach Dana', public_key: jwk, path: 'org-credentialed', credential: cred };
  assert.ok(validMentor(orgMentor), JSON.stringify(validMentor.errors));
  assert.ok(validMentor({ display_name: 'Coach Dana', public_key: jwk, path: 'parent-vouched' }));
  assert.equal(validMentor({ display_name: 'Coach Dana', public_key: jwk, path: 'org-credentialed' }), false, 'org path needs its credential');
  assert.equal(validMentor({ display_name: 'Coach Dana', public_key: jwk, path: 'parent-vouched', credential: cred }), false);
  // A v0.1 record still refuses the v0.2 mentor members: v0.1 behaviour does not change.
  const v01 = load('docs/examples/mentor-check-record.example.json');
  assert.ok(validRecordV01(v01));
  const mixed = clone(v01); mixed.mentor.path = 'parent-vouched';
  assert.equal(validRecordV01(mixed), false);
});
