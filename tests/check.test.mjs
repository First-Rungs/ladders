// npm test: proves each automatic check passes good ladders and fires on bad ones.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { runChecks } from '../tools/check.mjs';

const FIX = path.join(path.dirname(fileURLToPath(import.meta.url)), 'fixtures');
const checksFired = (errors) => new Set(errors.map((e) => e.check));
const tmpCopy = (src) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'firstrungs-'));
  fs.cpSync(src, path.join(dir, 'ladders'), { recursive: true });
  return dir;
};

test('valid fixtures (field, skill, reference) pass every check', () => {
  const { ladders, errors } = runChecks(path.join(FIX, 'valid'));
  assert.deepEqual(ladders, ['example-field', 'example-reference', 'example-skill']);
  assert.deepEqual(errors, []);
});

const cases = [
  ['schema-missing-version', 1, /required property 'version'/],
  ['skill-too-many-rungs', 2, /3-5 rungs, found 6/],
  ['missing-heart', 3, /no "heart" can-do/],
  ['bad-id', 4, /duplicate can-do ID/],
  ['bad-id', 4, /wrong-ladder-1-heart-1: ID must be "example-skill-1-heart-<n>"/],
  ['banned-wording', 5, /must start with "Can "/],
  ['banned-wording', 5, /percentage/],
  ['banned-wording', 5, /an age/],
  ['banned-wording', 5, /"child"\/"children"/],
  ['too-few-kinds', 6, /1 distinct kind/],
  ['too-few-kinds', 6, /not https/],
  ['missing-heading', 7, /missing heading "## What it looks like"/],
  ['reference-with-can-dos', 8, /carry no authored can-dos/],
];
for (const [name, check, re] of cases) {
  test(`check ${check} fires: ${name} ${re}`, () => {
    const { errors } = runChecks(path.join(FIX, 'invalid', name));
    assert.ok(errors.some((e) => e.check === check && re.test(e.msg)),
      `expected check ${check} matching ${re}; got:\n${errors.map((e) => `[${e.check}] ${e.msg}`).join('\n')}`);
  });
}

test('check 2 fires: field ladder missing rung 50 (list and file)', () => {
  const dir = tmpCopy(path.join(FIX, 'valid'));
  const lp = path.join(dir, 'ladders/example-field/ladder.yaml');
  fs.writeFileSync(lp, fs.readFileSync(lp, 'utf8').replace('  - 50\n', ''));
  fs.rmSync(path.join(dir, 'ladders/example-field/rungs/050.md'));
  const { errors } = runChecks(path.join(dir, 'ladders'));
  assert.ok(errors.some((e) => e.check === 2 && /must include 50/.test(e.msg)));
});

test('check 2 fires: rung listed but its file is missing', () => {
  const dir = tmpCopy(path.join(FIX, 'valid'));
  fs.rmSync(path.join(dir, 'ladders/example-field/rungs/070.md'));
  const { errors } = runChecks(path.join(dir, 'ladders'));
  assert.ok(errors.some((e) => e.check === 2 && /no file rungs\/070\.md/.test(e.msg)));
});

test('check 8 fires: reference ladder without external_standard', () => {
  const dir = tmpCopy(path.join(FIX, 'valid'));
  const lp = path.join(dir, 'ladders/example-reference/ladder.yaml');
  fs.writeFileSync(lp, fs.readFileSync(lp, 'utf8').replace(/external_standard:[\s\S]*?(?=credential_crosswalk)/, 'external_standard: null\n'));
  const { errors } = runChecks(path.join(dir, 'ladders'));
  assert.ok(errors.some((e) => e.check === 8 && /must have external_standard/.test(e.msg)));
});

const LIST_FORM = `external_standard:
  - name: Standard One
    publisher: Institution One
    url: https://example.org/one
    level_mapping:
      - external_level: One-A
        rung: 20
        url: https://example.org/one/a
      - external_level: One-B
        rung: 100
  - name: Standard Two
    publisher: Institution Two
    url: https://example.org/two
    note: Placed by First Rungs; the publisher has not linked it to Standard One.
    level_mapping:
      - external_level: Two-A
        rung: 30
        note: Our placement.
`;
const withRefStandard = (yaml) => {
  const dir = tmpCopy(path.join(FIX, 'valid'));
  const lp = path.join(dir, 'ladders/example-reference/ladder.yaml');
  fs.writeFileSync(lp, fs.readFileSync(lp, 'utf8').replace(/external_standard:[\s\S]*?(?=credential_crosswalk)/, yaml));
  return dir;
};

test('reference ladder may list several standards side by side', () => {
  const { errors } = runChecks(path.join(withRefStandard(LIST_FORM), 'ladders'));
  assert.deepEqual(errors, []);
});

test('check 8 fires: empty list of standards', () => {
  const { errors } = runChecks(path.join(withRefStandard('external_standard: []\n'), 'ladders'));
  assert.ok(errors.some((e) => e.check === 8 && /must have external_standard/.test(e.msg)));
});

test('check 8 fires: a level mapped to a rung the ladder does not list', () => {
  const { errors } = runChecks(path.join(withRefStandard(LIST_FORM.replace('rung: 30', 'rung: 35')), 'ladders'));
  assert.ok(errors.some((e) => e.check === 8 && /rung 35, which is not in ladder.yaml rungs/.test(e.msg)));
});

test('check 7 fires: reference rung page without a Summary', () => {
  const dir = tmpCopy(path.join(FIX, 'valid'));
  const rd = path.join(dir, 'ladders/example-reference/rungs');
  fs.mkdirSync(rd, { recursive: true });
  fs.writeFileSync(path.join(rd, '050.md'), '---\nladder: example-reference\nrung: 50\ntitle: Middle\n---\n\nNo heading here.\n');
  const { errors } = runChecks(path.join(dir, 'ladders'));
  assert.ok(errors.some((e) => e.check === 7 && /Summary/.test(e.msg)));
});

function gitRepoWithValid() {
  const dir = tmpCopy(path.join(FIX, 'valid'));
  const g = (...a) => execFileSync('git', a, { cwd: dir, stdio: 'pipe' });
  g('init', '-q', '-b', 'main');
  g('-c', 'user.name=t', '-c', 'user.email=t@example.org', 'add', '.');
  g('-c', 'user.name=t', '-c', 'user.email=t@example.org', 'commit', '-q', '-m', 'base');
  return dir;
}
const renameId = (dir) => {
  const rp = path.join(dir, 'ladders/example-field/rungs/050.md');
  fs.writeFileSync(rp, fs.readFileSync(rp, 'utf8').replace('example-field-50-head-1', 'example-field-50-head-2'));
};

test('check 4 fires: can-do ID changed against BASE_REF without a major bump', () => {
  const dir = gitRepoWithValid();
  renameId(dir);
  const { errors } = runChecks('ladders', { baseRef: 'HEAD', cwd: dir });
  assert.ok(errors.some((e) => e.check === 4 && /example-field-50-head-1: can-do ID exists on HEAD/.test(e.msg)),
    errors.map((e) => e.msg).join('\n'));
});

test('check 4 allows changed IDs when the major version goes up', () => {
  const dir = gitRepoWithValid();
  renameId(dir);
  const lp = path.join(dir, 'ladders/example-field/ladder.yaml');
  fs.writeFileSync(lp, fs.readFileSync(lp, 'utf8').replace('version: 1.0.0', 'version: 2.0.0'));
  const { errors } = runChecks('ladders', { baseRef: 'HEAD', cwd: dir });
  assert.deepEqual(errors, []);
});
