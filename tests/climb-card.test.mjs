// npm test: the Climb Card example (Draft v0.1) matches its schema, its signatures verify (in Node and
// in the viewer's own code), its summaries match the rule in docs/MENTOR-CHECKS.md section 12, and the
// viewer script talks to nothing but the public ladder feed.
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
  const t2 = clone(card); t2.records[1].results[1].result = 'yes';
  assert.equal(verify(t2.records[1], t2.records[1].mentor.public_key), false);
  assert.deepEqual(card.records[1], load('docs/examples/mentor-check-record.example.json'), 'the Mentor Check example record travels unchanged');
});

test('the viewer verifies the same signatures with Web Crypto', async () => {
  const ok = await FR.verifyClimbCard(card);
  assert.deepEqual([...ok.problems], []);
  assert.equal(ok.cardSig, true);
  for (const l of ok.ladders) for (const x of l.records) assert.equal(x.sig, true);
  const t = clone(card); t.records[1].results[1].result = 'yes';
  const bad = await FR.verifyClimbCard(t);
  assert.equal(bad.cardSig, false);
  assert.equal(bad.ladders[0].records.find((x) => x.record.record_id === t.records[1].record_id).sig, false);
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
  assert.equal(c2.reached.key, 'first-day');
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

test('schema refuses kid data and loose objects', () => {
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
    for (const [k, v] of Object.entries(node)) walk(v, `${at}/${k}`);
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
