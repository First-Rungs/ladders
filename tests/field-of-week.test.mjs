// Field of the week (site/field-of-week.mjs, catalog/field-of-week.csv, docs/GROWTH.md): the data file, the pick rule,
// and the home-page section, rendered from the CSV, with every link resolving in the built site.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { readFow, currentFow, pickFow, recentlyFeatured, weekStartOn, fowSection, fowWeeks, fowItem, fowBanner, fowHeadJs, bannerLine, weekLabel, FOW_JS, FOW_DISMISS_KEY, FOW_COLUMNS, DATE, fowPaused } from '../site/field-of-week.mjs';
import { hasMaintainer } from '../site/needs-contributors.mjs';
import { loadLadders, demandScores, rankCandidates, loadInterviewCounts, DEMAND_MIN, INTERVIEW_WEIGHT } from '../tools/field-of-week.mjs';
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

const needRow = (id, rank, size = 'field') => ({ ladder: { id, size, name: id }, rank, careers: 100 - rank });
const D = (o) => Object.fromEntries(Object.entries(o).map(([k, score]) => [k, { requests: score, interviews: 0, score }]));

test('demand score: presses for the field, its skill ladders and its careers, plus 3 × interview applications', () => {
  const byId = { f: { id: 'f', size: 'field' }, g: { id: 'g', size: 'field' }, s: { id: 's', size: 'skill', counts_toward: [{ ladder: 'f', rung: 20 }] } };
  const careers = [{ onet_soc: '11-1111.00', primary: 'f' }, { onet_soc: '22-2222.00', primary: 'g' }];
  const recent = { ladder: { f: 2, s: 3, g: 1 }, career: { '11-1111.00': 4, '22-2222.00': 1 } };
  const d = demandScores({ fields: [byId.f, byId.g], byId, careers, recent, interviews: { g: 2 } });
  assert.deepEqual(d.f, { requests: 9, interviews: 0, score: 9 });
  assert.deepEqual(d.g, { requests: 2, interviews: 2, score: 2 + INTERVIEW_WEIGHT * 2 });
  assert.equal(INTERVIEW_WEIGHT, 3);
  assert.deepEqual(loadInterviewCounts(fs.mkdtempSync(path.join(os.tmpdir(), 'fr-int-'))), {}, 'no interview sign-up yet: nothing counted');
});

test('pick order: demand first (ties by needs rank), fields under the minimum by needs rank', () => {
  const needs = [needRow('a', 1), needRow('s', 2, 'skill'), needRow('b', 2), needRow('c', 3), needRow('d', 4)];
  const ids = (demand, rows = []) => rankCandidates({ needs, rows, weekStart: '2026-12-20', demand }).map((c) => c.ladder.id);
  assert.deepEqual(ids(D({ c: 7, d: 12 })), ['d', 'c', 'a', 'b'], 'demand leads');
  assert.deepEqual(ids(D({ c: 6, b: 6 })), ['b', 'c', 'a', 'd'], 'a tie goes to the better needs rank');
  assert.deepEqual(ids(D({ d: DEMAND_MIN - 1, c: 1 })), ['a', 'b', 'c', 'd'], 'below the minimum: the needs ranking, as before');
  assert.deepEqual(ids({}), ['a', 'b', 'c', 'd'], 'no demand data: the needs ranking');
  assert.equal(DEMAND_MIN, 5);
  const top = rankCandidates({ needs, rows: [], weekStart: '2026-12-20', demand: D({ d: 12 }) })[0];
  assert.equal(top.demandRank, 1); assert.equal(top.needsRank, 4);
});

test('pick order keeps the skip rule: a field featured in the 8 weeks before is passed over, however high its demand', () => {
  const needs = [needRow('a', 1), needRow('b', 2), needRow('c', 3)];
  const demand = D({ c: 50 });
  const ids = (rows) => rankCandidates({ needs, rows, weekStart: '2026-12-20', demand }).map((x) => x.ladder.id);
  assert.deepEqual(ids([{ week_start: '2026-12-13', ladder_id: 'c' }]), ['a', 'b']);
  assert.deepEqual(ids([{ week_start: '2026-10-25', ladder_id: 'c' }]), ['a', 'b'], '8 weeks back still counts');
  assert.deepEqual(ids([{ week_start: '2026-10-18', ladder_id: 'c' }]), ['c', 'a', 'b'], '9 weeks back no longer counts');
  // Writing's one-day run on 6 Dec was moved to 13 Dec, so the CSV holds only the week it is really featured.
  assert.ok(!rows.some((r) => r.ladder_id === 'writing' && r.week_start === '2026-12-06'));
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

const build = () => { if (!fs.existsSync(path.join(dist, 'index.html'))) execFileSync('node', [path.join(ROOT, 'site', 'build.mjs')], { stdio: 'ignore' }); };
const read = (rel) => fs.readFileSync(path.join(dist, rel, 'index.html'), 'utf8');
const today = () => process.env.FR_TODAY || new Date().toISOString().slice(0, 10);
// What the build shows: nothing while the pause switch (site/field-of-week.json) is on.
const liveWeeks = () => (fowPaused(ROOT) ? [] : fowWeeks(rows, today()));

test('row order: weeks that have started, newest first; future weeks left out', () => {
  const rs = readFow('week_start,ladder_id,who_we_seek,notes\n2026-12-20,c,x,\n2026-12-06,a,y,\n2026-12-13,b,z,\n');
  assert.deepEqual(fowWeeks(rs, '2026-12-14').map((r) => r.ladder_id), ['b', 'a']);
  assert.deepEqual(fowWeeks(rs, '2026-12-05'), []);
  assert.equal(weekLabel('2026-12-06'), 'Week of December 6, 2026');
});

test('week item: check badge with accessible text when a maintainer is found, a pill otherwise; the real card is used', () => {
  const entry = { week_start: '2026-12-06', ladder_id: 'a' };
  const card = (l) => `<a class="fcard" href="/ladders/${l.id}/">${l.name}</a>`;
  const found = fowItem({ entry, ladder: { id: 'a', name: 'A' }, found: true, card, esc, anchor: true });
  assert.match(found, /class="fow-badge" role="img" aria-label="Maintainer found"/);
  assert.ok(!found.includes('Seeking a maintainer'));
  assert.ok(found.includes('id="2026-12-06"') && found.includes('<h3 class="fow-week">Week of December 6, 2026</h3>'));
  assert.ok(found.includes('<a class="fcard" href="/ladders/a/">A</a>'));
  const seeking = fowItem({ entry, ladder: { id: 'a', name: 'A' }, found: false, card, esc });
  assert.ok(seeking.includes('Seeking a maintainer') && !seeking.includes('fow-badge') && !seeking.includes('id="2026-12-06"'));
  assert.equal(hasMaintainer({ maintainers: [] }), false);
  assert.equal(hasMaintainer({ maintainers: [{ name: 'Ada Lovelace' }] }), true);
});

test('banner: one line, a link to /field-of-the-week/, a dismiss button; storage guarded and kept per week', () => {
  const ladder = { id: 'a', name: 'Writing' };
  const b = fowBanner({ entry: { week_start: '2026-12-06' }, ladder, found: false, esc, ui: () => '' });
  assert.ok(b.includes(esc('Field of the week: Writing. We’re looking for a maintainer.')));
  assert.ok(b.includes('href="/field-of-the-week/">See how to help'));
  assert.match(b, /<button type="button" class="fowbar-x" data-fow-dismiss aria-label="[^"]+">/);
  assert.ok(b.includes('data-fow-week="2026-12-06"'));
  assert.equal(bannerLine('Writing', true), 'Field of the week: Writing. Maintainer found. Thank you!');
  for (const js of [FOW_JS, fowHeadJs('2026-12-06')]) {
    for (const m of js.matchAll(/localStorage\.(?:get|set)Item/g)) assert.ok(/try\{[^}]*$/.test(js.slice(0, m.index)), 'localStorage call inside try');
    assert.ok(js.includes(FOW_DISMISS_KEY) && js.includes('catch(e)'));
  }
  assert.ok(fowHeadJs('2026-12-06').includes('"2026-12-06"'), 'dismissal is compared with this week only');
});

test('built site: the bar sits under the header on every page except the Climb Card', () => {
  build();
  const cur = liveWeeks().find((r) => byId[r.ladder_id]);
  for (const rel of ['', 'ladders', 'contribute', `ladders/${rows[0].ladder_id}`]) {
    const html = read(rel);
    if (!cur) { assert.ok(!html.includes('class="fowbar"')); continue; }
    assert.match(html, /<\/header><div class="fowbar" id="fowbar"/, `/${rel} has the bar right under the header`);
    assert.ok(html.includes(esc(bannerLine(byId[cur.ladder_id].name, hasMaintainer(byId[cur.ladder_id])))));
    assert.ok(html.includes('data-fow-dismiss'));
  }
  if (fs.existsSync(path.join(dist, 'card', 'index.html'))) assert.ok(!read('card').includes('class="fowbar"'));
});

test('built home page: a short section with the row of weeks (newest first, status from maintainers) and a link to all weeks', () => {
  build();
  const home = read('');
  const weeks = liveWeeks().filter((r) => byId[r.ladder_id]);
  const sec = home.match(/<section class="hsec fow-home"[\s\S]*?<\/section>/);
  if (!weeks.length) { assert.equal(sec, null); return; }
  assert.ok(sec, 'the home page has the Field of the week section');
  const html = sec[0];
  assert.ok(html.includes('<h2 id="fow-h">Field of the week</h2>'));
  assert.ok(!home.includes('class="hsec fow"'), 'the full feature moved off the home page');
  assert.ok(!html.includes('fow-asks'));
  const items = [...html.matchAll(/<li class="fow-item[^"]*" data-week="([^"]+)" data-status="(found|seeking)">/g)];
  assert.deepEqual(items.map((m) => m[1]), weeks.map((r) => r.week_start), 'newest first');
  weeks.forEach((r, i) => assert.equal(items[i][2], hasMaintainer(byId[r.ladder_id]) ? 'found' : 'seeking', r.ladder_id));
  assert.equal((html.match(/class="fcard"/g) || []).length, weeks.length, 'one real ladder card a week');
  assert.ok(html.includes(`href="/ladders/${weeks[0].ladder_id}/"`));
  assert.match(html, /class="fow-row" id="fow-row" role="region" aria-label="[^"]+" tabindex="0"/);
  assert.ok(html.includes('class="fow-arrow prev"') && html.includes('class="fow-arrow next"'));
  assert.ok(html.includes('href="/field-of-the-week/">All fields of the week'));
});

test('built /field-of-the-week/: breadcrumb, the full feature with resolving links, the row with an anchor per week, in the sitemap', () => {
  build();
  const weeks = liveWeeks().filter((r) => byId[r.ladder_id]);
  if (!weeks.length) { assert.ok(!fs.existsSync(path.join(dist, 'field-of-the-week', 'index.html'))); return; }
  const page = read('field-of-the-week');
  assert.match(page, /<nav class="crumbs" aria-label="Breadcrumb"><a href="\/">Home<\/a> <span class="sep" aria-hidden="true">\/<\/span> <span aria-current="page">Field of the week<\/span><\/nav>/);
  assert.ok(page.includes('<h1>Field of the week</h1>'));
  const entry = weeks[0];
  const sec = page.match(/<section class="fow fow-feature"[\s\S]*?<\/section>/);
  assert.ok(sec, 'the full feature');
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
  for (const r of weeks) assert.ok(page.includes(`id="${r.week_start}" data-week="${r.week_start}"`), `anchor #${r.week_start}`);
  for (const r of rows.filter((x) => x.week_start > today())) assert.ok(!page.includes(`data-week="${r.week_start}"`), `${r.week_start} has not started`);
  assert.ok(fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8').includes('<loc>https://firstrungs.org/field-of-the-week/</loc>'));
});

test('row layout: both statuses sit on the card corner (absolute), so every card in the row keeps the same size', () => {
  const css = fs.readFileSync(path.join(ROOT, 'site', 'styles.css'), 'utf8');
  for (const sel of ['.fow-badge', '.fow-pill']) {
    const rule = css.match(new RegExp(`\\${sel}\\{([^}]*)\\}`));
    assert.ok(rule && /position:absolute/.test(rule[1]) && /top:/.test(rule[1]) && /right:/.test(rule[1]), `${sel} is placed on the card's top-right corner`);
  }
  assert.doesNotMatch(css, /\.fow-item\.found [^{]*\{[^}]*padding/, 'no padding only on found cards (it made their titles wrap differently)');
  assert.match(css, /\.fow-item\{flex:0 0 [^;]+;/, 'every item has the same fixed width');
});

test('pause switch: site/field-of-week.json hides the feature unless FR_FOW_PREVIEW=1; no file never pauses, a broken file fails closed', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'fow-pause-'));
  fs.mkdirSync(path.join(dir, 'site'));
  assert.equal(fowPaused(dir, {}), false, 'no file: not paused');
  fs.writeFileSync(path.join(dir, 'site', 'field-of-week.json'), '{"paused": true}');
  assert.equal(fowPaused(dir, {}), true);
  assert.equal(fowPaused(dir, { FR_FOW_PREVIEW: '1' }), false, 'preview shows it anyway');
  fs.writeFileSync(path.join(dir, 'site', 'field-of-week.json'), '{"paused": false}');
  assert.equal(fowPaused(dir, {}), false);
  fs.writeFileSync(path.join(dir, 'site', 'field-of-week.json'), 'not json');
  assert.equal(fowPaused(dir, {}), true, 'a broken file keeps the pause on');
  fs.writeFileSync(path.join(dir, 'site', 'field-of-week.json'), '{}');
  assert.equal(fowPaused(dir, {}), true, 'only an explicit false lifts it');
  fs.rmSync(dir, { recursive: true, force: true });
});
