// Makes docs/examples/mentor-check-request.example.json and mentor-check-record.example.json: a really
// signed example request and the record that answers it (Mentor Check protocol, Draft v0.1).
// Usage: node site/build.mjs && node tools/mentor-check-example.mjs
// Every key is a throwaway: made fresh on each run, used to sign, then discarded. No private key is
// written anywhere. Made-up data only. Every date comes from one fixed clock (4 Dec 2026), so the
// example never carries a future date. The record has a note, so the mentor also signs its card form
// (card_proof, docs/MENTOR-CHECKS.md section 6) and the record can go on a Climb Card. Apache-2.0.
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
const sig = (body, privateKey, created) => ({ alg: 'Ed25519', created, signature: crypto.sign(null, Buffer.from(canon(body)), privateKey).toString('base64url') });

// The fixed clock. The request was made two days before; the check happened that morning.
const CLOCK = '2026-12-04T17:00:00Z';
const REQUEST_ID = '5b0c7a8e-2f4d-4c1a-9e3b-7d6f1a2b3c4d';
const RECORD_ID = 'c3e1f2a4-8b7d-4e6f-a1b2-0c9d8e7f6a5b';
const parent = keys();
const mentor = keys();

const reqBody = {
  protocol: 'first-rungs-mentor-check/0.1', type: 'mentor-check-request', request_id: REQUEST_ID,
  issuer_app: { id: 'org.example.family-app', name: 'Example Family App', public_key: parent.jwk },
  ladder: ref('skiing'), can_do_ids: ['skiing-3-hands-1', 'skiing-3-hands-2', 'skiing-3-heart-1'], kid_nickname: 'Bear',
  created_at: '2026-12-02T16:00:00Z', expires_at: '2026-12-16T16:00:00Z',
  return: { methods: ['https', 'qr'], url: `https://family-app.example.org/mentor-checks/return/${REQUEST_ID}` },
};
const request = { ...reqBody, proof: sig(reqBody, parent.privateKey, reqBody.created_at) };

const recBody = {
  protocol: 'first-rungs-mentor-check/0.1', type: 'mentor-check-record', record_id: RECORD_ID,
  request_id: REQUEST_ID, request_hash: sha(request), issuer_app_id: request.issuer_app.id, ladder: request.ladder, kid_nickname: request.kid_nickname,
  mentor: { display_name: 'Coach Dana', public_key: mentor.jwk },
  results: [
    { can_do_id: 'skiing-3-hands-1', result: 'yes', checked_at: '2026-12-04T15:20:00Z' },
    { can_do_id: 'skiing-3-hands-2', result: 'not-yet', note: 'Clean hockey stop to the left; still skidding long to the right. Try again next week.', checked_at: '2026-12-04T15:25:00Z' },
    { can_do_id: 'skiing-3-heart-1', result: 'yes', checked_at: '2026-12-04T15:40:00Z' },
  ],
  evidence_level: 'mentor-attested', created_at: '2026-12-04T15:45:00Z',
};
// Card form (section 6): no proof, no card_proof, no note on any result. Signed first, then the whole record.
const cardForm = ({ proof, card_proof, ...b }) => ({ ...b, results: b.results.map(({ note, ...r }) => r) });
recBody.card_proof = sig(cardForm(recBody), mentor.privateKey, recBody.created_at);
const record = { ...recBody, proof: sig(recBody, mentor.privateKey, recBody.created_at) };

const dates = JSON.stringify([request, record]).match(/\d{4}-\d{2}-\d{2}T[\d:]+Z/g).filter((d) => d !== request.expires_at);
if (dates.some((d) => Date.parse(d) > Date.parse(CLOCK))) throw new Error('future date in the example');
fs.writeFileSync(path.join(EX, 'mentor-check-request.example.json'), JSON.stringify(request, null, 2) + '\n');
fs.writeFileSync(path.join(EX, 'mentor-check-record.example.json'), JSON.stringify(record, null, 2) + '\n');
console.log('Wrote docs/examples/mentor-check-request.example.json and mentor-check-record.example.json (clock ' + CLOCK + ').');
