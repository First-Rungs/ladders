// npm test: rung search on /ladders/ (site/rung-search.mjs). The index lists every written rung's title with a
// link that was built, the matcher finds rungs by title words (with the ladder name as extra words) and honours
// the kind filter, and the page script only ever fetches the site's own index.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { mkTmp } from './tmpdir.mjs';
import { rungMatches, RUNG_SEARCH_JS } from '../site/rung-search.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');

const IDX = { v: 1, ladders: [
  ['knots', 'Knots and Ropes', 'skill', 0, [['tie-five', 1, 'Ties five knots'], ['splice', 2, 'Splices a rope']]],
  ['statistics', 'Statistics', 'field', 0, [['50', 50, 'Makes inferences from samples'], ['10', 10, 'Counts and sorts']]],
  ['ref-stats', 'Statistics Standards', 'field', 1, [['20', 20, 'Sample surveys']]],
] };

test('matcher: title words, ladder name as extra words, kind filter, short queries ignored', () => {
  assert.deepEqual(rungMatches(IDX, 'knots', 'all').map((h) => h.key), ['tie-five']);
  assert.deepEqual(rungMatches(IDX, 'KNOT', 'all').map((h) => h.key), ['tie-five'], 'case and word prefix');
  assert.deepEqual(rungMatches(IDX, 'statistics sample', 'all').map((h) => h.key), ['50', '20'], 'ladder name narrows');
  assert.deepEqual(rungMatches(IDX, 'statistics', 'all'), [], 'a ladder name alone is the ladder search, not a rung hit');
  assert.deepEqual(rungMatches(IDX, 'sample', 'field').map((h) => h.id), ['statistics', 'ref-stats']);
  assert.deepEqual(rungMatches(IDX, 'sample', 'reference').map((h) => h.id), ['ref-stats']);
  assert.deepEqual(rungMatches(IDX, 'sample', 'skill'), []);
  assert.deepEqual(rungMatches(IDX, 'rope', 'coming'), [], 'coming ladders have no rungs');
  assert.deepEqual(rungMatches(IDX, 'ti', 'all'), [], 'under three letters waits');
  assert.deepEqual(rungMatches(IDX, 'ties-five', 'all').map((h) => h.key), ['tie-five'], 'a hyphenated query is split like titles');
  assert.deepEqual(rungMatches(IDX, '', 'all'), []);
  assert.deepEqual(rungMatches(null, 'knots', 'all'), []);
});

test('the page script fetches only the site\'s own index and writes text, never HTML', () => {
  const urls = [...RUNG_SEARCH_JS.matchAll(/fetch\(([^)]*)\)/g)].map((m) => m[1]);
  assert.deepEqual(urls, ["'/search/rungs.json'"]);
  assert.ok(!/innerHTML|insertAdjacentHTML|document\.write/.test(RUNG_SEARCH_JS));
  assert.ok(!/localStorage|sessionStorage|cookie|sendBeacon|plausible/i.test(RUNG_SEARCH_JS), 'nothing typed is kept or counted');
});

test('the built index covers every written rung, and every link in it was built', () => {
  const dir = mkTmp('firstrungs-site-');
  execFileSync(process.execPath, [path.join(ROOT, 'site', 'build.mjs')], { env: { ...process.env, FR_SITE_OUT: dir }, stdio: 'pipe' });
  const idx = JSON.parse(fs.readFileSync(path.join(dir, 'search', 'rungs.json'), 'utf8'));
  assert.equal(idx.v, 1);
  let n = 0;
  for (const [id, , size, , rungs] of idx.ladders) {
    assert.ok(size === 'field' || size === 'skill');
    for (const [key, , title] of rungs) {
      n++;
      assert.ok(title, `${id}/${key} has a title`);
      assert.ok(fs.existsSync(path.join(dir, 'ladders', id, key, 'index.html')), `/ladders/${id}/${key}/ was built`);
    }
  }
  const files = fs.readdirSync(path.join(ROOT, 'ladders')).reduce((m, id) => {
    const d = path.join(ROOT, 'ladders', id, 'rungs');
    return m + (fs.existsSync(d) ? fs.readdirSync(d).filter((f) => f.endsWith('.md')).length : 0);
  }, 0);
  assert.equal(n, files, 'one entry per rung file');
  const html = fs.readFileSync(path.join(dir, 'ladders', 'index.html'), 'utf8');
  assert.ok(html.includes('id="rung-hits"') && html.includes("fetch('/search/rungs.json')"));
});
