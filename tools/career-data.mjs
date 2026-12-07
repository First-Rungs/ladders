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
import { EP_AGGREGATE } from '../site/careers.mjs';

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
// SOC's row. Annual figures unless BLS publishes hourly only. "#" (top-coded) keeps the top code and sets wage_topcoded; "*" (not published) stays empty.
const blsDir = path.join(dataDir, 'bls');
// The workbook's sheets are converted one CSV each; take the newest release's data sheet (the one whose header has OCC_CODE),
// not its Field Descriptions sheet.
const oewsFile = fs.existsSync(blsDir) ? fs.readdirSync(blsDir).filter((f) => /^oews-national-may\d{4}--.*\.csv$/.test(f) && /\bOCC_CODE\b/i.test(fs.readFileSync(path.join(blsDir, f), 'utf8').split(/\r?\n/, 1)[0])).sort().pop() : null;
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
    const hourlyOnly = /^(true|1)$/i.test(at(r, 'HOURLY')) || (n(at(r, 'A_MEDIAN')) === null && n(at(r, 'H_MEDIAN')) !== null);
    const k = hourlyOnly ? 'H' : 'A';
    // "#" means at or above BLS's top-coded value; keep the row and record the top code in place of the figure.
    const top = (v, kk) => (v === '#' ? (kk === 'A' ? 239200 : 115) : n(v));
    const p = { p10: top(at(r, `${k}_PCT10`), k), median: top(at(r, `${k}_MEDIAN`), k), p90: top(at(r, `${k}_PCT90`), k), hourly: hourlyOnly, topcoded: [`${k}_MEDIAN`, `${k}_PCT90`].some((x) => at(r, x) === '#') };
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
  const cPct = col(/change,\s*percent/i); const cOpen = col(/openings/i);
  const span = (head[cPct] || '').match(/(20\d\d)\s*[–-]\s*(?:20)?(\d\d)/);
  outlookPeriod = span ? `${span[1]}-${span[2]}` : '';
  for (const r of rows.slice(hi + 1)) {
    const code = clean(r[cCode]);
    if (!/^\d\d-\d{4}$/.test(code)) continue;
    if (cType >= 0 && !/line item/i.test(clean(r[cType]))) continue;
    const num = (v) => (/^-?[\d.,]+$/.test(clean(v)) ? Number(clean(v).replace(/,/g, '')) : null);
    const pct = num(r[cPct]); const op = num(r[cOpen]);
    if (pct !== null) outlook[code] = { pct: Math.round(pct * 10) / 10, openings: op !== null ? Math.round(op * 1000) : '' };
  }
}
// Without the EP workbook: the BLS web table "Occupational projections, 2025-35, and worker characteristics, 2025",
// line items transcribed to data/bls/ep-occupational-projections-2025-35.csv (change percent, openings in thousands,
// median annual wage 2025 from OEWS May 2025). Pay from it is the median only; the tenths need the OEWS workbook.
// Also its typical education for entry, work experience in a related occupation and on-the-job training (BLS categories).
const epWeb = path.join(blsDir, 'ep-occupational-projections-2025-35.csv');
const prep = {};
if (fs.existsSync(epWeb)) {
  const [head, ...rows] = csvRows(fs.readFileSync(epWeb, 'utf8')).filter((r) => r.length > 1);
  const at = (r, k) => clean(r[head.indexOf(k)] ?? '');
  for (const r of rows) {
    const code = at(r, 'soc_code');
    if (!/^\d\d-\d{4}$/.test(code)) continue;
    const pct = at(r, 'employment_change_pct_2025_35'); const op = at(r, 'annual_openings_2025_35_thousands'); const wage = at(r, 'median_annual_wage_2025');
    if (!epFile && /^-?\d+(\.\d+)?$/.test(pct)) { outlook[code] = { pct: Number(pct), openings: /^\d+(\.\d+)?$/.test(op) ? Math.round(Number(op) * 1000) : '' }; outlookPeriod = '2025-35'; }
    if (!oewsFile && /^\d+$/.test(wage)) { pay[code] = { p10: null, median: Number(wage), p90: null, hourly: false, topcoded: false }; payYear = '2025'; }
    // BLS education and training categories, as printed in the same table (2025).
    const edu = at(r, 'typical_education_needed_for_entry');
    if (edu) prep[code] = { education: edu, experience: at(r, 'work_experience_in_a_related_occupation'), training: at(r, 'typical_on_the_job_training') };
  }
}
// EP publishes some occupations only as a group whose code ends in 0 (29-2010 covers 29-2011 and 29-2012).
const epGroup = (soc) => soc.slice(0, 6) + '0';
// Others only as an aggregate with its own code (21-1018 covers 21-1011 and 21-1014): EP_AGGREGATE in site/careers.mjs.
// Outlook only; pay keeps its own join.

// Satisfaction: GSS (General Social Survey, NORC at the University of Chicago), "On the whole, how satisfied
// are you with the work you do?", survey years 2010 on, weighted. GSS occupations (Census 2010 codes) map to
// SOC 2018 through the Census Bureau crosswalk. Method and thresholds: docs/CAREER-SATISFACTION.md.
const gssFile = path.join(dataDir, 'gss', 'satjob-by-occ10.csv');
const cwFile = fs.existsSync(path.join(dataDir, 'census')) ? fs.readdirSync(path.join(dataDir, 'census')).find((f) => /2010-to-2018-Crosswalk\.csv$/.test(f)) : null;
const sat = {}; let satYears = '';
// A band needs at least SAT_MIN_N answers, and "higher" or "lower" only when the 90% interval (allowing for the
// GSS's weighting, design effect SAT_DEFF) is clear of all workers' share; otherwise "typical".
const SAT_MIN_N = 30; const SAT_DEFF = 1.5; const SAT_Z = 1.645;
const currentSoc = new Set([...codes].map(soc7));
const census2010ToSoc = (cw) => {
  // Each 2010 Census occupation's own 2010 SOC code is the anchor. Codes unchanged in SOC 2018 map directly; a broad
  // code (ending 0) maps to its detailed codes; a code that changed takes the SOC 2018 codes the Census Bureau lists
  // for it (its own row, the continuation lines below it, or the merged 2018 row just above it); an "XX" residual
  // code maps to the codes in its range that no other Census occupation claims.
  const hi = cw.findIndex((r) => r.some((c) => /2010 Census Code/i.test(c)));
  const rows = cw.slice(hi + 1).map((r) => r.map(clean));
  const paren = (t) => [...String(t).matchAll(/\((\d\d-\d{4})\)/g)].map((m) => m[1]);
  const map = {}; const claimed = new Set(); const residual = [];
  rows.forEach((r, i) => {
    const [soc10, occ, , soc18, occ18, title18] = r;
    if (!/^\d{3,4}$/.test(occ)) return;
    const key = String(Number(occ)); let t = [];
    // Codes the Census Bureau lists for it in parentheses, on its own row and the lines under it.
    const listed = [...paren(title18)];
    for (let j = i + 1; j < rows.length && !/^\d{3,4}$/.test(rows[j][1]); j++) listed.push(...paren(rows[j][5]));
    if (/^\d\d-\d{4}$/.test(soc10) && currentSoc.has(soc10)) t = [soc10, ...listed.filter((c) => currentSoc.has(c) && c.slice(0, 6) === soc10.slice(0, 6))];
    else if (/^\d\d-\d{3}0$/.test(soc10) && [...currentSoc].some((c) => c.slice(0, 6) === soc10.slice(0, 6))) t = [...currentSoc].filter((c) => c.slice(0, 6) === soc10.slice(0, 6)).concat(listed.filter((c) => currentSoc.has(c)));
    else {
      // Its own row and the lines under it, up to the next 2010 occupation, list the SOC 2018 codes it became.
      // An "XX" code here means "the rest of this range": it is expanded later, only to codes no one else claims.
      const pats = []; const xs = (c) => (/X/.test(c) ? (pats.push(c), []) : [c]);
      if (/^\d\d-[\dX]{4}$/.test(soc18)) t.push(...xs(soc18));
      t.push(...paren(title18));
      for (let j = i + 1; j < rows.length && !/^\d{3,4}$/.test(rows[j][1]); j++) { if (/^\d\d-[\dX]{4}$/.test(rows[j][3])) t.push(...xs(rows[j][3])); t.push(...paren(rows[j][5])); }
      t = t.filter((c) => currentSoc.has(c));
      if (!t.length && (pats.length || /X/.test(soc10))) { (pats.length ? pats : [soc10]).forEach((pt) => residual.push([key, pt])); return; }
      // A merge: the SOC 2018 row sits just above, on a line with no 2010 code, under an occupation that kept its own 2018 code.
      if (!t.length) for (let j = i - 1; j >= 0; j--) {
        if (/^\d{3,4}$/.test(rows[j][1])) { if (rows[j][3] || rows[j][5]) break; continue; }
        if (/^\d\d-\d{4}$/.test(rows[j][3])) { let k = j - 1; while (k >= 0 && !/^\d{3,4}$/.test(rows[k][1])) k--; if (k < 0 || rows[k][3]) t.push(rows[j][3]); break; }
      }
      t = [...new Set(t.filter((c) => currentSoc.has(c)))];
    }
    t = [...new Set(t)];
    if (t.length) { map[key] = t; t.forEach((c) => claimed.add(c)); }
  });
  for (const [key, pat] of residual) {
    const re = new RegExp(`^${pat.replace(/X/g, '\\d')}$`);
    const t = [...currentSoc].filter((c) => re.test(c) && !claimed.has(c));
    if (t.length) map[key] = t;
  }
  return map;
};
if (fs.existsSync(gssFile) && cwFile) {
  const occToSoc = census2010ToSoc(csvRows(fs.readFileSync(path.join(dataDir, 'census', cwFile), 'utf8')));
  const gr = csvRows(fs.readFileSync(gssFile, 'utf8')).filter((r) => r.length > 1);
  const g = gr.slice(1).map((r) => Object.fromEntries(gr[0].map((k, i) => [clean(k), clean(r[i])])));
  const KS = ['very_satisfied_w', 'moderately_satisfied_w', 'a_little_dissatisfied_w', 'very_dissatisfied_w'];
  const bySoc = {}; const byMinor = {}; let tv = 0; let ta = 0; const yrs = []; const unmapped = [];
  for (const r of g) {
    const very = Number(r.very_satisfied_w); const all = KS.reduce((t, k) => t + Number(r[k]), 0); const n = Number(r.n);
    tv += very; ta += all; yrs.push(...r.years.split('-').map(Number));
    const socs = occToSoc[String(Number(r.occ10))];
    if (!socs) { if (n >= 10) unmapped.push(`${r.occ10} (n=${n})`); continue; }
    // GSS cannot tell these careers apart, so each SOC code takes the whole Census occupation's answers (shared).
    for (const c of socs) { const t = (bySoc[c] ||= { very: 0, all: 0, n: 0, occs: new Set() }); if (t.occs.has(r.occ10)) continue; t.occs.add(r.occ10); t.very += very; t.all += all; t.n += n; }
    for (const c of socs) { const m = (byMinor[c.slice(0, 4)] ||= { very: 0, all: 0, n: 0, occs: new Set() }); if (m.occs.has(r.occ10)) continue; m.occs.add(r.occ10); m.very += very; m.all += all; m.n += n; }
  }
  if (unmapped.length) console.warn(`GSS occupations with 10+ answers and no SOC 2018 match: ${unmapped.join(', ')}`);
  satYears = `${Math.min(...yrs)}-${Math.max(...yrs)}`;
  const overall = tv / ta; sat._overall = overall;
  // A career with fewer than SAT_MIN_N answers of its own takes its SOC minor group's result, marked scope=group.
  const judge = (t) => { const p = t.very / t.all; const se = Math.sqrt((SAT_DEFF * p * (1 - p)) / t.n); return { pct: Math.round(p * 100), n: Math.floor(t.n), band: p - SAT_Z * se > overall ? 'higher' : p + SAT_Z * se < overall ? 'lower' : 'typical' }; };
  for (const c of codes) {
    const own = bySoc[soc7(c)]; const grp = byMinor[c.slice(0, 4)];
    if (own && own.n >= SAT_MIN_N) sat[c] = { ...judge(own), scope: 'career' };
    else if (grp && grp.n >= SAT_MIN_N) sat[c] = { ...judge(grp), scope: 'group' };
    else sat[c] = { n: own ? Math.floor(own.n) : 0 };
  }
}

const cols = ['onet_soc', 'job_zone', 'zone_note', 'education', 'experience', 'training', 'wage_p10', 'wage_median', 'wage_p90', 'wage_year', 'wage_hourly', 'outlook_pct', 'outlook_period', 'openings', 'values', 'wage_topcoded', 'satisfaction_band', 'satisfaction_scope', 'satisfaction_pct', 'satisfaction_n', 'satisfaction_years'];
const q = (v) => (/[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));
const out = [cols.join(',')];
let noZone = 0; let noValues = 0;
for (const c of [...codes].sort()) {
  const z = zoneOf(c); if (!z) noZone++;
  const v = topValues(c); if (!v) noValues++;
  const row = { onet_soc: c, job_zone: z || '', zone_note: z ? ZONE_NOTE[z] : '', values: v };
  const p = pay[soc7(c)] || (!oewsFile ? pay[epGroup(soc7(c))] : null);
  if (p) Object.assign(row, { wage_p10: p.p10 ?? '', wage_median: p.median, wage_p90: p.p90 ?? '', wage_year: payYear, wage_hourly: p.hourly ? 'y' : '', wage_topcoded: p.topcoded ? 'y' : '' });
  const pr = prep[soc7(c)] || prep[epGroup(soc7(c))] || prep[EP_AGGREGATE[soc7(c)]?.[0]];
  if (pr) Object.assign(row, pr);
  const o = outlook[soc7(c)] || outlook[epGroup(soc7(c))] || outlook[EP_AGGREGATE[soc7(c)]?.[0]];
  if (o) Object.assign(row, { outlook_pct: o.pct, outlook_period: outlookPeriod, openings: o.openings });
  const st = sat[c];
  if (st && st.band) Object.assign(row, { satisfaction_band: st.band, satisfaction_scope: st.scope, satisfaction_pct: st.pct, satisfaction_n: st.n, satisfaction_years: satYears });
  out.push(cols.map((k) => q(row[k] ?? '')).join(','));
}
fs.writeFileSync(path.join(root, 'catalog', 'career-data.csv'), `${out.join('\n')}\n`);
const count = (o) => [...codes].filter((c) => o(c)).length;
console.log(`career-data.csv: ${codes.size} careers; Job Zones O*NET ${jz.release} (${noZone} without), Work Values O*NET ${wv.release} (${noValues} without); pay ${oewsFile ? `OEWS May ${payYear}` : payYear ? `median only, OEWS May ${payYear} via the EP 2025-35 table` : 'not on branch'} (${count((c) => pay[soc7(c)])} with); outlook ${outlookPeriod || 'not on branch'} (${count((c) => outlook[soc7(c)])} with); satisfaction ${fs.existsSync(gssFile) ? `GSS ${satYears}, all workers ${Math.round((sat._overall || 0) * 100)}% very satisfied` : 'not on branch'} (${count((c) => sat[c] && sat[c].band)} with a band).`);

// O*NET importance of every Skill and Knowledge element, 0-100 as O*NET OnLine shows it: (IM - 1) / 4 x 100.
const imp = [['onet_soc', 'domain', 'element', 'importance'].join(',')];
const impFiles = [['skill', 'Essential Skills.txt'], ['skill', 'Transferable Skills.txt'], ['skill', 'Skills.txt'], ['knowledge', 'Knowledge.txt']];
const seen = new Set(); let impRelease = '';
for (const [domain, name] of impFiles) {
  const f = find(name); if (!f) continue; impRelease = f.release;
  for (const r of tsv(f.file)) {
    if (r['Scale ID'] !== 'IM' || r['Recommend Suppress'] === 'Y') continue;
    const k = `${r['O*NET-SOC Code']}|${domain}|${r['Element Name']}`; if (seen.has(k)) continue; seen.add(k);
    imp.push([r['O*NET-SOC Code'], domain, q(r['Element Name']), Math.round((Math.round(Number(r['Data Value']) * 100) - 100) / 4)].join(','));
  }
}
if (imp.length > 1) {
  const body = imp.slice(1).sort();
  fs.mkdirSync(path.join(root, 'catalog', 'career-profiles'), { recursive: true });
  fs.writeFileSync(path.join(root, 'catalog', 'career-profiles', 'onet-importance.csv'), `${[imp[0], ...body].join('\n')}\n`);
  console.log(`onet-importance.csv: ${body.length} ratings for ${new Set(body.map((l) => l.split(',')[0])).size} occupations, O*NET ${impRelease}.`);
}
