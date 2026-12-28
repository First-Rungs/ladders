// Ways to climb: the files hold to docs/WAYS-TO-CLIMB.md, and a rung page shows them as drafts.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkWays } from '../tools/ways-to-climb.mjs';
import { voiceProblems } from '../tools/check.mjs';
import { waysByRung, waysFor, waysSection, waysReview } from '../site/ways-to-climb.mjs';
import { mkTmp } from './tmpdir.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const voice = (t) => voiceProblems(t, { kind: 'code' });
const way = (over = {}) => ({ id: 'fr-x-0-1', name: 'Make a map', summary: 'The learner draws a map.', time: 'a weekend', steps: [{ name: 'Draw', do: ['Draw the room'] }], helps: [{ ladder: 'x', rung: 0, can_dos: ['x-00-head-1'] }], ...over });

function repo(ways, safety = '') {
  const d = mkTmp('ways-');
  fs.mkdirSync(path.join(d, 'ladders/x/rungs'), { recursive: true });
  fs.mkdirSync(path.join(d, 'ways-to-climb'));
  fs.writeFileSync(path.join(d, 'ladders/x/rungs/000.md'), `---\nrung: 0\ncan_dos:\n  - id: x-00-head-1\n    text: Can draw a map.\n${safety}---\n`);
  fs.writeFileSync(path.join(d, 'ways-to-climb/x.json'), JSON.stringify({ ladder: 'x', status: 'draft', ways }));
  return d;
}

test('every published way to climb passes', () => assert.deepEqual(checkWays(root, voice), []));

test('a rung with a Safety Gate or a parent note lists nothing', () => {
  for (const tier of ['gate', 'note']) {
    const errs = checkWays(repo([way()], `safety:\n  - can_do: x-00-head-1\n    why: Sharp tools.\n    tier: ${tier}\n`), voice);
    assert.match(errs.join('\n'), /Safety Gate or a parent note/);
  }
});

test('the voice guide, unknown rungs, unknown can-dos and repeated IDs all fail', () => {
  assert.deepEqual(checkWays(repo([way()]), voice), []);
  assert.match(checkWays(repo([way({ summary: 'The kid draws a "mission" map.' })]), voice).join('\n'), /kid[\s\S]*mission/);
  assert.match(checkWays(repo([way({ helps: [{ ladder: 'x', rung: 5, can_dos: [] }] })]), voice).join('\n'), /no rung x 5/);
  assert.match(checkWays(repo([way({ helps: [{ ladder: 'x', rung: 0, can_dos: ['x-00-head-9'] }] })]), voice).join('\n'), /not on x 0/);
  assert.match(checkWays(repo([way(), way()]), voice).join('\n'), /used twice/);
});

test('the section is one closed line that says draft, escapes its text and is absent when a rung has none', () => {
  const h = { esc: (s) => String(s).replace(/</g, '&lt;'), plural: (n, one, many) => `${n} ${n === 1 ? one : many}`, accordion: (id, icon, text, body, meta) => `<details id="${id}"><summary>${text} ${meta}</summary>${body}</details>` };
  const by = waysByRung([way({ name: 'Make <b>' })]);
  const html = waysSection(waysFor(by, 'x', '0'), h);
  assert.match(html, /1 activity · Draft/); assert.match(html, /No expert has reviewed them/); assert.match(html, /Make &lt;b>/);
  assert.doesNotMatch(html, /<details[^>]* open/);
  assert.equal(waysSection(waysFor(by, 'x', '5'), h), '');
});

test('the review form asks about an activity once per ladder, folded, with every name escaped', () => {
  const h = { esc: (s) => String(s).replace(/</g, '&lt;'), plural: (n, one, many) => `${n} ${n === 1 ? one : many}` };
  const w = { id: 'a-1', name: 'Draw <it>', summary: 'S', time: 'a weekend', steps: [{ name: 'One', do: ['Do it'] }] };
  const seen = new Set();
  const first = waysReview([w], '10', seen, h);
  assert.match(first, /<details class="acc rv-ways" id="ways-10">/);
  assert.equal((first.match(/type="radio" name="w-a-1"/g) || []).length, 3);
  assert.ok(!first.includes('<it>') && !first.includes(' checked'));
  assert.equal(waysReview([w], '20', seen, h), '');
});
