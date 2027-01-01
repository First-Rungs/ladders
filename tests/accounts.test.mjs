// npm test: accounts and receipts on the server (api/_accounts.js, api/portal.js, api/receipt.js; docs/PORTAL.md,
// docs/MENTOR-CHECKS.md section 19). The steps run against a copy in memory and, where Postgres is installed, against the
// drafted database itself (db/). Nothing here reaches a real database, sends an email or is switched on.
import { test, after, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import portal from '../api/portal.js';
import receipt from '../api/receipt.js';
import * as A from '../api/_accounts.js';
import { supabaseDb, databaseReady, _setDb } from '../api/_accounts-db.js';
import { signToken } from '../api/_people.js';
import { portalMode, levelFor } from '../api/_portal.js';
import { _resetVisitors } from '../api/_guard.js';
import * as P from '../site/app/protocol.js';
import * as L from '../site/app/receipts.js';
import { memoryDb } from './accounts-memory.mjs';
import { postgresDb } from './accounts-postgres.mjs';

const LIVE = { VERCEL_ENV: 'production', PORTAL_LIVE: '1', PEOPLE_ENABLED: '1', PEOPLE_SECRET: 'x'.repeat(32), SUPABASE_URL: 'https://example.supabase.co', SUPABASE_SECRET_KEY: 'sb_secret_test', RESEND_API_KEY: 'r', THANKS_FROM: 'a@b.co' };
const env = (e = {}) => { for (const k of Object.keys(LIVE)) delete process.env[k]; Object.assign(process.env, e); };
let mails = [], logs = []; const realFetch = globalThis.fetch;
beforeEach(() => { env(LIVE); _resetVisitors(); mails = []; logs = []; console.error = (...x) => logs.push(x.join(' ')); globalThis.fetch = async (url, o) => { assert.match(String(url), /resend\.com/, 'only email leaves'); mails.push(JSON.parse(o.body)); return { ok: true, status: 200, json: async () => ({}) }; }; });
after(() => { globalThis.fetch = realFetch; env(); _setDb(null); pg?.stop(); });

const send = (fn) => (body, method = 'POST') => new Promise((done) => { const res = { code: 200, headers: {}, setHeader(k, v) { this.headers[k] = v; }, status(c) { this.code = c; return this; }, json(j) { done({ code: this.code, headers: this.headers, ...j }); } }; fn({ method, headers: {}, body }, res); });
const post = send(portal), look = send(receipt);
const phone = async () => ({ ...(await P.newKeys()), display_name: 'Coach Dana' }), family = await P.newKeys();
const check = async (mentor) => P.makeRecord({ mentor, request: await P.makeRequest({ family, learner: { nickname: 'Juniper' }, ladderEntry: { id: 'skiing-field', version: '1.0.0', content_hash: 'sha256:x' }, canDoIds: ['skiing-field-40-head-1'], link: 'https://family.example/', app: { id: 'org.example.family-app', name: 'Sample Family App' } }), results: [{ can_do_id: 'skiing-field-40-head-1', result: 'yes', note: 'Steady.' }] });
const claimed = async (mentor) => L.makeClaim(await check(mentor), mentor);
const code = () => /is (\d{6})\./.exec(mails.at(-1).text)[1], token = () => /#join=(\S+)/.exec(mails.at(-1).text)[1];
const signIn = async (email, name = 'Dana Reyes') => { const { signin } = await post({ action: 'join', email, signing: true, profile: { name } }); return (await post({ action: 'open', signin, code: code(), adult: true })).session; };

const pg = postgresDb(); await pg?.ready;
for (const [where, db] of [['memory', memoryDb()], ...(pg ? [['Postgres', pg]] : [])]) {
  const on = (name, fn) => test(`${where}: ${name}`, async () => { _setDb(db); await fn(); });

  on('a mentor signs in with a name, an email and a code, 18 or older, and the code works once', async () => {
    const j = await post({ action: 'join', email: ' Dana@Example.org ', signing: true, profile: { name: 'Dana Reyes', fields: ['skiing-field'], evidence: 'https://example.org/x' } });
    assert.equal(j.ok, true); assert.deepEqual(mails[0].to, ['dana@example.org']); assert.ok(!(await db.dump()).includes(code()), 'the code itself is not kept');
    const wrong = String((Number(code()) + 1) % 1000000).padStart(6, '0');
    assert.match((await post({ action: 'open', signin: j.signin, code: wrong, adult: true })).error, /not the code/);
    assert.match((await post({ action: 'open', signin: j.signin, code: code() })).error, /18 or older/);
    const o = await post({ action: 'open', signin: j.signin, code: code(), adult: true });
    assert.deepEqual(o.profile, { name: 'Dana Reyes', email: 'dana@example.org', credit: false, fields: [], expertise: '', evidence: '', interests: '', agree: false }, 'signing asks for a name and nothing more');
    assert.match((await post({ action: 'open', signin: j.signin, code: code(), adult: true })).error, /no longer works/);
    assert.match((await post({ action: 'open', token: token(), adult: true })).error, /already been used/, 'one email is used once, by code or by link');
  });
  on('five wrong codes end a sign-in, and one address gets five emails a day', async () => {
    const { signin } = await post({ action: 'join', email: 'guess@example.org', signing: true, profile: { name: 'G' } }), right = code(), wrong = right === '000000' ? '000001' : '000000';
    for (let i = 0; i < 5; i++) await post({ action: 'open', signin, code: wrong, adult: true });
    assert.match((await post({ action: 'open', signin, code: right, adult: true })).error, /no longer works/);
    _resetVisitors(); for (let i = 0; i < 5; i++) await A.startSignIn(db, 'guess@example.org', { name: 'G' });
    assert.equal((await A.startSignIn(db, 'guess@example.org', { name: 'G' })).mail, null);
    for (const bad of ['nope', 'a@mailinator.com']) { const r = await A.startSignIn(db, bad, { name: 'G' }); assert.equal(r.mail, null); assert.match(r.id, /^j_/, 'the page cannot tell'); }
  });
  on('a receipt is kept for a signed check, a family app can ask, and the mentor can withdraw it', async () => {
    const session = await signIn('coach@example.org', 'Coach Lee'), mentor = await phone(), claim = await claimed(mentor);
    const kept = await post({ action: 'receipt', session, claim }); assert.equal(kept.ok, true);
    assert.equal((await post({ action: 'receipt', session, claim })).on, kept.on, 'sending it again changes nothing');
    assert.deepEqual((({ code: c, headers, ...r }) => r)(await look({ fingerprint: claim.fingerprint })), { ok: true, state: 'signed', on: kept.on, mentor: 'Coach Lee' });
    const mine = await post({ action: 'account', session }); assert.equal(mine.account.email, 'coach@example.org'); assert.deepEqual(mine.receipts, [{ fingerprint: claim.fingerprint, on: kept.on }]);
    assert.equal((await look({ fingerprint: `sha256:${'0'.repeat(64)}` })).state, 'none');
    assert.equal((await post({ action: 'withdraw', session: await signIn('other@example.org'), fingerprint: claim.fingerprint })).code, 400, 'only their own');
    assert.equal((await post({ action: 'withdraw', session, fingerprint: claim.fingerprint })).ok, true);
    assert.equal((await look({ fingerprint: claim.fingerprint })).state, 'withdrawn');
    const all = await db.dump(); for (const s of ['Juniper', 'Steady', 'skiing-field-40', 'family-app']) assert.ok(!all.includes(s), s);
  });
  on('a new phone joins the same account, and a key or a check of someone else is refused', async () => {
    const a = await signIn('two-phones@example.org'), one = await phone(), two = await phone(), claim = await claimed(one);
    assert.equal((await post({ action: 'receipt', session: a, claim })).ok, true); assert.equal((await post({ action: 'receipt', session: a, claim: await claimed(two) })).ok, true);
    assert.equal((await post({ action: 'account', session: a })).receipts.length, 2);
    const b = await signIn('thief@example.org');
    assert.equal((await post({ action: 'receipt', session: b, claim: await claimed(one) })).why, 'key');
    assert.equal((await post({ action: 'receipt', session: b, claim: { ...claim, public_key: (await phone()).jwk } })).why, 'signature');
    for (const extra of [{ ladder: 'skiing-field' }, { public_key: { ...claim.public_key, name: 'Juniper' } }]) assert.equal((await post({ action: 'receipt', session: a, claim: { ...claim, ...extra } })).why, 'shape');
    assert.equal((await post({ action: 'receipt', session: 'x.y', claim })).code, 401);
  });
  on('one account has a daily limit', async () => {
    const o = await post({ action: 'open', signin: (await post({ action: 'join', email: 'many@example.org', signing: true, profile: { name: 'M' } })).signin, code: code(), adult: true }), who = await A.personOf(db, o.session), at = (n) => ({ p_id: who.id, p_key: 'k-many', p_fingerprint: `sha256:${String(n).repeat(64)}`, p_per_day: 2 });
    for (const n of [1, 2]) assert.ok((await db.call('receipt_add', at(n))).on); assert.deepEqual(await db.call('receipt_add', at(3)), { error: 'too-many' });
  });
  on('closing an account deletes the person; receipts lose the name, or go too if that is ruled instead', async () => {
    for (const keep of [true, false]) {
      const email = `leaving-${keep}@example.org`, session = await signIn(email, 'Leaving Soon'), claim = await claimed(await phone()); await post({ action: 'receipt', session, claim });
      if (keep === A.KEEP_RECEIPTS) assert.equal((await post({ action: 'close', session })).ok, true); else await A.closeAccount(db, await A.personOf(db, session), keep);
      const r = await look({ fingerprint: claim.fingerprint }); assert.deepEqual([r.state, r.mentor], keep ? ['signed', null] : ['none', undefined]);
      assert.ok(!(await db.dump()).includes(email)); assert.ok(!(await db.dump()).includes(claim.public_key.x)); assert.equal((await post({ action: 'account', session })).code, 401, 'signed out everywhere');
    }
  });
  on('a link someone else asked for rewrites nothing; a signed-in person changes their own details, never their standing', async () => {
    const form = { name: 'Pat', fields: ['welding', 'nope'], agree: true, evidence: 'https://example.org/x', verified_fields: ['welding'], maintainer_of: ['welding'], lead: true };
    await post({ action: 'join', email: 'pat@example.org', profile: form }); const { session, profile } = await post({ action: 'open', token: token(), adult: true });
    assert.deepEqual([profile.fields, profile.agree], [['welding'], true]);
    await post({ action: 'join', email: 'pat@example.org', profile: { ...form, name: 'Someone Else', credit: true } }); assert.equal((await post({ action: 'open', token: token(), adult: true })).profile.name, 'Pat');
    assert.equal((await post({ action: 'profile', session, profile: { ...form, name: "Pat O'Neil", credit: true, fields: ['cycling', 'welding'] } })).profile.name, "Pat O'Neil");
    const p = await A.personOf(db, session); assert.deepEqual([p.credit, p.lead, p.maintainer_of, p.portal.verified_fields, levelFor(p, { id: 'welding' })], [true, false, [], [], 'contributor']);
    await db.maintain(p.id, 'cycling'); assert.equal(levelFor(await A.personOf(db, session), { id: 'cycling' }), 'maintainer');
    assert.equal(await A.personOf(db, token()), null, 'a sign-in link is not a session');
  });
  on('verifying: only the Lead, only after looking, never oneself, and never an address on the page', async () => {
    const join = async (email, name) => { await post({ action: 'join', email, profile: { name, fields: ['baking-and-pastry'], agree: true } }); _resetVisitors(); return (await post({ action: 'open', token: token(), adult: true })).session; };
    const lead = await join('lead@example.org', 'Lee Lead'), rosa = await join('rosa@example.org', 'Rosa'), leadId = (await A.personOf(db, lead)).id, rosaId = (await A.personOf(db, rosa)).id; await db.set(leadId, { lead: true });
    const say = (session, o = {}) => post({ action: 'verify', session, id: rosaId, field: 'baking-and-pastry', verified: true, looked: true, ...o });
    assert.equal((await post({ action: 'people', session: rosa })).code, 403); assert.equal((await say(rosa)).code, 403); assert.equal((await post({ action: 'people' })).code, 401);
    const list = (await post({ action: 'people', session: lead })).people; assert.ok(list.some((x) => x.id === rosaId && x.field === 'baking-and-pastry')); assert.ok(!JSON.stringify(list).includes('@'));
    assert.match((await say(lead, { looked: false })).error, /Look at/); assert.match((await say(lead, { id: leadId })).error, /themselves/); assert.match((await say(lead, { field: 'welding' })).error, /did not choose/); assert.match((await say(lead, { id: 'p_none' })).error, /No such person/);
    assert.equal((await say(lead)).ok, true); assert.equal(levelFor(await A.personOf(db, rosa), { id: 'baking-and-pastry' }), 'reviewer');
    assert.ok(!(await post({ action: 'people', session: lead })).people.some((x) => x.id === rosaId), 'no longer waiting');
    await say(lead, { verified: false }); assert.equal(levelFor(await A.personOf(db, rosa), { id: 'baking-and-pastry' }), 'contributor', 'the newest decision counts');
    assert.deepEqual(await A.setVerified(db, { id: rosaId, field: 'baking-and-pastry', verified: true, looked: true, by: null }), { ok: true }, 'the maintainers\' tool');
    await db.set(rosaId, { revoked: true }); assert.equal(await A.personOf(db, rosa), null);
  });
}

test('Postgres: an app\'s public key can call nothing and read nothing', { skip: !pg && 'Postgres is not installed' }, async () => {
  for (const role of ['anon', 'authenticated']) {
    await assert.rejects(pg.call('receipt_look', { p_fingerprint: 'x' }, role), /permission denied/); await assert.rejects(pg.call('people_waiting', {}, role), /permission denied/);
    await assert.rejects(pg.psql(`set role ${role}; select * from people`), /permission denied/);
  }
});
test('Postgres: a code ends after fifteen minutes and a link after seven days', { skip: !pg && 'Postgres is not installed' }, async () => {
  _setDb(pg); const { signin } = await post({ action: 'join', email: 'late@example.org', signing: true, profile: { name: 'Late' } });
  await pg.psql(`update signins set created_at = now() - interval '16 minutes' where id = '${signin}'`);
  assert.match((await post({ action: 'open', signin, code: code(), adult: true })).error, /no longer works/); assert.ok((await post({ action: 'open', token: token(), adult: true })).session);
  await post({ action: 'join', email: 'later@example.org', signing: true, profile: { name: 'Later' } }); await pg.psql("update signins set created_at = now() - interval '8 days' where email = 'later@example.org'");
  assert.ok((await post({ action: 'open', token: token(), adult: true })).error);
});
test('switched off: no database means no accounts, and a preview never touches one', async () => {
  let touched = 0; _setDb({ call: async () => { touched++; } });
  env({ ...LIVE, SUPABASE_SECRET_KEY: '' }); assert.equal(portalMode(), 'off'); assert.equal((await post({ action: 'join', email: 'a@example.org' })).code, 404); assert.equal((await look({ fingerprint: `sha256:${'0'.repeat(64)}` })).code, 404);
  env({ ...LIVE, SUPABASE_URL: 'https://evil.example/' }); assert.equal(databaseReady(), false);
  env({ ...LIVE, VERCEL_ENV: 'preview' }); for (const action of ['join', 'open', 'account', 'receipt', 'withdraw', 'close', 'profile', 'people']) assert.equal((await post({ action })).code, 400, action);
  assert.equal((await look({ fingerprint: `sha256:${'0'.repeat(64)}` })).code, 404); assert.equal(touched, 0); assert.equal(mails.length, 0);
});
test('a family app sends a fingerprint in the body and nothing else', async () => {
  _setDb(memoryDb()); const f = `sha256:${'0'.repeat(64)}`;
  for (const bad of [{}, { fingerprint: 'x' }, { fingerprint: f, nickname: 'Juniper' }, '{', null]) assert.equal((await look(bad)).code, 400);
  assert.equal((await look({ fingerprint: f }, 'GET')).code, 405); const pre = await look(undefined, 'OPTIONS'); assert.equal(pre.code, 200); assert.equal(pre.headers['Access-Control-Allow-Origin'], '*');
});
test('the database is asked with the secret key in its own header, and a failure logs no fingerprint, name or address', async () => {
  let asked; globalThis.fetch = async (url, o) => { asked = { url: String(url), ...o }; return { ok: false, status: 500 }; };
  _setDb(supabaseDb()); const f = `sha256:${'a'.repeat(64)}`; assert.equal((await look({ fingerprint: f })).code, 503);
  assert.equal(asked.url, 'https://example.supabase.co/rest/v1/rpc/receipt_look'); assert.equal(asked.headers.apikey, 'sb_secret_test'); assert.equal(asked.headers.Authorization, undefined); assert.ok(!asked.url.includes('aaaa'));
  assert.equal((await post({ action: 'account', session: signToken({ p: 's', u: 'p_1', x: Date.now() + 1000 }) })).code, 503);
  assert.ok(logs.length >= 2); assert.ok(!logs.join().match(/aaaa|sb_secret|@/));
  await assert.rejects(supabaseDb().call('drop_everything'), /no such function/);
});
