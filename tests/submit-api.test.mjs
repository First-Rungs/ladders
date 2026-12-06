import test from 'node:test';
import assert from 'node:assert/strict';
import handler from '../api/submit.js';
import { _resetVisitors } from '../api/_guard.js';

function call(body, { failIntake = false } = {}) {
  process.env.GITHUB_TOKEN = 'x';
  const calls = [];
  _resetVisitors();
  globalThis.fetch = async (url, opts) => {
    if (opts.method === 'GET') return { ok: true, json: async () => [] }; // site-wide count (tests/api-guard.test.mjs)
    calls.push({ url, method: opts.method, body: JSON.parse(opts.body) });
    if (failIntake && url.includes('/intake/')) return { ok: false, status: 500, text: async () => 'boom' };
    return { ok: true, json: async () => ({ number: 9, html_url: 'https://github.com/First-Rungs/ladders/issues/9' }) };
  };
  return new Promise((resolve) => {
    const res = { code: 200, status(c) { this.code = c; return this; }, json(j) { resolve({ code: this.code, j, calls }); } };
    handler({ method: 'POST', body }, res);
  });
}
const nom = { kind: 'nominate', elapsedSeconds: 30, ladder: 'skiing', ladderName: 'Skiing', expert_name: 'Alex Expert', why: 'PSIA Level 3, ski school director', how_to_reach: 'alex@example.org', name: 'Jordan', email: 'j@example.org', credit: true };

test('nomination keeps the nominee private', async () => {
  const r = await call(nom);
  assert.equal(r.j.ok, true);
  const pub = r.calls[0].body;
  assert.ok(!JSON.stringify(pub).includes('Alex Expert'));
  assert.ok(!JSON.stringify(pub).includes('alex@example.org'));
  assert.ok(!JSON.stringify(pub).includes('j@example.org'));
  assert.match(pub.body, /PSIA Level 3/);
  assert.deepEqual(pub.labels, ['nomination', 'from-website', 'ladder:skiing']);
  assert.match(r.calls[1].url, /First-Rungs\/intake/);
  assert.match(r.calls[1].body.body, /Alex Expert/);
});
test('a failed private save closes the public issue and reports an error', async () => {
  const r = await call(nom, { failIntake: true });
  assert.equal(r.code, 502);
  assert.equal(r.calls.at(-1).method, 'PATCH');
});
test('suggest a change: required fields, neutralised text, anonymous by choice', async () => {
  const base = { kind: 'change', elapsedSeconds: 30, ladder: 'leadership', ladderName: 'Leadership', rung: '50', whats_wrong: 'Ask @org <script>', expertise: 'Teacher', name: 'Sam', credit: false };
  const r = await call(base);
  assert.equal(r.j.ok, true);
  assert.ok(!r.calls[0].body.body.includes('Sam'));
  assert.ok(!r.calls[0].body.body.includes('<script>'));
  assert.ok(!r.calls[0].body.body.includes('@org'));
  assert.equal((await call({ ...base, whats_wrong: '' })).code, 400);
  assert.equal((await call({ ...base, ladder: '../x' })).code, 400);
});
test('new ladder needs no ladder id; select options are enforced', async () => {
  const b = { kind: 'new-ladder', elapsedSeconds: 30, field: 'Welding', size: 'Not sure', whats_missing: 'x', expertise: 'y' };
  assert.equal((await call(b)).j.ok, true);
  assert.equal((await call({ ...b, size: 'Huge' })).code, 400);
});
test('rejects unknown forms, bots and odd input', async () => {
  assert.equal((await call({ kind: 'hack', elapsedSeconds: 30 })).code, 400);
  assert.equal((await call({ ...nom, website: 'x' })).calls.length, 0);
  assert.equal((await call({ ...nom, elapsedSeconds: 1 })).code, 400);
  assert.equal((await call({ ...nom, why: { a: 1 } })).code, 400); // not text: treated as empty, no crash
  assert.equal((await call({ ...nom, why: JSON.parse('{"toString":1}') })).code, 400);
  assert.equal((await call({ ...nom, elapsedSeconds: JSON.parse('{"valueOf":1,"toString":1}') })).code, 400);
  assert.equal((await call({ ...nom, kind: JSON.parse('{"toString":1}') })).code, 400);
  assert.equal((await call({ kind: '__proto__', elapsedSeconds: 30 })).code, 400);
});
test('adopt form: files a public [Adopter] issue and checks its link and choices; no field shadows the form kind or the hidden field', async () => {
  const { FORMS } = await import('../api/_forms.js');
  for (const k of ['kind', 'website', 'name', 'email', 'credit', 'elapsedSeconds', 'ladderName']) assert.ok(!Object.hasOwn(FORMS.adopt.fields, k), `adopt form must not use the reserved field "${k}"`);
  const b = { kind: 'adopt', elapsedSeconds: 30, organization: 'Example Academy', org_type: 'School or college', org_url: 'https://example.org', role: 'Both', how: 'We use the Carpentry ladder.', listing: 'Not yet', name: 'Pat', email: 'p@example.org', credit: true };
  const r = await call(b);
  assert.equal(r.j.ok, true);
  const pub = r.calls[0].body;
  assert.equal(pub.title, '[Adopter] Example Academy');
  assert.deepEqual(pub.labels, ['adopter', 'from-website']);
  assert.ok(!JSON.stringify(pub).includes('p@example.org'));
  assert.equal((await call({ ...b, org_url: 'example.org' })).code, 400);
  assert.equal((await call({ ...b, listing: 'Maybe' })).code, 400);
  assert.equal((await call({ ...b, org_type: '' })).code, 400);
});
test('app form: files a public [App] issue for review and reserves no shared field', async () => {
  const { FORMS } = await import('../api/_forms.js');
  for (const k of ['kind', 'website', 'name', 'email', 'credit', 'elapsedSeconds', 'ladderName']) assert.ok(!Object.hasOwn(FORMS.app.fields, k), `app form must not use "${k}"`);
  const b = { kind: 'app', elapsedSeconds: 30, app_name: 'Example App', maker: 'Example Co', app_url: 'https://example.org', platforms: 'Web', uses: 'The feed', data: 'On the device', privacy_url: 'https://example.org/privacy', messaging: 'No', email: 'm@example.org' };
  const r = await call(b);
  assert.equal(r.j.ok, true);
  assert.equal(r.calls[0].body.title, '[App] Example App');
  assert.deepEqual(r.calls[0].body.labels, ['app-review', 'from-website']);
  assert.equal((await call({ ...b, messaging: 'Maybe' })).code, 400);
  assert.equal((await call({ ...b, privacy_url: 'no' })).code, 400);
});
