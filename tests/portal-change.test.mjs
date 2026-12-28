// npm test: the pull request that accepted suggestions make (api/_portal-change.js, docs/PORTAL.md section 8). The prepared
// files are written into a copy of ladders/ and must pass the repository's own checks (tools/check.mjs).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';
import { runChecks } from '../tools/check.mjs';
import { prepareChange, linesChanged } from '../api/_portal-change.js';
import { loadLadder } from '../api/_portal.js';
import { credentialCards, rungKey } from '../site/portal/rules.js';
import { mkTmp } from './tmpdir.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), now = Date.parse('2026-12-28T12:00:00Z');
const cds = (L) => L.rungs.flatMap((r) => (r.can_dos || []).map((c) => ({ ...c, r })));
const full = (L, r) => new Set(r.can_dos.map((c) => c.facet)).size === 3;
// A can-do its rung can spare, and a rung with room for it.
const spare = (L) => cds(L).find((c) => c.r.can_dos.length > 3 && c.r.can_dos.filter((x) => x.facet === c.facet).length > 1);
const room = (L, not) => L.rungs.find((r) => r !== not && r.can_dos?.length && r.can_dos.length < 6 && full(L, r));
const add = (L) => ({ pid: 'add', verdict: 'add', add: { kind: 'can-do', rung: rungKey(L.ladder, room(L)), facet: 'head', risk: 'no', text: 'Can say: "thank you", with a # and a colon', mentor_check: 'Listen for it; ask why.' }, note: 'Needed.' });
const L1 = loadLadder('skiing-field'), L2 = loadLadder('skiing'), L3 = loadLadder('baking-and-pastry'), L4 = loadLadder('welding'), L5 = loadLadder('cycling'), L6 = loadLadder('building-inspection'); // the last one labels its safety lines on the page
const cards = credentialCards(L3.ladder, L3.rungs), gateOf = (L) => cds(L).find((c) => (c.r.safety || []).some((s) => s.can_do === c.id));
const moved = spare(L5) || cds(L5)[0];
const sets = {
  'skiing-field': [{ pid: 'w', verdict: 'change', kind: 'can-do', id: cds(L1)[0].id, edit: { part: 'text', after: 'Can get ready: boots, "poles" and # more.' }, note: 'Clearer.', level: 'reviewer', by: 'Sam', credit: true }, { pid: 'g', verdict: 'change', kind: 'can-do', id: gateOf(L1).id, edit: { part: 'safety.0', after: 'Safety Gate. A trained adult is beside them.' } }],
  skiing: [add(L2)],
  'baking-and-pastry': [{ pid: 'u', verdict: 'change', kind: 'credential', id: cards[0].id, edit: { part: 'url', after: 'https://example.org/right-page' } }, { pid: 'm', verdict: 'move', kind: 'credential', id: cards[1].id, to_rung: rungKey(L3.ladder, L3.rungs.find((r) => rungKey(L3.ladder, r) !== cards[1].rung && r.can_dos?.length)) }, { pid: 'a', verdict: 'add', add: { kind: 'credential', name: 'New Card', issuer: 'New Club', rung: '20', url: 'https://example.org/new', risk: 'no' } }],
  welding: [{ pid: 'r', verdict: 'remove', kind: 'credential', id: credentialCards(L4.ladder, L4.rungs)[0].id }],
  cycling: [{ pid: 'mv', verdict: 'move', kind: 'can-do', id: moved.id, to_rung: rungKey(L5.ladder, room(L5, moved.r)) }],
};
const gates = cds(L6).filter((c) => (c.r.safety || []).some((s) => s.can_do === c.id)), g6 = gates.find((c) => c.r.can_dos.length > 3 && c.r.can_dos.filter((x) => x.facet === c.facet).length > 1);
sets['building-inspection'] = [{ pid: 'g1', verdict: 'change', kind: 'can-do', id: gates.find((c) => c !== g6).id, edit: { part: 'safety.0', after: 'A licensed inspector is beside them.' }, hazard: true }, { pid: 'g2', verdict: 'move', kind: 'can-do', id: g6.id, to_rung: rungKey(L6.ladder, room(L6, g6.r)), hazard: true }, { pid: 'g3', verdict: 'change', kind: 'can-do', id: g6.id, edit: { part: 'text', before: g6.text, after: 'Can say it another way.' } }];
const out = Object.fromEntries(Object.entries(sets).map(([id, ps]) => [id, prepareChange(id, ps, { now })]));

test('every kind of accepted change makes files that pass the repository\'s own checks', () => {
  const dir = mkTmp('fr-change-'); fs.cpSync(path.join(ROOT, 'ladders'), path.join(dir, 'ladders'), { recursive: true });
  const before = new Set(runChecks(path.join(dir, 'ladders')).errors.map((e) => JSON.stringify(e)));
  for (const [id, r] of Object.entries(out)) { assert.ok(!r.error, `${id}: ${r.error}`); assert.deepEqual([id, r.left_out, r.problems], [id, [], []]); for (const f of r.files) fs.writeFileSync(path.join(dir, f.path), f.after); }
  assert.deepEqual(runChecks(path.join(dir, 'ladders')).errors.filter((e) => !before.has(JSON.stringify(e))), []);
});
test('only the lines that change differ, and the change says what it holds', () => {
  const r = out['skiing-field'], rung = r.files.find((f) => f.path.includes('/rungs/'));
  assert.ok(rung.lines.length <= 6, JSON.stringify(rung.lines)); assert.match(r.body, /Suggested by Sam, a verified Reviewer\./); assert.match(r.body, /Status stays Draft/);
  assert.match(r.body, /A person has read every line and merges this/);
  assert.deepEqual(linesChanged('a\nb\nc', 'a\nx\nc'), [{ was: 'b' }, { now: 'x' }]);
});
test('versions: wording is a patch, a new can-do is minor, and a moved one is major with a map for old records', () => {
  const part = (id, i) => Number(out[id].version.split('.')[i]) - Number(loadLadder(id).ladder.version.split('.')[i]);
  assert.equal(part('skiing-field', 2), 1); assert.equal(part('skiing', 1), 1); assert.equal(part('cycling', 0), 1);
  const map = out.cycling.files.find((f) => f.path.endsWith('rescale-map.csv')).after; assert.match(map, new RegExp(`^${moved.id},cycling-\\d+-${moved.facet}-\\d+,`, 'm'));
  assert.equal(map.trim().split('\n').length - 1, cds(L5).length, 'every earlier can-do has a line');
  for (const id of ['skiing-field', 'skiing']) assert.ok(!out[id].files.some((f) => f.path.endsWith('rescale-map.csv')));
});
test('a new or reworded can-do comes back from the YAML exactly as it was written', () => {
  const all = out.skiing.files.filter((f) => f.path.includes('/rungs/')).map((f) => YAML.parse(f.after.split('---\n')[1])).flatMap((r) => r.can_dos);
  assert.ok(all.some((c) => c.text === sets.skiing[0].add.text && c.mentor_check === sets.skiing[0].add.mentor_check));
});
test('what cannot be done is left out and explained; nothing is written', () => {
  const r = prepareChange('skiing', [{ pid: 'x', verdict: 'change', kind: 'can-do', id: 'gone', edit: { part: 'text', after: 'Can x' } }, { pid: 'y', verdict: 'change', kind: 'can-do', id: cds(L2)[0].id, note: 'Only a reason.' }, add(L2)], { now });
  assert.deepEqual(r.left_out.map((x) => x.pid), ['x', 'y']); assert.equal(r.files.length > 0, true);
  assert.ok(prepareChange('skiing', [{ pid: 'z', verdict: 'remove', kind: 'way', id: 'w' }]).error); assert.ok(prepareChange('../api', []).error);
});
test('a labelled safety line on the rung page is reworded and moved with its can-do, and nothing old is left behind', () => {
  const r = out['building-inspection'], pages = r.files.filter((f) => f.path.includes('/rungs/')).map((f) => f.after).join('\n'), first = sets['building-inspection'][0];
  assert.match(pages, new RegExp(`^- \`${first.id}\` \\([^)]+\\): A licensed inspector is beside them\\.$`, 'm'));
  assert.ok(!pages.includes(`\`${g6.id}\``), 'the moved can-do is not named under its old id'); assert.match(pages, /`building-inspection-\d+-\w+-\d+` \(Safety Gate\):/);
  assert.match(r.files.find((f) => f.path.endsWith('rescale-map.csv')).after, new RegExp(`^${g6.id},.*,reworded \\(moved to another rung\\)$`, 'm'));
  assert.match(r.body, /read every safety line that changed/);
});
test('two edits of the same words: the second is left out, and credentials are found after a rename', () => {
  const c = cds(L1)[0], e = (pid, after) => ({ pid, verdict: 'change', kind: 'can-do', id: c.id, edit: { part: 'text', before: c.text, after } });
  const r = prepareChange('skiing-field', [e('a', 'Can one.'), e('b', 'Can two.')], { now }); assert.deepEqual([r.done, r.left_out.map((x) => x.pid)], [['a'], ['b']]);
  const k = cards[0], q = (pid, part, after) => ({ pid, verdict: 'change', kind: 'credential', id: k.id, edit: { part, before: k[part], after } });
  assert.deepEqual(prepareChange('baking-and-pastry', [q('n', 'name', 'New Name'), q('u', 'url', 'https://example.org/n')], { now }).done, ['n', 'u']);
});
test('a risky new can-do needs a Safety Gate; with one, it is written in both places', () => {
  const risky = { ...add(L2), hazard: true, add: { ...add(L2).add, risk: 'yes' } };
  assert.match(prepareChange('skiing', [risky], { now }).problems.join(), /has no Safety Gate/);
  const r = prepareChange('skiing', [{ ...risky, add: { ...risky.add, gate: 'An adult rides beside them.' } }], { now }); assert.deepEqual(r.problems, []);
  const page = r.files.find((f) => f.path.includes('/rungs/')).after; assert.match(page, /why: An adult rides beside them\./); assert.match(page, /^- `[^`]+`.*: An adult rides beside them\.$/m);
});
test('a mentor\'s words cannot call a person, open a tag, close an issue or name a private draft in the public description', () => {
  const r = prepareChange('skiing', [{ ...add(L2), note: 'Hi @octocat, Closes #12 <img src=x> see fr-ski-12' }], { now });
  assert.doesNotMatch(r.body, /@octocat|#12|<img|fr-ski-12/);
});
test('a second pull request builds on the first one the preview pretended to merge', () => {
  const one = prepareChange('skiing', [add(L2)], { now }), two = prepareChange('skiing', [{ pid: 't', verdict: 'change', kind: 'can-do', id: cds(L2)[0].id, edit: { part: 'text', after: 'Can t.' } }], { now, base: [add(L2)] });
  assert.equal(two.version, one.version.replace(/\d+$/, (n) => Number(n) + 1));
});
