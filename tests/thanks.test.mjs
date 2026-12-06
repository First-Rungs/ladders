import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { buildThanks, sendThanks, _resetThanks, WHAT, COLORS, VIDEO_PAGE, VIDEO_THUMB } from '../api/_thanks.js';
import { FORMS } from '../api/_forms.js';
import submit from '../api/submit.js';
import review from '../api/review.js';
import { _resetVisitors } from '../api/_guard.js';

const ISSUE = 'https://github.com/First-Rungs/ladders/issues/9';

function withEnv(env, fn) {
  const keep = { ...process.env };
  Object.assign(process.env, env);
  return Promise.resolve(fn()).finally(() => { for (const k of Object.keys(env)) if (k in keep) process.env[k] = keep[k]; else delete process.env[k]; });
}
function mockFetch({ failResend = false } = {}) {
  const calls = [];
  globalThis.fetch = async (url, opts) => {
    if (opts.method === 'GET') return { ok: true, json: async () => [] };
    calls.push({ url, headers: opts.headers, body: JSON.parse(opts.body) });
    if (url.includes('resend.com')) return failResend ? { ok: false, status: 500, text: async () => 'down' } : { ok: true, json: async () => ({ id: 'e1' }) };
    return { ok: true, json: async () => ({ number: 9, html_url: ISSUE }) };
  };
  return calls;
}
function run(handler, body) {
  _resetVisitors();
  return new Promise((resolve) => {
    const res = { code: 200, status(c) { this.code = c; return this; }, json(j) { resolve({ code: this.code, j }); } };
    handler({ method: 'POST', body }, res);
  });
}

test('every form kind, and reviews, have thank-you wording', () => {
  for (const kind of [...Object.keys(FORMS).filter((k) => !FORMS[k].privateOnly), 'review']) assert.ok(WHAT[kind], kind); // private-only forms send no thank-you email
});

test('the message links the maintainer video with its thumbnail, and the issue', () => {
  const m = buildThanks('review', ISSUE);
  assert.equal(VIDEO_PAGE, 'https://firstrungs.org/contribute/maintain/');
  assert.ok(m.html.includes(`<a href="${VIDEO_PAGE}"`));
  assert.ok(m.html.includes(`<img src="${VIDEO_THUMB}"`));
  assert.ok(m.text.includes(VIDEO_PAGE));
  assert.ok(m.html.includes(ISSUE) && m.text.includes(ISSUE));
  assert.ok(fs.existsSync(new URL('../site/public/email/maintainer-video.jpg', import.meta.url)));
});

test('only a First Rungs issue link is ever included', () => {
  const m = buildThanks('change', 'https://evil.example/phish');
  assert.ok(!m.html.includes('evil') && !m.text.includes('evil'));
});

test('the message follows the voice guide', () => {
  for (const kind of Object.keys(WHAT)) {
    const { subject, text } = buildThanks(kind, ISSUE);
    const all = `${subject}\n${text}`;
    assert.ok(!/!/.test(all), 'no exclamation marks');
    assert.ok(!/\bkids?\b/i.test(all));
    assert.ok(!/\b(patrol|troop|mission|expedition|adventure|quest|awesome|amazing|powerful|epic|super)\b/i.test(all));
  }
});

test('inline email colors match brand/tokens.json', () => {
  const t = JSON.parse(fs.readFileSync(new URL('../brand/tokens.json', import.meta.url), 'utf8')).primitive.color;
  assert.equal(COLORS.white, t.white.$value);
  assert.equal(COLORS.ink, t.ink['900'].$value);
  assert.equal(COLORS.muted, t.ink['600'].$value);
  assert.equal(COLORS.green, t.green['600'].$value);
  assert.equal(COLORS.rule, t.ink['150'].$value);
});

test('nothing is sent until Resend is configured', async () => {
  _resetThanks();
  delete process.env.RESEND_API_KEY; delete process.env.THANKS_FROM;
  const calls = mockFetch();
  assert.equal(await sendThanks({ email: 'a@example.org', kind: 'review', issueUrl: ISSUE }), false);
  assert.equal(calls.length, 0);
});

const ENV = { GITHUB_TOKEN: 'x', RESEND_API_KEY: 're_test', THANKS_FROM: 'First Rungs <thanks@firstrungs.org>' };
const nom = { kind: 'nominate', elapsedSeconds: 30, ladder: 'skiing', ladderName: 'Skiing <b>Buy now http://spam.example</b>', expert_name: 'Alex Expert', why: 'PSIA Level 3', how_to_reach: 'alex@example.org', name: 'Visit http://spam.example', email: 'j@example.org', credit: true };

test('a form with an email sends one thank-you that carries none of the sender\'s words', () => withEnv(ENV, async () => {
  _resetThanks();
  const calls = mockFetch();
  const r = await run(submit, nom);
  assert.equal(r.j.ok, true);
  const mail = calls.filter((c) => c.url === 'https://api.resend.com/emails');
  assert.equal(mail.length, 1);
  assert.deepEqual(mail[0].body.to, ['j@example.org']);
  assert.equal(mail[0].body.from, ENV.THANKS_FROM);
  assert.equal(mail[0].headers['Idempotency-Key'], 'thanks-9');
  const s = JSON.stringify(mail[0].body);
  for (const w of ['spam.example', 'Alex Expert', 'Skiing', 'PSIA']) assert.ok(!s.includes(w), w);
  // A second form from the same address the same day is not thanked again.
  await run(submit, nom);
  assert.equal(calls.filter((c) => c.url.includes('resend.com')).length, 1);
}));

test('no email given, no thank-you', () => withEnv(ENV, async () => {
  _resetThanks();
  const calls = mockFetch();
  await run(submit, { ...nom, email: '' });
  assert.equal(calls.filter((c) => c.url.includes('resend.com')).length, 0);
}));

test('a failed send never fails the contribution', () => withEnv(ENV, async () => {
  _resetThanks();
  mockFetch({ failResend: true });
  const r = await run(submit, nom);
  assert.equal(r.code, 200);
  assert.equal(r.j.ok, true);
}));

test('a ladder review with an email is thanked too', () => withEnv(ENV, async () => {
  _resetThanks();
  const calls = mockFetch();
  const r = await run(review, { ladder: 'skiing', ladderName: 'Skiing', name: 'Pat', expertise: 'PSIA Level 3 instructor', email: 'pat@example.org', credit: true, elapsedSeconds: 60, overall: 'Looks right.', verdicts: {} });
  assert.equal(r.j.ok, true, JSON.stringify(r.j));
  const mail = calls.filter((c) => c.url.includes('resend.com'));
  assert.equal(mail.length, 1);
  assert.deepEqual(mail[0].body.to, ['pat@example.org']);
}));
