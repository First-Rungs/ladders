// npm test: every page is ready to share. Each built page carries Open Graph and Twitter card tags, a canonical URL
// that matches its own path, and a share image that exists, is a 1200×630 PNG and is small enough for every platform.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'fr-social-'));
execFileSync(process.execPath, [path.join(ROOT, 'site', 'build.mjs')], { env: { ...process.env, FR_SITE_OUT: dir }, stdio: 'pipe' });
const pages = [];
const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (e.name === 'index.html') pages.push(path.relative(dir, p)); } };
walk(dir);
const meta = (html, key) => (html.match(new RegExp(`<meta (?:property|name)="${key}" content="([^"]*)">`)) || [])[1];
const pngSize = (file) => { const b = fs.readFileSync(file); assert.equal(b.toString('ascii', 1, 4), 'PNG', `${file} is a PNG`); return [b.readUInt32BE(16), b.readUInt32BE(20), b.length]; };

test('every page has share tags, its own canonical URL and an existing share image', () => {
  assert.ok(pages.length > 100);
  const checked = new Set();
  for (const rel of pages) {
    const html = fs.readFileSync(path.join(dir, rel), 'utf8');
    const url = `https://firstrungs.org/${path.dirname(rel) === '.' ? '' : `${path.dirname(rel).split(path.sep).join('/')}/`}`;
    assert.ok(!html.includes('<!--@SOCIAL-->'), `${rel}: social mark left in`);
    assert.match(html, new RegExp(`<link rel="canonical" href="${url}">`), `${rel}: canonical`);
    assert.equal(meta(html, 'og:url'), url, `${rel}: og:url`);
    for (const k of ['og:title', 'og:description', 'og:image:alt', 'twitter:title', 'twitter:description', 'twitter:image:alt']) assert.ok(meta(html, k), `${rel}: ${k}`);
    assert.ok(meta(html, 'og:description').replace(/&(?:amp|quot|lt|gt);/g, '_').length <= 200, `${rel}: og:description is at most 200 characters`);
    assert.equal(meta(html, 'twitter:card'), 'summary_large_image', `${rel}: twitter:card`);
    const img = meta(html, 'og:image');
    assert.equal(meta(html, 'twitter:image'), img, `${rel}: twitter:image matches og:image`);
    assert.match(img, /^https:\/\/firstrungs\.org\/og\/(default|ladders\/[a-z0-9-]+)\.png\?v=[0-9a-f]{10}$/, `${rel}: og:image URL`);
    const ladder = rel.match(/^ladders[\\/]([^\\/]+)[\\/]/);
    if (ladder && ladder[1] !== 'index.html') assert.ok(img.startsWith(`https://firstrungs.org/og/ladders/${ladder[1]}.png?v=`), `${rel}: uses its ladder's image`);
    if (!checked.has(img)) {
      checked.add(img);
      const [w, h, bytes] = pngSize(path.join(dir, img.replace('https://firstrungs.org/', '').replace(/\?.*$/, '')));
      assert.deepEqual([w, h], [1200, 630], `${img} is 1200×630`);
      assert.ok(bytes < 300 * 1024, `${img} is under 300 KB (WhatsApp's limit), got ${bytes}`);
    }
  }
});

test('every character in ladder names is in the share-image font', async () => {
  const metrics = JSON.parse(fs.readFileSync(path.join(ROOT, 'site', 'og', 'metrics.json'), 'utf8'));
  const missing = new Set();
  for (const rel of pages.filter((p) => /^ladders[\\/][^\\/]+[\\/]index\.html$/.test(p))) {
    const html = fs.readFileSync(path.join(dir, rel), 'utf8');
    const alt = meta(html, 'og:image:alt').replace(/&amp;/g, '&').replace(/&quot;/g, '"');
    for (const ch of alt) if (!(ch in metrics['700'])) missing.add(`${ch} (${rel})`);
  }
  assert.deepEqual([...missing], []);
});

test('the homepage carries one Organization block naming every account in site/social.json', () => {
  const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([^<]*)<\/script>/g)].map((m) => JSON.parse(m[1]));
  const org = blocks.filter((b) => b['@type'] === 'Organization');
  assert.equal(org.length, 1);
  const { accounts } = JSON.parse(fs.readFileSync(path.join(ROOT, 'site', 'social.json'), 'utf8'));
  for (const a of accounts) assert.ok(org[0].sameAs.includes(a.url), `sameAs has ${a.url}`);
  const [w, h] = pngSize(path.join(dir, org[0].logo.replace('https://firstrungs.org/', '')));
  assert.equal(w, h, 'logo is square');
});
