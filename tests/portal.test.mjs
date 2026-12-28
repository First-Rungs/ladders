// npm test: the review portal's rules (site/portal/rules.js, docs/PORTAL.md): the queue's order, the version a
// reviewer saw, and who may sign off what.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as R from '../site/portal/rules.js';
import { loadLadder, levelFor } from '../api/_portal.js';

const samples = JSON.parse(fs.readFileSync(new URL('../site/portal/samples.json', import.meta.url), 'utf8')), sampleCards = samples.routines;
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

test('samples: eight routines and no way to climb, each marked sample, on real can-dos, with a complete safety block and no private draft id', () => {
  assert.deepEqual([samples.ways, samples.routines.length], [undefined, 8]);
  assert.equal(new Set(sampleCards.map((w) => w.id)).size, 8);
  for (const w of samples.routines) assert.ok(w.shape === 'Practice' && w.repeat.often && w.repeat.length && w.repeat.until, w.id);
  for (const w of sampleCards) {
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

// ---------- credentials and routines ----------
const withCred = (over = {}) => ({ ladder: { id: 'x', name: 'X', size: 'field', credential_crosswalk: [{ credential: 'Rope Card', issuer: 'Rope Club', rung: 10, url: 'https://example.org/a', note: 'A note.', ...over }] }, rungs: [0, 10, 20].map((n) => ({ rung: n, title: `R${n}`, safety: [], can_dos: ['head', 'hands', 'heart'].map((f) => ({ id: `x-${String(n).padStart(2, '0')}-${f}-1`, facet: f, text: `Can ${f} ${n}`, mentor_check: 'Watch.' })) })) });
test('credentials are cards: a stable id, their rung, and a Safety Gate that asks for one makes it count as a hazard', () => {
  const d = withCred(), [c] = R.credentialCards(d.ladder, d.rungs);
  assert.deepEqual([c.kind, c.id, c.rung, c.rung_label, c.gate], ['credential', 'credential-x-rope-card', '10', 'Rung 10: R10', false]);
  assert.equal(R.needsVerified(c), false);
  d.rungs[1].safety = [{ can_do: 'x-10-hands-1', tier: 'gate', why: 'Hold a Rope Card first.' }];
  const [g] = R.credentialCards(d.ladder, d.rungs);
  assert.equal(R.needsVerified(g), true); assert.equal(R.checkEdit(g, { part: 'name', after: 'Other' }).edit.touches_safety, true);
  assert.ok(R.checkEdit(c, { part: 'url', after: 'http://example.org' }).error); assert.ok(R.checkEdit(c, { part: 'url', after: 'https://example.org/b' }).edit);
});
test('a routine is a Practice with a repeat: its own kind, and changing how often makes a new version', async () => {
  const r = way({ repeat: { often: 'Daily', length: 'Ten minutes', until: 'It is easy' } }), v = await R.versionOf(r);
  assert.equal(r.kind, 'routine'); assert.equal(way().kind, 'way');
  assert.notEqual(await R.versionOf(way({ repeat: { often: 'Weekly', length: 'Ten minutes', until: 'It is easy' } })), v);
  const { edit } = R.checkEdit(r, { part: 'repeat.often', after: 'Twice a week' });
  assert.equal(R.applyToWay(r, { verdict: 'change', edit }, skiing.rungs, skiing.ladder).repeat.often, 'Twice a week');
  assert.equal(R.applyToWay(r, { verdict: 'move', to_rung: '30' }, skiing.rungs, skiing.ladder).rung, '30');
  assert.equal(R.applyToWay(r, { verdict: 'remove' }, skiing.rungs, skiing.ladder), null);
});
test('a missing item: each kind needs its own parts, and a risk that is not a plain "no" counts as one', () => {
  const rungs = ['0', '10'], ok = { rung: '10', risk: 'no' };
  const good = { 'can-do': { facet: 'head', text: 'Can say it', mentor_check: 'Ask.' }, credential: { name: 'N', issuer: 'I', url: 'https://example.org' }, way: { name: 'N', what: 'W', time: 'a weekend', steps: 'One\nTwo' }, routine: { name: 'N', what: 'W', often: 'Daily' } };
  for (const [kind, parts] of Object.entries(good)) {
    assert.ok(R.checkAddition({ ...ok, ...parts, kind }, rungs).add, kind);
    for (const k of Object.keys(parts)) assert.ok(R.checkAddition({ ...ok, ...parts, kind, [k]: '' }, rungs).error, `${kind} without ${k}`);
    assert.ok(R.checkAddition({ ...ok, ...parts, kind, rung: '99' }, rungs).error);
  }
  assert.ok(R.checkAddition({ ...ok, ...good['can-do'], kind: 'can-do', text: 'Says it' }, rungs).error);
  assert.equal(R.checkAddition({ ...ok, ...good.way, kind: 'way', risk: undefined }, rungs).add.risk, 'unsure');
  assert.ok(R.isHazardous({ verdict: 'add', add: { risk: 'unsure' } })); assert.ok(!R.isHazardous({ verdict: 'add', add: { risk: 'no' } }));
});

// ---------- the published ways to climb ----------
const published = (over = {}, d = withCred()) => R.publishedCard({ id: 'fr-x-010-1', name: 'Make a map', summary: 'The learner draws a map.', time: 'a weekend', steps: [{ name: 'Draw', do: ['Draw the room', 'Mark the door'] }, { name: 'Show', do: ['Show it'], who: 'family' }], helps: [{ ladder: 'x', rung: 10, can_dos: ['x-10-head-1'] }, { ladder: 'x', rung: 20, can_dos: [] }, { ladder: 'y', rung: 'first', can_dos: ['y-1-head-1'] }], ...over }, d.ladder, d.rungs, { 'y@first': 'Y, rung 1' });
test('a published way to climb: no hazard level, so nobody signs it off, and it waits its turn behind the can-dos of its rung', async () => {
  const c = published();
  assert.deepEqual([c.rung_label, c.builds, c.also], ['Rung 10: R10', ['Can head 10'], ['Rung 20: R20', 'Y, rung 1']]);
  assert.ok(R.needsVerified(c)); for (const level of R.LEVELS) assert.equal(R.outcomeOf(c, level, 'right').outcome, 'advice');
  const cards = await withVersion([c, cd({ id: 'x-20-head-1', depth: 20 }), cd()]);
  assert.deepEqual(R.queueOf(cards, new Set()).map((x) => x.id), ['x-10-head-1', 'fr-x-010-1', 'x-20-head-1']);
  const v = await R.versionOf(c); assert.equal(await R.versionOf({ ...c, also: [] }), v, 'other ladders\' names');
  for (const over of [{ time: 'a season' }, { steps: [{ name: 'Draw', do: ['Draw the room'] }] }, { helps: [{ ladder: 'x', rung: 10, can_dos: [] }] }]) assert.notEqual(await R.versionOf(published(over)), v);
});
test('a published way to climb is edited part by part, and a move leaves its old can-dos behind', () => {
  const c = published(), d = withCred(), apply = (p) => R.applyToWay(c, p, d.rungs, d.ladder), edit = (part, after) => R.checkEdit(c, { part, after });
  assert.equal(apply({ verdict: 'change', edit: edit('steps.0.do.1', 'Mark the exits').edit }).steps[0].do[1], 'Mark the exits');
  assert.equal(apply({ verdict: 'change', edit: edit('steps.1.name', 'Tell').edit }).steps[1].name, 'Tell'); assert.equal(c.steps[1].name, 'Show');
  assert.ok(edit('time', 'an hour').error); assert.ok(edit('time', 'a season').edit); assert.ok(edit('what', 'See www.example.org').error); assert.ok(edit('what', 'It costs $5').error);
  const m = apply({ verdict: 'move', to_rung: '20' }); assert.deepEqual([m.rung, m.builds, m.helps.length, m.helps[0]], ['20', [], 2, { ladder: 'x', rung: 20, can_dos: [] }]);
});
test('no way to climb goes on a rung with a safety line, or in at all when it may carry a risk', () => {
  const d = withCred(); d.rungs[1].safety = [{ can_do: 'x-10-hands-1', tier: 'note', why: 'Adult.' }];
  assert.deepEqual(R.rungsFor('way', d.ladder, d.rungs), ['0', '20']); assert.deepEqual(R.rungsFor('can-do', d.ladder, d.rungs), ['0', '10', '20']);
  const p = { state: 'open', ladder: 'x', by_id: 'dana', verdict: 'add', add: { kind: 'way', risk: 'unsure' } };
  for (const who of [{ role: 'maintainer', id: 'robin' }, { role: 'lead', id: 'lead' }]) assert.equal(R.canAccept(p, who, { maintainers: who.role === 'lead' ? {} : { x: 'robin' }, proposerLevel: 'reviewer' }).why, 'risky-way');
});

// ---------- who decides ----------
test('who may accept: a maintainer their own field, the Lead the rest, and nobody their own suggestion', () => {
  const maintainers = { x: 'robin' }, p = (o = {}) => ({ state: 'open', ladder: 'x', by_id: 'dana', verdict: 'change', edit: { part: 'text' }, ...o });
  const robin = { role: 'maintainer', id: 'robin' }, lead = { role: 'lead', id: 'lead' }, may = (q, w, level) => R.canAccept(q, w, { maintainers, proposerLevel: level });
  assert.deepEqual(may(p(), robin), { ok: true });
  assert.equal(may(p(), lead).why, 'not-yours'); assert.equal(may(p({ ladder: 'y' }), robin).why, 'not-yours'); assert.ok(may(p({ ladder: 'y' }), lead).ok);
  assert.equal(may(p({ by_id: 'robin' }), robin).why, 'own'); assert.equal(may(p({ by_id: 'lead', ladder: 'y' }), lead).why, 'own');
  for (const state of ['accepted', 'merged', 'declined']) assert.equal(may(p({ state }), robin).why, 'closed');
  assert.equal(may(p(), { role: 'mentor', id: 'dana2' }).why, 'not-yours');
});
test('a hazard needs a verified reviewer or a maintainer; a Safety Gate needs the Lead as well', () => {
  const maintainers = { x: 'robin' }, robin = { role: 'maintainer', id: 'robin' }, lead = { role: 'lead', id: 'lead' };
  const p = (o = {}) => ({ state: 'open', ladder: 'y', by_id: 'dana', verdict: 'change', edit: { part: 'text' }, hazard: true, ...o }), may = (q, w, proposerLevel) => R.canAccept(q, w, { maintainers, proposerLevel });
  for (const level of [undefined, 'contributor', 'Reviewer']) assert.equal(may(p(), lead, level).why, 'needs-verified', String(level));
  assert.ok(may(p(), lead, 'reviewer').ok); assert.ok(may(p({ ladder: 'x' }), robin, 'contributor').ok, 'the maintainer is the expert');
  const gate = p({ ladder: 'x', edit: { part: 'safety.0', touches_safety: true } });
  assert.equal(may(gate, robin, 'reviewer').why, 'gate'); assert.equal(may(p({ ladder: 'x', verdict: 'remove', gated: true, edit: null }), robin, 'reviewer').why, 'gate');
  assert.ok(may({ ...gate, state: 'passed', passed_for: 'gate' }, lead).ok, 'the maintainer supports it'); assert.equal(may({ ...gate, state: 'passed', passed_for: 'gate' }, robin).why, 'not-yours');
  for (const passed_for of ['interest', undefined]) assert.equal(may({ ...gate, state: 'passed', passed_for }, lead).why, 'needs-verified', 'passing on for a declared interest vouches for nothing');
});

// ---------- what an accepted change does ----------
test('a change to a ladder: moved can-dos take their gate along under a new id, and the original is left alone', () => {
  const d = withCred(); d.rungs[1].safety = [{ can_do: 'x-10-hands-1', tier: 'gate', why: 'Adult.' }];
  const before = JSON.stringify(d), m = R.applyChange(d, { verdict: 'move', kind: 'can-do', id: 'x-10-hands-1', to_rung: '20' });
  assert.equal(JSON.stringify(d), before);
  assert.ok(m.rungs[2].can_dos.some((c) => c.id === 'x-20-hands-2')); assert.deepEqual(m.rungs[2].safety, [{ can_do: 'x-20-hands-2', tier: 'gate', why: 'Adult.' }]); assert.equal(m.rungs[1].safety.length, 0);
  assert.deepEqual(R.rungProblems(m), ['Rung 10 would hold 2 can-dos. A rung holds 3 to 6.', 'Rung 10 would have no Hands can-do.']);
  assert.equal(R.applyChange(d, { verdict: 'add', add: { kind: 'can-do', rung: '0', facet: 'head', text: 'Can t', mentor_check: 'A' } }).rungs[0].can_dos.at(-1).id, 'x-00-head-2');
  assert.equal(R.applyChange(d, { verdict: 'change', kind: 'can-do', id: 'x-10-hands-1', edit: { part: 'safety.0', after: 'Two adults.' } }).rungs[1].safety[0].why, 'Two adults.');
  const cred = (p) => R.applyChange(d, { kind: 'credential', id: 'credential-x-rope-card', ...p }).ladder.credential_crosswalk;
  assert.equal(cred({ verdict: 'remove' }).length, 0); assert.equal(cred({ verdict: 'move', to_rung: '20' })[0].rung, 20); assert.equal(cred({ verdict: 'change', edit: { part: 'name', after: 'New' } })[0].credential, 'New');
});
test('a later change still finds what an earlier one moved or renamed', () => {
  const d = withCred(), moved = R.applyChange(d, { verdict: 'move', kind: 'can-do', id: 'x-10-head-1', to_rung: '20' });
  const both = R.applyChange(moved, { verdict: 'change', kind: 'can-do', id: 'x-10-head-1', edit: { part: 'text', after: 'Can new' } });
  assert.equal(both.rungs[2].can_dos.find((c) => c.id === 'x-20-head-2').text, 'Can new');
  const named = R.applyChange(d, { verdict: 'change', kind: 'credential', id: 'credential-x-rope-card', edit: { part: 'name', after: 'New' } });
  assert.equal(R.applyChange(named, { verdict: 'change', kind: 'credential', id: 'credential-x-rope-card', edit: { part: 'url', after: 'https://example.org/z' } }).ladder.credential_crosswalk[0].url, 'https://example.org/z');
  const gated = R.applyChange(d, { verdict: 'add', add: { kind: 'can-do', rung: '0', facet: 'hands', text: 'Can cut', mentor_check: 'Watch', gate: 'An adult holds it.' } });
  assert.deepEqual(gated.rungs[0].safety, [{ can_do: 'x-00-hands-2', tier: 'gate', why: 'An adult holds it.' }]);
});
