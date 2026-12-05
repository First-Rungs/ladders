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
import { contributorNames } from '../tools/contributors.mjs';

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

test('the homepage shows the contributor count from the ladder files', () => {
  const ldir = path.join(ROOT, 'ladders');
  const ladders = fs.readdirSync(ldir).filter((id) => fs.existsSync(path.join(ldir, id, 'ladder.yaml')))
    .map((id) => YAML.parse(fs.readFileSync(path.join(ldir, id, 'ladder.yaml'), 'utf8')));
  const count = contributorNames(ladders).length;
  assert.ok(count >= 1);
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'fr-contrib-'));
  execFileSync(process.execPath, [path.join(ROOT, 'site', 'build.mjs')], { env: { ...process.env, FR_SITE_OUT: dir }, stdio: 'pipe' });
  const home = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
  fs.rmSync(dir, { recursive: true, force: true });
  const word = count === 1 ? 'contributor' : 'contributors';
  assert.match(home, new RegExp(`<span><b>${count.toLocaleString('en-US')}</b> ${word}</span>`));
});
