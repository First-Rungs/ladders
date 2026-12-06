// Who masters each field: aggregate O*NET Work Styles, Interests and Work Values over each field's careers.
//
//   node tools/who-masters.mjs [data/onet/<release>]
//
// Reads the O*NET database text release saved unchanged under data/onet/<release>/ (the newest folder by
// default) and writes two files:
//   catalog/career-traits.csv  one row per career in catalog/field-interests.csv or catalog/catalog.csv
//   catalog/field-traits.csv   one row per field ladder: the careers' scores averaged
// From 30.3 the interests file is "Career Interest Types.txt" and Work Values is no longer published; the script
// then reads Work Values.txt from the newest older release folder beside it (30.2) and names it in values_release.
// The ladder's own `who_masters` block (ladder.yaml) is written by people from field-traits.csv in First Rungs'
// own words. This script never writes ladder files. Method and credit: docs/WHO-MASTERS.md.
//
// O*NET data: National Center for O*NET Development for USDOL/ETA, CC BY 4.0. First Rungs has modified the
// information by averaging occupations into fields. USDOL/ETA has not approved, endorsed or tested these modifications.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export const INTEREST_KEYS = { Realistic: 'R', Investigative: 'I', Artistic: 'A', Social: 'S', Enterprising: 'E', Conventional: 'C' };
export const VALUE_NAMES = ['Achievement', 'Independence', 'Recognition', 'Relationships', 'Support', 'Working Conditions'];
const round = (x, d = 2) => Math.round(x * 10 ** d) / 10 ** d;

// ---------- reading ----------

export function parseCsv(text) {
  const rows = [];
  let row = [], cell = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; } else if (c === '"') q = false; else cell += c;
    } else if (c === '"') q = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(cell); rows.push(row); row = []; cell = ''; }
    else cell += c;
  }
  if (cell !== '' || row.length) { row.push(cell); rows.push(row); }
  const [head, ...body] = rows.filter((r) => r.length > 1 || r[0] !== '');
  return body.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i] ?? ''])));
}
const csvCell = (v) => (/[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));
export const toCsv = (cols, rows) => [cols.join(','), ...rows.map((r) => cols.map((c) => csvCell(r[c] ?? '')).join(','))].join('\n') + '\n';

// O*NET text files: tab-delimited with a header row.
export function readOnetTable(file) {
  const [head, ...lines] = fs.readFileSync(file, 'utf8').split(/\r?\n/).filter(Boolean);
  const cols = head.split('\t');
  return lines.map((l) => Object.fromEntries(l.split('\t').map((v, i) => [cols[i], v])));
}

const RELEASE_RE = /^\d+\.\d+$/;
export const compareReleases = (a, b) => a.split('.').map(Number).reduce((s, x, i) => s || x - b.split('.').map(Number)[i], 0);
const releases = (dir) => (fs.existsSync(dir) ? fs.readdirSync(dir, { withFileTypes: true }).filter((d) => d.isDirectory() && RELEASE_RE.test(d.name)).map((d) => d.name).sort(compareReleases) : []);

export function newestRelease(dir = path.join(root, 'data', 'onet')) {
  const rel = releases(dir);
  return rel.length ? path.join(dir, rel[rel.length - 1]) : null;
}

// File names moved between releases. 30.3 renamed "Interests" to "Career Interest Types" and dropped "Work Values";
// O*NET says to keep using the 30.2 Work Values file, so it is read from the newest older release saved beside this one.
export const INTEREST_FILES = ['Career Interest Types.txt', 'Interests.txt'];
export function onetFiles(onetDir) {
  const interests = INTEREST_FILES.map((n) => path.join(onetDir, n)).find((f) => fs.existsSync(f)) || null;
  let values = path.join(onetDir, 'Work Values.txt');
  let valuesRelease = path.basename(onetDir);
  if (!fs.existsSync(values)) {
    values = null; valuesRelease = '';
    const parent = path.dirname(onetDir); const here = path.basename(onetDir);
    for (const r of releases(parent).reverse()) {
      if (RELEASE_RE.test(here) && compareReleases(r, here) >= 0) continue;
      if (fs.existsSync(path.join(parent, r, 'Work Values.txt'))) { values = path.join(parent, r, 'Work Values.txt'); valuesRelease = r; break; }
    }
  }
  return { interests, values, valuesRelease };
}

// ---------- per career ----------

export function careerTraits(onetDir) {
  const careers = new Map();
  const get = (code) => {
    if (!careers.has(code)) careers.set(code, { onet_soc: code, title: '', styles: {}, distinct: {}, interests: {}, values: {} });
    return careers.get(code);
  };
  for (const r of readOnetTable(path.join(onetDir, 'Occupation Data.txt'))) get(r['O*NET-SOC Code']).title = r.Title;
  for (const r of readOnetTable(path.join(onetDir, 'Work Styles.txt'))) {
    const c = get(r['O*NET-SOC Code']); const v = Number(r['Data Value']);
    if (r['Scale ID'] === 'WI') c.styles[r['Element Name']] = { id: r['Element ID'], v };
    if (r['Scale ID'] === 'DR') c.distinct[r['Element Name']] = v;
  }
  const files = onetFiles(onetDir);
  for (const r of files.interests ? readOnetTable(files.interests) : []) {
    if (r['Scale ID'] === 'OI' && INTEREST_KEYS[r['Element Name']]) get(r['O*NET-SOC Code']).interests[INTEREST_KEYS[r['Element Name']]] = Number(r['Data Value']);
  }
  for (const r of files.values ? readOnetTable(files.values) : []) {
    if (r['Scale ID'] === 'EX' && VALUE_NAMES.includes(r['Element Name'])) get(r['O*NET-SOC Code']).values[r['Element Name']] = Number(r['Data Value']);
  }
  return careers;
}

// Most beneficial first; among equals, the more distinctive (a lower non-zero rank) first, then by name.
export function rankStyles(styles, distinct = {}) {
  const dr = (n) => (distinct[n] > 0 ? distinct[n] : 99);
  return Object.entries(styles).sort(([a, x], [b, y]) => y.v - x.v || dr(a) - dr(b) || a.localeCompare(b));
}
const hasData = (c) => c && Object.keys(c.styles).length > 0;

// ---------- per field ----------

export function fieldCareers(root_ = root) {
  const map = new Map();
  const add = (id, codes) => {
    if (!map.has(id)) map.set(id, []);
    for (const code of codes) if (code && !map.get(id).includes(code)) map.get(id).push(code);
  };
  const fi = path.join(root_, 'catalog', 'field-interests.csv');
  if (fs.existsSync(fi)) for (const r of parseCsv(fs.readFileSync(fi, 'utf8'))) add(r.id, r.careers.split(';'));
  for (const r of parseCsv(fs.readFileSync(path.join(root_, 'catalog', 'catalog.csv'), 'utf8'))) {
    if (r.size === 'field') add(r.id, (r.onet_codes || '').split(';').map((s) => s.trim()));
  }
  return map;
}

export function fieldTraits(codes, careers) {
  const used = codes.filter((c) => hasData(careers.get(c)));
  if (!used.length) return null;
  const mean = (pick) => {
    const sums = {};
    for (const code of used) for (const [k, v] of Object.entries(pick(careers.get(code)))) (sums[k] ||= []).push(v);
    return Object.fromEntries(Object.entries(sums).map(([k, vs]) => [k, vs.reduce((a, b) => a + b, 0) / vs.length]));
  };
  const styleMeans = mean((c) => Object.fromEntries(Object.entries(c.styles).map(([k, s]) => [k, s.v])));
  // How many careers list each style among their ten most distinctive: breaks ties toward what sets the field apart.
  const distinctCount = {};
  for (const code of used) for (const [k, v] of Object.entries(careers.get(code).distinct)) if (v > 0) distinctCount[k] = (distinctCount[k] || 0) + 1;
  const ids = {};
  for (const code of used) for (const [k, s] of Object.entries(careers.get(code).styles)) ids[k] = s.id;
  const styles = Object.entries(styleMeans)
    .sort(([a, x], [b, y]) => y - x || (distinctCount[b] || 0) - (distinctCount[a] || 0) || a.localeCompare(b))
    .map(([name, v]) => ({ name, id: ids[name], v: round(v), mean: v, distinctive: distinctCount[name] || 0 }));
  const interests = mean((c) => c.interests);
  const values = Object.entries(mean((c) => c.values)).sort(([, x], [, y]) => y - x).map(([name, v]) => ({ name, v: round(v) }));
  return { used, styles, interests, values };
}

// Each style's mean Work Style Impact over every occupation in the release with Work Styles data, each counted once.
export function styleBaseline(careers) {
  const base = {};
  for (const c of careers.values()) for (const [k, s] of Object.entries(c.styles)) (base[k] ||= []).push(s.v);
  return Object.fromEntries(Object.entries(base).map(([k, vs]) => [k, vs.reduce((a, b) => a + b, 0) / vs.length]));
}

// Styles the field rates above the all-occupation baseline: lift = unrounded field mean minus baseline, rounded once
// to two places; lifts that round to zero or below are left out; largest first (then by name), at most five.
export function distinctiveStyles(styles, baseline, n = 5) {
  return styles.map((s) => ({ ...s, exact: s.mean - (baseline[s.name] ?? 0) })).map((s) => ({ ...s, lift: round(s.exact) }))
    .filter((s) => s.lift > 0).sort((a, b) => b.exact - a.exact || a.name.localeCompare(b.name)).slice(0, n);
}

// ---------- writing ----------

export function run({ onetDir = newestRelease(), root_ = root, write = true } = {}) {
  if (!onetDir || !fs.existsSync(path.join(onetDir, 'Work Styles.txt'))) {
    throw new Error('O*NET text files not found. Save the release unchanged under data/onet/<release>/ (see docs/WHO-MASTERS.md).');
  }
  const release = path.basename(onetDir);
  const { interests: interestsFile, valuesRelease } = onetFiles(onetDir);
  if (!interestsFile) throw new Error(`No Career Interest Types.txt or Interests.txt in ${onetDir}.`);
  const careers = careerTraits(onetDir);
  // Interest scores run 1 to 7; a career or field with none is left blank, never written as zeros.
  const riasec = (m) => (Object.keys(m).length ? Object.values(INTEREST_KEYS).map((k) => `${k}:${round(m[k] ?? 0)}`).join(';') : '');
  const fields = fieldCareers(root_);
  // Baseline: each style's mean impact over every occupation in the release, so a field's distinctive styles stand out.
  const baseline = styleBaseline(careers);
  const wanted = new Set([...fields.values()].flat());
  const careerRows = [...wanted].sort().map((code) => {
    const c = careers.get(code);
    if (!hasData(c)) return { onet_soc: code, title: c?.title || '', onet_release: release, values_release: valuesRelease, styles: '', interests: '', values: '', note: 'no Work Styles data for this code in this release' };
    return {
      onet_soc: code, title: c.title, onet_release: release, values_release: valuesRelease,
      styles: rankStyles(c.styles, c.distinct).slice(0, 5).map(([n]) => n).join(';'),
      interests: riasec(c.interests),
      values: Object.entries(c.values).sort(([, x], [, y]) => y - x).slice(0, 3).map(([n]) => n).join(';'),
      note: '',
    };
  });
  const fieldRows = [...fields.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([id, codes]) => {
    const t = fieldTraits(codes, careers);
    if (!t) return { id, onet_release: release, distinctive: '', values_release: valuesRelease, careers: '', styles: '', interests: '', values: '', note: 'no O*NET career data: write who_masters with basis.method authored' };
    return {
      id, onet_release: release, values_release: valuesRelease, careers: t.used.join(';'),
      styles: t.styles.slice(0, 7).map((s) => `${s.id} ${s.name}:${s.v}`).join(';'),
      distinctive: distinctiveStyles(t.styles, baseline).map((s) => `${s.id} ${s.name}:+${s.lift}`).join(';'),
      interests: riasec(t.interests),
      values: t.values.slice(0, 3).map((v) => `${v.name}:${v.v}`).join(';'),
      note: t.used.length < codes.length ? `${codes.length - t.used.length} listed career(s) have no data in this release` : '',
    };
  });
  if (write) {
    fs.writeFileSync(path.join(root_, 'catalog', 'career-traits.csv'), toCsv(['onet_soc', 'title', 'onet_release', 'values_release', 'styles', 'interests', 'values', 'note'], careerRows));
    fs.writeFileSync(path.join(root_, 'catalog', 'field-traits.csv'), toCsv(['id', 'onet_release', 'values_release', 'careers', 'styles', 'distinctive', 'interests', 'values', 'note'], fieldRows));
  }
  return { release, careerRows, fieldRows };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const dir = process.argv[2] ? path.resolve(process.argv[2]) : newestRelease();
  const { release, careerRows, fieldRows } = run({ onetDir: dir });
  console.log(`O*NET ${release}: ${careerRows.length} careers, ${fieldRows.length} fields (${fieldRows.filter((r) => !r.careers).length} with no O*NET data) -> catalog/career-traits.csv, catalog/field-traits.csv`);
}
