// npm test: the calibration report finds cross-ladder drift, accepts an explained
// difference, and never merges different credentials that share a program page.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import YAML from 'yaml';
import { analyse, normName } from '../tools/calibration.mjs';
import { mkTmp } from './tmpdir.mjs';

function makeRoot(ladders) {
  const root = mkTmp('firstrungs-calib-');
  for (const l of ladders) {
    const dir = path.join(root, l.id);
    fs.mkdirSync(path.join(dir, 'rungs'), { recursive: true });
    fs.writeFileSync(path.join(dir, 'ladder.yaml'), YAML.stringify(l.header));
    for (const [file, data] of Object.entries(l.rungs || {})) {
      fs.writeFileSync(path.join(dir, 'rungs', file), `---\n${YAML.stringify(data)}---\n\n## Summary\n`);
    }
  }
  return root;
}

const field = (id, crosswalk) => ({ id, header: { id, size: 'field', credential_crosswalk: crosswalk } });
const cw = (credential, rung, url, note) => ({ credential, issuer: 'Issuer', rung, url, ...(note ? { note } : {}) });

test('names match regardless of parentheticals, issuer tags and word order', () => {
  assert.equal(normName('Reading merit badge, Scouts BSA'), normName('Reading merit badge (interview part)'));
  assert.equal(normName('Sportsman class, RC Aerobatics (pattern)'), normName('RC aerobatics (pattern), Sportsman class'));
});

test('one credential at different rungs on two field ladders is drift', () => {
  const root = makeRoot([
    field('alpha', [cw('Widget Exam (score of 3)', 30, 'https://example.org/widget')]),
    field('beta', [cw('Widget Exam', 40, 'https://example.org/widget/')]),
  ]);
  const r = analyse(root);
  assert.equal(r.drift.length, 1);
  assert.match(r.drift[0].levels.join(' '), /alpha places it at 30.*beta places it at 40/);
});

test('a "Calibration" note on all but one ladder turns drift into explained', () => {
  const root = makeRoot([
    field('alpha', [cw('Widget Exam', 30, 'https://example.org/widget', 'Calibration, signals less depth in this field.')]),
    field('beta', [cw('Widget Exam', 40, 'https://example.org/widget')]),
  ]);
  const r = analyse(root);
  assert.equal(r.drift.length, 0);
  assert.equal(r.explained.length, 1);
});

test('skill ladders compare their counts_toward rung, and only flag a credential placed higher', () => {
  const skill = (id, rung) => ({
    id,
    header: { id, size: 'skill', counts_toward: [{ ladder: 'alpha', rung }] },
    rungs: { 'top.md': { ladder: id, slug: 'top', order: 1, credentials: [{ credential: 'Widget Exam', issuer: 'Issuer', url: 'https://example.org/widget' }] } },
  });
  const low = analyse(makeRoot([field('alpha', [cw('Widget Exam', 40, 'https://example.org/widget')]), skill('gadget', 10)]));
  assert.equal(low.drift.length, 1);
  assert.match(low.drift[0].levels.join(' '), /gadget \(skill\) counts toward alpha 10, below the 40/);
  const ok = analyse(makeRoot([field('alpha', [cw('Widget Exam', 40, 'https://example.org/widget')]), skill('gadget', 50)]));
  assert.equal(ok.drift.length, 0);
});

test('different credentials sharing one program page are not merged', () => {
  const root = makeRoot([
    field('alpha', [cw('Cooking 101', 10, 'https://example.org/cooking'), cw('Cooking 201', 20, 'https://example.org/cooking')]),
    field('beta', [cw('Cooking 101', 10, 'https://example.org/cooking')]),
  ]);
  const r = analyse(root);
  assert.equal(r.drift.length, 0);
  assert.equal(r.internal.length, 0);
});

test('a shared page used by two ladders for two different credentials does not join them', () => {
  const root = makeRoot([
    field('alpha', [cw('Cooking 101', 10, 'https://example.org/cooking')]),
    field('beta', [cw('Cooking 201', 20, 'https://example.org/cooking')]),
    field('gamma', [cw('Pattern, Sportsman class', 50, 'https://example.org/pattern')]),
    field('delta', [cw('Pattern, Intermediate class', 60, 'https://example.org/pattern')]),
  ]);
  const r = analyse(root);
  assert.equal(r.drift.length, 0);
  assert.equal(r.explained.length, 0);
});

test('a bare home page never joins listings', () => {
  const root = makeRoot([
    field('alpha', [cw('Awards, Critical Essay', 55, 'https://example.org/')]),
    field('beta', [cw('Awards, writing categories', 60, 'https://example.org')]),
  ]);
  assert.equal(analyse(root).drift.length, 0);
});

test('one credential named two ways on one URL is still matched', () => {
  const root = makeRoot([
    field('alpha', [cw('TRUST completion certificate', 20, 'https://example.org/trust')]),
    field('beta', [cw('The Recreational UAS Safety Test (TRUST) completion certificate', 30, 'https://example.org/trust')]),
  ]);
  assert.equal(analyse(root).drift.length, 1);
});

test('with two crosswalk entries on one ladder, the lower one is compared', () => {
  const root = makeRoot([
    field('alpha', [cw('Widget Exam', 50, 'https://example.org/widget'), cw('Widget Exam', 30, 'https://example.org/widget')]),
    field('beta', [cw('Widget Exam', 30, 'https://example.org/widget')]),
  ]);
  const r = analyse(root);
  assert.equal(r.drift.length, 0);
  assert.equal(r.internal.length, 1);
});
