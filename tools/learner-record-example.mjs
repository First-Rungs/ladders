// Makes docs/examples/parent-check.example.json and learner-record.example.json: a really signed parent
// check and the learner record that holds it, with a Mentor Check request and record for a rung above the
// parent ceiling (docs/LEARNER-RECORD.md, Draft v0.1).
// Usage: node site/build.mjs && node tools/learner-record-example.mjs
// Every key is a throwaway: made fresh on each run, used to sign, then discarded. No private key is written
// anywhere. Made-up data only. Every date comes from one fixed clock (5 Dec 2026). Apache-2.0.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const FEED = path.join(ROOT, 'site', 'dist', 'feed', 'v1');
const EX = path.join(ROOT, 'docs', 'examples');
if (!fs.existsSync(path.join(FEED, 'index.json'))) { console.error('Build the site first: node site/build.mjs'); process.exit(1); }
const index = JSON.parse(fs.readFileSync(path.join(FEED, 'index.json'), 'utf8'));
const ref = (id) => { const l = index.ladders.find((x) => x.id === id); return { id, version: l.version, content_hash: l.content_hash }; };

const canon = (v) => Array.isArray(v) ? '[' + v.map(canon).join(',') + ']'
  : v && typeof v === 'object' ? '{' + Object.keys(v).sort().map((k) => JSON.stringify(k) + ':' + canon(v[k])).join(',') + '}'
  : JSON.stringify(v);
const sha = (doc) => 'sha256:' + crypto.createHash('sha256').update(canon(doc)).digest('hex');
const keys = () => {
  const { publicKey, privateKey } = crypto.generateKeyPairSync('ed25519');
  const { kty, crv, x } = publicKey.export({ format: 'jwk' });
  return { jwk: { kty, crv, x }, privateKey };
};
const sign = (body, privateKey, created) => ({ ...body, proof: { alg: 'Ed25519', created, signature: crypto.sign(null, Buffer.from(canon(body)), privateKey).toString('base64url') } });

const CLOCK = '2026-12-05T18:00:00Z';
const LADDER = 'public-speaking';
const LEARNER = { learner_id: '0f6c2d4e-9a1b-4c3d-8e7f-6a5b4c3d2e1f', nickname: 'Wren' };
const family = keys();
const mentor = keys();
const app = { id: 'org.firstrungs.app', name: 'First Rungs', public_key: family.jwk };

// Parent check: rungs 10 and 20 of a field ladder, at or below the parent ceiling (30).
const parentCheck = sign({
  protocol: 'first-rungs-parent-check/0.1', type: 'parent-check', check_id: '7d3e9b1a-4c2f-4e8d-9a6b-1c0d2e3f4a5b',
  learner_id: LEARNER.learner_id, nickname: LEARNER.nickname, issuer_app: app, ladder: ref(LADDER),
  results: [
    { can_do_id: 'public-speaking-10-hands-1', result: 'yes', checked_at: '2026-11-21T19:10:00Z' },
    { can_do_id: 'public-speaking-20-hands-1', result: 'yes', checked_at: '2026-11-28T19:05:00Z' },
    { can_do_id: 'public-speaking-20-heart-1', result: 'not-yet', checked_at: '2026-11-28T19:06:00Z' },
  ],
  evidence_level: 'parent-attested', created_at: '2026-11-28T19:06:00Z',
}, family.privateKey, '2026-11-28T19:06:00Z');

// Rung 40 is above the ceiling, so the parent asks a mentor; the record comes back by link.
const REQUEST_ID = '2a4c6e8f-1b3d-4f5a-8c7e-9d0b1a2c3e4f';
const request = sign({
  protocol: 'first-rungs-mentor-check/0.1', type: 'mentor-check-request', request_id: REQUEST_ID,
  issuer_app: app, ladder: ref(LADDER), can_do_ids: ['public-speaking-40-hands-1', 'public-speaking-40-heart-1'], kid_nickname: LEARNER.nickname,
  created_at: '2026-12-01T16:00:00Z', expires_at: '2026-12-15T16:00:00Z',
  return: { methods: ['qr', 'link', 'file'], link: 'https://firstrungs.org/app/' },
}, family.privateKey, '2026-12-01T16:00:00Z');
const record = sign({
  protocol: 'first-rungs-mentor-check/0.1', type: 'mentor-check-record', record_id: '9e8d7c6b-5a4f-4e3d-a2c1-b0a9f8e7d6c5',
  request_id: REQUEST_ID, request_hash: sha(request), issuer_app_id: app.id, ladder: request.ladder, kid_nickname: LEARNER.nickname,
  mentor: { display_name: 'Ms. Okafor', public_key: mentor.jwk },
  results: [
    { can_do_id: 'public-speaking-40-hands-1', result: 'yes', checked_at: '2026-12-04T17:30:00Z' },
    { can_do_id: 'public-speaking-40-heart-1', result: 'yes', checked_at: '2026-12-04T17:35:00Z' },
  ],
  evidence_level: 'mentor-attested', created_at: '2026-12-04T17:40:00Z',
}, mentor.privateKey, '2026-12-04T17:40:00Z');

const learnerRecord = sign({
  protocol: 'first-rungs-learner-record/0.1', type: 'learner-record', learner: LEARNER, holder: app,
  parent_checks: [parentCheck],
  requests: [{ status: 'answered', request }],
  mentor_records: [record],
  mentors: [{ display_name: 'Ms. Okafor', public_key: mentor.jwk, status: 'trusted', first_seen_at: '2026-12-04T18:00:00Z' }],
  cards: [],
  exported_at: CLOCK,
}, family.privateKey, CLOCK);

const dates = JSON.stringify(learnerRecord).match(/\d{4}-\d{2}-\d{2}T[\d:]+Z/g).filter((d) => d !== request.expires_at);
if (dates.some((d) => Date.parse(d) > Date.parse(CLOCK))) throw new Error('future date in the example');
fs.writeFileSync(path.join(EX, 'parent-check.example.json'), JSON.stringify(parentCheck, null, 2) + '\n');
fs.writeFileSync(path.join(EX, 'learner-record.example.json'), JSON.stringify(learnerRecord, null, 2) + '\n');
console.log('Wrote docs/examples/parent-check.example.json and learner-record.example.json (clock ' + CLOCK + ').');
