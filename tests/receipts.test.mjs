// npm test: receipts for signed checks (site/app/receipts.js, docs/MENTOR-CHECKS.md section 19). First Rungs may keep who
// signed, the day and a fingerprint, and nothing that says anything about a learner.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as P from '../site/app/protocol.js';
import * as L from '../site/app/receipts.js';

const family = await P.newKeys(), mentor = { ...(await P.newKeys()), display_name: 'Dana Reyes' };
const entry = { id: 'skiing-field', version: '1.0.0', content_hash: 'sha256:x' };
const ask = () => P.makeRequest({ family, learner: { nickname: 'Juniper' }, ladderEntry: entry, canDoIds: ['skiing-field-40-head-1'], link: 'https://family.example/checks', app: { id: 'org.example.family-app', name: 'Sample Family App' } });
const check = async (note) => P.makeRecord({ mentor, request: await ask(), results: [{ can_do_id: 'skiing-field-40-head-1', result: 'yes', ...(note ? { note } : {}) }] });
const DAY = '2026-12-28';
const open = () => { const l = L.emptyLedger(); L.openAccount(l, { id: 'dana', name: 'Dana Reyes', email: 'dana@example.org', adult: true }, DAY); L.addKey(l, 'dana', mentor.jwk); return l; };

test('a receipt holds the account, the day and a fingerprint, and nothing about the check', async () => {
  const l = open(), rec = await check('Steady on ice.'), claim = await L.makeClaim(rec, mentor);
  assert.deepEqual(Object.keys(claim).sort(), ['fingerprint', 'proof', 'public_key', 'type'], 'what leaves the phone');
  assert.equal((await L.addReceipt(l, 'dana', claim, DAY)).ok, true);
  assert.deepEqual(l.receipts, { [await L.fingerprintOf(rec)]: { mentor: 'dana', on: DAY } });
  const kept = JSON.stringify([l, claim]);
  for (const s of ['Juniper', 'Steady', 'skiing', '"yes"', 'family', rec.record_id, rec.request_id, rec.request_hash]) assert.ok(!kept.includes(s), s);
});
test('a claim with anything extra in it is refused', async () => {
  const claim = await L.makeClaim(await check(), mentor);
  for (const extra of [{ ladder: 'skiing-field' }, { kid_nickname: 'Juniper' }, { on: '2020-01-01' }]) assert.equal((await L.addReceipt(open(), 'dana', { ...claim, ...extra }, DAY)).why, 'shape');
});
test('two checks of the same learner on the same day cannot be linked by their fingerprints', async () => {
  assert.notEqual(await L.fingerprintOf(await check()), await L.fingerprintOf(await check()));
});
test('notes do not change the fingerprint, so a Climb Card can be looked up too', async () => {
  const rec = await check('A note.'), onCard = { ...P.cardForm(rec), proof: rec.card_proof };
  assert.equal(await L.fingerprintOf(onCard), await L.fingerprintOf(rec));
  assert.notEqual(await L.fingerprintOf({ ...rec, results: [{ ...rec.results[0], result: 'not-yet' }] }), await L.fingerprintOf(rec), 'a changed answer is not the same check');
});
test('only the account that holds the key can add a receipt, once, and only an adult has an account', async () => {
  const l = open(), claim = await L.makeClaim(await check(), mentor), other = { ...(await P.newKeys()), display_name: 'X' };
  assert.equal((await L.addReceipt(l, 'nobody', claim, DAY)).why, 'no-account');
  assert.equal((await L.addReceipt(l, 'dana', await L.makeClaim(await check(), other), DAY)).why, 'key');
  assert.equal((await L.addReceipt(l, 'dana', { ...claim, fingerprint: `sha256:${'0'.repeat(64)}` }, DAY)).why, 'signature');
  await L.addReceipt(l, 'dana', claim, DAY); await L.addReceipt(l, 'dana', claim, '2027-01-01');
  assert.equal(l.receipts[claim.fingerprint].on, DAY, 'sending it again does not change the day');
  L.openAccount(l, { id: 'sam', name: 'Sam', email: 's@example.org', adult: true }, DAY); L.addKey(l, 'sam', mentor.jwk);
  assert.equal((await L.addReceipt(l, 'sam', claim, DAY)).why, 'taken');
  assert.equal(L.openAccount(l, { id: 'teen', name: 'T', email: 't@example.org', adult: false }, DAY).ok, false); assert.equal(l.accounts.teen, undefined);
});
test('a new phone keeps the same history', async () => {
  const l = open(), phone2 = { ...(await P.newKeys()), display_name: 'Dana Reyes' };
  await L.addReceipt(l, 'dana', await L.makeClaim(await check(), mentor), DAY); L.addKey(l, 'dana', phone2.jwk);
  assert.equal((await L.addReceipt(l, 'dana', await L.makeClaim(await check(), phone2), DAY)).ok, true);
  assert.equal(L.receiptsOf(l, 'dana').length, 2);
});
test('look up, withdraw and close: the history stays true and the person can leave', async () => {
  const l = open(), rec = await check(), f = await L.fingerprintOf(rec);
  assert.deepEqual(L.lookUp(l, f), { state: 'none' });
  await L.addReceipt(l, 'dana', await L.makeClaim(rec, mentor), DAY);
  assert.deepEqual(L.lookUp(l, f), { state: 'signed', on: DAY, mentor: 'Dana Reyes' });
  assert.equal(L.withdraw(l, 'sam', f, DAY), false); assert.equal(L.withdraw(l, 'dana', f, '2026-12-29'), true);
  assert.deepEqual(L.lookUp(l, f), { state: 'withdrawn', on: DAY, mentor: 'Dana Reyes', withdrawn_on: '2026-12-29' });
  L.closeAccount(l, 'dana'); assert.equal(L.lookUp(l, f).mentor, null); assert.ok(!JSON.stringify(l).match(/dana/i));
});
test('one account cannot add receipts without end', async () => {
  const l = open(); for (let i = 0; i < L.PER_DAY; i++) l.receipts[`x${i}`] = { mentor: 'dana', on: DAY };
  assert.equal((await L.addReceipt(l, 'dana', await L.makeClaim(await check(), mentor), DAY)).why, 'too-many');
});
