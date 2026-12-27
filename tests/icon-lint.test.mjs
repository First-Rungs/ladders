// tools/icon-lint.mjs: the drawing-free icon style checks (brand/ICONS.md), and every icon in icons/ passes them.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { styleProblems } from '../tools/icon-lint.mjs';

const good = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" stroke="#14181F" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"><title>Test</title><path d="M10 10h28"/><path stroke="#0B7A53" stroke-width="3.5" d="M20 30h0M28 30h0"/></svg>';

test('a well-drawn icon passes', () => {
  assert.deepEqual(styleProblems('test', good), []);
});

test('each broken rule is reported', () => {
  const cases = [
    [good.replace('0 0 48 48', '0 0 24 24'), /viewBox/],
    [good.replace('#0B7A53', '#FF0000'), /color #FF0000/],
    [good.replace('stroke="#0B7A53"', 'stroke="red"'), /color red/],
    [good.replace(' stroke-linecap="round"', ''), /caps and joins/],
    [good.replace('<path d="M10', '<path style="opacity:.5" d="M10'), /style attribute/],
    [good.replace('<path d="M10', '<path opacity=".8" d="M10'), /opacity \.8/],
    [good.replace('<path d="M10 10h28"/>', '<path stroke-width="3" d="M10 10h28"/>'), /stroke-width 3$/],
    [good.replace('stroke-width="3.5"', 'stroke-width="3"'), /stroke-width 3 on dots/],
    [good.replace('<path d="M10', '<path fill="#14181F" d="M10'), /filled shape/],
    [good.replace('<path d="M10 10h28"/>', '<text x="1" y="1">A</text>'), /gradient, filter, image or text/],
    [good.replace('<title>Test</title>', ''), /no <title>/],
  ];
  for (const [svg, re] of cases) {
    const ps = styleProblems('test', svg);
    assert.ok(ps.some((p) => re.test(p)), `${re} not reported; got ${JSON.stringify(ps)}`);
  }
});

test('a script mark may be filled', () => {
  const filled = good.replace('<path d="M10', '<path fill="#14181F" d="M10');
  assert.deepEqual(styleProblems('mandarin', filled), []);
});

test('every icon in icons/ passes the style checks', () => {
  const dir = new URL('../icons/', import.meta.url);
  const bad = fs.readdirSync(dir).filter((f) => f.endsWith('.svg') && f !== 'sprite.svg')
    .map((f) => [f, styleProblems(f.slice(0, -4), fs.readFileSync(new URL(f, dir), 'utf8'))]).filter(([, p]) => p.length);
  assert.deepEqual(bad, []);
});
