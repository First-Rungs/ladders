// Makes docs/examples/climb-card.example.json: a really signed example Climb Card (Draft v0.1), and
// docs/examples/climb-card.mismatched.example.json: the same card with a check made for another nickname.
// Usage: node site/build.mjs && node tools/climb-card-example.mjs
// Like the Mentor Check examples, every key here is a throwaway: made fresh on each run, used to
// sign, then discarded. No private key is written anywhere. Made-up data only: a child nicknamed Bear
// who is high on one field ladder (Software Development) and lower on two others (Reading, and the
// Skiing skill ladder finished). Each mentor signs the full record (notes included) and, because one
// record has a note, its card form too (section 12); the card carries card forms only, never notes.
// Ladder refs, rungs and can-dos come from the built feed (site/dist/feed/v1/). Every date is
// derived from one fixed clock, so the example never carries a future date. Apache-2.0.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const FEED = path.join(ROOT, 'site', 'dist', 'feed', 'v1');
const OUT = path.join(ROOT, 'docs', 'examples', 'climb-card.example.json');
const OUT_MISMATCHED = path.join(ROOT, 'docs', 'examples', 'climb-card.mismatched.example.json');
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

// The fixed clock: the day the card is made. Everything else is dated before it.
const CLOCK = '2026-12-04T17:00:00Z';
const CARD_DAYS = 90; // default expiry (section 12, decided)
const at = (days, hh = '00:00') => new Date(Date.parse(CLOCK.slice(0, 10) + 'T' + hh + ':00Z') - days * 864e5).toISOString().replace('.000Z', 'Z');
const plusMin = (t, m) => new Date(Date.parse(t) + m * 6e4).toISOString().replace('.000Z', 'Z');

const parentApp = keys();
const ISSUER_APP = { id: 'org.example.family-app', name: 'Example Family App' };
const NICK = 'Bear';
const request = (ladder, ids, created, nick = NICK) => sign({
  protocol: 'first-rungs-mentor-check/0.1', type: 'mentor-check-request', request_id: crypto.randomUUID(),
  issuer_app: { ...ISSUER_APP, public_key: parentApp.jwk }, ladder: ref(ladder), can_do_ids: ids, kid_nickname: nick,
  created_at: created, expires_at: new Date(Date.parse(created) + 14 * 864e5).toISOString().replace('.000Z', 'Z'),
  return: { methods: ['qr', 'file'] },
}, parentApp.privateKey, created);

// The card form of a record (section 12): no proof, no card_proof, and no note on any result.
const cardForm = ({ proof, card_proof, ...body }) => ({ ...body, results: body.results.map(({ note, ...r }) => r) });
const hasNotes = (rec) => rec.results.some((r) => 'note' in r);
// A mentor app signs the card form first (card_proof, only needed when a result has a note),
// then the whole record, card_proof included (proof), exactly as section 6 has always said.
const record = (req, mentorName, results, created) => {
  const mentor = keys();
  const body = {
    protocol: 'first-rungs-mentor-check/0.1', type: 'mentor-check-record', record_id: crypto.randomUUID(),
    request_id: req.request_id, request_hash: sha(req), issuer_app_id: req.issuer_app.id, ladder: req.ladder, kid_nickname: req.kid_nickname,
    mentor: { display_name: mentorName, public_key: mentor.jwk }, results, evidence_level: 'mentor-attested', created_at: created,
  };
  if (hasNotes(body)) body.card_proof = sign(cardForm(body), mentor.privateKey, created).proof;
  return sign(body, mentor.privateKey, created);
};
// What a parent app puts on a card: the card form with the mentor's card signature as its proof.
const forCard = (rec) => ({ ...cardForm(rec), proof: hasNotes(rec) ? rec.card_proof : rec.proof });

const idsOn = (l, keysWanted) => l.rungs.filter((r) => keysWanted.includes(r.key)).flatMap((r) => r.can_dos.map((c) => c.id));
const gateOf = (l) => Object.fromEntries(l.rungs.flatMap((r) => (r.safety || []).filter((s) => (s.tier || 'gate') === 'gate').map((s) => [s.can_do, s.why])));
// The mentor's Safety Gate affirmation (at most 280 characters, as the record schema says).
const gateStatement = (why) => { const s = `I am a parent or qualified adult and confirm: ${why}`; return s.length <= 280 ? s : 'I am a parent or qualified adult and meet this can-do\'s Safety Gate, as its rung page describes.'; };
// Results for a list of can-do IDs, checked a few minutes apart from a start time; gates affirmed.
const results = (l, ids, start, extra = {}) => {
  const gate = gateOf(l);
  return ids.map((id, i) => ({
    can_do_id: id, result: 'yes', checked_at: plusMin(start, i * 7),
    ...(gate[id] ? { safety_gate: { affirmed: true, statement: gateStatement(gate[id]) } } : {}),
    ...(extra[id] || {}),
  }));
};
const checked = (l, req, mentor, start, extra) => {
  const res = results(l, req.can_do_ids, start, extra);
  return record(req, mentor, res, plusMin(res[res.length - 1].checked_at, 15));
};

// Software Development (field ladder, the one Bear has committed to): rungs 0 to 70 all yes, over
// two requests to two mentors, plus a start on rung 80 (two yes, one not yet with a note for the parent).
const sd = ladderJson('software-development');
const sdLow = request('software-development', idsOn(sd, ['0', '10', '20', '30']), at(120, '15:00'));
const sdLowRec = checked(sd, sdLow, 'Mr. Okafor', at(113, '16:00'));
const sd80 = idsOn(sd, ['80']).slice(0, 3);
const sdHigh = request('software-development', [...idsOn(sd, ['40', '50', '60', '70']), ...sd80], at(20, '15:00'));
const sdHighRec = checked(sd, sdHigh, 'Ms. Chen', at(12, '17:00'), {
  [sd80[2]]: { result: 'not-yet', note: 'Close. Walk me through the test plan again next month.' },
});

// Reading (field ladder, exploring): rungs 0 to 40 all yes, two can-dos on rung 50.
const rd = ladderJson('reading');
const rdReq = request('reading', [...idsOn(rd, ['0', '10', '20', '30', '40']), ...idsOn(rd, ['50']).slice(0, 2)], at(45, '15:00'));
const rdRec = checked(rd, rdReq, 'Ms. Rivera', at(38, '16:00'));

// Skiing (skill ladder): all five rungs yes, gated can-dos with their gates affirmed (last season).
const ski = ladderJson('skiing');
const skiReq = request('skiing', ski.rungs.flatMap((r) => r.can_dos.map((c) => c.id)), at(280, '15:00'));
const skiRec = checked(ski, skiReq, 'Coach Sam', at(270, '17:00'));

// Summaries, by the rule in section 12: a rung is reached when every can-do on it has a valid yes;
// rung_reached is the highest reached rung.
const full = [sdLowRec, sdHighRec, rdRec, skiRec];
const records = full.map(forCard);
const summary = (l, records) => {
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
  issuer: { kind: 'parent-app', ...ISSUER_APP, public_key: parentApp.jwk },
  created_at: CLOCK, expires_at: new Date(Date.parse(CLOCK) + CARD_DAYS * 864e5).toISOString().replace('.000Z', 'Z'),
  ladders: [summary(sd, records), summary(rd, records), summary(ski, records)], records,
}, parentApp.privateKey, CLOCK);

// The tampered demo (section 12, ruled 4 Dec 2026): Bear's card with a real, mentor-signed Reading check
// that was made for a different nickname (Otter) slipped in, and a summary that claims it. The signatures
// all verify, so only the nickname rule catches it: a viewer shows that check as "Not this card's" and
// keeps Reading at the rung Bear's own checks support.
const otterReq = request('reading', idsOn(rd, ['50']), at(30, '15:00'), 'Otter');
const otterRec = checked(rd, otterReq, 'Mr. Haddad', at(25, '16:00'));
const mixed = [...records, forCard(otterRec)];
const mismatched = sign({
  protocol: 'first-rungs-climb-card/0.1', type: 'climb-card', card_id: crypto.randomUUID(), kid_nickname: NICK,
  issuer: { kind: 'parent-app', ...ISSUER_APP, public_key: parentApp.jwk },
  created_at: CLOCK, expires_at: card.expires_at,
  ladders: [summary(sd, mixed), summary(rd, mixed), summary(ski, mixed)], records: mixed,
}, parentApp.privateKey, CLOCK);
if (mismatched.ladders[1].rung_reached === card.ladders[1].rung_reached) throw new Error('the tampered demo should claim a higher Reading rung');

// Self-checks before writing: no future dates, every signature verifies, no notes on the card.
const verifies = (doc, jwk) => { const { proof, ...b } = doc; return crypto.verify(null, Buffer.from(canon(b)), crypto.createPublicKey({ key: jwk, format: 'jwk' }), Buffer.from(proof.signature, 'base64url')); };
for (const r of [...full, otterRec]) if (!verifies(r, r.mentor.public_key)) throw new Error('full record does not verify');
for (const r of records) if (!verifies(r, r.mentor.public_key) || hasNotes(r) || 'card_proof' in r) throw new Error('card record is wrong');
const dates = JSON.stringify([card, full]).match(/\d{4}-\d{2}-\d{2}T[\d:]+Z/g).filter((d) => d !== card.expires_at);
if (dates.some((d) => Date.parse(d) > Date.parse(CLOCK))) throw new Error('future date in the example');

fs.writeFileSync(OUT, JSON.stringify(card, null, 2) + '\n');
fs.writeFileSync(OUT_MISMATCHED, JSON.stringify(mismatched, null, 2) + '\n');
const b64 = (await import('node:zlib')).deflateRawSync(Buffer.from(JSON.stringify(card)), { level: 9 }).toString('base64url');
console.log(`Wrote ${path.relative(ROOT, OUT)}: ${card.ladders.map((s) => `${s.ladder.id} rung ${s.rung_reached}, ${s.can_dos_checked}/${s.can_dos_total}`).join('; ')}. Link fragment: ${b64.length + 3} characters. Also wrote ${path.relative(ROOT, OUT_MISMATCHED)} (one Reading check made for Otter; its summary claims rung ${mismatched.ladders[1].rung_reached}).`);
