// npm test: every dropdown is the design system's one Select (/design-system/#c-select), and the
// ladders-needing-contributors table is wide with How to help links that never break inside themselves.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { selectProblems, checkSelects } from '../tools/check.mjs';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const dist = path.join(root, 'site', 'dist');
if (!fs.existsSync(path.join(dist, 'contribute', 'ladders-needing-contributors', 'index.html'))) execFileSync('node', [path.join(root, 'site', 'build.mjs')], { stdio: 'ignore' });
const css = fs.readFileSync(path.join(root, 'site', 'styles.css'), 'utf8');
const read = (p) => fs.readFileSync(path.join(dist, p, 'index.html'), 'utf8');

test('selectProblems: a raw or half-styled <select> fails, the standard passes', () => {
  assert.equal(selectProblems('<select id="a"><option>x</option></select>').length, 2, 'bare select: no class, no wrapper');
  assert.equal(selectProblems('<select class="f" id="a"></select>').length, 1, 'class f but no wrapper');
  assert.equal(selectProblems('<span class="select-box"><select id="a"></select></span>').length, 1, 'wrapper but no class f');
  assert.deepEqual(selectProblems('<span class="select-box"><select class="f" id="a"></select></span>'), []);
  assert.deepEqual(selectProblems(`<span class='select-box'><select id='a' class='f wide'></select></span>`), []);
  assert.deepEqual(selectProblems('<span id="w" class="x select-box" data-k="1">\n  <select data-class="g" class="f"></select></span>'), [], 'wrapper with other attributes and classes');
  assert.equal(selectProblems('<span class="select-box-x"><select class="f"></select></span>').length, 1, 'a look-alike class is not the wrapper');
  assert.equal(selectProblems('<span class="select-box"></span><p><select class="f"></select></p>').length, 1, 'a closed wrapper earlier does not count');
});

test('no bare <select> in site or app source', () => {
  assert.deepEqual(checkSelects(root), []);
});

test('the Select is styled from the field tokens with its own chevron', () => {
  assert.match(css, /\.select-box select\.f\{appearance:none;-webkit-appearance:none/);
  assert.match(css, /\.select-box::after\{[^}]*background:var\(--input-text\)[^}]*mask:url\(/, 'chevron drawn in the text color');
  assert.match(css, /select\.f\{width:100%;min-height:var\(--size-touch\)[^}]*border-radius:var\(--input-radius\)/, 'same field rule as the search input');
  assert.match(css, /\.select-box select\.f:disabled\{opacity:var\(--opacity-disabled\)/);
  assert.match(read('design-system'), /id="c-select"/, 'documented in the design system');
});

test('every select on the built site is the standard', () => {
  for (const p of ['contribute/ladders-needing-contributors', 'contribute', 'design-system']) {
    const html = read(p);
    assert.deepEqual(selectProblems(html, p), [], p);
  }
  const needs = read('contribute/ladders-needing-contributors');
  assert.match(needs, /<span class="select-box"><select class="f" id="needs-cat"/);
  assert.match(needs, /<span class="select-box"><select class="f" id="needs-need" name="need"><option value="">All needs<\/option>/, 'short label, no truncation');
});

test('needs table: wide page, links never break inside, stacked cards on phones', () => {
  const needs = read('contribute/ladders-needing-contributors');
  assert.ok(!/<div class="col">/.test(needs.split('<main')[1].slice(0, 400)), 'wide page: the table may use the whole container');
  assert.match(needs, /<td class="needs-how" data-label="How to help"><a /);
  assert.match(css, /\.needs \.needs-how a\{white-space:nowrap\}/);
  assert.match(css, /\.needs td\.needs-c\{min-width:/);
  assert.match(css, /@media \(max-width: token\(breakpoint\.md\)\)\{\n {2}\.needs table\{min-width:0\}/, 'rows stack as cards below breakpoint.md');
});
