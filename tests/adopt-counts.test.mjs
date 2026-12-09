// npm test: "Count me in" (Jordan, 9 Dec 2026). /api/adopt accepts only the allowed types, counts at most once
// per visitor per day, throttles, keeps only daily totals, sends a named public app to intake for review, and
// the public line stays hidden until the total is at least 1. Apache-2.0.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import adoptHandler, { ADOPT_TYPES, ADOPT_DAY_CAP, readAdopt } from '../api/adopt.js';
import { memoryRequestStore } from '../api/_requests.js';
import { _resetRequestVisitors, REQUEST_PER_HOUR } from '../api/_request-throttle.js';
import { ADOPT_TYPES as TOOL_TYPES, adoptersLine, sumAdoptDays, loadAdoptCounts, adoptTotal, refreshAdoptCounts } from '../tools/adopt-counts.mjs';
import { ADOPT_TYPES as CLIENT_TYPES } from '../clients/js/first-rungs.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const NOW = Date.parse('2026-12-09T15:00:00Z');
const call = (req, opts = {}) => new Promise((resolve) => {
  const headers = {};
  const res = { code: 200, setHeader(k, v) { headers[k] = v; }, status(c) { this.code = c; return this; }, json(j) { resolve({ code: this.code, j, headers }); } };
  adoptHandler({ method: 'POST', headers: { 'x-real-ip': '203.0.113.9', ...(req.headers || {}) }, ...req, ...(req.headers ? { headers: { 'x-real-ip': '203.0.113.9', ...req.headers } } : {}) }, res, { now: NOW, intake: async () => {}, ...opts });
});
const fresh = () => { process.env.GITHUB_TOKEN = 'test'; _resetRequestVisitors(); };

test('one list of types everywhere: the endpoint, the build step and the client library', () => {
  assert.deepEqual(ADOPT_TYPES, ['family-system', 'program', 'public-app', 'other']);
  assert.deepEqual(TOOL_TYPES, ADOPT_TYPES);
  assert.deepEqual(CLIENT_TYPES, ADOPT_TYPES);
});

test('allowlist: only known types; a name and URL only for a public app; nothing else accepted', () => {
  for (const type of ADOPT_TYPES) assert.deepEqual(readAdopt({ type }), { type, name: '', url: '' });
  for (const bad of [null, [], 'family-system', {}, { type: 'school' }, { type: 'Family-System' }, { type: ['program'] }, { type: 'other', email: 'a@b.c' }, { type: 'program', child: 'x' }]) {
    assert.ok(readAdopt(bad).error, JSON.stringify(bad));
  }
  assert.ok(readAdopt({ type: 'family-system', name: 'Our family' }).error, 'a family system never sends a name');
  assert.ok(readAdopt({ type: 'program', url: 'https://school.example' }).error);
  assert.deepEqual(readAdopt({ type: 'public-app', name: ' An  App ', url: 'https://app.example/x' }), { type: 'public-app', name: 'An App', url: 'https://app.example/x' });
  assert.ok(readAdopt({ type: 'public-app', name: 'x'.repeat(61) }).error);
  assert.ok(readAdopt({ type: 'public-app', name: 'App', url: 'http://app.example' }).error, 'https only');
  assert.ok(readAdopt({ type: 'public-app', name: 'App', url: 'javascript:alert(1)' }).error);
  assert.ok(readAdopt({ type: 'public-app', url: 'https://app.example' }).error, 'a URL needs a name');
  assert.equal(readAdopt({ type: 'public-app', name: '<b>App</b> @me' }).name, 'bApp/b me');
});

test('/api/adopt counts the type for the day, refuses unknown types, and keeps only totals', async () => {
  fresh();
  const store = memoryRequestStore({ cap: ADOPT_DAY_CAP });
  assert.equal((await call({ body: { type: 'family-system' } }, { store })).j.counted, true);
  assert.equal((await call({ body: JSON.stringify({ type: 'program' }), headers: { 'x-real-ip': '198.51.100.7' } }, { store })).code, 200, 'a text/plain JSON body is read too');
  assert.equal((await call({ body: { type: 'school' } }, { store })).code, 400);
  assert.equal((await call({ body: '{not json' }, { store })).code, 400);
  assert.equal((await call({ method: 'GET' }, { store })).code, 405);
  assert.deepEqual(store._peek(), { '2026-12-09': { 'family-system': 1, program: 1 } });
  const pre = await call({ method: 'OPTIONS' }, { store });
  assert.equal(pre.code, 204);
  assert.equal(pre.headers['Access-Control-Allow-Origin'], '*');
  delete process.env.GITHUB_TOKEN;
  assert.equal((await call({ body: { type: 'other' } }, { store })).code, 503);
});

test('throttle: one counted adoption per visitor per day; about 20 presses an hour, then 429', async () => {
  fresh();
  let adds = 0;
  const mem = memoryRequestStore({ cap: ADOPT_DAY_CAP });
  const store = { add: (d, k) => { adds++; return mem.add(d, k); } };
  assert.equal((await call({ body: { type: 'family-system' } }, { store })).j.counted, true);
  for (let i = 1; i < 5; i++) {
    const r = await call({ body: { type: i % 2 ? 'program' : 'other' } }, { store, now: NOW + i * 1000 });
    assert.equal(r.code, 200); assert.equal(r.j.counted, false);
  }
  assert.equal(adds, 1, 'repeats never reach the store');
  for (let i = 5; i < REQUEST_PER_HOUR; i++) await call({ body: { type: 'other' } }, { store, now: NOW + i * 1000 });
  const over = await call({ body: { type: 'other' } }, { store, now: NOW + 60e3 });
  assert.equal(over.code, 429);
  assert.ok(Number(over.headers['Retry-After']) > 0);
  assert.equal((await call({ body: { type: 'other' }, headers: { 'x-real-ip': '198.51.100.7' } }, { store })).j.counted, true, 'other visitors are not affected');
  assert.equal((await call({ body: { type: 'other' } }, { store, now: Date.parse('2026-12-10T16:00:00Z') })).j.counted, true, 'the next day counts again');
});

test('the site-wide daily cap answers 429 and lets the visitor try again later', async () => {
  fresh();
  const store = memoryRequestStore({ cap: 1 });
  assert.equal((await call({ body: { type: 'other' } }, { store })).j.counted, true);
  const full = await call({ body: { type: 'other' }, headers: { 'x-real-ip': '198.51.100.7' } }, { store });
  assert.equal(full.code, 429);
  store._peek()['2026-12-09'] = {};
  assert.equal((await call({ body: { type: 'other' }, headers: { 'x-real-ip': '198.51.100.7' } }, { store })).j.counted, true);
});

test('a named public app goes to intake for review; nothing else does, and a failed intake still counts', async () => {
  fresh();
  const sent = [];
  const store = memoryRequestStore();
  const intake = async (a) => { sent.push(a); };
  const r = await call({ body: { type: 'public-app', name: 'An App', url: 'https://app.example' } }, { store, intake });
  assert.deepEqual(r.j, { ok: true, counted: true, review: true });
  assert.deepEqual(sent, [{ type: 'public-app', name: 'An App', url: 'https://app.example' }]);
  await call({ body: { type: 'public-app' }, headers: { 'x-real-ip': '198.51.100.7' } }, { store, intake });
  await call({ body: { type: 'family-system' }, headers: { 'x-real-ip': '198.51.100.8' } }, { store, intake });
  assert.equal(sent.length, 1);
  const down = await call({ body: { type: 'public-app', name: 'B' }, headers: { 'x-real-ip': '198.51.100.9' } }, { store, intake: async () => { throw new Error('down'); } });
  assert.deepEqual(down.j, { ok: true, counted: true, review: false });
  assert.deepEqual(store._peek()['2026-12-09'], { 'public-app': 3, 'family-system': 1 });
});

test('the public line is hidden at zero, singular at one, and rounded once it grows', () => {
  for (const n of [0, -3, NaN, undefined, '0', 0.6]) assert.equal(adoptersLine(n), '', String(n));
  assert.equal(adoptersLine(1), 'Used by 1 family, school or app');
  assert.equal(adoptersLine(3), 'Used by 3 families, schools and apps');
  assert.equal(adoptersLine(19), 'Used by 19 families, schools and apps');
  assert.equal(adoptersLine(47), 'Used by 40+ families, schools and apps');
  assert.equal(adoptersLine(1234), 'Used by 1,230+ families, schools and apps');
});

test('day files are summed by type; unknown types and odd values are dropped', () => {
  assert.deepEqual(sumAdoptDays([{ 'family-system': 2, school: 9, other: -1, program: '3' }, { 'family-system': 1, 'public-app': 0 }]), { 'family-system': 3, program: 3 });
  const committed = loadAdoptCounts(ROOT);
  assert.equal(adoptTotal(committed), 0, 'the committed file starts at zero');
  assert.equal(adoptersLine(adoptTotal(committed)), '');
  assert.deepEqual(loadAdoptCounts(fs.mkdtempSync(path.join(os.tmpdir(), 'fr-adopt-'))), { as_of: null, types: {} });
});

test('the build hides the line at zero: both places draw it only when it has text', () => {
  const build = fs.readFileSync(path.join(ROOT, 'site', 'build.mjs'), 'utf8');
  const uses = build.match(/\$\{ADOPTERS_LINE \? `<p class="adopt-count">/g) || [];
  assert.equal(uses.length, 2, '/developers/ and the homepage adopters band');
  const dev = path.join(ROOT, 'site', 'dist', 'developers', 'index.html');
  if (fs.existsSync(dev) && adoptTotal(loadAdoptCounts(ROOT)) === 0) {
    assert.ok(!fs.readFileSync(dev, 'utf8').includes('class="adopt-count"'));
    assert.ok(!fs.readFileSync(path.join(ROOT, 'site', 'dist', 'index.html'), 'utf8').includes('class="adopt-count"'));
  }
});

test('refreshAdoptCounts skips without a key and sums the intake files with one', async () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'fr-adopt-'));
  fs.mkdirSync(path.join(root, 'catalog'));
  assert.equal((await refreshAdoptCounts({ root, env: {}, log: () => {} })).status, 'skipped');
  const files = { '2026-12-08.json': '{"family-system":2}', '2026-12-09.json': '{"public-app":1,"bogus":5}' };
  const fetchFn = async (url) => {
    if (url.endsWith('/contents/adopt')) return new Response(JSON.stringify(Object.keys(files).map((name) => ({ name, type: 'file' }))), { status: 200 });
    const name = url.split('/').pop();
    return files[name] ? new Response(files[name], { status: 200 }) : new Response('', { status: 404 });
  };
  const r = await refreshAdoptCounts({ root, env: { GITHUB_TOKEN: 'k' }, fetchFn, log: () => {}, now: new Date('2026-12-09T12:00:00Z') });
  assert.equal(r.status, 'ok');
  assert.deepEqual(loadAdoptCounts(root), { as_of: '2026-12-09', types: { 'family-system': 2, 'public-app': 1 } });
  assert.equal((await refreshAdoptCounts({ root, env: { GITHUB_TOKEN: 'k' }, fetchFn: async () => { throw new Error('offline'); }, log: () => {} })).status, 'error');
});
