#!/usr/bin/env node
// Builds catalog/career-data.csv: per-career facts for the questionnaire's field reports, from the
// unchanged public files on the data/career-sources branch (see .github/workflows/career-sources.yml).
//   git fetch origin data/career-sources && git worktree add /tmp/career-sources FETCH_HEAD
//   node tools/career-data.mjs /tmp/career-sources/data
// O*NET (CC BY 4.0, USDOL/ETA): Job Zones (how hard to get in) and Work Values (what the work rewards).
// BLS OEWS pay and Employment Projections outlook columns stay empty until those files are on the branch.
// Work styles ("people who do well") come from catalog/career-traits.csv (tools/who-masters.mjs).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataDir = path.resolve(process.argv[2] || path.join(root, 'data'));
const onetDir = path.join(dataDir, 'onet');
if (!fs.existsSync(onetDir)) { console.error(`No O*NET files under ${onetDir}. See the usage at the top of this file.`); process.exit(1); }

// Newest release folder that holds a file; O*NET dropped Work Values after 30.2.
const releases = fs.readdirSync(onetDir).filter((d) => /^\d+\.\d+$/.test(d)).sort((a, b) => parseFloat(b) - parseFloat(a));
const find = (name) => { for (const r of releases) { const f = path.join(onetDir, r, name); if (fs.existsSync(f)) return { file: f, release: r }; } return null; };
const tsv = (f) => { const [head, ...rows] = fs.readFileSync(f, 'utf8').trim().split(/\r?\n/).map((l) => l.split('\t')); return rows.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i]]))); };

// Careers listed in the reports.
const codes = new Set();
const parse = (text) => { const [head, ...rows] = text.trim().split('\n').map((line) => [...line.matchAll(/(?:^|,)(?:"((?:[^"]|"")*)"|([^,]*))/g)].map((m) => (m[1] !== undefined ? m[1].replace(/""/g, '"') : m[2]))); return rows.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i] ?? '']))); };
for (const r of parse(fs.readFileSync(path.join(root, 'catalog', 'field-interests.csv'), 'utf8'))) for (const c of r.careers.split(';')) if (c) codes.add(c.trim());

// How hard to get in: O*NET Job Zone, with First Rungs' own one-line note on what each zone usually takes.
const ZONE_NOTE = {
  // O*NET 31.0 merged zones 1 and 2 into one zone, stored as 2.
  2: 'Many start with little or no training; some need a high school diploma and on-the-job training.',
  3: 'Usually career training, an associate degree or an apprenticeship.',
  4: 'Usually a bachelor\'s degree and a few years of related work.',
  5: 'Usually a graduate degree and years of experience.',
};
const jz = find('Job Zones.txt');
const zone = Object.fromEntries(tsv(jz.file).map((r) => [r['O*NET-SOC Code'], Number(r['Job Zone'])]));
// A broad code with no zone of its own takes the zone its detailed codes share, if they agree.
const zoneOf = (c) => {
  if (zone[c]) return zone[c];
  const detailed = [...new Set(Object.keys(zone).filter((k) => k.slice(0, 7) === c.slice(0, 7)).map((k) => zone[k]))];
  return detailed.length === 1 ? detailed[0] : null;
};

// What the work rewards: the two highest O*NET Work Values (extent), in plain words. On a tie, the value
// that is lower on average across all occupations wins, since it says more about this career.
const VALUE_WORDS = { Achievement: 'Achievement', 'Working Conditions': 'Good working conditions', Recognition: 'Recognition', Relationships: 'Working with others', Support: 'A supportive employer', Independence: 'Independence' };
const wv = find('Work Values.txt');
const vals = {};
for (const r of tsv(wv.file)) if (r['Scale ID'] === 'EX' && VALUE_WORDS[r['Element Name']]) (vals[r['O*NET-SOC Code']] ||= []).push([VALUE_WORDS[r['Element Name']], Number(r['Data Value'])]);
const mean = {};
for (const list of Object.values(vals)) for (const [k, v] of list) { (mean[k] ||= [0, 0])[0] += v; mean[k][1] += 1; }
const avg = (k) => mean[k][0] / mean[k][1];
const topValues = (c) => (vals[c] || []).sort((a, b) => b[1] - a[1] || avg(a[0]) - avg(b[0])).slice(0, 2).map((v) => v[0]).join(';');

const cols = ['onet_soc', 'job_zone', 'zone_note', 'education', 'experience', 'training', 'wage_p10', 'wage_median', 'wage_p90', 'wage_year', 'wage_hourly', 'outlook_pct', 'outlook_period', 'openings', 'values'];
const q = (v) => (/[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));
const out = [cols.join(',')];
let noZone = 0; let noValues = 0;
for (const c of [...codes].sort()) {
  const z = zoneOf(c); if (!z) noZone++;
  const v = topValues(c); if (!v) noValues++;
  const row = { onet_soc: c, job_zone: z || '', zone_note: z ? ZONE_NOTE[z] : '', values: v };
  out.push(cols.map((k) => q(row[k] ?? '')).join(','));
}
fs.writeFileSync(path.join(root, 'catalog', 'career-data.csv'), `${out.join('\n')}\n`);
console.log(`career-data.csv: ${codes.size} careers; Job Zones O*NET ${jz.release} (${noZone} without), Work Values O*NET ${wv.release} (${noValues} without).`);
