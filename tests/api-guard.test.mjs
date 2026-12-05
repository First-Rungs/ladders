// The website form functions' limits: ladder-ID allowlist, per-visitor rate
// limit and site-wide cap (api/_guard.js). Apache-2.0.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import review from '../api/review.js';
import submit from '../api/submit.js';
import { LADDER_IDS } from '../api/_ladders.js';
import { _resetVisitors, visitorWait, siteWideWait, ipPrefix, waitText, PER_VISITOR, SITE_WIDE } from '../api/_guard.js';
import { ladderIds, render, OUT } from '../tools/ladder-ids.mjs';

const HOUR = 3600e3;
function call(handler, body, { ip = '203.0.113.5', recent = [] } = {}) {
  process.env.GITHUB_TOKEN = 'x';
  const calls = [];
  globalThis.fetch = async (url, opts) => {
    calls.push({ url, method: opts.method });
    if (opts.method === 'GET') return { ok: true, json: async () => recent };
    return { ok: true, json: async () => ({ number: 3, html_url: 'https://github.com/First-Rungs/ladders/issues/3' }) };
  };
  return new Promise((resolve) => {
    const headers = {};
    const res = { code: 200, setHeader(k, v) { headers[k] = v; }, status(c) { this.code = c; return this; }, json(j) { resolve({ code: this.code, j, calls, headers }); } };
    handler({ method: 'POST', body, headers: { 'x-real-ip': ip } }, res);
  });
}
const rev = { ladder: 'skiing', ladderName: 'Skiing', name: 'Pat', expertise: 'PSIA Level 3', elapsedSeconds: 300, rungs: [] };
const sug = { kind: 'change', elapsedSeconds: 30, ladder: 'leadership', ladderName: 'Leadership', rung: '50', whats_wrong: 'x', expertise: 'y' };

test('api/_ladders.js is up to date (run: node tools/ladder-ids.mjs)', () => {
  assert.equal(fs.readFileSync(OUT, 'utf8'), render(ladderIds()), 'api/_ladders.js is stale: run node tools/ladder-ids.mjs (or node site/build.mjs) and commit it');
  for (const id of fs.readdirSync('ladders')) if (fs.existsSync(path.join('ladders', id, 'ladder.yaml'))) assert.ok(LADDER_IDS.has(id), `${id} missing from the allowlist`);
});

test('unknown but well-formed ladder IDs are refused by both forms', async () => {
  _resetVisitors();
  const a = await call(review, { ...rev, ladder: 'not-a-real-ladder' });
  assert.equal(a.code, 400); assert.equal(a.calls.length, 0);
  const b = await call(submit, { ...sug, ladder: 'not-a-real-ladder' });
  assert.equal(b.code, 400); assert.equal(b.calls.length, 0);
  assert.equal((await call(submit, sug)).code, 200, 'a published ladder still works');
  assert.equal((await call(review, rev)).code, 200);
});

test('per-visitor limit: the sixth send in ten minutes gets 429 with Retry-After; other visitors are unaffected', async () => {
  _resetVisitors();
  const max = PER_VISITOR[0].max;
  for (let i = 0; i < max; i++) assert.equal((await call(submit, sug)).code, 200);
  const r = await call(submit, sug);
  assert.equal(r.code, 429); assert.equal(r.calls.length, 0, 'nothing sent to GitHub');
  assert.ok(Number(r.headers['Retry-After']) > 0);
  assert.match(r.j.error, /saved in this browser/);
  assert.equal((await call(review, rev)).code, 429, 'shared across both forms');
  assert.equal((await call(submit, sug, { ip: '198.51.100.9' })).code, 200, 'another visitor');
});

test('per-visitor windows slide and the day cap holds', () => {
  _resetVisitors();
  const req = { headers: { 'x-forwarded-for': '192.0.2.1, 10.0.0.1' } };
  let t = 0;
  for (let i = 0; i < PER_VISITOR[0].max; i++) assert.equal(visitorWait(req, t), 0);
  assert.ok(visitorWait(req, t) > 0);
  t += PER_VISITOR[0].windowMs; // the ten-minute window has passed
  let sent = PER_VISITOR[0].max;
  while (sent < PER_VISITOR[1].max) { if (visitorWait(req, t) === 0) sent++; else t += PER_VISITOR[0].windowMs; }
  t += PER_VISITOR[0].windowMs;
  assert.ok(visitorWait(req, t) > 0, 'day cap');
  assert.equal(visitorWait(req, PER_VISITOR[1].windowMs + 1 + t), 0, 'a day later');
});

test('site-wide cap counts recent website issues on GitHub', async () => {
  _resetVisitors();
  const now = Date.now();
  const busy = Array.from({ length: SITE_WIDE.perHour }, (_, i) => ({ created_at: new Date(now - i * 60e3).toISOString() }));
  const r = await call(review, rev, { recent: busy });
  assert.equal(r.code, 429); assert.equal(r.calls.filter((c) => c.method === 'POST').length, 0);
  assert.match(r.calls[0].url, /labels=from-website/);
  const old = Array.from({ length: SITE_WIDE.perHour }, (_, i) => ({ created_at: new Date(now - 2 * HOUR - i * 60e3).toISOString() }));
  assert.equal((await call(review, rev, { recent: old, ip: '198.51.100.2' })).code, 200, 'older issues only count toward the day');
  const day = Array.from({ length: SITE_WIDE.perDay }, (_, i) => ({ created_at: new Date(now - 2 * HOUR - i * 60e3).toISOString() }));
  assert.equal((await call(submit, sug, { recent: day, ip: '198.51.100.3' })).code, 429, 'day cap');
});

test('site-wide count failing open still sends (per-visitor limit remains)', async () => {
  globalThis.fetch = async () => { throw new Error('network'); };
  const orig = console.error; console.error = () => {};
  try { assert.equal(await siteWideWait('First-Rungs/ladders', 'x'), 0); } finally { console.error = orig; }
});

test('IPv6 visitors are counted by /64; IPv4 by address', () => {
  assert.equal(ipPrefix('203.0.113.5'), '203.0.113.5');
  assert.equal(ipPrefix('2001:db8:a:b:1:2:3:4'), '2001:db8:a:b::/64');
  assert.equal(ipPrefix('2001:db8::1'), '2001:db8:0:0::/64');
  assert.equal(ipPrefix('2001:0db8:0000:000a::ffff'), '2001:db8:0:a::/64');
  _resetVisitors();
  for (let i = 0; i < PER_VISITOR[0].max; i++) assert.equal(visitorWait({ headers: { 'x-real-ip': `2001:db8:1:2::${i + 1}` } }, 0), 0);
  assert.ok(visitorWait({ headers: { 'x-real-ip': '2001:db8:1:2:ffff::9' } }, 0) > 0, 'same /64, new address');
  assert.equal(visitorWait({ headers: { 'x-real-ip': '2001:db8:1:3::1' } }, 0), 0, 'another /64');
});

test('a request the form refuses does not use up a visitor\'s sends', async () => {
  _resetVisitors();
  for (let i = 0; i < PER_VISITOR[0].max + 2; i++) assert.equal((await call(submit, { ...sug, ladder: 'not-a-real-ladder' })).code, 400);
  assert.equal((await call(submit, sug)).code, 200);
});

test('waits are given in plain words', () => {
  assert.equal(waitText(5), 'about a minute');
  assert.equal(waitText(600), '10 minutes');
  assert.equal(waitText(20 * 3600), 'about 20 hours');
});
