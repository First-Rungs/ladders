// npm test: the homepage contributor stat counts each person credited by name once,
// skips the organization's own credit, and matches the ladder files on the built page.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';
import { contributorNames, expertContributorNames } from '../tools/contributors.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');

test('counts the founder and each credited person once, not the organization', () => {
  const ladders = [
    { contributors_and_reviewers: [{ name: 'First Rungs', role: 'founding maintainer (drafted with AI)' }, { name: 'Ada Example', role: 'reviewer' }], maintainers: [] },
    { contributors_and_reviewers: [{ name: '  ada  example ', role: 'expert reviewer' }, { name: 'Ben Sample', role: 'author' }], maintainers: ['Cy Person'] },
    { contributors_and_reviewers: [{ name: 'Anonymous', role: 'suggested a change' }] },
    {},
  ];
  assert.deepEqual(contributorNames(ladders, { founders: ['Jordan Clive'] }), ['Jordan Clive', 'Ada Example', 'Ben Sample', 'Cy Person']);
  assert.deepEqual(contributorNames([{ maintainers: ['jordan clive'] }], { founders: ['Jordan Clive'] }), ['Jordan Clive']);
});

test('expert contributors on a ladder are its maintainers and expert reviewers', () => {
  const l = {
    maintainers: [{ name: 'Cy Person', github: 'cy' }, 'Dee Name'],
    contributors_and_reviewers: [
      { name: 'First Rungs', role: 'founding maintainer (drafted with AI)' },
      { name: 'Ada Example', role: 'expert reviewer' },
      { name: 'Ben Sample', role: 'suggested a wording fix' },
      { name: 'cy person', role: 'reviewer' },
    ],
  };
  assert.deepEqual(expertContributorNames(l), ['Cy Person', 'Dee Name', 'Ada Example']);
  assert.deepEqual(expertContributorNames({}), []);
});

test('the homepage shows the contributor count from the ladder files', () => {
  const ldir = path.join(ROOT, 'ladders');
  const ladders = fs.readdirSync(ldir).filter((id) => fs.existsSync(path.join(ldir, id, 'ladder.yaml')))
    .map((id) => YAML.parse(fs.readFileSync(path.join(ldir, id, 'ladder.yaml'), 'utf8')));
  const count = contributorNames(ladders).length;
  assert.ok(count >= 1);
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'fr-contrib-'));
  execFileSync(process.execPath, [path.join(ROOT, 'site', 'build.mjs')], { env: { ...process.env, FR_SITE_OUT: dir }, stdio: 'pipe' });
  const home = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
  const word = count === 1 ? 'contributor' : 'contributors';
  assert.match(home, new RegExp(`<span><b>${count.toLocaleString('en-US')}</b> ${word}</span>`));
  assert.match(home, /<section class="hsec made-sec" aria-labelledby="made-h"><h2 id="made-h">How every ladder is made<\/h2>/);
  assert.match(home, /Expert maintained/);
  for (const id of fs.readdirSync(ldir).filter((x) => fs.existsSync(path.join(ldir, x, 'ladder.yaml')))) {
    const l = YAML.parse(fs.readFileSync(path.join(ldir, id, 'ladder.yaml'), 'utf8'));
    const k = expertContributorNames(l).length;
    const page = fs.readFileSync(path.join(dir, 'ladders', id, 'index.html'), 'utf8');
    assert.match(page, new RegExp(`<p class="xcount">.*<b>${k}</b> expert contributors?`), id);
  }
  fs.rmSync(dir, { recursive: true, force: true });
});
