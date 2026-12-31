// npm test: /institutions/ ranks every institution that issues a credential our ladders point to.
// Every row has an official URL (or "—" while we have not confirmed one) and a count above 0, the counts match the ladder files, the
// reviewed facts in catalog/institutions.csv are well formed, and the built page shows the same table.
// Also: the Plausible snippet is on ordinary pages when switched on, and never on /card/ pages.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';
import matter from 'gray-matter';
import { institutionTable, loadInstitutions, matcher, CSV_COLUMNS, parseCsv } from '../tools/institutions.mjs';
import { mkTmp } from './tmpdir.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const T = institutionTable(ROOT);
const build = (env) => {
  const dir = mkTmp('fr-site-');
  execFileSync(process.execPath, [path.join(ROOT, 'site', 'build.mjs')], { env: { ...process.env, ...env, FR_SITE_OUT: dir }, stdio: 'pipe' });
  return dir;
};
const read = (dir, rel) => fs.readFileSync(path.join(dir, rel), 'utf8');
const pages = (dir) => {
  const out = [];
  const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (e.name.endsWith('.html')) out.push(path.relative(dir, p)); } };
  walk(dir);
  return out;
};

test('catalog/institutions.csv has the agreed columns, unique ids and honest verified flags', () => {
  const head = fs.readFileSync(path.join(ROOT, 'catalog', 'institutions.csv'), 'utf8').split('\n')[0].split(',');
  assert.deepEqual(head, CSV_COLUMNS);
  const rows = parseCsv(fs.readFileSync(path.join(ROOT, 'catalog', 'institutions.csv'), 'utf8'));
  const ids = new Set();
  for (const r of rows) {
    assert.ok(/^[a-z0-9-]+$/.test(r.id), `id ${r.id}`);
    assert.ok(!ids.has(r.id), `duplicate id ${r.id}`);
    ids.add(r.id);
    assert.match(r.url, /^(https:\/\/[^\s]+|—)$/, `${r.id}: url`);
    if (r.verified === 'yes') assert.match(r.url, /^https:/, `${r.id}: verified rows have a url`);
    assert.ok(['yes', 'no'].includes(r.verified), `${r.id}: verified is yes or no`);
    if (r.verified === 'yes') {
      assert.match(r.source_url, /^https:\/\//, `${r.id}: verified rows cite a source`);
      assert.ok(r.founded !== '—' && r.headquarters !== '—', `${r.id}: verified rows have founded and headquarters`);
    }
    for (const k of ['founded', 'headquarters', 'type']) assert.ok(r[k] !== '', `${r.id}: unknown ${k} is "—", never blank`);
  }
});

test('every institution in the table has a URL and a count above 0, ranked by credentials, then ladders, then name', () => {
  assert.ok(T.rows.length > 20, 'table is populated');
  for (const r of T.rows) {
    assert.match(r.url, /^(https:\/\/|—$)/, `${r.name}: url`);
    assert.ok(r.credentials > 0, `${r.name}: credentials > 0`);
    assert.ok(r.ladders.length > 0, `${r.name}: ladders > 0`);
  }
  for (let i = 1; i < T.rows.length; i += 1) {
    const a = T.rows[i - 1]; const b = T.rows[i];
    const ok = a.credentials > b.credentials || (a.credentials === b.credentials && (a.ladders.length > b.ladders.length || (a.ladders.length === b.ladders.length && a.name.localeCompare(b.name) <= 0)));
    assert.ok(ok, `${a.name} before ${b.name}`);
  }
  const ids = T.rows.map((r) => r.id);
  assert.equal(new Set(ids).size, ids.length, 'one row per institution');
  assert.ok(!T.rows.some((r) => /first rungs/i.test(r.name)), 'First Rungs never lists itself');
});

test('counts match the ladder files', () => {
  // Read every credential straight from the files and recount per institution.
  const match = matcher(loadInstitutions(ROOT));
  const seen = new Map(); // id -> { ladders:Set, listings:number }
  const ldir = path.join(ROOT, 'ladders');
  for (const id of fs.readdirSync(ldir)) {
    const hp = path.join(ldir, id, 'ladder.yaml');
    if (!fs.existsSync(hp)) continue;
    const h = YAML.parse(fs.readFileSync(hp, 'utf8'));
    const creds = [...(h.credential_crosswalk || [])];
    const rd = path.join(ldir, id, 'rungs');
    if (fs.existsSync(rd)) for (const f of fs.readdirSync(rd).filter((x) => x.endsWith('.md'))) creds.push(...(matter(fs.readFileSync(path.join(rd, f), 'utf8')).data.credentials || []));
    for (const c of creds) {
      if (!c || !c.credential) continue;
      for (const inst of match(c.issuer)) {
        if (!seen.has(inst)) seen.set(inst, { ladders: new Set(), listings: 0 });
        seen.get(inst).ladders.add(h.id || id);
        seen.get(inst).listings += 1;
      }
    }
  }
  assert.deepEqual(new Set(T.rows.map((r) => r.id)), new Set(seen.keys()), 'the table has exactly the institutions the ladders name');
  for (const r of T.rows) {
    const s = seen.get(r.id);
    assert.deepEqual(r.ladders, [...s.ladders].sort(), `${r.name}: ladders`);
    assert.ok(r.credentials <= s.listings, `${r.name}: ${r.credentials} distinct credentials from ${s.listings} listings`);
    assert.ok(r.credentials >= 1);
  }
});

test('the built /institutions/ page shows the same table, linked from home, how-it-works and the footer', () => {
  const dir = build({ PLAUSIBLE_SCRIPT_ID: '' });
  const html = read(dir, 'institutions/index.html');
  const rows = [...html.matchAll(/<tr data-rank="(\d+)"[^>]*data-credentials="(\d+)" data-ladders="(\d+)"[\s\S]*?<th scope="row" data-label="Institution">(?:<a href="([^"]+)">)?([^<]+)/g)];
  assert.equal(rows.length, T.rows.length);
  rows.forEach((m, i) => {
    const r = T.rows[i];
    assert.equal(Number(m[1]), i + 1);
    assert.equal(Number(m[2]), r.credentials, r.name);
    assert.equal(Number(m[3]), r.ladders.length, r.name);
    if (r.url === '—') assert.equal(m[4], undefined, `${r.name}: no link until its site is confirmed`);
    else assert.ok(m[4].startsWith('https://'), r.name);
  });
  assert.match(html, /they have not reviewed, approved or endorsed First Rungs/);
  const home = read(dir, 'index.html');
  assert.match(home, /<li class="instmore"><a href="\/institutions\/">and \d+ more<\/a><\/li>/);
  assert.match(home, /See all \d+ institutions/);
  assert.ok(!/Bureau of Labor Statistics/.test(home), 'the BLS line is gone from the homepage');
  assert.match(read(dir, 'how-it-works/index.html'), /href="\/institutions\/"/);
  assert.match(read(dir, 'about/index.html'), /<footer>[\s\S]*href="\/institutions\/"/);
});

test('Plausible loads on ordinary pages when switched on, never on /card/ pages or the 404 page', () => {
  const on = build({ PLAUSIBLE_SCRIPT_ID: 'testID_123' });
  const tag = '<script async src="https://plausible.io/js/pa-testID_123.js"></script>';
  for (const rel of ['index.html', 'institutions/index.html', 'terms/index.html', 'ladders/skiing/index.html']) {
    const h = read(on, rel);
    assert.ok(h.includes(tag), `${rel} loads Plausible`);
    assert.ok(h.includes('plausible.init()'), `${rel} inits Plausible`);
    assert.ok(h.indexOf(tag) < h.indexOf('</head>'), `${rel}: snippet is in <head>`);
  }
  const all = pages(on);
  const card = all.filter((p) => p.startsWith(`card${path.sep}`));
  assert.ok(card.length >= 3, 'card pages were built');
  for (const rel of [...card, '404.html']) {
    const h = read(on, rel);
    assert.ok(!/plausible/i.test(h), `${rel} has no Plausible`);
    const srcs = [...h.matchAll(/<script[^>]*\ssrc="([^"]+)"/g)].map((m) => m[1]);
    assert.ok(srcs.every((s) => s.startsWith('/')), `${rel} loads no third-party script: ${srcs.join(', ')}`);
  }
  const off = build({ PLAUSIBLE_SCRIPT_ID: '' });
  for (const rel of pages(off)) assert.ok(!/plausible\.io\/js/.test(read(off, rel)), `${rel}: no Plausible when switched off`);
});
