// npm test: the review portal's page (site/portal/, docs/PORTAL.md) is built into previews and never into production
// while site/portal.json says publish: false; it is noindex, loads nothing from other sites, installs to a home
// screen, and nothing else on the site links to it.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { mkTmp } from './tmpdir.mjs';
import { findCard, loadLadder } from '../api/_portal.js';
import { publishedCard, versionOf } from '../site/portal/rules.js';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const publish = JSON.parse(fs.readFileSync(path.join(ROOT, 'site', 'portal.json'), 'utf8')).publish === true;
const build = (env) => { const dir = mkTmp('fr-portal-'); execFileSync(process.execPath, [path.join(ROOT, 'site', 'build.mjs')], { env: { ...process.env, FR_SITE_OUT: dir, PLAUSIBLE_SCRIPT_ID: 'testID_123', VERCEL_ENV: env }, stdio: 'pipe' }); return dir; };
const preview = build('preview');
const read = (f) => fs.readFileSync(path.join(preview, 'portal', f), 'utf8');

test('the preview carries the portal as a demo, installable to the home screen', () => {
  assert.match(read('core.js'), /const DEMO = true;/);
  for (const f of ['core.js', 'portal.js', 'check.js', 'improve.js', 'family.js', 'decide.js', 'rules.js', 'protocol.js', 'store.js']) assert.doesNotMatch(read(f), /\/\*@(?:DEMO|ICONS)/, f);
  const m = JSON.parse(read('manifest.webmanifest'));
  assert.equal(m.display, 'standalone'); assert.equal(m.start_url, '/portal/');
  for (const i of m.icons) assert.ok(fs.existsSync(path.join(preview, i.src)), i.src);
  const f = JSON.parse(read('fields.json'));
  assert.ok(f.length > 200); assert.ok(f.find((x) => x.id === 'skiing-field').ladders.includes('skiing'));
});
test('the page and the server hold the same published ways to climb, and every one of them is there', async () => {
  const counts = JSON.parse(read('ways/index.json')), dir = path.join(ROOT, 'ways-to-climb'), all = fs.readdirSync(dir).map((f) => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')));
  assert.equal(Object.values(counts).reduce((a, b) => a + b, 0), all.reduce((n, f) => n + f.ways.length, 0));
  for (const id of ['skiing-field', 'skiing', 'baking-and-pastry']) {
    const { ways, names } = JSON.parse(read(`ways/${id}.json`)), L = loadLadder(id); assert.equal(ways.length, counts[id]);
    for (const w of ways) { const c = publishedCard(w, L.ladder, L.rungs, names); assert.equal(await versionOf(c), await versionOf(findCard({ kind: 'way', ladder: id, id: w.id }, 'demo')), w.id); assert.equal(c.also.length, w.helps.length - 1, w.id); }
  }
});
test('the page is noindex, sends no referrer, and loads no analytics or outside code', () => {
  const html = read('index.html');
  assert.match(html, /<meta name="robots" content="noindex, nofollow">/); assert.match(html, /<meta name="referrer" content="no-referrer">/);
  assert.doesNotMatch(html, /plausible/i);
  const csp = html.match(/Content-Security-Policy" content="([^"]+)"/)[1];
  assert.match(csp, /default-src 'self'/); assert.doesNotMatch(csp, /script-src[^;]*unsafe-inline/); assert.doesNotMatch(csp, /https?:/);
  const { headers, functions } = JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8'));
  for (const source of ['/portal', '/portal/(.*)']) assert.deepEqual(headers.find((x) => x.source === source)?.headers.map((x) => x.key), ['X-Robots-Tag', 'Referrer-Policy', 'X-Frame-Options']);
  assert.match(functions['api/portal.js'].includeFiles, /ladders\/\*\*.*ways-to-climb\/\*\*.*samples\.json/);
});
test('no other page links to the portal', { skip: publish }, () => {
  const bad = [];
  const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) { if (p !== path.join(preview, 'portal')) walk(p); } else if (/\.(html|xml|json|txt)$/.test(e.name) && /(?:https:\/\/firstrungs\.org|["'\s])\/portal\//.test(fs.readFileSync(p, 'utf8'))) bad.push(path.relative(preview, p)); } };
  walk(preview);
  assert.deepEqual(bad, []);
});
test('production leaves the portal out until site/portal.json says publish', { skip: publish }, () => {
  const live = build('production'), page = (dir, f) => fs.readFileSync(path.join(dir, f, 'index.html'), 'utf8');
  assert.equal(fs.existsSync(path.join(live, 'portal')), false);
  // The public pages describe accounts and receipts only where the mentor app is.
  for (const f of ['privacy', 'terms', 'about', 'parents', 'developers', 'developers/mentor-checks']) assert.doesNotMatch(page(live, f), /receipt|Mentors? .*have accounts/i, f);
  assert.match(page(live, 'privacy'), /no names, no accounts and nothing that identifies a child/); assert.match(page(preview, 'privacy'), /id="accounts"/); assert.doesNotMatch(page(preview, 'terms'), /No accounts/);
});
