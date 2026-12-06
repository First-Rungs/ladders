#!/usr/bin/env node
// Builds catalog/career-data.csv: per-career facts for the questionnaire's field reports, from the
// unchanged public files on the data/career-sources branch (see .github/workflows/career-sources.yml).
//   git fetch origin data/career-sources && git worktree add /tmp/career-sources FETCH_HEAD
//   node tools/career-data.mjs /tmp/career-sources/data
// O*NET (CC BY 4.0, USDOL/ETA): Job Zones (how hard to get in) and Work Values (what the work rewards).
// BLS (public domain): OEWS national pay and Employment Projections outlook, when those files are on the branch.
// GSS job satisfaction (NORC at the University of Chicago): share very satisfied, by occupation, when on the branch.
// Covers every O*NET-SOC occupation in catalog/onet-occupations.csv plus every career in field-interests.csv.
// Also writes catalog/career-profiles/onet-importance.csv: O*NET Skills (Essential and Transferable) and
// Knowledge importance, rescaled from 1-5 to 0-100 as O*NET OnLine shows it.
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
for (const r of parse(fs.readFileSync(path.join(root, 'catalog', 'onet-occupations.csv'), 'utf8'))) if (r.onet_soc) codes.add(r.onet_soc.trim());
// Full CSV reader (quoted fields may hold commas and newlines), for the converted BLS and Census sheets.
const csvRows = (text) => {
  const rows = []; let row = []; let f = ''; let q = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) { if (ch === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += ch; continue; }
    if (ch === '"') q = true; else if (ch === ',') { row.push(f); f = ''; } else if (ch === '\n' || ch === '\r') { if (ch === '\r' && text[i + 1] === '\n') i++; row.push(f); rows.push(row); row = []; f = ''; } else f += ch;
  }
  if (f || row.length) { row.push(f); rows.push(row); }
  return rows;
};
const clean = (v) => String(v ?? '').replace(/\s+/g, ' ').trim();
const soc7 = (c) => c.slice(0, 7);

// How hard to get in: O*NET Job Zone, with First Rungs' own one-line note on what each zone usually takes.
const ZONE_NOTE = {
  // O*NET 31.0 merged zones 1 and 2 into one zone, stored as 2.
  2: 'Little or no training to start; some need a diploma.',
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

// Pay: BLS OEWS national (newest May release on the branch). Detailed SOC codes; an O*NET code takes its
// SOC's row. Annual figures unless BLS publishes hourly only. "#" (top-coded) and "*" (not published) stay empty.
const blsDir = path.join(dataDir, 'bls');
const oewsFile = fs.existsSync(blsDir) ? fs.readdirSync(blsDir).filter((f) => /^oews-national-may\d{4}--.*\.csv$/.test(f)).sort().pop() : null;
const pay = {}; let payYear = '';
if (oewsFile) {
  payYear = oewsFile.match(/may(\d{4})/)[1];
  const rows = csvRows(fs.readFileSync(path.join(blsDir, oewsFile), 'utf8'));
  const head = rows[0].map((h) => clean(h).toUpperCase());
  const at = (r, k) => clean(r[head.indexOf(k)]);
  const n = (v) => (/^[\d.,]+$/.test(v) ? Number(v.replace(/,/g, '')) : null);
  for (const r of rows.slice(1)) {
    const code = at(r, 'OCC_CODE'); const group = at(r, 'O_GROUP').toLowerCase();
    if (!/^\d\d-\d{4}$/.test(code) || (group && !['detailed', 'broad'].includes(group))) continue;
    if (pay[code] && group === 'broad') continue;
    const hourlyOnly = at(r, 'HOURLY') === 'TRUE' || at(r, 'HOURLY') === '1' || (n(at(r, 'A_MEDIAN')) === null && n(at(r, 'H_MEDIAN')) !== null);
    const k = hourlyOnly ? 'H' : 'A';
    const p = { p10: n(at(r, `${k}_PCT10`)), median: n(at(r, `${k}_MEDIAN`)), p90: n(at(r, `${k}_PCT90`)), hourly: hourlyOnly };
    if (p.median !== null) pay[code] = p;
  }
}
// Outlook: BLS Employment Projections (occupation.xlsx, table 1.2): percent change and openings a year.
const epFile = fs.existsSync(blsDir) ? fs.readdirSync(blsDir).find((f) => /^ep-occupation--Table-1\.2/.test(f)) : null;
const outlook = {}; let outlookPeriod = '';
if (epFile) {
  const rows = csvRows(fs.readFileSync(path.join(blsDir, epFile), 'utf8'));
  const hi = rows.findIndex((r) => r.some((c) => /matrix code/i.test(c)) || r.some((c) => /^\s*20\d\d National Employment Matrix code/i.test(c)));
  const head = rows[hi].map(clean);
  const col = (re) => head.findIndex((h) => re.test(h));
  const cCode = col(/code/i); const cType = col(/type/i);
  const cPct = col(/percent/i); const cOpen = col(/openings/i);
  const years = head.join(' ').match(/20\d\d/g) || [];
  outlookPeriod = years.length >= 2 ? `${years[0]}-${years[years.length - 1].slice(2)}` : '';
  for (const r of rows.slice(hi + 1)) {
    const code = clean(r[cCode]);
    if (!/^\d\d-\d{4}$/.test(code)) continue;
    if (cType >= 0 && !/line item/i.test(clean(r[cType]))) continue;
    const pct = Number(clean(r[cPct])); const op = Number(clean(r[cOpen]));
    if (Number.isFinite(pct)) outlook[code] = { pct: Math.round(pct * 10) / 10, openings: Number.isFinite(op) ? Math.round(op * 1000) : '' };
  }
}
// Satisfaction: GSS (General Social Survey, NORC at the University of Chicago), "On the whole, how satisfied
// are you with the work you do?", survey years 2010 on, weighted. GSS occupations (Census 2010 codes) map to
// SOC 2018 through the Census Bureau crosswalk. Small samples are shrunk toward their SOC minor group, so each
// career gets one decisive band: higher, typical or lower than all workers, or no band when too few answered.
const gssFile = path.join(dataDir, 'gss', 'satjob-by-occ10.csv');
const cwFile = fs.existsSync(path.join(dataDir, 'census')) ? fs.readdirSync(path.join(dataDir, 'census')).find((f) => /2010-to-2018-Crosswalk\.csv$/.test(f)) : null;
const sat = {}; let satYears = '';
const SAT_K = 30; const SAT_MIN_N = 10; const SAT_GAP = 0.07;
if (fs.existsSync(gssFile) && cwFile) {
  const cw = csvRows(fs.readFileSync(path.join(dataDir, 'census', cwFile), 'utf8'));
  const hi = cw.findIndex((r) => r.some((c) => /2010 Census Code/i.test(c)));
  const h = cw[hi].map(clean); const c10 = h.findIndex((x) => /2010 Census Code/i.test(x)); const s18 = h.findIndex((x) => /2018 SOC Code/i.test(x));
  const occToSoc = {}; let last = null;
  for (const r of cw.slice(hi + 1)) {
    const a = clean(r[c10]); const b = clean(r[s18]);
    if (/^\d{3,4}$/.test(a)) last = String(Number(a));
    if (last && /^\d\d-[\dX]{4}$/.test(b)) (occToSoc[last] ||= new Set()).add(b);
  }
  const gr = csvRows(fs.readFileSync(gssFile, 'utf8')).filter((r) => r.length > 1);
  const g = gr.slice(1).map((r) => Object.fromEntries(gr[0].map((k, i) => [clean(k), clean(r[i])])));
  const W = (r) => ({ very: Number(r.very_satisfied_w), all: ['very_satisfied_w', 'moderately_satisfied_w', 'a_little_dissatisfied_w', 'very_dissatisfied_w'].reduce((t, k) => t + Number(r[k]), 0), n: Number(r.n) });
  const bySoc = {}; let tv = 0; let ta = 0; const yrs = [];
  for (const r of g) {
    const w = W(r); tv += w.very; ta += w.all; yrs.push(...r.years.split('-'));
    const socs = [...(occToSoc[String(Number(r.occ10))] || [])];
    for (const s of socs) { const t = (bySoc[s] ||= { very: 0, all: 0, n: 0 }); t.very += w.very / socs.length; t.all += w.all / socs.length; t.n += w.n / socs.length; }
  }
  satYears = `${Math.min(...yrs.map(Number))}-${Math.max(...yrs.map(Number))}`;
  const overall = tv / ta;
  const match = (pattern, code) => [...pattern].every((ch, i) => ch === 'X' || ch === code[i]) || (pattern.endsWith('0') && pattern.slice(0, 6) === code.slice(0, 6));
  const pool = (pred) => Object.entries(bySoc).filter(([s]) => pred(s)).reduce((t, [, v]) => ({ very: t.very + v.very, all: t.all + v.all, n: t.n + v.n }), { very: 0, all: 0, n: 0 });
  sat._overall = overall;
  for (const c of codes) {
    const s = soc7(c);
    const own = pool((p) => match(p, s));
    const minor = pool((p) => p.slice(0, 4) === s.slice(0, 4));
    const prior = minor.all > 0 ? minor.very / minor.all : overall;
    if (own.n < SAT_MIN_N) { sat[c] = { n: Math.round(own.n) }; continue; }
    const p = own.very / own.all;
    const est = (own.n * p + SAT_K * prior) / (own.n + SAT_K);
    sat[c] = { n: Math.round(own.n), pct: Math.round(est * 100), band: est >= overall + SAT_GAP ? 'higher' : est <= overall - SAT_GAP ? 'lower' : 'typical' };
  }
}

const cols = ['onet_soc', 'job_zone', 'zone_note', 'education', 'experience', 'training', 'wage_p10', 'wage_median', 'wage_p90', 'wage_year', 'wage_hourly', 'outlook_pct', 'outlook_period', 'openings', 'values', 'satisfaction_band', 'satisfaction_pct', 'satisfaction_n', 'satisfaction_years'];
const q = (v) => (/[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));
const out = [cols.join(',')];
let noZone = 0; let noValues = 0;
for (const c of [...codes].sort()) {
  const z = zoneOf(c); if (!z) noZone++;
  const v = topValues(c); if (!v) noValues++;
  const row = { onet_soc: c, job_zone: z || '', zone_note: z ? ZONE_NOTE[z] : '', values: v };
  const p = pay[soc7(c)];
  if (p) Object.assign(row, { wage_p10: p.p10 ?? '', wage_median: p.median, wage_p90: p.p90 ?? '', wage_year: payYear, wage_hourly: p.hourly ? 'y' : '' });
  const o = outlook[soc7(c)];
  if (o) Object.assign(row, { outlook_pct: o.pct, outlook_period: outlookPeriod, openings: o.openings });
  const st = sat[c];
  if (st && st.band) Object.assign(row, { satisfaction_band: st.band, satisfaction_pct: st.pct, satisfaction_n: st.n, satisfaction_years: satYears });
  out.push(cols.map((k) => q(row[k] ?? '')).join(','));
}
fs.writeFileSync(path.join(root, 'catalog', 'career-data.csv'), `${out.join('\n')}\n`);
const count = (o) => [...codes].filter((c) => o(c)).length;
console.log(`career-data.csv: ${codes.size} careers; Job Zones O*NET ${jz.release} (${noZone} without), Work Values O*NET ${wv.release} (${noValues} without); pay ${oewsFile ? `OEWS May ${payYear}` : 'not on branch'} (${count((c) => pay[soc7(c)])} with); outlook ${epFile ? outlookPeriod : 'not on branch'} (${count((c) => outlook[soc7(c)])} with); satisfaction ${fs.existsSync(gssFile) ? `GSS ${satYears}, all workers ${Math.round((sat._overall || 0) * 100)}% very satisfied` : 'not on branch'} (${count((c) => sat[c] && sat[c].band)} with a band).`);

// O*NET importance of every Skill and Knowledge element, 0-100 as O*NET OnLine shows it: (IM - 1) / 4 x 100.
const imp = [['onet_soc', 'domain', 'element', 'importance'].join(',')];
const impFiles = [['skill', 'Essential Skills.txt'], ['skill', 'Transferable Skills.txt'], ['skill', 'Skills.txt'], ['knowledge', 'Knowledge.txt']];
const seen = new Set(); let impRelease = '';
for (const [domain, name] of impFiles) {
  const f = find(name); if (!f) continue; impRelease = f.release;
  for (const r of tsv(f.file)) {
    if (r['Scale ID'] !== 'IM' || r['Recommend Suppress'] === 'Y') continue;
    const k = `${r['O*NET-SOC Code']}|${domain}|${r['Element Name']}`; if (seen.has(k)) continue; seen.add(k);
    imp.push([r['O*NET-SOC Code'], domain, q(r['Element Name']), Math.round(((Number(r['Data Value']) - 1) / 4) * 100)].join(','));
  }
}
if (imp.length > 1) {
  const body = imp.slice(1).sort();
  fs.mkdirSync(path.join(root, 'catalog', 'career-profiles'), { recursive: true });
  fs.writeFileSync(path.join(root, 'catalog', 'career-profiles', 'onet-importance.csv'), `${[imp[0], ...body].join('\n')}\n`);
  console.log(`onet-importance.csv: ${body.length} ratings for ${new Set(body.map((l) => l.split(',')[0])).size} occupations, O*NET ${impRelease}.`);
}
