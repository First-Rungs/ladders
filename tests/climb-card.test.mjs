// npm test: the Climb Card example (Draft v0.1) matches its schema, its signatures verify (in Node and
// in the viewer's own code), its summaries match the rule in docs/MENTOR-CHECKS.md section 12, cards
// carry no notes, the demo is dated from a fixed clock, and the viewer talks to nothing but the feed.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';
import matter from 'gray-matter';
import YAML from 'yaml';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const load = (rel) => JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8'));
const ajv = new Ajv2020({ allErrors: true, strict: false });
addFormats(ajv);
for (const s of ['mentor-check-request', 'mentor-check-record', 'climb-card']) ajv.addSchema(load(`schema/${s}.schema.json`), `${s}.schema.json`);
const validCard = ajv.getSchema('climb-card.schema.json');
const card = load('docs/examples/climb-card.example.json');
const clone = (o) => JSON.parse(JSON.stringify(o));
const canon = (v) => Array.isArray(v) ? '[' + v.map(canon).join(',') + ']'
  : v && typeof v === 'object' ? '{' + Object.keys(v).sort().map((k) => JSON.stringify(k) + ':' + canon(v[k])).join(',') + '}'
  : JSON.stringify(v);
const verify = (doc, jwk) => { const { proof, ...body } = doc; return crypto.verify(null, Buffer.from(canon(body)), crypto.createPublicKey({ key: jwk, format: 'jwk' }), Buffer.from(proof.signature, 'base64url')); };

// The viewer script, run as-is in a sandbox with the browser APIs it uses.
const SRC = fs.readFileSync(path.join(ROOT, 'site', 'public', 'js', 'climb-card.js'), 'utf8');
const fetched = [];
const sandbox = { crypto: globalThis.crypto, TextEncoder, TextDecoder, atob, btoa, Blob, URL, CompressionStream, DecompressionStream, Promise, JSON, Date, Math, Number, String, Array, Object, Error, setTimeout,
  fetch: (u) => { fetched.push(u); return Promise.reject(new Error('no network in tests')); } };
sandbox.globalThis = sandbox;
vm.runInNewContext(SRC, sandbox);
const FR = sandbox.FirstRungs;

// A feed-shaped ladder (as site/build.mjs writes /feed/v1/ladders/<id>.json) from the repo files.
const feedLadder = (id) => {
  const header = YAML.parse(fs.readFileSync(path.join(ROOT, 'ladders', id, 'ladder.yaml'), 'utf8'));
  const dir = path.join(ROOT, 'ladders', id, 'rungs');
  const rungs = fs.readdirSync(dir).filter((f) => f.endsWith('.md')).map((f) => matter(fs.readFileSync(path.join(dir, f), 'utf8')).data)
    .sort((a, b) => header.size === 'skill' ? a.order - b.order : a.rung - b.rung)
    .map((r) => ({ ...r, can_dos: r.can_dos || [], key: header.size === 'skill' ? r.slug : String(r.rung) }));
  return { ladder: header, rungs };
};

test('example card matches its schema', () => {
  assert.ok(validCard(card), JSON.stringify(validCard.errors));
});

test('card and every embedded record verify, and fail when content changes', () => {
  assert.ok(verify(card, card.issuer.public_key), 'card signature');
  for (const r of card.records) assert.ok(verify(r, r.mentor.public_key), `record ${r.record_id}`);
  const t1 = clone(card); t1.ladders[0].can_dos_checked += 1;
  assert.equal(verify(t1, card.issuer.public_key), false);
  const t2 = clone(card); t2.records[1].results[1].result = 'not-yet';
  assert.equal(verify(t2.records[1], t2.records[1].mentor.public_key), false);
});

test('cards carry mentor display names, never notes (card form, section 12)', () => {
  for (const r of card.records) {
    assert.ok(r.mentor.display_name, 'mentor display name travels');
    assert.ok(!('card_proof' in r), 'no card_proof on a card');
    for (const x of r.results) assert.ok(!('note' in x), `no note on ${x.can_do_id}`);
  }
  // The schema and the viewer refuse a card whose record carries a note.
  const n = clone(card); n.records[1].results[0].note = 'Great work';
  assert.equal(validCard(n), false);
  assert.ok(FR._climbCard.shapeProblems(n).includes('records must not carry notes'));
  const cp = clone(card); cp.records[0].card_proof = cp.records[0].proof;
  assert.equal(validCard(cp), false);
});

test('a record with a note signs its card form too, and both forms verify', () => {
  const ex = load('docs/examples/mentor-check-record.example.json');
  const { privateKey, publicKey } = crypto.generateKeyPairSync('ed25519');
  const { kty, crv, x } = publicKey.export({ format: 'jwk' });
  const { proof: _p, ...body } = { ...ex, mentor: { ...ex.mentor, public_key: { kty, crv, x } } };
  const sig = (doc) => crypto.sign(null, Buffer.from(canon(doc)), privateKey).toString('base64url');
  const cardForm = ({ proof, card_proof, ...b }) => ({ ...b, results: b.results.map(({ note, ...r }) => r) });
  assert.ok(body.results.some((r) => r.note), 'the example has a note');
  const full = { ...body, card_proof: { alg: 'Ed25519', created: body.created_at, signature: sig(cardForm(body)) } };
  const rec = { ...full, proof: { alg: 'Ed25519', created: body.created_at, signature: sig(full) } };
  assert.ok(ajv.getSchema('mentor-check-record.schema.json')(rec), 'a record with card_proof is valid');
  assert.ok(verify(rec, rec.mentor.public_key), 'the full record verifies by the section 6 rule');
  const onCard = { ...cardForm(rec), proof: rec.card_proof };
  assert.ok(verify(onCard, onCard.mentor.public_key), 'the card form verifies with card_proof');
  const tampered = clone(onCard); tampered.results[0].result = 'not-yet';
  assert.equal(verify(tampered, onCard.mentor.public_key), false);
});

test('the demo shows mastery, dated from a fixed clock with no future dates', () => {
  const byId = Object.fromEntries(card.ladders.map((s) => [s.ladder.id, s]));
  assert.ok(Number(byId['software-development'].rung_reached) >= 60, 'one field ladder high on the climb');
  assert.equal(byId.skiing.rung_reached, 'whole-mountain', 'the skiing skill ladder complete');
  assert.ok(Number(byId.reading.rung_reached) < Number(byId['software-development'].rung_reached));
  assert.equal(card.created_at, '2026-12-04T17:00:00Z');
  assert.equal(Date.parse(card.expires_at) - Date.parse(card.created_at), 90 * 864e5, '90-day default expiry');
  const dates = JSON.stringify(card).match(/\d{4}-\d{2}-\d{2}T[\d:]+Z/g).filter((d) => d !== card.expires_at);
  for (const d of dates) assert.ok(Date.parse(d) <= Date.parse(card.created_at), `future date ${d}`);
});

test('the viewer shows an expired card as expired', async () => {
  const live = await FR.verifyClimbCard(card, '2026-12-05T00:00:00Z');
  assert.equal(live.expired, false);
  const old = await FR.verifyClimbCard(card, Date.parse(card.expires_at) + 1000);
  assert.equal(old.expired, true);
  assert.equal(old.cardSig, true);
});

test('field ladder dots are spaced by rung value, with a minimum gap', () => {
  const rungs = [0, 10, 20, 30, 40, 50, 55, 60, 70, 80, 90, 100].map((n) => ({ number: n }));
  const p = [...FR._climbCard.trackPositions(rungs, true, 6)];
  for (let i = 1; i < p.length; i++) assert.ok(p[i] - p[i - 1] >= 5.9, `gap ${p[i - 1]} → ${p[i]}`);
  assert.equal(p[0], 0); assert.equal(p[p.length - 1], 100);
  assert.ok(Math.abs(p[2] - 20) < 0.01 && Math.abs(p[10] - 90) < 0.01, 'evenly spaced rungs stay where they are');
  assert.ok(p[5] < 50 && p[6] - p[5] >= 5.9, '50 and 55 are pushed apart');
  assert.deepEqual([...FR._climbCard.trackPositions([{}, {}, {}], false, 6)], [0, 50, 100], 'skill ladders space rungs evenly');
});

test('the viewer verifies the same signatures with Web Crypto', async () => {
  const ok = await FR.verifyClimbCard(card);
  assert.deepEqual([...ok.problems], []);
  assert.equal(ok.cardSig, true);
  for (const l of ok.ladders) for (const x of l.records) assert.equal(x.sig, true);
  const t = clone(card); t.records[1].results[1].result = 'not-yet';
  const bad = await FR.verifyClimbCard(t);
  assert.equal(bad.cardSig, false);
  assert.equal(bad.ladders.flatMap((l) => l.records).find((x) => x.record.record_id === t.records[1].record_id).sig, false);
});

test('summaries match what the records support (rung reached rule)', async () => {
  const result = await FR.verifyClimbCard(card);
  for (const l of result.ladders) {
    const s = l.summary;
    const calc = FR._climbCard.computeLadder(s, l.records, feedLadder(s.ladder.id));
    assert.equal(calc.reached ? calc.reached.key : null, s.rung_reached, `${s.ladder.id} rung reached`);
    assert.equal(calc.checked, s.can_dos_checked, `${s.ladder.id} can-dos checked`);
    assert.equal(calc.total, s.can_dos_total, `${s.ladder.id} can-dos total`);
    assert.equal(calc.lastChecked, s.last_checked_at, `${s.ladder.id} last checked`);
    assert.deepEqual([...calc.notCounted], []);
    assert.deepEqual([...s.record_ids].sort(), card.records.filter((r) => r.ladder.id === s.ladder.id).map((r) => r.record_id).sort());
  }
  // A gated can-do without its Safety Gate, or a signature that fails, is not counted.
  const sk = result.ladders.find((l) => l.summary.ladder.id === 'skiing');
  const noGate = sk.records.map((x) => ({ ...x, record: { ...x.record, results: x.record.results.map(({ safety_gate, ...r }) => r) } }));
  const c2 = FR._climbCard.computeLadder(sk.summary, noGate, feedLadder('skiing'));
  // Highest rung with every can-do checked (decided): rungs whose gates are missing drop out, and stay visible.
  assert.equal(c2.reached.key, 'steeper-and-variable');
  assert.equal(c2.states[c2.rungs.findIndex((r) => r.key === 'green-runs')], 'part');
  assert.equal(c2.states[c2.rungs.findIndex((r) => r.key === 'whole-mountain')], 'part');
  assert.ok(c2.notCounted.some((n) => n.why === 'Safety Gate not affirmed'));
  const c3 = FR._climbCard.computeLadder(sk.summary, sk.records.map((x) => ({ ...x, sig: false })), feedLadder('skiing'));
  assert.equal(c3.checked, 0);
  assert.equal(c3.reached, null);
});

test('link fragments round-trip with standard deflate-raw', async () => {
  const frag = await FR.encodeClimbCard(card);
  assert.match(frag, /^c=[A-Za-z0-9_-]+$/);
  assert.deepEqual(JSON.parse(JSON.stringify(await FR.decodeClimbCard('https://firstrungs.org/card/#' + frag))), card);
  const fromNode = 'c=' + zlib.deflateRawSync(Buffer.from(JSON.stringify(card))).toString('base64url');
  assert.deepEqual(JSON.parse(JSON.stringify(await FR.decodeClimbCard('#' + fromNode))), card);
  assert.ok(frag.length < 8000, `demo link fragment is ${frag.length} characters`);
});

test('schema refuses data about the child and loose objects', () => {
  const a = clone(card); a.kid_photo = 'https://example.org/p.jpg';
  assert.equal(validCard(a), false);
  const b = clone(card); b.kid_nickname = 'A'.repeat(25);
  assert.equal(validCard(b), false);
  const c = clone(card); c.ladders[0].location = 'Sundance';
  assert.equal(validCard(c), false);
  const d = clone(card); d.issuer.email = 'parent@example.org';
  assert.equal(validCard(d), false);
  const open = [];
  const walk = (node, at) => {
    if (Array.isArray(node)) return node.forEach((n, i) => walk(n, `${at}/${i}`));
    if (!node || typeof node !== 'object') return;
    if ((node.type === 'object' || node.properties) && node.additionalProperties !== false && !node.$ref) open.push(at);
    for (const [k, v] of Object.entries(node)) if (k !== 'not') walk(v, `${at}/${k}`); // a "not" forbids; it never lets data in
  };
  walk(load('schema/climb-card.schema.json'), 'card');
  assert.deepEqual(open, []);
  assert.deepEqual([...FR._climbCard.shapeProblems(a)], ['unexpected field "kid_photo"']);
});

test('the viewer script fetches nothing but the public feed', async () => {
  const code = SRC.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
  assert.equal((code.match(/\bfetch\(/g) || []).length, 1, 'exactly one fetch call');
  assert.match(code, /return fetch\(feedUrl\(feedBase, rel\)/, 'and it only takes URLs from feedUrl');
  for (const banned of ['XMLHttpRequest', 'sendBeacon', 'WebSocket', 'EventSource', 'importScripts', 'import(', 'new Image', 'localStorage', 'sessionStorage', 'indexedDB', 'document.cookie', '.src =', 'navigator.']) {
    assert.ok(!code.includes(banned), `viewer must not use ${banned}`);
  }
  const hosts = [...code.matchAll(/https?:\/\/[^'"\s)]+/g)].map((m) => m[0]).filter((u) => !/^http:\/\/www\.w3\.org\//.test(u));
  assert.deepEqual([...new Set(hosts)], ['https://firstrungs.org'], 'no other host is named');
  const feed = 'https://firstrungs.org/feed/v1/';
  assert.equal(FR._climbCard.feedUrl(feed, 'index.json'), 'https://firstrungs.org/feed/v1/index.json');
  assert.equal(FR._climbCard.feedUrl(feed, 'ladders/skiing.json'), 'https://firstrungs.org/feed/v1/ladders/skiing.json');
  assert.equal(FR._climbCard.feedUrl(feed, '/icons/skiing.svg'), 'https://firstrungs.org/icons/skiing.svg');
  for (const bad of ['https://tracker.example/x.json', '//evil.example/feed/v1/index.json', '/api/submit', '/card/index.json', 'index.json?c=abc', '/icons/skiing.svg#c=1']) {
    assert.throws(() => FR._climbCard.feedUrl(feed, bad), /Not a feed URL/, bad);
  }
  // Rendering never sends the card: with no DOM, fetches happen only for the feed.
  fetched.length = 0;
  const host = { shadowRoot: null, attachShadow() { return (this.shadowRoot = { innerHTML: '', querySelectorAll: () => [] }); }, setAttribute() {} };
  await FR.renderClimbCard(host, card, { feed });
  assert.ok(fetched.length > 0);
  for (const u of fetched) assert.ok(u.startsWith(feed) || u.startsWith('https://firstrungs.org/icons/'), u);
  assert.ok(!fetched.some((u) => u.includes('Bear') || u.includes(card.card_id)));
});

test('expiry is required, and checks no summary lists are flagged, not silently dropped', async () => {
  const e = clone(card); delete e.expires_at;
  assert.equal(validCard(e), false, 'schema requires expires_at');
  assert.ok(FR._climbCard.shapeProblems(e).includes('expires_at'));
  const u = clone(card); u.ladders[0].record_ids = u.ladders[0].record_ids.slice(1);
  const r = await FR.verifyClimbCard(u);
  assert.equal(r.unlisted, 1);
  assert.equal((await FR.verifyClimbCard(card)).unlisted, 0);
});

test('badge SVG escapes ladder names and rung titles, and never draws the nickname', async () => {
  const result = await FR.verifyClimbCard(card);
  const l = result.ladders[0];
  const evil = '"><script>alert(1)</script><x a="';
  const lj = feedLadder(l.summary.ladder.id);
  lj.rungs = lj.rungs.map((r) => ({ ...r, title: evil }));
  const view = { summary: l.summary, records: l.records, name: evil, size: lj.ladder.size, calc: FR._climbCard.computeLadder(l.summary, l.records, lj) };
  const svg = FR.climbCardBadge(view, 'https://firstrungs.org/card/#c="><script>');
  assert.ok(!svg.includes('<script'), 'no script element');
  assert.ok(!svg.includes(evil) && svg.includes('&quot;&gt;&lt;script&gt;'), 'names are escaped, so no attribute break-out');
  assert.ok(!svg.includes(card.kid_nickname), 'no nickname on the badge');
});

// Ruled 4 Dec 2026 (option A): a check counts on a card only when the nickname bound in its signed
// record matches the card's. Mismatched checks show as "Not this card's" and count toward nothing.
test('every record on the demo card carries the card\'s own nickname', () => {
  for (const r of card.records) assert.equal(r.kid_nickname, card.kid_nickname, r.record_id);
});

test('a check made for another nickname is "Not this card\'s": shown, never counted, not on the badge', async () => {
  const mm = load('docs/examples/climb-card.mismatched.example.json');
  assert.ok(validCard(mm), JSON.stringify(validCard.errors));
  assert.ok(verify(mm, mm.issuer.public_key), 'card signature verifies');
  for (const r of mm.records) assert.ok(verify(r, r.mentor.public_key), `record ${r.record_id} verifies`);
  const other = mm.records.filter((r) => r.kid_nickname !== mm.kid_nickname);
  assert.equal(other.length, 1, 'exactly one record made for another nickname');
  assert.equal(other[0].ladder.id, 'reading');

  const result = await FR.verifyClimbCard(mm);
  assert.equal(result.cardSig, true);
  assert.equal(result.notMine, 1);
  assert.equal((await FR.verifyClimbCard(card)).notMine, 0);
  const rd = result.ladders.find((l) => l.summary.ladder.id === 'reading');
  const otherX = rd.records.find((x) => x.record.record_id === other[0].record_id);
  assert.equal(otherX.sig, true, 'its mentor signature is fine');
  assert.equal(otherX.mine, false);

  const calc = FR._climbCard.computeLadder(rd.summary, rd.records, feedLadder('reading'));
  const honest = card.ladders.find((s) => s.ladder.id === 'reading');
  assert.equal(calc.reached.key, honest.rung_reached, 'rung reached comes from Bear\'s own checks');
  assert.equal(calc.checked, honest.can_dos_checked, 'counts exclude the other nickname\'s check');
  assert.notEqual(rd.summary.rung_reached, calc.reached.key, 'the card\'s summary claims more, and is flagged');
  const yesIds = other[0].results.filter((x) => x.result === 'yes').map((x) => x.can_do_id);
  for (const id of yesIds) assert.ok(calc.notCounted.some((n) => n.id === id && /^Not this card's/.test(n.why)), `${id} shown as not this card's`);

  const svg = FR.climbCardBadge({ summary: rd.summary, records: rd.records, name: 'Reading', size: 'field', calc }, 'https://firstrungs.org/card/#c=x');
  assert.ok(svg.includes(`Rung ${honest.rung_reached} · Foundations`), 'badge shows the rung Bear\'s checks support');
  assert.ok(svg.includes(`${honest.can_dos_checked} of ${calc.total} can-dos`), 'badge counts exclude it');
});

test('re-labelling a record to the card\'s nickname breaks the mentor\'s signature', async () => {
  const mm = load('docs/examples/climb-card.mismatched.example.json');
  const i = mm.records.findIndex((r) => r.kid_nickname !== mm.kid_nickname);
  const t = clone(mm); t.records[i].kid_nickname = mm.kid_nickname;
  assert.equal(verify(t.records[i], t.records[i].mentor.public_key), false);
  const r = await FR.verifyClimbCard(t);
  const x = r.ladders.flatMap((l) => l.records).find((y) => y.record.record_id === t.records[i].record_id);
  assert.equal(x.mine, true);
  assert.equal(x.sig, false, 'so it still does not count');
});

test('field ladder rung lines name the zone, as on the site', () => {
  assert.deepEqual([0, 49, 50, 80, 89, 90, 100].map(FR._climbCard.zoneOf), ['Foundations', 'Foundations', 'Commit', 'Commit', 'Commit', 'Master', 'Master']);
});
