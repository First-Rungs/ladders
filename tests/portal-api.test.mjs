// npm test: the review portal's server (api/portal.js, api/_portal.js, docs/PORTAL.md; accounts are in accounts.test.mjs):
// a preview never reaches GitHub, nothing private reaches a public issue, and nobody signs off above their level.
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import handler from '../api/portal.js';
import * as P from '../api/_portal.js';
import { checkProfile, startSignIn, finishSignIn } from '../api/_accounts.js';
import { _setDb } from '../api/_accounts-db.js';
import { memoryDb } from './accounts-memory.mjs';
import { _resetVisitors } from '../api/_guard.js';
import { versionOf, canDoCards, credentialCards } from '../site/portal/rules.js';

const LIVE = { VERCEL_ENV: 'production', PORTAL_LIVE: '1', PEOPLE_ENABLED: '1', PEOPLE_SECRET: 'x'.repeat(32), GITHUB_TOKEN: 't', SUPABASE_URL: 'https://example.supabase.co', SUPABASE_SECRET_KEY: 'sb_secret_test' };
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

test('mode: only production with every switch on and a database is live; a preview is always a demo', () => {
  assert.equal(P.portalMode(), 'demo');
  env({ ...LIVE, VERCEL_ENV: 'preview' }); assert.equal(P.portalMode(), 'demo');
  env({ VERCEL_ENV: 'production' }); assert.equal(P.portalMode(), 'off');
  env({ ...LIVE, PEOPLE_ENABLED: '0' }); assert.equal(P.portalMode(), 'off');
  env({ ...LIVE, PORTAL_LIVE: '' }); assert.equal(P.portalMode(), 'off');
  env({ ...LIVE, SUPABASE_URL: '' }); assert.equal(P.portalMode(), 'off');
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

test('live: the page cannot claim a level, and a preview\'s samples do not exist', async () => {
  env(LIVE); const db = memoryDb(); _setDb(db);
  const { mail } = await startSignIn(db, 'pat@example.org', checkProfile({ name: 'Pat', fields: ['skiing-field'], agree: true }).profile), { session } = await finishSignIn(db, { token: mail.url.split('#join=')[1] }, { adult: true });
  assert.equal((await post({ action: 'answers', session, demo: { level: 'maintainer' }, elapsedSeconds: 60, answers: [await ans(CD)] })).results[0].outcome, 'advice');
  assert.equal((await post({ action: 'answers', session: 'x.y', answers: [await ans(CD)] })).code, 401);
  assert.equal((await post({ action: 'answers', session, answers: [await ans(HIGH)] })).results[0].reason, 'unknown-card');
  _setDb(null);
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
