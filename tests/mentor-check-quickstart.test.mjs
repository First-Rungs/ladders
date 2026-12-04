// npm test: the code on /developers/mentor-checks/ (docs/examples/mentor-check-quickstart.mjs)
// works against the signed examples in docs/examples/ and the schemas. Apache-2.0.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';
import YAML from 'yaml';
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';
import * as q from '../docs/examples/mentor-check-quickstart.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const load = (rel) => JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8'));
const ajv = new Ajv2020({ allErrors: true, strict: false });
addFormats(ajv);
const validRequest = ajv.compile(load('schema/mentor-check-request.schema.json'));
const validRecord = ajv.compile(load('schema/mentor-check-record.schema.json'));
const request = load('docs/examples/mentor-check-request.example.json');
const record = load('docs/examples/mentor-check-record.example.json');
const clone = (o) => JSON.parse(JSON.stringify(o));

// A feed-shaped ladder document built from the repo files (the shape site/build.mjs publishes).
const feedDoc = (id) => {
  const dir = path.join(ROOT, 'ladders', id);
  const ladder = YAML.parse(fs.readFileSync(path.join(dir, 'ladder.yaml'), 'utf8'));
  const rungs = fs.readdirSync(path.join(dir, 'rungs')).map((f) => {
    const { data } = matter(fs.readFileSync(path.join(dir, 'rungs', f), 'utf8'));
    return { ...data, key: ladder.size === 'skill' ? data.slug : String(data.rung) };
  });
  return { feed_version: 1, ladder, rungs, rescale_map: null };
};
const skiing = feedDoc('skiing');
const context = (over = {}) => ({
  issued: new Map(), answered: new Set(), revoked: new Set(), gated: q.gatedIds(skiing), receivedAt: '2026-12-06T19:00:00Z', ...over,
});

test('canonical JSON and sha256 reproduce the example request_hash', async () => {
  assert.equal(await q.sha256(q.canon(request)), record.request_hash);
});

test('verifySignature accepts both examples and refuses a changed record', async () => {
  assert.equal(await q.verifySignature(request, request.issuer_app.public_key), true);
  assert.equal(await q.verifySignature(record, record.mentor.public_key), true);
  const t = clone(record); t.results[1].result = 'yes';
  assert.equal(await q.verifySignature(t, record.mentor.public_key), false);
});

test('verifyRecord accepts the example record and refuses replays, late records and revoked mentors', async () => {
  const issued = new Map([[await q.sha256(q.canon(request)), request]]);
  assert.deepEqual(await q.verifyRecord(record, context({ issued })), { ok: true });
  assert.equal((await q.verifyRecord(record, context())).ok, false, 'unknown request');
  assert.match((await q.verifyRecord(record, context({ issued, answered: new Set([request.request_id]) }))).reason, /already answered/);
  assert.match((await q.verifyRecord(record, context({ issued, receivedAt: '2026-12-20T00:00:00Z' }))).reason, /window/);
  assert.match((await q.verifyRecord(record, context({ issued, revoked: new Set([record.mentor.public_key.x]) }))).reason, /revoked/);
});

test('loadLadder and canDosOn read the feed shape', async () => {
  const get = async (url) => url.endsWith('index.json')
    ? { ladders: [{ id: 'skiing', version: skiing.ladder.version, content_hash: request.ladder.content_hash, json_url: 'https://firstrungs.org/feed/v1/ladders/skiing.json' }] }
    : skiing;
  const { ref, doc } = await q.loadLadder('skiing', get);
  assert.deepEqual(ref, { id: 'skiing', version: skiing.ladder.version, content_hash: request.ladder.content_hash });
  const blue = canDosOnKey(doc, 3);
  assert.ok(blue.some((c) => c.id === 'skiing-3-hands-1'));
  assert.ok(q.gatedIds(doc).has('skiing-2-hands-2'));
});
const canDosOnKey = (doc, order) => q.canDosOn(doc, doc.rungs.find((r) => r.order === order).key);

test('a request built by buildRequest is valid, signed, and survives the link fragment', async () => {
  const keys = await q.newKeys();
  const req = await q.buildRequest({
    app: { id: 'org.example.family-app', name: 'Example Family App' }, keys,
    ladder: request.ladder, canDoIds: ['skiing-3-hands-1', 'skiing-2-hands-2'], nickname: 'Bear',
    returnBase: 'https://family-app.example.org/mentor-checks/return',
  });
  assert.ok(validRequest(req), JSON.stringify(validRequest.errors));
  assert.equal(await q.verifySignature(req, req.issuer_app.public_key), true);
  assert.equal(Date.parse(req.expires_at) - Date.parse(req.created_at), 14 * 864e5);
  const link = q.requestLink('https://mentor.example.org/check', req);
  assert.ok(link.length < 2900, `link fits one QR code (${link.length} characters)`);
  assert.deepEqual(q.readLink(link), req);
  assert.equal(new URL(link).search, '', 'nothing in the query string');

  // The mentor side, then the parent app's checks, including the Safety Gate on skiing-2-hands-2.
  const mentor = await q.newKeys();
  const answer = async (results) => q.sign({
    protocol: req.protocol, type: 'mentor-check-record', record_id: crypto.randomUUID(),
    request_id: req.request_id, request_hash: await q.sha256(q.canon(req)), issuer_app_id: req.issuer_app.id,
    ladder: req.ladder, kid_nickname: req.kid_nickname,
    mentor: { display_name: 'Coach Dana', public_key: await q.publicJwk(mentor.publicKey) },
    results, evidence_level: 'mentor-attested', created_at: q.iso(new Date()),
  }, mentor.privateKey);
  const at = q.iso(new Date());
  const ctx = context({ issued: new Map([[await q.sha256(q.canon(req)), req]]), receivedAt: at });
  const noGate = await answer([{ can_do_id: 'skiing-2-hands-2', result: 'yes', checked_at: at }]);
  assert.ok(validRecord(noGate), JSON.stringify(validRecord.errors));
  assert.match((await q.verifyRecord(noGate, ctx)).reason, /Safety Gate/);
  const gated = await answer([{ can_do_id: 'skiing-2-hands-2', result: 'yes', checked_at: at, safety_gate: { affirmed: true, statement: 'I watched them ride the lift safely.' } }]);
  assert.deepEqual(await q.verifyRecord(gated, ctx), { ok: true });
  const extra = await answer([{ can_do_id: 'skiing-3-head-1', result: 'yes', checked_at: at }]);
  assert.match((await q.verifyRecord(extra, ctx)).reason, /did not ask/);
});

test('onReturn answers 202 for a good record and 422 for a bad one', async () => {
  const issued = new Map([[await q.sha256(q.canon(request)), request]]);
  const held = [];
  const app = { checkContext: () => context({ issued }), holdForParent: async (r, o) => held.push(o) };
  const post = (body) => new Request('https://family-app.example.org/mentor-checks/return/x', { method: 'POST', body: JSON.stringify(body) });
  assert.equal((await q.onReturn(post(record), app)).status, 202);
  const bad = clone(record); bad.results[0].result = 'not-yet';
  assert.equal((await q.onReturn(post(bad), app)).status, 422);
  assert.equal(held.length, 2, 'both are shown to the parent, never dropped silently');
  assert.deepEqual(q.readScanned(JSON.stringify(record)), record);
});

test('creditedIds keeps credit on minor versions and migrates it on major versions', () => {
  assert.deepEqual(q.creditedIds(record, { ladder: { version: '0.2.0' } }), ['skiing-3-hands-1', 'skiing-3-heart-1']);
  const v1 = { ladder: { version: '1.0.0' }, rescale_map: [
    { old_id: 'skiing-3-hands-1', new_id: 'skiing-3-hands-1', wording: 'unchanged' },
    { old_id: 'skiing-3-heart-1', new_id: 'skiing-4-heart-1', wording: 'reworded' },
    { old_id: 'skiing-3-heart-1', new_id: 'skiing-4-heart-2', wording: 'split' },
    { old_id: 'skiing-3-hands-2', new_id: 'retired', wording: 'retired' },
  ] };
  assert.deepEqual(q.creditedIds(record, v1), ['skiing-3-hands-1', 'skiing-4-heart-1', 'skiing-4-heart-2']);
});
