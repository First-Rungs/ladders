// Field of the week (site/field-of-week.mjs, catalog/field-of-week.csv, docs/GROWTH.md): the data file, the pick rule,
// and the home-page section, rendered from the CSV, with every link resolving in the built site.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { readFow, currentFow, pickFow, recentlyFeatured, weekStartOn, fowSection, FOW_COLUMNS, DATE } from '../site/field-of-week.mjs';
import { loadLadders } from '../tools/field-of-week.mjs';
import { FORMS } from '../api/_forms.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CSV = fs.readFileSync(path.join(ROOT, 'catalog', 'field-of-week.csv'), 'utf8');
const rows = readFow(CSV);
const { byId } = loadLadders();
const dist = path.join(ROOT, 'site', 'dist');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fake = (id, size = 'field') => ({ ladder: { id, size, name: id } });

test('catalog/field-of-week.csv: exact columns, Sunday week starts, live field ladders, who_we_seek written', () => {
  assert.equal(CSV.split(/\r?\n/)[0], FOW_COLUMNS.join(','));
  assert.ok(rows.length > 0);
  const seen = new Set();
  for (const r of rows) {
    assert.match(r.week_start, DATE, r.week_start);
    assert.equal(new Date(`${r.week_start}T00:00:00Z`).getUTCDay(), 0, `${r.week_start} is a Sunday`);
    assert.ok(!seen.has(r.week_start), `one row per week: ${r.week_start}`); seen.add(r.week_start);
    assert.ok(byId[r.ladder_id], `${r.ladder_id} is a live ladder`);
    assert.equal(byId[r.ladder_id].size, 'field', `${r.ladder_id} is a field ladder`);
    assert.ok(r.who_we_seek && r.who_we_seek.length > 10, `${r.week_start} names who First Rungs is looking for`);
    assert.doesNotMatch(r.who_we_seek, /\bkids?\b/i);
    assert.ok(!recentlyFeatured(rows, r.week_start).has(r.ladder_id), `${r.ladder_id} was not featured in the 8 weeks before ${r.week_start}`);
  }
});

test('pick rule: top field ladder of the ranking, skipping fields featured in the last 8 weeks', () => {
  const needs = [fake('a'), fake('s', 'skill'), fake('b'), fake('c')];
  assert.equal(pickFow(needs, [], '2026-12-06').id, 'a');
  assert.equal(pickFow(needs, [{ week_start: '2026-11-29', ladder_id: 'a' }], '2026-12-06').id, 'b');
  assert.equal(pickFow(needs, [{ week_start: '2026-10-11', ladder_id: 'a' }], '2026-12-06').id, 'b', '8 weeks back still counts');
  assert.equal(pickFow(needs, [{ week_start: '2026-10-04', ladder_id: 'a' }], '2026-12-06').id, 'a', '9 weeks back no longer counts');
  assert.equal(pickFow([fake('s', 'skill')], [], '2026-12-06'), null);
  assert.equal(weekStartOn('2026-12-06'), '2026-12-06');
  assert.equal(weekStartOn('2026-12-07'), '2026-12-13');
});

test('the entry on show is the newest week that has started', () => {
  const rs = readFow('week_start,ladder_id,who_we_seek,notes\n2026-12-13,b,x,\n2026-12-06,a,y,\n');
  assert.equal(currentFow(rs, '2026-12-05'), null);
  assert.equal(currentFow(rs, '2026-12-06').ladder_id, 'a');
  assert.equal(currentFow(rs, '2026-12-12').ladder_id, 'a');
  assert.equal(currentFow(rs, '2026-12-20').ladder_id, 'b');
});

test('the section states who is sought and the five contributions, each as a link', () => {
  const entry = rows[0];
  const ladder = { ...byId[entry.ladder_id], rungsData: byId[entry.ladder_id].rungs || [] };
  const html = fowSection({ entry, ladder, careers: [{ slug: 'editor', name: 'Editor' }], need: { review: true, maintainer: true }, esc, ui: () => '' });
  assert.ok(html.includes(esc(entry.who_we_seek)));
  for (const href of [`/ladders/${ladder.id}/review/`, '/contribute/maintain/', `/contribute/youtube/?ladder=${ladder.id}`, '/contribute/connectors/', `/contribute/suggest/?ladder=${ladder.id}&amp;rung=Career%20page`, '/careers/editor/']) {
    assert.ok(html.includes(`href="${href}"`), href);
  }
  assert.equal(FORMS.youtube.path, 'youtube');
  assert.deepEqual(FORMS.youtube.labels, ['youtube-feature']);
});

test('built home page: the section renders from the CSV, and every link in it resolves', () => {
  if (!fs.existsSync(path.join(dist, 'index.html'))) execFileSync('node', [path.join(ROOT, 'site', 'build.mjs')], { stdio: 'ignore' });
  const home = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
  const entry = currentFow(rows, new Date().toISOString().slice(0, 10));
  const sec = home.match(/<section class="hsec fow"[\s\S]*?<\/section>/);
  if (!entry) { assert.equal(sec, null); return; }
  assert.ok(sec, 'the home page has the Field of the week');
  const html = sec[0];
  assert.ok(html.includes(`data-fow="${entry.ladder_id}"`));
  assert.ok(html.includes(esc(entry.who_we_seek)));
  assert.ok(html.includes(`>${esc(byId[entry.ladder_id].name)}</h2>`));
  const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1].replace(/&amp;/g, '&'));
  assert.ok(hrefs.length >= 6);
  for (const h of hrefs) {
    assert.ok(h.startsWith('/'), `internal link: ${h}`);
    const u = new URL(h, 'https://firstrungs.org');
    const file = path.join(dist, u.pathname, 'index.html');
    assert.ok(fs.existsSync(file), `${h} resolves to ${path.relative(dist, file)}`);
    const q = u.searchParams.get('ladder');
    if (q) {
      assert.ok(byId[q], `?ladder=${q} is a live ladder`);
      assert.ok(fs.readFileSync(file, 'utf8').includes('id="cf"'), `${u.pathname} is a contribution form that reads ?ladder=`);
    }
  }
});
