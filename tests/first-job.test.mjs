// First job (workforce_entry): schema, check 11 and the site marker. See docs/FIRST-JOB.md.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';
import { runChecks } from '../tools/check.mjs';
import { ladderSvg } from '../site/og.mjs';
import { mkTmp } from './tmpdir.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const ENTRY = { rung: 50, roles: ['apprentice example worker'], basis: { method: 'rung-text', note: 'Rung 50 names the entry role.' } };

function withEntry(edit) {
  const dir = mkTmp('firstrungs-');
  fs.cpSync(path.join(HERE, 'fixtures', 'valid'), path.join(dir, 'ladders'), { recursive: true });
  for (const id of ['example-field', 'example-skill']) {
    const f = path.join(dir, 'ladders', id, 'ladder.yaml');
    const h = YAML.parse(fs.readFileSync(f, 'utf8'));
    const out = edit(id, h);
    if (out) fs.writeFileSync(f, YAML.stringify(out));
  }
  return runChecks(path.join(dir, 'ladders')).errors;
}

test('a field ladder with a valid workforce_entry passes', () => {
  const errors = withEntry((id, h) => (id === 'example-field' ? { ...h, workforce_entry: ENTRY } : null));
  assert.deepEqual(errors.filter((e) => e.check === 1 || e.check === 11), []);
});

test('check 11 fires on a rung the ladder does not have, and on a skill ladder', () => {
  const errors = withEntry((id, h) => ({ ...h, workforce_entry: id === 'example-field' ? { ...ENTRY, rung: 55 } : ENTRY }));
  assert.ok(errors.some((e) => e.check === 11 && /rung 55 is not in ladder.yaml rungs/.test(e.msg)));
  assert.ok(errors.some((e) => e.check === 11 && /field ladders only/.test(e.msg)));
});

test('schema needs sources for credential and job-data placements, and at most four roles', () => {
  const errors = withEntry((id, h) => (id === 'example-field' ? { ...h, workforce_entry: { ...ENTRY, roles: ['a', 'b', 'c', 'd', 'e'], basis: { method: 'job-data', note: 'From job data.' } } } : null));
  assert.ok(errors.some((e) => e.check === 1 && /sources/.test(e.msg)), 'sources required');
  assert.ok(errors.some((e) => e.check === 1 && /roles/.test(e.msg)), 'too many roles');
});

test('check 9 reads the roles and note', () => {
  const errors = withEntry((id, h) => (id === 'example-field' ? { ...h, workforce_entry: { ...ENTRY, basis: { method: 'rung-text', note: 'Kids start here.' } } } : null));
  assert.ok(errors.some((e) => e.check === 9 && /workforce_entry basis note/.test(e.msg)));
});

test('the share image draws a First job tick only when the ladder has one', () => {
  const base = { name: 'Example', size: 'field', status: 'draft' };
  const opts = { iconSvg: '<svg></svg>', kindLabel: 'Field ladder', line: 'A line.', tagline: 'T', descriptor: 'D', rungCount: 11 };
  assert.match(ladderSvg({ ...base, workforce_entry: ENTRY }, opts), />First job</);
  assert.doesNotMatch(ladderSvg(base, opts), /First job/);
});

test('the built site marks the first job on the track, the rung list and the rung page', () => {
  const lad = YAML.parse(fs.readFileSync(path.join(ROOT, 'ladders', 'culinary-arts', 'ladder.yaml'), 'utf8'));
  const fj = lad.workforce_entry;
  assert.ok(fj, 'culinary-arts carries the worked example');
  const dir = mkTmp('firstrungs-site-');
  execFileSync(process.execPath, [path.join(ROOT, 'site', 'build.mjs')], { env: { ...process.env, FR_SITE_OUT: dir }, stdio: 'pipe' });
  const ladder = fs.readFileSync(path.join(dir, 'ladders', 'culinary-arts', 'index.html'), 'utf8');
  assert.match(ladder, /<ol class="has-job"/);
  assert.match(ladder, new RegExp(`class="[^"]*\\bjob\\b[^"]*" style="--at:${fj.rung}%">.*?\\(first job\\).*?<em class="fj" aria-hidden="true">First job</em>`));
  assert.match(ladder, /class="fjtag"/);
  const rung = fs.readFileSync(path.join(dir, 'ladders', 'culinary-arts', String(fj.rung), 'index.html'), 'utf8');
  assert.match(rung, /<p class="firstjob">.*<b>First job\.<\/b> A typical entry-level hire in Culinary Arts starts at about this rung, as a prep cook\./);
  const other = fs.readFileSync(path.join(dir, 'ladders', 'culinary-arts', '60', 'index.html'), 'utf8');
  assert.doesNotMatch(other, /class="firstjob"/);
  const skill = fs.readFileSync(path.join(dir, 'ladders', 'knife-skills', 'index.html'), 'utf8');
  assert.doesNotMatch(skill, /First job/);
  const glossary = fs.readFileSync(path.join(dir, 'glossary', 'index.html'), 'utf8');
  assert.match(glossary, /id="first-job"/);
});
