// npm test: one-line controls follow the standards on /design-system/ (#c-controls), and /contribute/ offers
// the ways to get the word out.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const dist = path.join(root, 'site', 'dist');
if (!fs.existsSync(path.join(dist, 'contribute', 'index.html'))) execFileSync('node', [path.join(root, 'site', 'build.mjs')], { stdio: 'ignore' });
const css = fs.readFileSync(path.join(root, 'site', 'styles.css'), 'utf8');
const rule = (sel) => (css.match(new RegExp(`(?:^|[}\\n])${sel.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\{([^}]*)\\}`)) || [])[1] || '';

test('controls: one line tall, never wrapping, level in a row', () => {
  const tokens = JSON.parse(fs.readFileSync(path.join(root, 'brand', 'tokens.json'), 'utf8'));
  assert.ok(tokens.component.control?.height, 'component.control.height token');
  for (const sel of ['.sbox button', 'button.send', '.btn']) assert.match(rule(sel), /white-space:nowrap/, `${sel} never wraps`);
  for (const sel of ['.sbox button', '.sbox input,.sbox select']) assert.match(rule(sel), /min-height:var\(--control-height\)/, `${sel} uses control.height`);
  assert.match(rule('.sbox button'), /flex:none/, 'the button keeps its width');
  assert.match(fs.readFileSync(path.join(dist, 'design-system', 'index.html'), 'utf8'), /id="c-controls"/, 'documented in the design system');
});

test('/contribute/ has the ladder picker in an .sbox and ways to get the word out', () => {
  const html = fs.readFileSync(path.join(dist, 'contribute', 'index.html'), 'utf8');
  assert.match(html, /<div class="sbox"><span class="select-box"><select class="f" id="pick-ladder"/);
  assert.match(html, /id="host"[\s\S]*?href="https:\/\/www\.linkedin\.com\/in\//, 'host or write about First Rungs links to the founder profile');
  assert.match(html, /id="share"[\s\S]*?data-share-copy/, 'share row with copy link');
  assert.ok(!/<script[^>]+src="https?:\/\/(?!plausible)/.test(html), 'no third-party share script');
});
