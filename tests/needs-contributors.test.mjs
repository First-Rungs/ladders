// Ladders needing contributors (site/needs-contributors.mjs): who is listed, the career-page counts and the ranking.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';
import { careerProfiles } from '../site/careers.mjs';
import { parseCsv } from '../site/questionnaire.mjs';
import { ladderNeeds, needsTable, hasMaintainer } from '../site/needs-contributors.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const fam = Object.fromEntries(parseCsv(fs.readFileSync(path.join(ROOT, 'catalog', 'catalog.csv'), 'utf8')).map((r) => [r.id, r.family]));
const ladders = fs.readdirSync(path.join(ROOT, 'ladders'))
  .filter((id) => fs.existsSync(path.join(ROOT, 'ladders', id, 'ladder.yaml')))
  .map((id) => YAML.parse(fs.readFileSync(path.join(ROOT, 'ladders', id, 'ladder.yaml'), 'utf8')));
for (const l of ladders) l.family = l.family || fam[l.id] || 'More ladders';
const byId = Object.fromEntries(ladders.map((l) => [l.id, l]));
const rows = ladderNeeds({ root: ROOT, ladders, byId });
const careers = careerProfiles({ root: ROOT, byId }).careers;

test('lists exactly the ladders not yet Expert reviewed or without a named maintainer', () => {
  const want = ladders.filter((l) => l.status !== 'expert-reviewed' || !hasMaintainer(l)).map((l) => l.id).sort();
  assert.deepEqual(rows.map((r) => r.ladder.id).sort(), want);
  for (const r of rows) {
    assert.equal(r.review, r.ladder.status !== 'expert-reviewed');
    assert.equal(r.maintainer, !hasMaintainer(r.ladder));
  }
  assert.equal(hasMaintainer({ maintainers: [{ name: 'First Rungs' }] }), false);
  assert.equal(hasMaintainer({ maintainers: [{ name: 'A. Person' }] }), true);
});

test('career-page counts match the career pages data (main, Foundations and Life Skills, supporting)', () => {
  for (const r of rows) {
    const id = r.ladder.id;
    const expected = careers.filter((c) => c.primary === id || c.foundations.some((e) => e.ladder === id) || c.supporting.some((e) => e.ladder === id)).length;
    assert.equal(r.careers, expected, id);
  }
  assert.ok(rows[0].careers > 0, 'the top ladder appears on at least one career page');
});

test('ranked by career pages, then category, then name; ranks run 1 to n', () => {
  rows.forEach((r, i) => assert.equal(r.rank, i + 1));
  for (let i = 1; i < rows.length; i++) {
    const a = rows[i - 1], b = rows[i];
    const ok = a.careers > b.careers || (a.careers === b.careers && (a.category.localeCompare(b.category) < 0 || (a.category === b.category && a.ladder.name.localeCompare(b.ladder.name) <= 0)));
    assert.ok(ok, `${a.ladder.id} before ${b.ladder.id}`);
  }
});

test('the table keeps the order and links each review form and the maintainer path', () => {
  const html = needsTable(rows.slice(0, 10), { esc: (s) => String(s), ui: () => '', caption: 'Top ten' });
  const ids = [...html.matchAll(/<th scope="row"><a href="\/ladders\/([^/]+)\/">/g)].map((m) => m[1]);
  assert.deepEqual(ids, rows.slice(0, 10).map((r) => r.ladder.id));
  for (const r of rows.slice(0, 10)) {
    if (r.review) assert.ok(html.includes(`/ladders/${r.ladder.id}/review/`));
  }
  assert.ok(html.includes('/contribute/maintain/'));
  assert.ok(html.includes('role="region"') && html.includes('scope="col"'));
});
