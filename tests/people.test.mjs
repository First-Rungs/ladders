import test from 'node:test';
import assert from 'node:assert/strict';
import * as P from '../api/_people.js';
import { memoryStore, _setStore } from '../api/_people-store.js';
import { buildThanks } from '../api/_thanks.js';
import { issueStatus, parseContact, reviewUnits } from '../tools/people.mjs';
import { creditItems, privacyForms } from '../site/credit.mjs';
import confirm from '../api/confirm.js';
import manage from '../api/manage.js';
import { _resetVisitors } from '../api/_guard.js';

const SECRET = 'x'.repeat(40);
const ON = { PEOPLE_ENABLED: '1', PEOPLE_SECRET: SECRET };
function withEnv(env, fn) {
  const keep = { ...process.env };
  Object.assign(process.env, env);
  return Promise.resolve().then(fn).finally(() => { for (const k of Object.keys(env)) if (k in keep) process.env[k] = keep[k]; else delete process.env[k]; });
}
const T0 = Date.parse('2026-12-07T12:00:00Z');
const WORDS = 'the safety section on this rung should name a certified instructor and the learner should practise the knot ten times before any climb';
const tokenOf = (url) => decodeURIComponent(new URL(url).searchParams.get('t'));
function call(handler, req) {
  _resetVisitors();
  return new Promise((resolve) => {
    const res = { code: 200, headers: {}, setHeader(k, v) { this.headers[k] = v; }, status(c) { this.code = c; return this; }, send(b) { resolve({ code: this.code, body: b, headers: this.headers }); }, json(j) { resolve({ code: this.code, j }); } };
    handler({ headers: {}, ...req }, res);
  });
}

test('off by default: nothing is recorded and the endpoints say so', async () => {
  await withEnv({ PEOPLE_ENABLED: '' }, async () => {
    assert.equal(P.peopleEnabled(), false);
    const s = memoryStore();
    assert.deepEqual(await P.recordPending(s, { email: 'a@b.org', kind: 'review' }), { confirmUrl: null, flagged: false });
    assert.equal(Object.keys(s._peek().contributions).length, 0);
    assert.equal((await call(confirm, { method: 'GET', query: { t: 'x' } })).code, 404);
  });
  await withEnv({ PEOPLE_ENABLED: '1', PEOPLE_SECRET: 'short' }, () => assert.equal(P.peopleEnabled(), false));
});

test('tokens: signed, purpose-bound, expiring', () => {
  const t = P.signToken({ p: 'c', c: 'c_1', x: T0 + 1000 }, SECRET);
  assert.equal(P.verifyToken(t, 'c', T0, SECRET).c, 'c_1');
  assert.equal(P.verifyToken(t, 'm', T0, SECRET), null);
  assert.equal(P.verifyToken(t, 'c', T0 + 2000, SECRET), null);
  assert.equal(P.verifyToken(t, 'c', T0, 'y'.repeat(40)), null);
  const [data, sig] = t.split('.');
  const forged = Buffer.from(JSON.stringify({ p: 'c', c: 'c_2', x: T0 + 1000 })).toString('base64url');
  assert.equal(P.verifyToken(`${forged}.${sig}`, 'c', T0, SECRET), null);
  assert.equal(P.verifyToken(`${data}.${sig}.x`, 'c', T0, SECRET), null);
});

test('record, confirm (18+ only), and one person per email', async () => {
  await withEnv(ON, async () => {
    const s = memoryStore();
    const r1 = await P.recordPending(s, { email: ' Sam@Example.org ', name: 'Sam Rivera', credit: true, kind: 'review', ladder: 'hiking', issue: 418, units: 23, text: WORDS }, T0);
    assert.match(r1.confirmUrl, /^https:\/\/firstrungs\.org\/api\/confirm\/\?t=/);
    const c = Object.values(s._peek().contributions)[0];
    assert.equal(c.email, 'sam@example.org');
    assert.equal(c.status, 'pending');
    assert.equal((await P.confirmContribution(s, tokenOf(r1.confirmUrl), { adult: false }, T0)).reason, 'adult');
    const ok = await P.confirmContribution(s, tokenOf(r1.confirmUrl), { adult: true }, T0);
    assert.equal(ok.ok, true);
    const again = await P.confirmContribution(s, tokenOf(r1.confirmUrl), { adult: true }, T0);
    assert.equal(again.already, true);
    const r2 = await P.recordPending(s, { email: 'sam@example.org', name: 'Sam R.', credit: true, kind: 'change', ladder: 'camping', issue: 500 }, T0);
    await P.confirmContribution(s, tokenOf(r2.confirmUrl), { adult: true }, T0);
    const st = s._peek();
    assert.equal(Object.keys(st.people).length, 1);
    assert.ok(Object.values(st.contributions).every((x) => x.person === ok.person.id));
    assert.equal((await P.confirmContribution(s, tokenOf(r1.confirmUrl), { adult: true }, T0 + 31 * 86400000)).reason, 'expired');
  });
});

test('the latest form decides whether a person is named', async () => {
  await withEnv(ON, async () => {
    const s = memoryStore();
    const a = await P.recordPending(s, { email: 'a@example.org', name: 'A Person', credit: true, kind: 'change' }, T0);
    await P.confirmContribution(s, tokenOf(a.confirmUrl), { adult: true }, T0);
    const b = await P.recordPending(s, { email: 'a@example.org', name: 'A Person', credit: false, kind: 'change' }, T0);
    await P.confirmContribution(s, tokenOf(b.confirmUrl), { adult: true }, T0);
    assert.equal(Object.values(s._peek().people)[0].credit, false);
  });
});

test('a revoked address gets no new confirm link, and a slow store does not hold up the form', async () => {
  await withEnv(ON, async () => {
    const s = memoryStore({ ...P.emptyState(), revoked_emails: [P.emailKey('farm@example.org')] });
    assert.equal((await P.recordPending(s, { email: 'Farm@example.org', kind: 'change' }, T0)).confirmUrl, null);
    const slow = { update: () => new Promise((ok) => setTimeout(ok, 200)), read: async () => P.emptyState() };
    assert.deepEqual(await P.recordPending(slow, { email: 'a@example.org', kind: 'change' }, T0, 20), { confirmUrl: null, flagged: false });
  });
});

test('guards: throwaway addresses, daily limit per address, repeats across addresses', async () => {
  await withEnv(ON, async () => {
    const s = memoryStore();
    assert.equal((await P.recordPending(s, { email: 'x@mailinator.com', kind: 'change' }, T0)).confirmUrl, null);
    assert.equal(P.isDisposable('x@sub.yopmail.com'), true);
    assert.equal(P.isDisposable('x@example.org'), false);
    for (let i = 0; i < P.PER_EMAIL_PER_DAY; i++) assert.ok((await P.recordPending(s, { email: 'a@example.org', kind: 'change', issue: i }, T0)).confirmUrl);
    assert.equal((await P.recordPending(s, { email: 'a@example.org', kind: 'change' }, T0)).confirmUrl, null);
    assert.ok((await P.recordPending(s, { email: 'a@example.org', kind: 'change' }, T0 + 86400001)).confirmUrl);
    const first = await P.recordPending(s, { email: 'b@example.org', kind: 'change', text: WORDS }, T0);
    assert.equal(first.flagged, false);
    assert.equal((await P.recordPending(s, { email: 'b@example.org', kind: 'change', text: WORDS }, T0)).flagged, false, 'own words again is fine');
    assert.equal((await P.recordPending(s, { email: 'c@example.org', kind: 'change', text: WORDS.replace('ten', 'twelve') }, T0)).flagged, true);
    assert.equal(P.fingerprint('too short'), null);
  });
});

test('unconfirmed contributions are removed after 60 days', async () => {
  await withEnv(ON, async () => {
    const s = memoryStore();
    await P.recordPending(s, { email: 'a@example.org', kind: 'change' }, T0);
    await P.recordPending(s, { email: 'b@example.org', kind: 'change' }, T0 + 61 * 86400000);
    assert.deepEqual(Object.values(s._peek().contributions).map((c) => c.email), ['b@example.org']);
  });
});

async function seeded() {
  const s = memoryStore();
  const add = async (email, name, credit, issue, ladder, units = 1, at = T0) => {
    const r = await P.recordPending(s, { email, name, credit, kind: 'review', ladder, issue, units }, at);
    await P.confirmContribution(s, tokenOf(r.confirmUrl), { adult: true }, at);
  };
  await add('sam@example.org', 'Sam Rivera', true, 1, 'hiking', 23);
  await add('sam@example.org', 'Sam Rivera', true, 2, 'camping', 10);
  await add('lee@example.org', 'Lee Chen', true, 3, 'hiking', 40);
  await add('anon@example.org', 'Hidden Person', false, 4, 'hiking', 5);
  await add('lee@example.org', 'Lee Chen', true, 5, 'hiking', 9); // not accepted
  return s;
}

test('public export: accepted only, names only with consent, never an email', async () => {
  await withEnv(ON, async () => {
    const state = (await seeded())._peek();
    assert.ok(!P.publicExport(state, { issues: { 3: 'accepted' }, now: T0 }).people[0].maintainer_of, 'never from a typed name');
    Object.values(state.people).find((p) => p.name === 'Lee Chen').maintainer_of = ['hiking'];
    const out = P.publicExport(state, { issues: { 1: 'accepted', 2: 'accepted', 3: 'accepted', 4: 'accepted', 5: 'open' }, now: T0 });
    const text = JSON.stringify(out);
    assert.ok(!text.includes('@'), 'no email address');
    assert.ok(!text.includes('Hidden Person'));
    assert.deepEqual(out.people.map((p) => p.name), ['Sam Rivera', 'Lee Chen']);
    assert.deepEqual(out.people[1].maintainer_of, ['hiking']);
    assert.equal(out.people[1].contributions.length, 1, 'issue 5 is not accepted yet');
    assert.deepEqual(out.anonymous, { contributions: 1, units: 5, by_ladder: { hiking: 1 } });
    assert.deepEqual(P.rank(out, 'hiking').map((r) => r.name), ['Lee Chen', 'Sam Rivera']);
    assert.deepEqual(P.rank(out).map((r) => r.name), ['Sam Rivera', 'Lee Chen']);
    const revoked = P.publicExport(state, { issues: { 1: 'revoked', 2: 'accepted', 3: 'accepted' }, now: T0 });
    assert.equal(revoked.people.find((p) => p.name === 'Sam Rivera').contributions.length, 1);
    state.people[out.people[1].id].revoked = true;
    assert.ok(!P.publicExport(state, { issues: { 3: 'accepted' }, now: T0 }).people.some((p) => p.name === 'Lee Chen'));
  });
});

test('weekly cap on what counts', async () => {
  await withEnv(ON, async () => {
    const s = memoryStore();
    const issues = {};
    for (let i = 1; i <= P.WEEKLY_CAP + 3; i++) {
      const r = await P.recordPending(s, { email: 'busy@example.org', name: 'Busy Bee', credit: true, kind: 'change', issue: i, bulk: true }, T0);
      await P.confirmContribution(s, tokenOf(r.confirmUrl), { adult: true }, T0);
      issues[i] = 'accepted';
    }
    assert.equal(P.publicExport(s._peek(), { issues, now: T0 }).people[0].contributions.length, P.WEEKLY_CAP);
  });
});

test('manage link: change name, stop credit, delete everything', async () => {
  await withEnv(ON, async () => {
    const s = await seeded();
    assert.equal(await P.manageLinkFor(s, 'nobody@example.org', T0), null);
    const url = await P.manageLinkFor(s, 'SAM@example.org', T0);
    const t = tokenOf(url);
    assert.equal((await P.personFromManage(s, t, T0)).contributions.length, 2);
    await P.applyManage(s, t, { name: 'Samantha Rivera', credit: false }, T0);
    const p = Object.values(s._peek().people).find((x) => x.email === 'sam@example.org');
    assert.equal(p.name, 'Samantha Rivera');
    assert.equal(p.credit, false);
    assert.equal((await P.applyManage(s, t, { delete: true }, T0 + 61 * 60000)).ok, false, 'expired after an hour');
    await P.applyManage(s, t, { delete: true }, T0);
    const st = s._peek();
    assert.ok(!Object.values(st.people).some((x) => x.email === 'sam@example.org'));
    assert.ok(!Object.values(st.contributions).some((x) => x.email === 'sam@example.org'));
  });
});

test('confirm endpoint: GET shows a button and confirms nothing; POST confirms', async () => {
  await withEnv(ON, async () => {
    const s = memoryStore();
    _setStore(s);
    const r = await P.recordPending(s, { email: 'a@example.org', name: 'A <b>Person</b>', credit: true, kind: 'change', issue: 7 });
    const t = tokenOf(r.confirmUrl);
    const g = await call(confirm, { method: 'GET', query: { t } });
    assert.equal(g.code, 200);
    assert.match(g.body, /name="adult"/);
    assert.equal(g.headers['X-Robots-Tag'], 'noindex, nofollow');
    assert.equal(Object.values(s._peek().contributions)[0].status, 'pending');
    assert.equal((await call(confirm, { method: 'POST', body: { t } })).code, 400);
    const p = await call(confirm, { method: 'POST', body: `t=${encodeURIComponent(t)}&adult=yes` });
    assert.equal(p.code, 200);
    assert.ok(!p.body.includes('<b>Person</b>'), 'name is escaped');
    assert.match(p.body, /api\/manage\/\?t=/);
    assert.equal(Object.values(s._peek().contributions)[0].status, 'confirmed');
    const again = await call(confirm, { method: 'POST', body: `t=${encodeURIComponent(t)}&adult=yes` });
    assert.ok(!/api\/manage\/\?t=/.test(again.body), 'no fresh manage link from a reused confirm link');
    assert.equal((await call(confirm, { method: 'GET', query: { t: 'nope' } })).code, 400);
  });
});

test('manage endpoint never reveals whether an address is known', async () => {
  await withEnv({ ...ON, RESEND_API_KEY: '' }, async () => {
    _setStore(await seeded());
    const a = await call(manage, { method: 'POST', body: { email: 'sam@example.org' } });
    const b = await call(manage, { method: 'POST', body: { email: 'nobody@example.org' } });
    assert.equal(a.body, b.body);
  });
});

test('thank-you email carries only a confirm link this site signed', () => {
  const ok = 'https://firstrungs.org/api/confirm/?t=abc.def';
  assert.ok(buildThanks('review', '', ok).text.includes(ok));
  assert.ok(buildThanks('review', '', ok).html.includes(ok));
  assert.ok(!buildThanks('review', '', 'https://evil.example/api/confirm/?t=a').text.includes('evil'));
  assert.ok(!buildThanks('review', '').text.includes('Count it toward your name'));
});

test('migration helpers read the intake and public issues', () => {
  assert.deepEqual(parseContact('Public review: https://github.com/First-Rungs/ladders/issues/418\n\nName: Sam\nEmail: sam@example.org\nCredit by name: yes'), { issue: 418, email: 'sam@example.org', name: 'Sam', credit: true });
  assert.equal(parseContact('Public issue: https://github.com/First-Rungs/ladders/issues/9\n\nName: (none given)\nEmail: (none given)\nCredit by name: no').email, '');
  assert.equal(reviewUnits('**Summary:** 20 kept, 2 to change, 1 to remove.'), 23);
  assert.equal(issueStatus({ state: 'closed', state_reason: 'completed', labels: [] }), 'accepted');
  assert.equal(issueStatus({ state: 'open', labels: [{ name: 'accepted' }, { name: 'credit-revoked' }] }), 'revoked');
  assert.equal(issueStatus({ state: 'closed', state_reason: 'not_planned', labels: [] }), 'open');
});

test('"How credit works" describes the confirm step only when it is switched on', () => {
  assert.ok(!creditItems(false).join(' ').includes('confirm it'));
  assert.ok(!creditItems(false).join(' ').includes('accepted contributions'));
  assert.ok(creditItems(true).join(' ').includes('confirm it'));
  assert.ok(!privacyForms(false).includes('/api/manage/'));
  assert.ok(privacyForms(true).includes('/api/manage/'));
  for (const t of creditItems(true)) assert.ok(!/\bkids?\b|!/i.test(t), t);
});

test('a pending contribution keeps who referred the reviewer, privately', async () => {
  await withEnv(ON, async () => {
    const s = memoryStore();
    await P.recordPending(s, { email: 'r@example.org', name: 'Rae', credit: true, referredBy: ' Jordan  Clive ', kind: 'review', ladder: 'hiking', issue: 9 }, T0);
    await P.recordPending(s, { email: 'q@example.org', name: 'Quin', credit: true, kind: 'review', ladder: 'hiking', issue: 10 }, T0);
    const cs = Object.values(s._peek().contributions);
    assert.equal(cs.find((c) => c.email === 'r@example.org').referred_by, 'Jordan Clive');
    assert.ok(!('referred_by' in cs.find((c) => c.email === 'q@example.org')), 'absent when not given');
  });
});
