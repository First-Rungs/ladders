// npm test: the review portal's rules (site/portal/rules.js, docs/PORTAL.md): the queue's order, the version a
// reviewer saw, and who may sign off what.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as R from '../site/portal/rules.js';
import { loadLadder, levelFor } from '../api/_portal.js';

const samples = JSON.parse(fs.readFileSync(new URL('../site/portal/samples.json', import.meta.url), 'utf8')).ways;
const skiing = loadLadder('skiing-field');
const way = (over = {}, safety = {}) => R.wayCard({ id: 'w-1', ladder: 'skiing-field', rung: 20, can_do_ids: [], name: 'N', shape: 'Project', whatItIs: 'W', targets: [{ tasks: [{ name: 'Step' }] }], safety_review: false, safety: { hazard: 'none', ...safety }, ...over }, skiing.ladder, skiing.rungs);
const full = { min_age: 10, adult: 'present', prerequisites: [], gear: [], conditions: { ok: 'Dry', stop_if: ['Rain'] }, emergency: { call: 'An adult' }, legal: 'None known', sources: [{ name: 'S' }] };
const withVersion = async (cards) => Promise.all(cards.map(async (c) => ({ ...c, version: await R.versionOf(c) })));
const cd = (over = {}) => ({ kind: 'can-do', id: 'x-10-head-1', ladder: 'x', ladder_name: 'X', rung: '10', depth: 10, facet: 'head', text: 'Can do it', mentor_check: 'Watch', safety: [], ...over });

test('queue: safety-flagged ways to climb first, high hazard before moderate, then everything else by rung', async () => {
  const cards = await withVersion([
    cd({ id: 'x-20-head-1', depth: 20 }), cd({ depth: 0, id: 'x-00-head-1' }), way({ id: 'plain', rung: 0 }),
    way({ id: 'mod' , rung: 0 }, { ...full, hazard: 'moderate' }), way({ id: 'high', rung: 30 }, { ...full, hazard: 'high' }), way({ id: 'unset', safety: null }), way({ id: 'low', rung: 10 }, { ...full, hazard: 'low' }),
  ]);
  assert.deepEqual(R.queueOf(cards, new Set()).map((c) => c.id), ['high', 'unset', 'mod', 'plain', 'x-00-head-1', 'low', 'x-20-head-1']);
});
test('queue: only the reviewer\'s own ladders', async () => {
  const cards = await withVersion([cd(), cd({ id: 'y-10-head-1', ladder: 'y' })]);
  assert.deepEqual(R.queueOf(cards, new Set(), new Set(['y'])).map((c) => c.id), ['y-10-head-1']);
});
test('queue: an answered card never comes back, until its wording changes', async () => {
  const [a] = await withVersion([cd()]), [b] = await withVersion([cd({ text: 'Can do it well' })]);
  const seen = new Set([R.recordKey(a.id, a.version)]);
  assert.equal(R.queueOf([a], seen).length, 0);
  assert.equal(R.queueOf([b], seen).length, 1);
});

test('a non-verified reviewer cannot sign off a moderate or high hazard, whatever they answer', () => {
  for (const hazard of ['moderate', 'high']) for (const verdict of R.VERDICTS) assert.notEqual(R.outcomeOf(way({}, { ...full, hazard }), 'contributor', verdict).outcome, 'sign-off');
  assert.equal(R.outcomeOf(way({}, { ...full, hazard: 'high' }), 'contributor', 'right').reason, 'needs-verified');
});
test('a Contributor never signs off anything, and an unknown level counts as a Contributor', () => {
  for (const level of ['contributor', undefined, 'lead', 'Reviewer']) assert.equal(R.outcomeOf(cd(), level, 'right').outcome, 'advice');
});
test('a verified Reviewer and a Ladder Maintainer can sign off', () => {
  for (const level of ['reviewer', 'maintainer']) for (const c of [cd(), way({}, { ...full, hazard: 'high' })]) assert.equal(R.outcomeOf(c, level, 'right').outcome, 'sign-off');
});
test('what is unclear counts as a hazard: no block, an unknown word, or a flag', () => {
  assert.ok(R.needsVerified(way({ safety: null })));
  assert.ok(R.needsVerified(way({}, { hazard: 'mild' })));
  assert.ok(R.needsVerified(way({ safety_review: true }, { hazard: 'none' })));
  assert.ok(R.needsVerified(cd({ safety: [{ tier: 'gate', why: 'x' }] })));
  assert.ok(!R.needsVerified(cd({ safety: [{ tier: 'note', why: 'x' }] })));
  assert.ok(!R.needsVerified(way()));
});
test('an incomplete safety block cannot be signed off, even by a verified Reviewer', () => {
  for (const k of Object.keys(full)) {
    const c = way({}, { ...full, hazard: 'moderate', [k]: undefined });
    assert.ok(R.missingSafety(c).length, k);
    assert.deepEqual(R.outcomeOf(c, 'reviewer', 'right'), { outcome: 'advice', reason: 'safety-incomplete' });
  }
});

test('version: the same card always gives the same version; any judged part changes it; the rest does not', async () => {
  const v = await R.versionOf(cd());
  assert.match(v, /^[0-9a-f]{64}$/);
  assert.equal(await R.versionOf(Object.fromEntries(Object.entries(cd()).reverse())), v, 'key order');
  assert.equal(await R.versionOf(cd({ ladder_name: 'Renamed', depth: 99 })), v);
  for (const over of [{ text: 'Can' }, { mentor_check: '' }, { rung: '20' }, { safety: [{ tier: 'gate', why: 'y' }] }]) assert.notEqual(await R.versionOf(cd(over)), v, JSON.stringify(over));
  assert.notEqual(await R.versionOf({ ...way(), builds: ['Can do it'] }), await R.versionOf(way()), 'a reworded can-do that a way builds');
  const w = await R.versionOf(way({}, { ...full, hazard: 'high' }));
  for (const o of [[{}, { ...full, hazard: 'moderate' }], [{}, { ...full, hazard: 'high', min_age: 9 }], [{ targets: [{ tasks: [{ name: 'Other' }] }] }, { ...full, hazard: 'high' }]]) assert.notEqual(await R.versionOf(way(...o)), w);
});
test('status: a sign-off holds only for its own version, and not while a verified change is open', () => {
  const r = (o) => ({ version: 'a', level: 'reviewer', outcome: 'sign-off', ...o });
  assert.equal(R.statusOf('a', []), 'Draft');
  assert.equal(R.statusOf('a', [r({ outcome: 'skipped' })]), 'Draft');
  assert.equal(R.statusOf('a', [r({ outcome: 'advice', level: 'contributor' })]), 'Under review');
  assert.equal(R.statusOf('a', [r()]), 'Expert reviewed');
  assert.equal(R.statusOf('b', [r()]), 'Under review', 'edited since');
  assert.equal(R.statusOf('a', [r(), r({ outcome: 'change' })]), 'Under review');
  assert.equal(R.statusOf('a', [r({ level: 'contributor' })]), 'Under review', 'a forged record');
});

test('edits: "before" comes from the card, a can-do still starts with "Can", and a safety edit is marked', () => {
  const c = cd({ safety: [{ tier: 'gate', why: 'An adult is beside them.' }] });
  assert.deepEqual(R.checkEdit(c, { part: 'text', before: 'forged', after: ' Can do  it twice ' }).edit, { part: 'text', label: 'The can-do', before: 'Can do it', after: 'Can do it twice' });
  assert.equal(R.checkEdit(c, { part: 'safety.0', after: 'No adult needed.' }).edit.touches_safety, true);
  for (const bad of [{ part: 'text', after: 'Does it' }, { part: 'text', after: 'Can do it' }, { part: 'text', after: ' ' }, { part: 'id', after: 'z' }, { part: 'text', after: `Can ${'x'.repeat(R.MAX_EDIT)}` }, null]) assert.ok(R.checkEdit(c, bad).error, JSON.stringify(bad)?.slice(0, 40));
});

test('levels come from the verified record, field by field', () => {
  const p = { portal: { verified_fields: ['skiing-field'] }, maintainer_of: ['welding'] };
  assert.equal(levelFor(p, { id: 'skiing-field' }), 'reviewer');
  assert.equal(levelFor(p, loadLadder('skiing').ladder), 'reviewer', 'a skill ladder that counts toward the field');
  assert.equal(levelFor(p, { id: 'welding' }), 'maintainer');
  assert.equal(levelFor(p, { id: 'cycling' }), 'contributor');
  assert.equal(levelFor({ level: 'reviewer', portal: { fields: ['cycling'] } }, { id: 'cycling' }), 'contributor', 'choosing a field is not being verified in it');
});

test('samples: twenty, each marked sample, on real can-dos, with a complete safety block and no private draft id', () => {
  assert.equal(samples.length, 20);
  assert.equal(new Set(samples.map((w) => w.id)).size, 20);
  for (const w of samples) {
    const L = loadLadder(w.ladder), c = R.wayCard(w, L.ladder, L.rungs);
    assert.ok(w.sample === true && w.id.startsWith('sample-'), w.id);
    assert.equal(c.builds.length, w.can_do_ids.length, `${w.id}: unknown can-do`);
    assert.ok(R.isWayType(w.shape), w.id);
    assert.deepEqual(R.missingSafety(c), [], w.id);
    assert.equal(w.safety_review, ['moderate', 'high'].includes(w.safety.hazard), w.id);
    for (const s of w.safety.sources || []) assert.ok(L.rungs.some((r) => s.url === `https://firstrungs.org/ladders/${w.ladder}/${r.rung}/`), `${w.id}: ${s.url}`);
  }
  assert.doesNotMatch(JSON.stringify(samples), /\bfr-/);
});
