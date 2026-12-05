// catalog/breadth.csv: one row per catalogued field ladder, whole-number life and work scores from 0 to 50.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const splitRow = (r) => [...r.matchAll(/(?:^|,)(?:"((?:[^"]|"")*)"|([^,]*))/g)].map((m) => (m[1] !== undefined ? m[1].replace(/""/g, '"') : m[2]).trim());
const readCsv = (rel) => {
  const [head, ...rows] = fs.readFileSync(path.join(root, rel), 'utf8').trim().split(/\r?\n/);
  const cols = splitRow(head);
  return rows.filter(Boolean).map((r) => { const v = splitRow(r); return Object.fromEntries(cols.map((c, i) => [c, v[i] ?? ''])); });
};
const breadth = readCsv('catalog/breadth.csv');
const catalog = readCsv('catalog/catalog.csv');

test('breadth rows are well formed and unique', () => {
  const seen = new Set();
  for (const r of breadth) {
    assert.ok(!seen.has(r.id), `duplicate breadth row: ${r.id}`);
    seen.add(r.id);
    for (const k of ['life', 'work']) assert.match(r[k], /^(\d|[1-4]\d|50)$/, `${r.id}: ${k} must be a whole number 0–50`);
  }
});

test('every breadth row names a catalogued field ladder', () => {
  const fields = new Set(catalog.filter((r) => r.size === 'field').map((r) => r.id));
  for (const r of breadth) assert.ok(fields.has(r.id), `breadth row ${r.id} is not a field ladder in catalog/catalog.csv`);
});

test('every live field ladder has a breadth score', () => {
  const ids = new Set(breadth.map((r) => r.id));
  const ldir = path.join(root, 'ladders');
  const missing = fs.readdirSync(ldir).filter((id) => {
    const f = path.join(ldir, id, 'ladder.yaml');
    return fs.existsSync(f) && /^size:\s*field\s*$/m.test(fs.readFileSync(f, 'utf8')) && !ids.has(id);
  });
  assert.deepEqual(missing, [], 'add these to catalog/breadth.csv (method: catalog/BREADTH.md)');
});

test('Leadership leads Leadership & service', () => {
  const fam = Object.fromEntries(catalog.map((r) => [r.id, r.family]));
  const score = (r) => Number(r.life) + Number(r.work);
  const top = breadth.filter((r) => fam[r.id] === 'Leadership & service').sort((a, b) => score(b) - score(a))[0];
  assert.equal(top.id, 'leadership');
});
