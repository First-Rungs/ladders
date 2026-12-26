// npm test: the home page's ladder search (site/ladder-search.mjs). The page carries no hidden result rows;
// the build writes /search/ladders.json, whose every link was built and every icon is in /icons/sprite.svg;
// the rows the browser makes from it are text, never HTML; and the page only ever fetches the site's own index.
import { test } from 'node:test';
import assert from 'node:assert/strict';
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
  assert.match(ul[0], /data-src="\/search\/ladders\.json"/);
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
  // Same matches as the rows on /ladders/ (their data-text), for every ladder and a few queries.
  const listPage = fs.readFileSync(path.join(dir, 'ladders', 'index.html'), 'utf8');
  const unesc = (s) => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  const old = new Map([...listPage.matchAll(/href="\/ladders\/([a-z0-9-]+)\/" data-text="([^"]*)"/g)].map((m) => [m[1], unesc(m[2])]));
  const hit = (t, q) => { const s = ` ${t.replace(/[^a-z0-9]+/g, ' ')}`; return q.split(/\s+/).every((w) => s.includes(` ${w.replace(/[^a-z0-9]+/g, '')}`)); };
  let compared = 0;
  for (const [id, , text] of idx.ladders) {
    if (!old.has(id)) continue;
    compared++;
    for (const q of ['ski', 'cook', 'robot build', 'art', 'computer-aided', 'first aid']) assert.equal(hit(text, q), hit(old.get(id), q), `${id} "${q}"`);
  }
  assert.ok(compared > ids.length * 0.9, `compared ${compared}`);
  const js = [...home.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]).find((x) => x.includes("getAttribute('data-src')"));
  assert.ok(js, 'search script');
  assert.deepEqual([...js.matchAll(/fetch\(([^)]*)\)/g)].map((m) => m[1]), ['src']);
  assert.ok(!/innerHTML|insertAdjacentHTML|document\.write/.test(js), 'rows are built as text, never HTML');
  assert.ok(!/localStorage|sessionStorage|cookie|sendBeacon|plausible/i.test(js), 'nothing typed is kept or counted');
});
