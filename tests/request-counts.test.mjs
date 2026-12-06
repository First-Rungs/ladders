// npm test: request counts. Approximate count wording, summing the day files, a build step that skips quietly
// (no failure, no file change) when GITHUB_TOKEN is missing or GitHub fails, the /api/request function and the
// nightly rebuild function.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { mkTmp } from './tmpdir.mjs';
import vm from 'node:vm';
import { formatRequests, sumDays, refreshRequestCounts, loadRequestCounts, requestsFor, byAppearancesThenRequests, REQUEST_JS } from '../tools/request-counts.mjs';
import requestHandler, { REQUEST_LIMITS } from '../api/request.js';
import rebuildHandler from '../api/nightly-rebuild.js';
import { memoryRequestStore, isKnown, githubRequestStore } from '../api/_requests.js';
import { _resetVisitors } from '../api/_guard.js';
import { _resetRequestVisitors, _requestVisitorKeys, coalescingStore, REQUEST_PER_HOUR } from '../api/_request-throttle.js';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const tmpRoot = (body) => { const d = mkTmp('fr-req-'); fs.mkdirSync(path.join(d, 'catalog')); if (body !== undefined) fs.writeFileSync(path.join(d, 'catalog', 'request-counts.json'), body); return d; };
const quiet = () => {};

test('counts are shown approximately: nothing at 0, "A few" under 5, rounded down above', () => {
  assert.equal(formatRequests(0), '');
  assert.equal(formatRequests(undefined), '');
  assert.equal(formatRequests(-3), '');
  assert.equal(formatRequests(1), 'A few requests');
  assert.equal(formatRequests(4), 'A few requests');
  assert.equal(formatRequests(5), '5+ requests');
  assert.equal(formatRequests(9), '5+ requests');
  assert.equal(formatRequests(10), '10+ requests');
  assert.equal(formatRequests(47), '40+ requests');
  assert.equal(formatRequests(127), '120+ requests');
  assert.equal(formatRequests(999), '990+ requests');
  assert.equal(formatRequests(1234), '1,200+ requests');
});

test('day files are summed by kind; unknown kinds and odd ids are dropped', () => {
  const c = sumDays([
    { 'ladder:welding': 12, 'career:15-1252.00': 3, 'other:x': 9, 'ladder:<script>': 2, 'ladder:chess': 0, nocolon: 4 },
    { 'ladder:welding': 1 },
  ]);
  assert.deepEqual(c, { ladder: { welding: 13 }, career: { '15-1252.00': 3 } });
  assert.equal(requestsFor(c, 'ladder', 'welding'), 13);
  assert.equal(requestsFor(c, 'ladder', 'chess'), 0);
});

test('requests break ties after career appearances', () => {
  const counts = { ladder: { a: 1, b: 9 } };
  const list = [{ id: 'a', appearances: 5 }, { id: 'b', appearances: 5 }, { id: 'c', appearances: 7 }].sort(byAppearancesThenRequests(counts));
  assert.deepEqual(list.map((x) => x.id), ['c', 'b', 'a']);
});

test('without GITHUB_TOKEN the step skips, calls nothing and leaves the file alone', async () => {
  const body = '{"as_of":"2026-12-01","ladder":{"welding":7},"career":{}}\n';
  const root = tmpRoot(body);
  let called = false;
  const r = await refreshRequestCounts({ root, env: {}, fetchFn: () => { called = true; }, log: quiet });
  assert.equal(r.status, 'skipped');
  assert.equal(called, false);
  assert.equal(fs.readFileSync(path.join(root, 'catalog', 'request-counts.json'), 'utf8'), body);
});

test('a failed or refused GitHub call never fails the build', async () => {
  const root = tmpRoot('{"as_of":null,"ladder":{},"career":{}}\n');
  const refused = await refreshRequestCounts({ root, env: { GITHUB_TOKEN: 'k' }, fetchFn: async () => ({ ok: false, status: 401 }), log: quiet });
  assert.equal(refused.status, 'error');
  const down = await refreshRequestCounts({ root, env: { GITHUB_TOKEN: 'k' }, fetchFn: async () => { throw new Error('offline'); }, log: quiet });
  assert.equal(down.status, 'error');
  assert.deepEqual(loadRequestCounts(root).ladder, {});
});

test('with a token, the day files are summed into catalog/request-counts.json, and the token is not saved', async () => {
  const root = tmpRoot();
  const seen = [];
  const files = { '2026-12-06.json': { 'ladder:welding': 4 }, '2026-12-07.json': { 'ladder:welding': 2, 'career:15-1252.00': 1 } };
  const r = await refreshRequestCounts({ root, env: { GITHUB_TOKEN: 'secret' }, now: new Date('2026-12-08T12:00:00Z'), log: quiet,
    fetchFn: async (url, opts) => {
      seen.push([url, opts.headers.Authorization]);
      if (url.endsWith('/contents/requests')) return { ok: true, status: 200, json: async () => [...Object.keys(files), 'README.md'].map((name) => ({ name, type: 'file' })) };
      const name = url.split('/').pop();
      return { ok: true, status: 200, text: async () => JSON.stringify(files[name]) };
    } });
  assert.equal(r.status, 'ok');
  assert.ok(seen.every(([u, a]) => u.startsWith('https://api.github.com/repos/First-Rungs/intake/contents/requests') && a === 'Bearer secret'));
  assert.equal(seen.length, 3, 'README.md is not read');
  const saved = fs.readFileSync(path.join(root, 'catalog', 'request-counts.json'), 'utf8');
  assert.ok(!saved.includes('secret'));
  assert.deepEqual(JSON.parse(saved), { as_of: '2026-12-08', ladder: { welding: 6 }, career: { '15-1252.00': 1 } });
});

test('no requests folder yet means no requests', async () => {
  const root = tmpRoot();
  const r = await refreshRequestCounts({ root, env: { GITHUB_TOKEN: 't' }, log: quiet, fetchFn: async () => ({ ok: false, status: 404 }) });
  assert.equal(r.status, 'ok');
  assert.deepEqual(loadRequestCounts(root).ladder, {});
});

test('a missing counts file reads as no requests', () => {
  assert.deepEqual(loadRequestCounts(tmpRoot()), { as_of: null, ladder: {}, career: {} });
});

test('the command line step exits cleanly without a key', () => {
  const env = { ...process.env }; delete env.GITHUB_TOKEN;
  const outText = execFileSync(process.execPath, [path.join(ROOT, 'tools', 'request-counts.mjs')], { env, encoding: 'utf8' });
  assert.match(outText, /skipped/);
});

test('the committed counts file is valid and holds no key', () => {
  const raw = fs.readFileSync(path.join(ROOT, 'catalog', 'request-counts.json'), 'utf8');
  const j = JSON.parse(raw);
  assert.ok(j.ladder && j.career);
  assert.ok(!/key|bearer/i.test(raw));
});

// ---------- /api/request ----------
const call = (handler, req, opts) => new Promise((resolve) => {
  const res = { code: 200, setHeader() {}, status(c) { this.code = c; return this; }, json(j) { resolve({ code: this.code, j }); } };
  handler({ headers: { 'x-real-ip': '203.0.113.9', origin: 'https://firstrungs.org' }, ...req }, res, opts);
});

test('/api/request counts a known ladder or career for the day, and nothing else', async () => {
  process.env.GITHUB_TOKEN = 'test'; _resetVisitors(); _resetRequestVisitors();
  const store = memoryRequestStore();
  const now = Date.parse('2026-12-06T15:00:00Z');
  assert.equal((await call(requestHandler, { method: 'POST', body: { kind: 'ladder', id: 'welding' } }, { store, now })).code, 200);
  assert.equal((await call(requestHandler, { method: 'POST', body: JSON.stringify({ kind: 'career', id: '15-1252.00' }) }, { store, now })).code, 200);
  assert.equal((await call(requestHandler, { method: 'POST', body: { kind: 'ladder', id: 'not-a-ladder' } }, { store, now })).code, 400);
  assert.equal((await call(requestHandler, { method: 'POST', body: { kind: 'person', id: 'welding' } }, { store, now })).code, 400);
  assert.equal((await call(requestHandler, { method: 'GET' }, { store, now })).code, 405);
  assert.equal((await call(requestHandler, { method: 'POST', headers: { origin: 'https://evil.example' }, body: { kind: 'ladder', id: 'welding' } }, { store, now })).code, 403);
  assert.deepEqual(store._peek(), { '2026-12-06': { 'ladder:welding': 1, 'career:15-1252.00': 1 } });
  assert.ok(isKnown('career', '15-1252.00'));
});

const press = (id, opts, ip = '203.0.113.9') => call(requestHandler, { method: 'POST', headers: { 'x-real-ip': ip, origin: 'https://firstrungs.org' }, body: { kind: 'ladder', id } }, opts);

test('/api/request counts one request per page per visitor per day; repeats never reach the store', async () => {
  process.env.GITHUB_TOKEN = 'test'; _resetVisitors(); _resetRequestVisitors();
  let adds = 0;
  const mem = memoryRequestStore();
  const store = { add: (day, key) => { adds++; return mem.add(day, key); } };
  const now = Date.parse('2026-12-06T15:00:00Z');
  const first = await press('welding', { store, now });
  assert.equal(first.code, 200); assert.equal(first.j.counted, true);
  for (let i = 1; i < 5; i++) {
    const r = await press('welding', { store, now: now + i * 1000 });
    assert.equal(r.code, 200); assert.equal(r.j.counted, false);
  }
  assert.equal(adds, 1);
  assert.equal((await press('welding', { store, now }, '198.51.100.7')).j.counted, true, 'another visitor counts');
  assert.equal((await press('welding', { store, now: Date.parse('2026-12-07T00:30:00Z') })).j.counted, true, 'the next day counts again');
  assert.equal(mem._peek()['2026-12-06']['ladder:welding'], 2);
});

test('/api/request answers 429 with Retry-After after about 20 presses an hour, repeats included', async () => {
  process.env.GITHUB_TOKEN = 'test'; _resetVisitors(); _resetRequestVisitors();
  assert.equal(REQUEST_LIMITS.perHour, REQUEST_PER_HOUR); assert.ok(REQUEST_PER_HOUR <= 20);
  const store = memoryRequestStore();
  const now = Date.parse('2026-12-06T15:00:00Z');
  for (let i = 0; i < REQUEST_PER_HOUR; i++) assert.equal((await press(i % 2 ? 'welding' : 'nursing', { store, now: now + i })).code, 200);
  const headers = {};
  const over = await new Promise((resolve) => {
    const res = { code: 200, setHeader(k, v) { headers[k] = v; }, status(c) { this.code = c; return this; }, json(j) { resolve({ code: this.code, j }); } };
    requestHandler({ method: 'POST', headers: { 'x-real-ip': '203.0.113.9', origin: 'https://firstrungs.org' }, body: { kind: 'ladder', id: 'welding' } }, res, { store, now: now + 60e3 });
  });
  assert.equal(over.code, 429);
  assert.ok(Number(headers['Retry-After']) > 0 && Number(headers['Retry-After']) <= 3600);
  assert.equal((await press('welding', { store, now }, '198.51.100.7')).code, 200, 'other visitors are not affected');
  assert.equal((await press('plumbing', { store, now: now + 3601e3 })).code, 200, 'an hour later the visitor may press again');
});

test('/api/request: unknown IDs are refused before the throttle, and a 429 never reaches the store', async () => {
  process.env.GITHUB_TOKEN = 'test'; _resetVisitors(); _resetRequestVisitors();
  let adds = 0;
  const mem = memoryRequestStore();
  const store = { add: (day, key) => { adds++; return mem.add(day, key); } };
  const now = Date.parse('2026-12-06T15:00:00Z');
  for (let i = 0; i < 50; i++) assert.equal((await press('no-such-ladder', { store, now })).code, 400);
  assert.equal(_requestVisitorKeys().length, 0, 'unknown IDs do no throttle work');
  for (let i = 0; i < REQUEST_PER_HOUR; i++) await press(i % 2 ? 'welding' : 'nursing', { store, now: now + i });
  const before = adds;
  for (let i = 0; i < 10; i++) assert.equal((await press('plumbing', { store, now: now + 1000 + i })).code, 429);
  assert.equal(adds, before, 'no store call on a 429');
});

test('/api/request lets the visitor try again when the count could not be written', async () => {
  process.env.GITHUB_TOKEN = 'test'; _resetVisitors(); _resetRequestVisitors();
  let fail = true;
  const mem = memoryRequestStore();
  const store = { add: async (day, key) => { if (fail) throw new Error('GitHub 500'); return mem.add(day, key); } };
  const now = Date.parse('2026-12-06T15:00:00Z');
  const errs = console.error; console.error = () => {};
  try { assert.equal((await press('welding', { store, now })).code, 502); } finally { console.error = errs; }
  fail = false;
  assert.equal((await press('welding', { store, now: now + 1000 })).j.counted, true);
});

test('the request throttle keeps only hashed visitor keys, never a raw IP address', async () => {
  process.env.GITHUB_TOKEN = 'test'; _resetVisitors(); _resetRequestVisitors();
  await press('welding', { store: memoryRequestStore(), now: Date.parse('2026-12-06T15:00:00Z') }, '203.0.113.9');
  await press('welding', { store: memoryRequestStore(), now: Date.parse('2026-12-06T15:00:00Z') }, '2001:db8:1:2:3:4:5:6');
  const keys = _requestVisitorKeys();
  assert.equal(keys.length, 2);
  for (const k of keys) { assert.ok(!/203\.0\.113|2001:db8/i.test(k)); assert.match(k, /^[A-Za-z0-9_-]{22}$/); }
});

test('concurrent presses collapse into one GitHub read and one write', async () => {
  let gets = 0; let puts = 0; let file = { 'ladder:welding': 2 };
  const fetchFn = async (url, opts) => {
    if (opts.method === 'GET') { gets++; return { ok: true, status: 200, json: async () => ({ sha: 's', content: Buffer.from(JSON.stringify(file)).toString('base64') }) }; }
    puts++; file = JSON.parse(Buffer.from(JSON.parse(opts.body).content, 'base64').toString('utf8')); return { ok: true, status: 200 };
  };
  const store = coalescingStore(githubRequestStore({ fetchFn }), { delayMs: 5 });
  const keys = ['ladder:welding', 'ladder:welding', 'career:15-1252.00', 'ladder:nursing', 'ladder:welding'];
  const results = await Promise.all(keys.map((k) => store.add('2026-12-06', k)));
  assert.deepEqual(results, ['ok', 'ok', 'ok', 'ok', 'ok']);
  assert.equal(gets, 1); assert.equal(puts, 1);
  assert.deepEqual(file, { 'career:15-1252.00': 1, 'ladder:nursing': 1, 'ladder:welding': 5 });
  // A press while a write is running waits for it, then writes once more; nothing is lost.
  const a = store.add('2026-12-06', 'ladder:welding');
  await new Promise((ok) => setTimeout(ok, 8));
  const b = store.add('2026-12-06', 'ladder:welding');
  assert.deepEqual(await Promise.all([a, b]), ['ok', 'ok']);
  assert.equal(file['ladder:welding'], 7);
});

test('a failed collapsed write fails every press in its batch, and the next batch still runs', async () => {
  let n = 0;
  const inner = { addMany: async () => { n++; if (n === 1) throw new Error('GitHub 500'); return 'ok'; } };
  const store = coalescingStore(inner, { delayMs: 1 });
  const first = await Promise.allSettled([store.add('d', 'a'), store.add('d', 'b')]);
  assert.deepEqual(first.map((r) => r.status), ['rejected', 'rejected']);
  assert.equal(await store.add('d', 'c'), 'ok');
  assert.equal(n, 2);
});

// The button script, run against a tiny fake page.
function runButton(status) {
  const attrs = { 'data-req-kind': 'ladder', 'data-req-id': 'welding', 'aria-pressed': 'false' };
  const labelEl = { textContent: 'I want this' };
  let onClick = null;
  const btn = { getAttribute: (k) => attrs[k], setAttribute: (k, v) => { attrs[k] = String(v); }, querySelector: () => labelEl, addEventListener: (_, f) => { onClick = f; } };
  const ls = new Map(); const posts = [];
  const sandbox = {
    document: { querySelectorAll: () => [btn] },
    localStorage: { getItem: (k) => ls.get(k) ?? null, setItem: (k, v) => ls.set(k, v), removeItem: (k) => ls.delete(k) },
    fetch: (url, o) => { posts.push(JSON.parse(o.body)); return Promise.resolve({ status }); },
    Date, JSON, window: {},
  };
  vm.runInNewContext(REQUEST_JS, sandbox);
  return { click: () => onClick(), attrs, labelEl, ls, posts };
}

test('the request button marks "Requested", and on a 429 lets the visitor try again later', async () => {
  const ok = runButton(200);
  ok.click(); await new Promise((r) => setTimeout(r, 0));
  assert.equal(ok.attrs['aria-pressed'], 'true'); assert.equal(ok.labelEl.textContent, 'Requested'); assert.equal(ok.ls.size, 1);
  ok.click(); assert.equal(ok.posts.length, 1, 'a second press the same day sends nothing');
  const busy = runButton(429);
  busy.click(); await new Promise((r) => setTimeout(r, 0));
  assert.equal(busy.attrs['aria-pressed'], 'false');
  assert.equal(busy.labelEl.textContent, 'Please try again later');
  assert.equal(busy.ls.size, 0, 'the day mark is removed so a later press is sent');
  busy.click(); assert.equal(busy.posts.length, 2);
});

test('/api/request stores no IP address, only the day total', async () => {
  process.env.GITHUB_TOKEN = 'test'; _resetVisitors(); _resetRequestVisitors();
  const writes = [];
  const store = githubRequestStore({ repo: 'First-Rungs/intake', fetchFn: async (url, opts) => {
    if (opts.method === 'GET') return { ok: false, status: 404 };
    writes.push(Buffer.from(JSON.parse(opts.body).content, 'base64').toString('utf8'));
    return { ok: true, status: 201 };
  } });
  const r = await call(requestHandler, { method: 'POST', body: { kind: 'ladder', id: 'welding' } }, { store, now: Date.parse('2026-12-06T15:00:00Z') });
  assert.equal(r.code, 200);
  assert.equal(writes.length, 1);
  assert.deepEqual(JSON.parse(writes[0]), { 'ladder:welding': 1 });
  assert.ok(!writes[0].includes('203.0.113'));
});

test('a write conflict is retried', async () => {
  let puts = 0;
  const store = githubRequestStore({ fetchFn: async (url, opts) => {
    if (opts.method === 'GET') return { ok: true, status: 200, json: async () => ({ sha: 'x', content: Buffer.from('{"ladder:welding":2}').toString('base64') }) };
    puts++; return { ok: puts > 1, status: puts > 1 ? 200 : 409 };
  } });
  assert.equal(await store.add('2026-12-06', 'ladder:welding'), 'ok');
  assert.equal(puts, 2);
});

// ---------- /api/nightly-rebuild ----------
test('nightly rebuild does nothing without DEPLOY_HOOK_URL, and rebuilds at most once in 20 hours', async () => {
  delete process.env.DEPLOY_HOOK_URL; delete process.env.CRON_SECRET;
  const none = await call(rebuildHandler, { method: 'GET' }, { fetchFn: async () => { throw new Error('must not call'); } });
  assert.equal(none.code, 200); assert.ok(none.j.skipped);
  process.env.DEPLOY_HOOK_URL = 'https://api.vercel.com/v1/integrations/deploy/prj_x/abc';
  process.env.GITHUB_TOKEN = 'test';
  let last = null; let hooks = 0;
  const fetchFn = async (url, opts) => {
    if (url === process.env.DEPLOY_HOOK_URL) { hooks++; return { ok: true, status: 201 }; }
    if (opts.method === 'GET') return last ? { ok: true, status: 200, json: async () => ({ sha: 's', content: Buffer.from(last).toString('base64') }) } : { ok: false, status: 404 };
    last = Buffer.from(JSON.parse(opts.body).content, 'base64').toString('utf8'); return { ok: true, status: 200 };
  };
  const t = Date.parse('2026-12-06T09:23:00Z');
  assert.equal((await call(rebuildHandler, { method: 'GET' }, { fetchFn, now: t })).j.rebuilt, true);
  assert.ok((await call(rebuildHandler, { method: 'GET' }, { fetchFn, now: t + 3600e3 })).j.skipped);
  assert.equal((await call(rebuildHandler, { method: 'GET' }, { fetchFn, now: t + 24 * 3600e3 })).j.rebuilt, true);
  assert.equal(hooks, 2);
  process.env.CRON_SECRET = 'c';
  assert.equal((await call(rebuildHandler, { method: 'GET' }, { fetchFn, now: t + 48 * 3600e3 })).code, 401);
  delete process.env.CRON_SECRET; delete process.env.DEPLOY_HOOK_URL;
});

test('api/_careers.js is up to date (run: node tools/ladder-ids.mjs)', async () => {
  const { careerIds, renderCareers, CAREERS_OUT } = await import('../tools/ladder-ids.mjs');
  assert.equal(fs.readFileSync(CAREERS_OUT, 'utf8'), renderCareers(careerIds()), 'api/_careers.js is stale: run node tools/ladder-ids.mjs (or node site/build.mjs) and commit it');
});
