// npm test: the First Rungs app (site/app/, docs/FAMILY-APP.md) is built into previews and never into
// production while site/app.json says publish: false; its pages carry noindex and no-referrer, load no
// analytics or outside code, and nothing else on the site links to it until it is published.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { mkTmp } from './tmpdir.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const publish = JSON.parse(fs.readFileSync(path.join(ROOT, 'site', 'app.json'), 'utf8')).publish === true;
const build = (env) => {
  const dir = mkTmp('fr-app-');
  execFileSync(process.execPath, [path.join(ROOT, 'site', 'build.mjs')], { env: { ...process.env, FR_SITE_OUT: dir, PLAUSIBLE_SCRIPT_ID: 'testID_123', VERCEL_ENV: env }, stdio: 'pipe' });
  return dir;
};
const preview = build('preview');
const appDir = path.join(preview, 'app');

test('the app is built into previews, with its service worker and manifest', () => {
  for (const f of ['index.html', 'app.js', 'protocol.js', 'store.js', 'sw.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png']) assert.ok(fs.existsSync(path.join(appDir, f)), f);
  const sw = fs.readFileSync(path.join(appDir, 'sw.js'), 'utf8');
  assert.match(sw, /fr-app-[0-9a-f]{12}/);
  assert.doesNotMatch(fs.readFileSync(path.join(appDir, 'app.js'), 'utf8'), /\/\*@(ICONS|SITE|FAMILIES)\*\//, 'placeholders filled');
});

test('the app page is noindex, no-referrer, and loads no analytics or outside code', () => {
  const html = fs.readFileSync(path.join(appDir, 'index.html'), 'utf8');
  assert.match(html, /<meta name="robots" content="noindex, nofollow">/);
  assert.match(html, /<meta name="referrer" content="no-referrer">/);
  assert.doesNotMatch(html, /plausible/i);
  for (const f of ['index.html', 'app.js', 'protocol.js', 'store.js', 'sw.js']) {
    const src = fs.readFileSync(path.join(appDir, f), 'utf8');
    for (const m of src.matchAll(/src=["'](https?:)?\/\/([^"'/]+)/g)) assert.fail(`${f} loads from ${m[2]}`);
    for (const m of src.matchAll(/<link [^>]*rel="(?:stylesheet|preload|modulepreload|manifest|icon)"[^>]*href="(?:https?:)?\/\/([^"/]+)/g)) assert.fail(`${f} loads from ${m[1]}`);
    assert.doesNotMatch(src, /\bfetch\(\s*['"`]https?:/, `${f} fetches another origin`);
  }
  const csp = (html.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)">/) || [])[1];
  assert.ok(csp, 'Content-Security-Policy meta tag');
  assert.match(csp, /default-src 'self'/); assert.match(csp, /connect-src 'self'/); assert.doesNotMatch(csp, /script-src[^;]*unsafe-inline/);
  const vercel = JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8'));
  const h = vercel.headers.find((x) => x.source === '/app/(.*)');
  assert.ok(h.headers.some((x) => x.key === 'X-Frame-Options' && x.value === 'DENY'));
  assert.ok(h && h.headers.some((x) => x.key === 'X-Robots-Tag') && h.headers.some((x) => x.key === 'Referrer-Policy' && x.value === 'no-referrer'));
});

test('production builds leave the app out until site/app.json says publish', { skip: publish }, () => {
  const prod = build('production');
  assert.equal(fs.existsSync(path.join(prod, 'app')), false);
});

test('no other page links to the app until it is published', { skip: publish }, () => {
  const offenders = [];
  const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) { if (p !== appDir) walk(p); } else if (/\.(html|xml|json)$/.test(e.name) && /(?:href|src)=["'](?:https?:\/\/firstrungs\.org)?\/app\//.test(fs.readFileSync(p, 'utf8'))) offenders.push(path.relative(preview, p)); } };
  walk(preview);
  assert.deepEqual(offenders, []);
});

test('the app sends same-origin cookies with feed requests, so it works behind a protected preview', () => {
  const js = fs.readFileSync(path.join(appDir, 'app.js'), 'utf8');
  assert.doesNotMatch(js, /credentials:\s*'omit'/);
  assert.match(js, /fetch\('\/feed\/v1\/index\.json', \{ credentials: 'same-origin' \}\)/);
});
