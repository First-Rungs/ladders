#!/usr/bin/env node
// Career gaps: which careers on /careers/ have no live field ladder, and which field ladders would take
// the most of them off that list. Method and the dated write-up: docs/coverage/career-gaps.md.
//
//   node tools/career-gaps.mjs            print the summary and the ranked candidates as Markdown
//   node tools/career-gaps.mjs --json     the same as JSON
//   node tools/career-gaps.mjs --fixes    list careers whose planned or new ladder is now a live field ladder
//                                         (mapping fixes to make in catalog/coverage/soc-coverage.csv)
//
// Reads catalog/coverage/soc-coverage.csv, catalog/catalog.csv, catalog/career-data.csv (BLS openings) and
// the live ladders in ladders/. Writes nothing.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';
import { parseCsv } from './who-masters.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SOC_MAJOR = {
  11: 'Management', 13: 'Business and financial operations', 15: 'Computer and mathematical', 17: 'Architecture and engineering',
  19: 'Life, physical and social science', 21: 'Community and social service', 23: 'Legal', 25: 'Educational instruction and library',
  27: 'Arts, design, entertainment, sports and media', 29: 'Healthcare practitioners and technical', 31: 'Healthcare support',
  33: 'Protective service', 35: 'Food preparation and serving', 37: 'Building and grounds cleaning and maintenance',
  39: 'Personal care and service', 41: 'Sales', 43: 'Office and administrative support', 45: 'Farming, fishing and forestry',
  47: 'Construction and extraction', 49: 'Installation, maintenance and repair', 51: 'Production', 53: 'Transportation and material moving',
  55: 'Military specific',
};

export function load(r = root) {
  const read = (f) => parseCsv(fs.readFileSync(path.join(r, f), 'utf8'));
  const live = {};
  for (const d of fs.readdirSync(path.join(r, 'ladders'))) {
    const f = path.join(r, 'ladders', d, 'ladder.yaml');
    if (fs.existsSync(f)) { const h = YAML.parse(fs.readFileSync(f, 'utf8')); live[h.id || d] = h; }
  }
  return {
    live,
    cov: read('catalog/coverage/soc-coverage.csv'),
    catalog: Object.fromEntries(read('catalog/catalog.csv').map((x) => [x.id, x])),
    openings: Object.fromEntries(read('catalog/career-data.csv').map((x) => [x.onet_soc, Number(x.openings) || 0])),
  };
}

// The /careers/ rule (site/careers.mjs): a career is "No ladder yet" when no ID in live_ladders is a live field ladder.
export const isField = (live, id) => live[id]?.size === 'field';
export const waitingOf = ({ live, cov }) => cov.filter((x) => !(x.live_ladders || '').split(';').some((id) => isField(live, id)));
const plannedOf = (x) => x.planned_ladder || x.new_ladder || '';

export function analyse(data) {
  const { live, catalog, openings } = data;
  const waiting = waitingOf(data);
  const fixes = waiting.filter((x) => isField(live, plannedOf(x)) && !/Models/.test(x.title));
  const fixKeys = new Set(fixes.map((x) => x.key));
  const unclear = waiting.filter((x) => !fixKeys.has(x.key) && (!plannedOf(x) || isField(live, plannedOf(x))));
  const need = waiting.filter((x) => !fixKeys.has(x.key) && plannedOf(x) && !isField(live, plannedOf(x)));
  const groups = {};
  for (const x of need) (groups[plannedOf(x)] ||= []).push(x);
  const candidates = Object.entries(groups).map(([id, rows]) => {
    // Specialty codes (not .00) repeat the parent's BLS figure, so they add no openings. An "All Other" code
    // (6-digit SOC ending in 9) that carries the same figure as another career in its broad group repeats that
    // group's figure, so it counts once.
    const counted = rows.filter((x) => x.key.endsWith('.00'));
    let open = 0;
    for (const x of counted) {
      const v = openings[x.key] || 0;
      const repeat = x.key[6] === '9' && counted.some((y) => y !== x && y.key.slice(0, 6) === x.key.slice(0, 6) && (openings[y.key] || 0) === v);
      if (!repeat) open += v;
    }
    const majors = [...new Set(rows.map((x) => Number(x.key.slice(0, 2))))].sort((a, b) => a - b);
    const minors = [...new Set(rows.map((x) => `${x.key.slice(0, 4)}000`))].sort();
    const name = catalog[id]?.name || id;
    return { id, name, careers: rows.length, openings: open, majors: majors.map((m) => SOC_MAJOR[m] || String(m)), minors, catalogRow: Boolean(catalog[id]), titles: rows.map((x) => x.title) };
  }).sort((a, b) => b.openings - a.openings || b.careers - a.careers || a.id.localeCompare(b.id));
  return { total: data.cov.length, waiting: waiting.length, fixes, unclear, need: need.length, candidates };
}

const fmt = (n) => n.toLocaleString('en-US');

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const a = analyse(load());
  if (process.argv.includes('--json')) console.log(JSON.stringify(a, null, 2));
  else if (process.argv.includes('--fixes')) for (const x of a.fixes) console.log(`${x.key}\t${x.title}\t${plannedOf(x)}`);
  else {
    console.log(`Careers: ${a.total}. No ladder yet: ${a.waiting}. Mapping fixes (planned ladder now live): ${a.fixes.length}. Live ladder named, fit not clear: ${a.unclear.length}. Need a field ladder not yet written: ${a.need} in ${a.candidates.length} candidates.\n`);
    console.log('| Rank | Candidate ladder | Careers unlocked | Openings a year | Job family (SOC major group) | SOC minor groups | Catalog row |\n|---:|---|---:|---:|---|---|---|');
    a.candidates.forEach((c, i) => console.log(`| ${i + 1} | ${c.name} (\`${c.id}\`) | ${c.careers} | ${fmt(c.openings)} | ${c.majors.join('; ')} | ${c.minors.join(', ')} | ${c.catalogRow ? 'Catalog row, not yet written' : 'New (no catalog row)'} |`));
    console.log(`| | **Total** | **${a.need}** | **${fmt(a.candidates.reduce((s, c) => s + c.openings, 0))}** | | | |`);
  }
}
