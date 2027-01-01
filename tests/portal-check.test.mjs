// npm test: CHECK in the mentor app (site/portal/check.js, docs/MENTOR-CHECKS.md): a family app's request goes out as a link,
// a mentor's signed answers come back as a link, and the family's app can tell when anything is wrong with them.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as P from '../site/app/protocol.js';
import { loadLadder } from '../api/_portal.js';

const L = loadLadder('skiing-field'), ladder = { ladder: L.ladder, rungs: L.rungs };
const all = L.rungs.flatMap((r) => (r.can_dos || []).map((c) => c.id)), gated = all.find((id) => P.isGated(ladder, id)), plain = all.find((id) => !P.isGated(ladder, id));
const family = await P.newKeys(), mentor = { ...(await P.newKeys()), display_name: 'Dana Reyes' };
const request = await P.makeRequest({ family, learner: { nickname: 'Juniper' }, ladderEntry: { id: L.ladder.id, version: L.ladder.version, content_hash: 'sha256:x' }, canDoIds: [plain, gated], link: 'https://family.example/checks', app: { id: 'org.example.family', name: 'Sample Family App' } });
const gate = { affirmed: true, statement: 'I meet this condition, and it was followed.' };
const answers = (g = gate) => [{ can_do_id: plain, result: 'yes', note: 'Steady.' }, { can_do_id: gated, result: 'not-yet', ...(g ? { safety_gate: g } : {}) }];
const open = [{ status: 'open', request }], verify = (rec, o = {}, reqs = open) => P.verifyRecord(rec, reqs, { ladder, ...o });

test('a check goes out and comes back as two links, and verifies', async () => {
  const opened = P.unpackRequest(P.packRequest(request));
  assert.equal(await P.checkRequest(opened), null); assert.equal(opened.issuer_app.name, 'Sample Family App');
  const back = await P.unpackRecord(await P.packRecord(await P.makeRecord({ mentor, request: opened, results: answers() })));
  assert.deepEqual((await verify(back)).problems, []);
  assert.deepEqual(Object.keys(opened).sort(), ['can_do_ids', 'created_at', 'expires_at', 'issuer_app', 'kid_nickname', 'ladder', 'proof', 'protocol', 'request_id', 'return', 'type'], 'the mentor is sent a nickname and can-dos, and nothing else about the learner');
});
test('"Not yet" needs its Safety Gate confirmed too', async () => {
  const v = await verify(await P.makeRecord({ mentor, request, results: answers(null) }));
  assert.equal(v.ok, false); assert.match(v.problems.join(), /no affirmed Safety Gate/);
});
test('a changed, repeated, unasked or removed mentor\'s result is refused', async () => {
  const rec = await P.makeRecord({ mentor, request, results: answers() });
  const forged = structuredClone(rec); forged.results[1].result = 'yes';
  assert.match((await verify(forged)).problems.join(), /signature does not verify/);
  assert.match((await verify(rec, {}, [{ status: 'answered', request }])).problems.join(), /already been answered/);
  assert.match((await verify(rec, {}, [{ status: 'withdrawn', request }])).problems.join(), /withdrawn/);
  assert.match((await verify(rec, {}, [])).problems.join(), /did not send/);
  assert.match((await verify(rec, { revokedKeys: [mentor.jwk] })).problems.join(), /revoked/);
  const extra = await P.makeRecord({ mentor, request, results: [{ can_do_id: all.find((x) => x !== plain && x !== gated && !P.isGated(ladder, x)), result: 'yes' }] });
  assert.match((await verify(extra)).problems.join(), /not asked for/);
  assert.match(await P.checkRequest({ ...request, kid_nickname: 'Other' }), /changed since it was signed/);
  assert.match(await P.checkRequest(request, P.plusDays(request.created_at, 15)), /expired/);
});
