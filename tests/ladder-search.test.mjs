// npm test: the home page's ladder search (site/ladder-search.mjs). The page carries no hidden result rows;
// the build writes /search/ladders.json, whose every link was built and every icon is in /icons/sprite.svg;
// the rows the browser makes from it are text, never HTML; and the page only ever fetches the site's own index.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { mkTmp } from './tmpdir.mjs';
import { buildLadderIndex, fillResults, uniqueWords } from '../site/ladder-search.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');

test('uniqueWords keeps each word once, as the browser normalises it', () => {
  assert.equal(uniqueWords('3D Modeling (CAD) designing objects in computer-aided design. Designing objects'), '3d modeling cad designing objects in computer aided design');
  assert.equal(uniqueWords('Trades &amp; making'.replace('&amp;', '&')), 'trades making');
  assert.equal(uniqueWords(''), '');
});

test('buildLadderIndex: sorted by name, one row per ladder', () => {
  const idx = buildLadderIndex([{ id: 'b', name: 'Beta', size: 'skill' }, { id: 'a', name: 'Alpha', size: 'field' }], { text: (l) => l.name.toLowerCase(), icon: (l) => `i-${l.id}` });
  assert.deepEqual(idx, { v: 1, ladders: [['a', 'Alpha', 'alpha', 'i-a', 'field'], ['b', 'Beta', 'beta', 'i-b', 'skill']] });
});

// A small stand-in for the DOM: enough for fillResults, and it records how text went in.
function fakeDoc() {
  const el = (tag) => ({ tag, attrs: {}, kids: [], hidden: false, textContent: '', href: '',
    setAttribute(k, v) { this.attrs[k] = String(v); }, appendChild(c) { this.kids.push(c); return c; },
    cloneNode() { return { ...this, cloned: true }; },
    querySelectorAll(sel) { const out = []; const walk = (n) => { for (const c of n.kids || []) { if (sel === '[data-text]' && c.attrs && 'data-text' in c.attrs) out.push(c); walk(c); } }; walk(this); return out; } });
  const chip = (size) => ({ content: { firstElementChild: el(`chip-${size}`) } });
  return { el, createElement: el, createElementNS: (ns, tag) => el(tag), getElementById: (id) => ({ 'r-field': chip('field'), 'r-skill': chip('skill') })[id] || null };
}

test('fillResults makes hidden rows with text names, sprite icons and the right chip; skips bad ids', () => {
  const doc = fakeDoc(), list = doc.el('ul'); list.id = 'r';
  const n = fillResults(doc, list, { v: 1, ladders: [['skiing', '<b>Skiing</b>', 'skiing snow', 'skiing', 'field'], ['knots', 'Knots', 'knots rope', 'ladder', 'skill'], ['../x', 'Bad', 'bad', '', 'field']] }, '/icons/sprite.svg?v=1');
  assert.equal(n, 2);
  const [a, b] = list.kids;
  assert.equal(a.hidden, true); assert.ok('data-item' in a.attrs);
  const link = a.kids[0];
  assert.equal(link.href, '/ladders/skiing/');
  assert.equal(link.attrs['data-text'], 'skiing snow');
  assert.equal(link.kids[0].kids[0].attrs.href, '/icons/sprite.svg?v=1#skiing');
  assert.equal(link.kids[1].kids[0].textContent, '<b>Skiing</b>', 'names go in as text');
  assert.equal(link.kids[2].tag, 'chip-field');
  assert.equal(b.kids[0].kids[2].tag, 'chip-skill');
  assert.equal(fillResults(doc, doc.el('ul'), null, ''), 0);
});

test('the built home page has no hidden rows; the index links built pages and sprite icons; search matches as before', () => {
  const dir = mkTmp('firstrungs-site-');
  execFileSync(process.execPath, [path.join(ROOT, 'site', 'build.mjs')], { env: { ...process.env, FR_SITE_OUT: dir }, stdio: 'pipe' });
  const home = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
  const ul = home.match(/<ul class="results" id="home-results"[^>]*>([\s\S]*?)<\/ul>/);
  assert.ok(ul, 'home results list');
  assert.equal(ul[1], '', 'no rows in the page');
  assert.match(ul[0], /data-src="\/search\/ladders\.json\?v=[0-9a-f]{10}"/);
  const sprite = ul[0].match(/data-sprite="(\/icons\/sprite\.svg\?v=[0-9a-f]{10})"/);
  assert.ok(sprite, 'sprite address filled in');
  assert.ok(home.includes('id="home-results-field"') && home.includes('id="home-results-skill"'), 'chip templates');
  const symbols = new Set([...fs.readFileSync(path.join(dir, 'icons', 'sprite.svg'), 'utf8').matchAll(/<symbol id="([^"]+)"/g)].map((m) => m[1]));
  const idx = JSON.parse(fs.readFileSync(path.join(dir, 'search', 'ladders.json'), 'utf8'));
  assert.equal(idx.v, 1);
  const ids = fs.readdirSync(path.join(ROOT, 'ladders')).filter((id) => fs.existsSync(path.join(ROOT, 'ladders', id, 'ladder.yaml')));
  assert.equal(idx.ladders.length, ids.length, 'one row per ladder');
  for (const [id, name, text, icon, size] of idx.ladders) {
    assert.ok(fs.existsSync(path.join(dir, 'ladders', id, 'index.html')), `/ladders/${id}/ was built`);
    assert.ok(symbols.has(icon), `${id}: icon ${icon} is in the sprite`);
    assert.ok(size === 'field' || size === 'skill');
    assert.ok(name && /^[a-z0-9 ]+$/.test(text), `${id}: text is normalised words`);
  }
  // /ladders/ rows carry only their ladder id (data-l); the words they match come from the same index.
  const listPage = fs.readFileSync(path.join(dir, 'ladders', 'index.html'), 'utf8');
  assert.ok(/<div id="all-ladders" data-words="\/search\/ladders\.json\?v=[0-9a-f]{10}">/.test(listPage), '/ladders/ points its search at the index');
  // Both pages link the same address, ?v= being the file's content hash, so they share one cached download (vercel.json).
  const v = crypto.createHash('sha256').update(fs.readFileSync(path.join(dir, 'search', 'ladders.json'))).digest('hex').slice(0, 10);
  assert.ok(ul[0].includes(`data-src="/search/ladders.json?v=${v}"`), 'home ?v= is the index\'s content hash');
  assert.ok(listPage.includes(`data-words="/search/ladders.json?v=${v}"`), '/ladders/ links the same address');
  const inIndex = new Set(idx.ladders.map((L) => L[0]));
  const rowIds = [...listPage.matchAll(/href="\/ladders\/([a-z0-9-]+)\/" data-l="([a-z0-9-]+)"/g)];
  assert.ok(rowIds.length > ids.length, `rows on /ladders/: ${rowIds.length}`);
  for (const [, href, id] of rowIds) { assert.equal(href, id, `${id}: data-l matches its link`); assert.ok(inIndex.has(id), `${id} is in the index`); }
  assert.ok(!/href="\/ladders\/[a-z0-9-]+\/" data-text=/.test(listPage), 'no ladder row repeats its search words in the page');
  const hit = (t, q) => { const s = ` ${t.replace(/[^a-z0-9]+/g, ' ')}`; return q.split(/\s+/).every((w) => s.includes(` ${w.replace(/[^a-z0-9]+/g, '')}`)); };
  const text = new Map(idx.ladders.map((L) => [L[0], L[2]]));
  for (const [id, q] of [['skiing', 'ski'], ['culinary-arts', 'cook'], ['robot-building', 'robot build'], ['first-aid', 'first aid']]) if (text.has(id)) assert.ok(hit(text.get(id), q), `${id} "${q}"`);
  const js = [...home.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]).find((x) => x.includes("getAttribute('data-src')"));
  assert.ok(js, 'search script');
  assert.deepEqual([...js.matchAll(/fetch\(([^)]*)\)/g)].map((m) => m[1]), ['wsrc', 'src']);
  assert.ok(!/innerHTML|insertAdjacentHTML|document\.write/.test(js), 'rows are built as text, never HTML');
  assert.ok(!/localStorage|sessionStorage|cookie|sendBeacon|plausible/i.test(js), 'nothing typed is kept or counted');
});
