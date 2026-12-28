// npm test: the review portal's server (api/portal.js, api/_portal.js, api/_portal-people.js; docs/PORTAL.md):
// a preview never reaches GitHub, nothing private reaches a public issue, and nobody signs off above their level.
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import handler from '../api/portal.js';
import * as P from '../api/_portal.js';
import { checkProfile, startJoin, finishJoin, personOf, isLead, waitingToVerify, setVerified } from '../api/_portal-people.js';
import { memoryStore, _setStore } from '../api/_people-store.js';
import { publicExport, signToken } from '../api/_people.js';
import { _resetVisitors } from '../api/_guard.js';
import { versionOf, canDoCards, credentialCards } from '../site/portal/rules.js';

const LIVE = { VERCEL_ENV: 'production', PORTAL_LIVE: '1', PEOPLE_ENABLED: '1', PEOPLE_SECRET: 'x'.repeat(32), GITHUB_TOKEN: 't' };
const KEYS = [...Object.keys(LIVE), 'RESEND_API_KEY', 'THANKS_FROM', 'ANTHROPIC_API_KEY'];
let calls = [];
const env = (e = {}) => { for (const k of KEYS) delete process.env[k]; Object.assign(process.env, e); };
beforeEach(() => {
  env(); calls = []; _resetVisitors(); P.demoStore.clear();
  globalThis.fetch = async (url, o = {}) => { if (o.method === 'POST') calls.push({ url: String(url), body: JSON.parse(o.body) }); return { ok: true, status: 200, json: async () => (o.method === 'GET' ? [] : { number: 7, html_url: 'https://github.com/First-Rungs/ladders/issues/7' }), text: async () => '' }; };
});
const post = (body, method = 'POST') => new Promise((resolve) => { const res = { code: 200, setHeader() {}, status(c) { this.code = c; return this; }, json(j) { resolve({ code: this.code, ...j }); } }; handler({ method, headers: {}, body }, res); });

const CD = { kind: 'can-do', ladder: 'skiing', id: 'skiing-2-hands-2' }; // riding a lift: has a Safety Gate
const HIGH = { kind: 'routine', ladder: 'welding', id: 'sample-routine-welding-035-1' }; // high hazard
const WAY = { kind: 'way', ladder: 'skiing-field', id: JSON.parse(fs.readFileSync(new URL('../ways-to-climb/skiing-field.json', import.meta.url), 'utf8')).ways[0].id };
const ans = async (ref, over = {}) => ({ ...ref, verdict: 'right', version: await versionOf(P.findCard(ref, 'demo')), ...over });
const item = async (ref, over = {}, level = 'reviewer') => { const r = await P.checkAnswer(await ans(ref, over), { mode: 'demo', levelOf: () => level }); assert.ok(r.ok, r.reason); return r; };
const person = { id: 'p_1', name: 'Pat Instructor', email: 'pat@example.org', credit: true, portal: { expertise: 'Level 3 instructor', evidence: 'https://example.org/secret-evidence', interests: 'Sells a ski course', verified_fields: ['skiing-field'] } };
const publicCalls = () => calls.filter((c) => /First-Rungs\/ladders\//.test(c.url));
const intakeCalls = () => calls.filter((c) => /First-Rungs\/intake\//.test(c.url));

test('mode: only production with both switches on is live; a preview is always a demo', () => {
  assert.equal(P.portalMode(), 'demo');
  env({ ...LIVE, VERCEL_ENV: 'preview' }); assert.equal(P.portalMode(), 'demo');
  env({ VERCEL_ENV: 'production' }); assert.equal(P.portalMode(), 'off');
  env({ ...LIVE, PEOPLE_ENABLED: '0' }); assert.equal(P.portalMode(), 'off');
  env({ ...LIVE, PORTAL_LIVE: '' }); assert.equal(P.portalMode(), 'off');
  env(LIVE); assert.equal(P.portalMode(), 'live');
});
test('switched off, production answers nothing', async () => {
  env({ VERCEL_ENV: 'production', GITHUB_TOKEN: 't' });
  assert.equal((await post({ action: 'answers', answers: [await ans(CD)], demo: { level: 'reviewer' } })).code, 404);
  assert.equal(calls.length, 0);
});
test('a preview keeps answers in the demo store and never calls GitHub or sends an email, even with every key set', async () => {
  env({ ...LIVE, VERCEL_ENV: 'preview', RESEND_API_KEY: 'r', THANKS_FROM: 'a@b.co' });
  const r = await post({ action: 'answers', demo: { level: 'reviewer' }, answers: [await ans(CD), await ans(CD, { verdict: 'change', note: 'Say who confirms it.' })] });
  assert.deepEqual(r.results.map((x) => [x.ok, x.outcome]), [[true, 'sign-off'], [true, 'change']]);
  assert.equal(P.demoStore.all().length, 2);
  assert.equal((await post({ action: 'join', email: 'a@b.co', profile: {} })).code, 400);
  await assert.rejects(P.fileLive([await item(CD)], person, {}), /switched off/);
  assert.equal(calls.length, 0);
});
test('the server applies the safety rule itself: a Contributor cannot sign off a high hazard', async () => {
  const r = await post({ action: 'answers', demo: { level: 'contributor' }, answers: [await ans(HIGH, { outcome: 'sign-off', level: 'maintainer' })] });
  assert.equal(r.results[0].outcome, 'advice'); assert.equal(r.results[0].why, 'needs-verified');
});
test('an answer about another version of the card is sent back, not recorded', async () => {
  const r = await post({ action: 'answers', demo: { level: 'reviewer' }, answers: [await ans(CD, { version: 'f'.repeat(64) })] });
  assert.equal(r.results[0].reason, 'changed'); assert.equal(P.demoStore.all().length, 0);
});
test('unknown cards, ladders and paths are refused', async () => {
  for (const bad of [{ ...CD, id: 'nope' }, { ...CD, ladder: '../api' }, { ...WAY, id: 'fr-skiing-field-999-1' }, { ...WAY, ladder: 'welding' }, { ...WAY, kind: 'routine' }]) assert.equal((await post({ action: 'answers', answers: [{ ...bad, verdict: 'right', version: '' }] })).results[0].reason, 'unknown-card');
  assert.equal((await post({ action: 'answers', answers: [] })).code, 400);
  assert.equal((await post({ action: 'toString' })).code, 400);
  assert.equal((await post('{')).code, 400);
  assert.equal((await post({}, 'GET')).code, 405);
});

test('live: a public can-do goes to a public issue; the email, evidence and interests rules hold', async () => {
  env(LIVE);
  const r = await P.fileLive([await item(CD), await item({ ...CD, id: 'skiing-2-head-1' }, { verdict: 'change', note: 'Add the orange oval.' })], person, { elapsedSeconds: 60 });
  assert.equal(r.filed.length, 2); assert.equal(publicCalls().length, 1);
  const pub = JSON.stringify(publicCalls()[0].body);
  assert.match(pub, /skiing-2-hands-2 · signed off · Verified Reviewer · version [0-9a-f]{12}/);
  assert.match(pub, /Add the orange oval/); assert.match(pub, /Sells a ski course/);
  assert.ok(!pub.includes('pat@example.org') && !pub.includes('secret-evidence'));
  assert.ok(JSON.stringify(intakeCalls()).includes('pat@example.org'), 'contact details go to the private intake');
});
test('live: nothing private reaches a public issue', async () => {
  env(LIVE);
  const way = await item(WAY, { verdict: 'change', note: 'The chair needs a bar.' });
  const names = await item({ ...CD, id: 'skiing-2-head-1' }, { verdict: 'change', note: 'Same problem as fr-skiing-030-2 has.' });
  const anon = { ...person, credit: false, portal: { ...person.portal, expertise: 'Pat Instructor, head coach' } };
  // One send per ladder, as the function does.
  for (const list of [[way], [names, await item(CD)]]) await P.fileLive(list, anon, { elapsedSeconds: 60 });
  const pub = JSON.stringify(publicCalls());
  assert.equal(publicCalls().length, 1);
  for (const secret of [way.card.name, way.card.what, ...way.card.steps.flatMap((s) => [s.name, ...s.do]), way.card.id, 'The chair needs a bar', 'fr-skiing-030-2', 'Pat Instructor', 'pat@example.org', 'Sells a ski course', 'secret-evidence']) assert.ok(!pub.includes(secret), `public issue holds: ${secret}`);
  assert.ok(JSON.stringify(intakeCalls()).includes('The chair needs a bar'));
});
test('live: a change is never cut: its safety warning and pitch go first, and one too long for the public form goes whole to the intake', async () => {
  env(LIVE);
  const long = `Always ${'an adult is beside them '.repeat(100)}END`;
  await P.fileLive([await item(CD, { verdict: 'change', note: 'Clearer.', pitch: 'hard', edit: { part: 'safety.0', after: 'An adult rides beside them.' } }), await item({ ...CD, id: CD.id }, { verdict: 'change', note: 'Longer.', edit: { part: 'safety.0', after: long } })], person, { elapsedSeconds: 60 });
  const pub = publicCalls()[0].body.body;
  assert.match(pub, /touches a safety line[\s\S]*pitched too high[\s\S]*Clearer[\s\S]*An adult rides beside them/);
  assert.ok(!pub.includes('END')); assert.ok(JSON.stringify(intakeCalls()).includes('END'));
});
test('live: "Not my area" files nothing', async () => {
  env(LIVE);
  assert.equal((await P.fileLive([await item(CD, { verdict: 'not-mine' })], person, {})).filed.length, 1);
  assert.equal(calls.length, 0);
});

test('live: sign-in by email link, 18 or older, used once, and it never grants standing', async () => {
  env(LIVE);
  const store = memoryStore(), form = { name: 'Pat', fields: ['skiing-field', 'nope'], agree: true, evidence: 'https://example.org/x', verified_fields: ['skiing-field'], maintainer_of: ['skiing-field'] };
  const { profile } = checkProfile(form);
  assert.deepEqual(profile.fields, ['skiing-field']);
  const url = await startJoin(store, ' Pat@Example.org ', profile);
  assert.match(url, /^https:\/\/firstrungs\.org\/portal\/#join=/); assert.ok(!url.includes('xample'));
  const token = url.split('#join=')[1];
  assert.ok((await finishJoin(store, token, {})).error, 'adult box');
  assert.equal(Object.keys(store._peek().people).length, 0, 'nothing is confirmed until the press');
  const { session, profile: opened } = await finishJoin(store, token, { adult: true });
  assert.deepEqual(opened, { name: 'Pat', fields: ['skiing-field'] }, 'only what another phone needs to start');
  assert.ok((await finishJoin(store, token, { adult: true })).error, 'used once');
  const p = await personOf(store, session);
  assert.equal(P.levelFor(p, { id: 'skiing-field' }), 'contributor');
  await store.update((s) => { Object.values(s.people)[0].portal.verified_fields = ['welding']; });
  const other = await startJoin(store, 'pat@example.org', { ...profile, name: 'Someone Else', credit: true, interests: '' });
  assert.ok((await finishJoin(store, other.split('#join=')[1], { adult: true })).session);
  const same = Object.values(store._peek().people)[0];
  assert.deepEqual([same.name, same.credit, same.portal.verified_fields], ['Pat', false, ['welding']], 'a link someone else asked for rewrites nothing');
  assert.equal(await personOf(store, token), null, 'a sign-in link is not a session');
  assert.ok(!JSON.stringify(publicExport(store._peek())).includes('example.org'), 'nothing of it is exported');
  _setStore(store);
  const r = await post({ action: 'answers', session, demo: { level: 'maintainer' }, elapsedSeconds: 60, answers: [await ans(CD)] });
  assert.equal(r.results[0].outcome, 'advice', 'the page cannot claim a level');
  assert.equal((await post({ action: 'answers', session: 'x.y', answers: [await ans(CD)] })).code, 401);
  assert.equal((await post({ action: 'answers', session, answers: [await ans(HIGH)] })).results[0].reason, 'unknown-card', 'samples do not exist in live mode');
  _setStore(null);
});
test('a profile without a name, a field or the three rules is refused', () => {
  const ok = { name: 'P', fields: ['cycling'], agree: true };
  assert.ok(checkProfile(ok).profile);
  for (const bad of [{ name: '' }, { fields: [] }, { agree: 'yes' }, { evidence: 'javascript:1' }]) assert.ok(checkProfile({ ...ok, ...bad }).error);
});

test('the AI: off without a key, sees no name or address, and its answer is checked against the card', async () => {
  const card = P.findCard(CD, 'demo');
  assert.deepEqual(await P.suggestEdit(card, 'x'), { edit: null, why: 'off' });
  let sent;
  const client = (out, stop_reason = 'end_turn') => ({ beta: { messages: { create: async (b) => { sent = b; return { stop_reason, content: [{ type: 'text', text: JSON.stringify(out) }] }; } } } });
  const good = await P.suggestEdit(card, 'Say "alone".', { client: client({ possible: true, part: 'text', after: 'Can load, ride and unload a chairlift alone.' }) });
  assert.equal(good.edit.before, card.text);
  assert.deepEqual(Object.keys(JSON.parse(sent.messages[0].content)), ['card', 'sentence']);
  assert.equal((await P.suggestEdit(card, 'x', { client: client({ possible: false, part: '', after: '' }) })).why, 'unclear');
  assert.equal((await P.suggestEdit(card, 'x', { client: client({ possible: true, part: 'id', after: 'z' }) })).why, 'unclear');
  assert.equal((await P.suggestEdit(card, 'x', { client: client({}, 'refusal') })).why, 'failed');
});

test('the server reads the same cards, at the same versions, as the published feed gives the page', async (t) => {
  const dir = new URL('../site/dist/feed/v1/ladders/', import.meta.url);
  if (!fs.existsSync(dir)) return t.skip('site not built');
  let n = 0;
  for (const id of ['skiing', 'skiing-field', 'baking-and-pastry', 'cycling', 'welding', 'hiking', 'piano', 'medicine']) {
    const doc = JSON.parse(fs.readFileSync(new URL(`${id}.json`, dir), 'utf8')), L = P.loadLadder(id);
    const mine = new Map(canDoCards(L.ladder, L.rungs).map((c) => [c.id, c]));
    for (const c of canDoCards(doc.ladder, doc.rungs)) { assert.equal(await versionOf(mine.get(c.id)), await versionOf(c), c.id); n++; }
  }
  assert.ok(n > 100);
});

test('credentials and routines are answered too, and a move names a real rung', async () => {
  const L = P.loadLadder('skiing-field'), cred = { kind: 'credential', ladder: 'skiing-field', id: credentialCards(L.ladder, L.rungs)[0].id }, routine = { kind: 'routine', ladder: 'skiing-field', id: 'sample-routine-skiing-field-020-1' };
  assert.equal(P.findCard(routine, 'demo').kind, 'routine'); assert.equal(P.findCard({ ...routine, kind: 'way' }, 'demo'), null); assert.equal(P.findCard(routine, 'live'), null);
  const r = await post({ action: 'answers', demo: { level: 'reviewer' }, answers: [await ans(cred), await ans(routine), await ans(cred, { verdict: 'move', to_rung: '50', note: 'Too early.' }), await ans(cred, { verdict: 'move', to_rung: '51', note: 'x' })] });
  assert.deepEqual(r.results.map((x) => x.outcome || x.reason), ['sign-off', 'sign-off', 'change', 'bad-rung']);
});
test('a published way to climb is answered, never signed off, and never moved or added to a rung with a safety line', async () => {
  const L = P.loadLadder('skiing-field'), gated = String(L.rungs.find((r) => (r.safety || []).length).rung), card = P.findCard(WAY, 'live'); assert.equal(card.published, true);
  const open = String(L.rungs.find((r) => !(r.safety || []).length && String(r.rung) !== card.rung).rung), move = (to_rung) => ans(WAY, { verdict: 'move', to_rung, note: 'x' });
  const r = await post({ action: 'answers', demo: { level: 'maintainer' }, answers: [await ans(WAY), await move(gated), await move(open)] });
  assert.deepEqual(r.results.map((x) => x.outcome || x.reason), ['advice', 'bad-rung', 'change']);
  const add = (rung) => post({ action: 'missing', ladder: 'skiing-field', add: { kind: 'way', rung, risk: 'no', name: 'N', what: 'W', time: 'a weekend', steps: ['One'] }, note: 'Needed.' });
  assert.equal((await add(open)).ok, true); assert.match((await add(gated)).error, /safety line/);
});
test('a missing item is checked by the server, kept in the demo store, and refused elsewhere', async () => {
  const body = { action: 'missing', ladder: 'skiing', add: { kind: 'can-do', rung: P.loadLadder('skiing').rungs[0].slug, facet: 'head', text: 'Can say thanks', mentor_check: 'Listen.', risk: 'no' }, note: 'It matters.' };
  assert.equal((await post(body)).ok, true); assert.equal(P.demoStore.all().length, 1);
  assert.equal((await post({ ...body, note: '' })).code, 400); assert.equal((await post({ ...body, ladder: '../api' })).code, 400); assert.equal((await post({ ...body, add: { ...body.add, rung: 'nope' } })).code, 400);
  assert.equal(calls.length, 0);
});
test('preparing a pull request is for previews only, and calls nothing', async () => {
  const p = { pid: 'a', verdict: 'change', kind: 'can-do', id: CD.id, edit: { part: 'text', after: 'Can ride a lift.' }, note: 'Shorter.' };
  const r = await post({ action: 'prepare', ladder: 'skiing', proposals: [p] });
  assert.equal(r.ok, true); assert.ok(r.files.every((f) => !('after' in f))); assert.equal(calls.length, 0);
  assert.equal((await post({ action: 'prepare', ladder: '../api', proposals: [p] })).code, 400);
});
test('verifying a person: only the Lead, only after looking, never oneself, and never an address on the page', async () => {
  env(LIVE);
  const store = memoryStore(); await store.update((s) => { const p = (id, o) => { s.people[id] = { id, name: id, email: `${id}@example.org`, portal: { fields: ['welding'], verified_fields: [], evidence: 'https://example.org/r', agreed_at: '2026-01-01' }, ...o }; }; p('lead', { lead: true }); p('rosa'); p('gone', { revoked: true }); });
  const say = (o) => setVerified(store, { id: 'rosa', field: 'welding', verified: true, looked: true, by: 'lead', ...o });
  assert.ok((await say({ looked: false })).error); assert.ok((await say({ id: 'lead' })).error); assert.ok((await say({ id: 'gone' })).error); assert.ok((await say({ id: '__proto__' })).error); assert.ok((await say({ field: 'cycling' })).error); assert.ok((await say({ field: 'nope' })).error);
  assert.deepEqual(waitingToVerify(store._peek()).map((x) => x.id).sort(), ['lead', 'rosa']); assert.ok(!JSON.stringify(waitingToVerify(store._peek())).includes('@'));
  assert.deepEqual(await say(), { ok: true });
  assert.equal(P.levelFor(store._peek().people.rosa, { id: 'welding' }), 'reviewer'); assert.equal(store._peek().people.rosa.portal.checks[0].by, 'lead');
  await say({ verified: false }); assert.equal(P.levelFor(store._peek().people.rosa, { id: 'welding' }), 'contributor');
  assert.equal(isLead({ lead: 'yes' }), false); assert.equal(isLead({ lead: true, revoked: true }), false);
  _setStore(store);
  const session = (id) => signToken({ p: 's', u: id, x: Date.now() + 1e6 });
  assert.equal((await post({ action: 'people', session: session('rosa') })).code, 403); assert.equal((await post({ action: 'verify', session: session('rosa'), id: 'rosa', field: 'welding', verified: true, looked: true })).code, 403);
  assert.equal((await post({ action: 'people' })).code, 401); assert.equal((await post({ action: 'people', session: session('lead') })).people.length, 1);
  assert.equal((await post({ action: 'verify', session: session('lead'), id: 'rosa', field: 'welding', verified: true, looked: true })).ok, true);
  env({}); assert.equal((await post({ action: 'people' })).code, 400, 'a preview has no real people');
  _setStore(null);
});
