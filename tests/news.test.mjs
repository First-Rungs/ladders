// npm test: docs/news/ posts are well formed, and /news/, each post page and the Atom feed are built from them.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { loadNews, newsAtom } from '../site/news.mjs';
import { mkTmp } from './tmpdir.mjs';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const dist = path.join(root, 'site', 'dist');
const newsDir = path.join(root, 'docs', 'news');
if (!fs.existsSync(path.join(dist, 'news', 'feed.xml'))) execFileSync('node', [path.join(root, 'site', 'build.mjs')], { stdio: 'ignore' });

const post = (date, extra = '') => `---\ntitle: A post\ndate: ${date}\nsummary: One line.\n${extra}---\nSome text.\n`;
const withFiles = (files, fn) => {
  const dir = mkTmp('news-');
  for (const [n, t] of Object.entries(files)) fs.writeFileSync(path.join(dir, n), t);
  try { return fn(dir); } finally { fs.rmSync(dir, { recursive: true, force: true }); }
};

test('every post in docs/news loads, newest first', () => {
  const posts = loadNews(newsDir);
  assert.ok(posts.length >= 1);
  for (let i = 1; i < posts.length; i++) assert.ok(posts[i - 1].date >= posts[i].date);
});

test('malformed posts are refused with a clear message', () => {
  withFiles({ 'bad name.md': post('2026-12-01') }, (d) => assert.throws(() => loadNews(d), /YYYY-MM-DD-slug/));
  withFiles({ '2026-12-01-x.md': post('2026-12-02') }, (d) => assert.throws(() => loadNews(d), /must match the file name/));
  withFiles({ '2026-12-01-x.md': '---\ndate: 2026-12-01\nsummary: s\n---\ntext\n' }, (d) => assert.throws(() => loadNews(d), /title/));
  withFiles({ '2026-12-01-x.md': '---\ntitle: t\ndate: 2026-12-01\nsummary: s\n---\n\n' }, (d) => assert.throws(() => loadNews(d), /no text/));
  withFiles({ '2026-12-01-x.md': post('2026-12-01'), '2026-12-02-x.md': post('2026-12-02') }, (d) => assert.throws(() => loadNews(d), /slug "x"/));
  withFiles({ 'README.md': '# notes', '2026-12-01-ok.md': post('2026-12-01') }, (d) => assert.equal(loadNews(d).length, 1));
});

test('the feed escapes text and lists every post', () => {
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const xml = newsAtom([{ slug: 'a', date: '2026-12-01', title: 'A & <b>', summary: 's', body: 'x' }], { site: 'https://firstrungs.org', esc, html: () => '<p>x</p>' });
  assert.match(xml, /<title>A &amp; &lt;b&gt;<\/title>/);
  assert.match(xml, /<content type="html">&lt;p&gt;x&lt;\/p&gt;<\/content>/);
  assert.match(xml, /<updated>2026-12-01T00:00:00Z<\/updated>/);
});

test('/news/ lists every post, each post has a page, and the feed is built', () => {
  const posts = loadNews(newsDir);
  const index = fs.readFileSync(path.join(dist, 'news', 'index.html'), 'utf8');
  const feed = fs.readFileSync(path.join(dist, 'news', 'feed.xml'), 'utf8');
  for (const p of posts) {
    assert.ok(index.includes(`href="/news/${p.slug}/"`), `${p.slug} listed on /news/`);
    const html = fs.readFileSync(path.join(dist, 'news', p.slug, 'index.html'), 'utf8');
    assert.ok(html.includes(`<time datetime="${p.date}">`), `${p.slug} shows its date`);
    assert.ok(feed.includes(`<id>https://firstrungs.org/news/${p.slug}/</id>`), `${p.slug} in the feed`);
  }
  assert.ok(!/href="\/(?!\/)/.test(feed.replace(/&quot;/g, '"')), 'feed links are absolute');
  assert.ok(fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8').includes('https://firstrungs.org/news/'));
  assert.ok(fs.readFileSync(path.join(dist, 'index.html'), 'utf8').includes('<a href="/news/">News</a>'), 'footer links to /news/');
});
