// npm test: the interview video sign-up stays a Draft, held from production until legal review (docs/VIDEOS.md;
// Jordan's ruling 1A, 6 Dec 2026). Without VIDEO_SIGNUP_OPEN=1 at build time, /videos/join/ and the per-page
// sign-up are not built at all: no page, no link, nothing in the sitemap, so the URL returns 404.
// With the switch set, the page is built unlisted, noindex and analytics-free.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const build = (open) => {
  const out = fs.mkdtempSync(path.join(os.tmpdir(), `fr-video-${open ? 'open' : 'held'}-`));
  const env = { ...process.env, FR_SITE_OUT: out };
  delete env.VIDEO_SIGNUP_OPEN; delete env.VIDEO_SIGNUP_PAGES; delete env.VERCEL_ENV;
  if (open) env.VIDEO_SIGNUP_OPEN = '1';
  execFileSync('node', [path.join(root, 'site', 'build.mjs')], { stdio: 'ignore', env });
  return out;
};
const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));

test('production build without VIDEO_SIGNUP_OPEN contains no /videos/join/ and no per-page sign-up', () => {
  const out = build(false);
  try {
    assert.ok(fs.existsSync(path.join(out, 'index.html')), 'the site was built');
    assert.ok(!fs.existsSync(path.join(out, 'videos', 'join')), '/videos/join/ is not built, so it returns 404');
    for (const f of walk(out)) {
      if (!/\.(html|xml|txt|json|js)$/.test(f)) continue;
      const s = fs.readFileSync(f, 'utf8');
      const rel = path.relative(out, f);
      assert.ok(!s.includes('/videos/join'), `${rel} mentions /videos/join`);
      assert.ok(!s.includes('class="video-ask"'), `${rel} carries the per-page sign-up`);
    }
  } finally { fs.rmSync(out, { recursive: true, force: true }); }
});

test('with VIDEO_SIGNUP_OPEN=1 the page is built unlisted: noindex, no analytics, not in the sitemap', () => {
  const out = build(true);
  try {
    const html = fs.readFileSync(path.join(out, 'videos', 'join', 'index.html'), 'utf8');
    assert.match(html, /<meta name="robots" content="noindex, nofollow">/);
    assert.match(html, /Draft — pending legal review/);
    assert.ok(!/plausible/i.test(html));
    assert.match(html, /data-kind="video-join"/);
    for (const k of ['child_name', 'birth', 'photo']) assert.ok(!html.includes(`name="${k}`), k);
    assert.ok(!fs.readFileSync(path.join(out, 'sitemap.xml'), 'utf8').includes('/videos/join'));
    // show_on_pages is false, so even with the switch set, production pages carry no per-page sign-up.
    for (const rel of ['ladders/carpentry/index.html', 'ladders/leadership/index.html']) {
      const f = path.join(out, rel);
      if (fs.existsSync(f)) assert.ok(!fs.readFileSync(f, 'utf8').includes('class="video-ask"'), rel);
    }
  } finally { fs.rmSync(out, { recursive: true, force: true }); }
});

test('the per-page sign-up flag stays off, and the noindex header for /videos/join stays in vercel.json', () => {
  assert.equal(JSON.parse(fs.readFileSync(path.join(root, 'site', 'video-signup.json'), 'utf8')).show_on_pages, false);
  const vercel = JSON.parse(fs.readFileSync(path.join(root, 'vercel.json'), 'utf8'));
  assert.ok(vercel.headers.some((h) => h.source.startsWith('/videos/join') && h.headers.some((x) => x.key === 'X-Robots-Tag')));
});

test('the draft documents stay in the repo', () => {
  for (const f of ['docs/VIDEOS.md', 'docs/video/parent-release-draft.md', 'docs/video/on-set-safety.md']) assert.ok(fs.existsSync(path.join(root, f)), f);
});
