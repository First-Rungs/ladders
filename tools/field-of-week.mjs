// Field of the week (docs/GROWTH.md): prints the pick for the coming week, or adds its row to catalog/field-of-week.csv.
//   node tools/field-of-week.mjs                      → the pick for the week starting on the next Sunday (or today, if Sunday)
//   node tools/field-of-week.mjs --week 2026-12-13    → the pick for that week
//   node tools/field-of-week.mjs --add --seek "licensed electricians, master electricians and electrical instructors" [--notes "…"]
// The pick is the highest-ranked field ladder in the "Ladders needing contributors" ranking not featured in the last 8 weeks.
// who_we_seek is written by the run that adds the row: the exact practitioners First Rungs is looking for in that field.
// The pick is locked once its week starts: the ranking is recomputed only when the next week's row is added, so a later
// ranking change takes effect the following week, unless the Coordinator switches the pick in the first days of a week
// (by editing the CSV row and saying why in notes; 7 Dec 2026, Public Speaking replaced Writing, moved to the next week).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';
import { parseCsv } from '../site/questionnaire.mjs';
import { ladderNeeds } from '../site/needs-contributors.mjs';
import { readFow, pickFow, weekStartOn, FOW_COLUMNS, DATE } from '../site/field-of-week.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CSV = path.join(ROOT, 'catalog', 'field-of-week.csv');

export function loadLadders(root = ROOT) {
  const fam = Object.fromEntries(parseCsv(fs.readFileSync(path.join(root, 'catalog', 'catalog.csv'), 'utf8')).map((r) => [r.id, r.family]));
  const ladders = fs.readdirSync(path.join(root, 'ladders'))
    .filter((id) => fs.existsSync(path.join(root, 'ladders', id, 'ladder.yaml')))
    .map((id) => YAML.parse(fs.readFileSync(path.join(root, 'ladders', id, 'ladder.yaml'), 'utf8')));
  for (const l of ladders) l.family = l.family || fam[l.id] || 'More ladders';
  return { ladders, byId: Object.fromEntries(ladders.map((l) => [l.id, l])) };
}

const cell = (v) => (/[",\n]/.test(v) ? `"${String(v).replace(/"/g, '""')}"` : String(v));

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const opt = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : undefined; };
  const week = opt('--week') || weekStartOn(new Date().toISOString().slice(0, 10));
  if (!DATE.test(week)) { console.error('--week must be YYYY-MM-DD'); process.exit(1); }
  const rows = readFow(fs.readFileSync(CSV, 'utf8'));
  const { ladders, byId } = loadLadders();
  const needs = ladderNeeds({ root: ROOT, ladders, byId });
  const pick = pickFow(needs, rows, week);
  if (!pick) { console.error('No field ladder needs contributors outside the last 8 weeks.'); process.exit(1); }
  const rank = needs.find((r) => r.ladder.id === pick.id);
  console.log(`Week of ${week}: ${pick.name} (${pick.id}), rank ${rank.rank}, on ${rank.careers} career pages.`);
  if (args.includes('--add')) {
    const seek = (opt('--seek') || '').trim();
    if (!seek) { console.error('--add needs --seek "<who First Rungs is looking for in this field>"'); process.exit(1); }
    if (rows.some((r) => r.week_start === week)) { console.error(`catalog/field-of-week.csv already has a row for ${week}.`); process.exit(1); }
    const notes = opt('--notes') || `Rank ${rank.rank} on ${rank.careers} career pages; ${[rank.review ? 'Draft' : '', rank.maintainer ? 'no Ladder Maintainer' : ''].filter(Boolean).join(', ')}.`;
    const all = [...rows, { week_start: week, ladder_id: pick.id, who_we_seek: seek, notes }].sort((a, b) => a.week_start.localeCompare(b.week_start));
    fs.writeFileSync(CSV, `${FOW_COLUMNS.join(',')}\n${all.map((r) => FOW_COLUMNS.map((c) => cell(r[c] || '')).join(',')).join('\n')}\n`);
    console.log('Added to catalog/field-of-week.csv.');
  }
}
