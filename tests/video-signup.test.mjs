// npm test: the interview video sign-up stays a Draft (docs/VIDEOS.md). /videos/join/ is built but unlisted,
// noindex and analytics-free; the per-page sign-up is off in production builds (site/video-signup.json).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const dist = path.join(root, 'site', 'dist');
if (!fs.existsSync(path.join(dist, 'index.html'))) execFileSync('node', [path.join(root, 'site', 'build.mjs')], { stdio: 'ignore' });

test('/videos/join/ is a Draft: noindex, no analytics, not in the sitemap, linked from nowhere', () => {
  const html = fs.readFileSync(path.join(dist, 'videos', 'join', 'index.html'), 'utf8');
  assert.match(html, /<meta name="robots" content="noindex, nofollow">/);
  assert.match(html, /Draft — pending legal review/);
  assert.ok(!/plausible/i.test(html));
  assert.match(html, /data-kind="video-join"/);
  for (const k of ['child_name', 'birth', 'photo']) assert.ok(!html.includes(`name="${k}`), k);
  assert.ok(!fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8').includes('/videos/join'));
  const vercel = JSON.parse(fs.readFileSync(path.join(root, 'vercel.json'), 'utf8'));
  assert.ok(vercel.headers.some((h) => h.source.startsWith('/videos/join') && h.headers.some((x) => x.key === 'X-Robots-Tag')));
});
test('the per-page sign-up flag is off, so production pages carry no sign-up', () => {
  assert.equal(JSON.parse(fs.readFileSync(path.join(root, 'site', 'video-signup.json'), 'utf8')).show_on_pages, false);
  if (process.env.VERCEL_ENV === 'preview' || process.env.VIDEO_SIGNUP_PAGES === '1') return;
  for (const rel of ['ladders/carpentry/index.html', 'ladders/leadership/index.html']) {
    const f = path.join(dist, rel);
    if (fs.existsSync(f)) assert.ok(!fs.readFileSync(f, 'utf8').includes('class="video-ask"'), rel);
  }
});
test('with VIDEO_SIGNUP_OPEN unset, the built forms cannot be filled in, saved or sent', () => {
  if (process.env.VIDEO_SIGNUP_OPEN === '1') return;
  const html = fs.readFileSync(path.join(dist, 'videos', 'join', 'index.html'), 'utf8');
  const start = html.indexOf('data-kind="video-join"');
  const form = html.slice(start, html.indexOf('</form>', start) + 7 + 200); // the form and what follows it directly
  assert.match(form, /data-closed="true"/);
  assert.match(form, /<fieldset class="closed" disabled>/);
  assert.match(form, /<button class="send" type="button" disabled>/);
  assert.ok(!/type="submit"/.test(form), 'no submit button');
  assert.ok(!/localStorage|\/api\/submit/.test(form), 'no script that saves or sends');
});
