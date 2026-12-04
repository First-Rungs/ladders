// Makes docs/examples/climb-card.example.json: a really signed example Climb Card (Draft v0.1).
// Usage: node site/build.mjs && node tools/climb-card-example.mjs
// Like the Mentor Check examples, every key here is a throwaway: made fresh on each run, used to
// sign, then discarded. No private key is written anywhere. The card embeds the existing example
// record (docs/examples/mentor-check-record.example.json) unchanged, plus two more records signed
// with throwaway mentor keys, and is signed with a throwaway parent-app key. Made-up data only.
// Ladder refs, rungs and can-dos come from the built feed (site/dist/feed/v1/). Apache-2.0.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const FEED = path.join(ROOT, 'site', 'dist', 'feed', 'v1');
const OUT = path.join(ROOT, 'docs', 'examples', 'climb-card.example.json');
if (!fs.existsSync(path.join(FEED, 'index.json'))) { console.error('Build the site first: node site/build.mjs'); process.exit(1); }
const load = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const index = load(path.join(FEED, 'index.json'));
const ladderJson = (id) => load(path.join(FEED, 'ladders', `${id}.json`));
const ref = (id) => { const l = index.ladders.find((x) => x.id === id); return { id, version: l.version, content_hash: l.content_hash }; };

// Canonical JSON as docs/MENTOR-CHECKS.md section 6 defines it.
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

const parentApp = keys();
const ISSUER_APP = { id: 'org.example.family-app', name: 'Example Family App' };
const NICK = 'Bear';
const request = (ladder, ids, created) => sign({
  protocol: 'first-rungs-mentor-check/0.1', type: 'mentor-check-request', request_id: crypto.randomUUID(),
  issuer_app: { ...ISSUER_APP, public_key: parentApp.jwk }, ladder: ref(ladder), can_do_ids: ids, kid_nickname: NICK,
  created_at: created, expires_at: new Date(Date.parse(created) + 14 * 864e5).toISOString().replace('.000Z', 'Z'),
  return: { methods: ['qr', 'file'] },
}, parentApp.privateKey, created);
const record = (req, mentorName, results, created) => {
  const mentor = keys();
  return sign({
    protocol: 'first-rungs-mentor-check/0.1', type: 'mentor-check-record', record_id: crypto.randomUUID(),
    request_id: req.request_id, request_hash: sha(req), issuer_app_id: req.issuer_app.id, ladder: req.ladder, kid_nickname: req.kid_nickname,
    mentor: { display_name: mentorName, public_key: mentor.jwk }, results, evidence_level: 'mentor-attested', created_at: created,
  }, mentor.privateKey, created);
};
const idsOn = (l, keysWanted) => l.rungs.filter((r) => keysWanted.includes(r.key)).flatMap((r) => r.can_dos.map((c) => c.id));
const gatedIds = (l) => new Set(l.rungs.flatMap((r) => (r.safety || []).map((s) => s.can_do)));

// Skiing: first two rungs all yes (one gated can-do, with its gate affirmed), by a throwaway coach.
const ski = ladderJson('skiing');
const skiIds = idsOn(ski, ['first-day', 'green-runs']);
const skiReq = request('skiing', skiIds, '2026-11-21T16:00:00Z');
const gate = Object.fromEntries(ski.rungs.flatMap((r) => (r.safety || []).map((s) => [s.can_do, s.why])));
const skiRec = record(skiReq, 'Coach Sam', skiIds.map((id, i) => ({
  can_do_id: id, result: 'yes', checked_at: `2026-11-28T${String(17 + Math.floor(i / 6)).padStart(2, '0')}:${String((i * 9) % 60).padStart(2, '0')}:00Z`,
  ...(gatedIds(ski).has(id) ? { safety_gate: { affirmed: true, statement: `I am a parent or qualified instructor and confirm: ${gate[id]}` } } : {}),
})), '2026-11-28T19:00:00Z');
// Skiing rung 3: the existing example record, unchanged (two yes, one not yet).
const exampleRec = load(path.join(ROOT, 'docs', 'examples', 'mentor-check-record.example.json'));

// Reading (a field ladder): rungs 0 and 10 all yes, two can-dos on rung 20, by a throwaway teacher.
const rd = ladderJson('reading');
const rd20 = idsOn(rd, ['20']).slice(0, 2);
const rdIds = [...idsOn(rd, ['0', '10']), ...rd20];
const rdReq = request('reading', rdIds, '2026-11-14T15:00:00Z');
const rdRec = record(rdReq, 'Ms. Rivera', rdIds.map((id, i) => ({ can_do_id: id, result: 'yes', checked_at: `2026-11-20T16:${String(i * 4).padStart(2, '0')}:00Z` })), '2026-11-20T17:00:00Z');

// Summaries, by the rule in section 12: a rung is reached when every can-do on it has a valid yes;
// rung_reached is the highest reached rung.
const records = [skiRec, exampleRec, rdRec];
const summary = (l) => {
  const recs = records.filter((r) => r.ladder.id === l.ladder.id);
  const yes = new Map();
  for (const r of recs) for (const x of r.results) if (x.result === 'yes') yes.set(x.can_do_id, x.checked_at > (yes.get(x.can_do_id) || '') ? x.checked_at : yes.get(x.can_do_id));
  const all = l.rungs.flatMap((r) => r.can_dos.map((c) => c.id));
  const reached = l.rungs.filter((r) => r.can_dos.length && r.can_dos.every((c) => yes.has(c.id)));
  const counted = all.filter((id) => yes.has(id));
  return {
    ladder: ref(l.ladder.id), rung_reached: reached.length ? reached[reached.length - 1].key : null,
    can_dos_checked: counted.length, can_dos_total: all.length,
    last_checked_at: counted.map((id) => yes.get(id)).sort().pop(), record_ids: recs.map((r) => r.record_id),
  };
};
const card = sign({
  protocol: 'first-rungs-climb-card/0.1', type: 'climb-card', card_id: crypto.randomUUID(), kid_nickname: NICK,
  issuer: { kind: 'parent-app', ...ISSUER_APP, public_key: parentApp.jwk }, created_at: '2026-12-06T20:00:00Z',
  ladders: [summary(ski), summary(rd)], records,
}, parentApp.privateKey, '2026-12-06T20:00:00Z');

fs.writeFileSync(OUT, JSON.stringify(card, null, 2) + '\n');
const b64 = (await import('node:zlib')).deflateRawSync(Buffer.from(JSON.stringify(card)), { level: 9 }).toString('base64url');
console.log(`Wrote ${path.relative(ROOT, OUT)}: ${card.ladders.map((s) => `${s.ladder.id} rung ${s.rung_reached}, ${s.can_dos_checked}/${s.can_dos_total}`).join('; ')}. Link fragment: ${b64.length + 3} characters.`);
