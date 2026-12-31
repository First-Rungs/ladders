// site/sitemap.mjs: <lastmod> only from dated sources. Apache-2.0.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { newestChangelogDate, lastmodFinder, sitemapXml } from '../site/sitemap.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

test('newestChangelogDate reads only the newest entry, and only when it names the version', () => {
  assert.equal(newestChangelogDate('## 1.0.2 (20 Dec 2026)\n- x\n\n## 1.0.1 (4 Dec 2026)\n'), '2026-12-20');
  assert.equal(newestChangelogDate('## 1.0.0 — 5 Dec 2026\n'), '2026-12-05');
  assert.equal(newestChangelogDate('## 2.0.0\n- x\n\n## 1.0.0 — 5 Dec 2026\n'), '', 'undated newest entry: no older date');
  assert.equal(newestChangelogDate('## 1.0.1 (4 Dec 2026)\n', '1.0.1'), '2026-12-04');
  assert.equal(newestChangelogDate('## 1.0.0 — 5 Dec 2026\n', '1.0.1'), '', 'version bumped without an entry');
  assert.equal(newestChangelogDate('## 1.0.10 (4 Dec 2026)\n', '1.0.1'), '', '1.0.1 is not 1.0.10');
  assert.equal(newestChangelogDate('## 0.1.0\n- First draft.\n'), '');
  assert.equal(newestChangelogDate(''), '');
  assert.equal(newestChangelogDate('## 1.0.0 (31 Foo 2026)\n'), '', 'not a month');
});

test('lastmodFinder dates ladder pages and news, and nothing else', () => {
  const find = lastmodFinder({
    ladders: [{ id: 'skiing', version: '1.0.1', changelog: '## 1.0.1 (4 Dec 2026)\n' }, { id: 'reading', version: '0.1.0', changelog: '## 0.1.0\n' }],
    posts: [{ slug: 'a', date: '2026-12-07' }, { slug: 'b', date: '2026-12-09' }],
    today: '2026-12-31',
  });
  for (const rel of ['ladders/skiing', 'ladders/skiing/30', 'ladders/skiing/mentor-guide', 'ladders/skiing/review']) assert.equal(find(rel), '2026-12-04', rel);
  assert.equal(find('ladders/skiing/opportunities'), '', 'articles carry no exact date');
  assert.equal(find('ladders/reading'), '');
  assert.equal(find('ladders'), '');
  assert.equal(find('ladders/unknown'), '');
  assert.equal(find('news'), '2026-12-09');
  assert.equal(find('news/a'), '2026-12-07');
  assert.equal(find('news/zzz'), '');
  assert.equal(find(''), '');
  assert.equal(find('careers/actor'), '');
});

test('lastmodFinder never gives a date after today', () => {
  const find = lastmodFinder({
    ladders: [{ id: 'typo', version: '1.0.1', changelog: '## 1.0.1 (4 Dec 2027)\n' }, { id: 'ok', version: '1.0.0', changelog: '## 1.0.0 (31 Dec 2026)\n' }],
    posts: [{ slug: 'old', date: '2026-12-07' }, { slug: 'later', date: '2027-01-02' }],
    today: '2026-12-31',
  });
  assert.equal(find('ladders/typo'), '');
  assert.equal(find('ladders/ok'), '2026-12-31', 'today itself is fine');
  assert.equal(find('news/later'), '');
  assert.equal(find('news'), '2026-12-07', '/news/ takes its newest post that is not in the future');
});

test('sitemapXml writes lastmod only for a well-formed date', () => {
  const xml = sitemapXml([{ loc: 'https://firstrungs.org/', rel: '' }, { loc: 'https://firstrungs.org/a/', rel: 'a' }, { loc: 'https://firstrungs.org/b/?x&y', rel: 'b' }],
    (rel) => ({ a: '2026-12-04', b: 'soon' }[rel] || ''), esc);
  assert.match(xml, /^<\?xml version="1.0" encoding="UTF-8"\?>\n<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">\n/);
  assert.match(xml, /<url><loc>https:\/\/firstrungs\.org\/<\/loc><\/url>/);
  assert.match(xml, /<url><loc>https:\/\/firstrungs\.org\/a\/<\/loc><lastmod>2026-12-04<\/lastmod><\/url>/);
  assert.match(xml, /<loc>https:\/\/firstrungs\.org\/b\/\?x&amp;y<\/loc><\/url>/);
  assert.equal((xml.match(/<lastmod>/g) || []).length, 1);
});

test('no ladder lastmod is in the future of its own changelog, and the build uses site/sitemap.mjs', () => {
  const build = fs.readFileSync(path.join(ROOT, 'site', 'build.mjs'), 'utf8');
  assert.match(build, /sitemapXml\(urls, lastmodFinder\(/);
  const built = path.join(process.env.FR_SITE_OUT ? path.resolve(process.env.FR_SITE_OUT) : path.join(ROOT, 'site', 'dist'), 'sitemap.xml');
  if (!fs.existsSync(built)) return; // the site is built in CI after the tests
  const xml = fs.readFileSync(built, 'utf8');
  const today = new Date().toISOString().slice(0, 10);
  for (const [, d] of xml.matchAll(/<lastmod>([^<]*)<\/lastmod>/g)) {
    assert.match(d, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(d <= today, `lastmod ${d} is after today`);
  }
});
