// Six-score interest profile (RIASEC) for every field ladder in catalog/field-interests.csv, for the
// parent questionnaire's matching (docs/QUESTIONNAIRE.md).
//
//   node tools/field-riasec.mjs [data/onet/<release>]
//
// Reads the O*NET database text release saved unchanged under data/onet/<release>/ (the newest folder by
// default; the data/career-sources branch holds it) and writes two files:
//   catalog/career-interests.csv  each occupation's six Occupational Interest (OI) scores, 1 to 7, copied
//                                 unchanged from the release, for every occupation a field below uses
//   catalog/field-riasec.csv      each field: the mean of its occupations' scores, and where they came from
// A field's occupations are the O*NET-SOC codes catalog/catalog.csv lists for it plus the six careers in
// catalog/field-interests.csv (the same set tools/who-masters.mjs uses). A field with no O*NET code of its own
// in catalog.csv (languages, chess, most sports) has basis "listed-careers": its profile is derived from its
// listed careers only, and the note says so. Occupations with no interest scores in the release ("All Other"
// codes) are left out and named. No score is ever guessed: a field with no scored occupation fails the run.
//
// O*NET data: National Center for O*NET Development for USDOL/ETA, CC BY 4.0. First Rungs has modified the
// information by averaging occupations into fields. USDOL/ETA has not approved, endorsed or tested these modifications.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { INTEREST_KEYS, INTEREST_FILES, parseCsv, toCsv, readOnetTable, newestRelease } from './who-masters.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const KEYS = ['R', 'I', 'A', 'S', 'E', 'C'];
const round = (x) => Math.round(x * 100) / 100;

export function occupationScores(onetDir) {
  const file = INTEREST_FILES.map((n) => path.join(onetDir, n)).find((f) => fs.existsSync(f));
  if (!file) throw new Error(`No ${INTEREST_FILES.join(' or ')} in ${onetDir}. Save the O*NET release unchanged under data/onet/<release>/.`);
  const occ = new Map();
  for (const r of readOnetTable(file)) {
    if (r['Scale ID'] !== 'OI' || !INTEREST_KEYS[r['Element Name']]) continue;
    const code = r['O*NET-SOC Code'];
    if (!occ.has(code)) occ.set(code, {});
    occ.get(code)[INTEREST_KEYS[r['Element Name']]] = Number(r['Data Value']);
  }
  for (const [code, s] of occ) if (!KEYS.every((k) => Number.isFinite(s[k]))) occ.delete(code); // only complete profiles
  return occ;
}

export function fieldOccupations(root_ = root) {
  const cat = Object.fromEntries(parseCsv(fs.readFileSync(path.join(root_, 'catalog', 'catalog.csv'), 'utf8')).map((r) => [r.id, r]));
  return parseCsv(fs.readFileSync(path.join(root_, 'catalog', 'field-interests.csv'), 'utf8')).filter((r) => r.id).map((row) => {
    const own = ((cat[row.id] || {}).onet_codes || '').split(';').map((s) => s.trim()).filter(Boolean);
    const listed = String(row.careers || '').split(';').map((s) => s.trim()).filter(Boolean);
    return { id: row.id, own, listed, codes: [...new Set([...own, ...listed])] };
  });
}

export function run({ onetDir = newestRelease(), root_ = root, write = true } = {}) {
  if (!onetDir) throw new Error('No O*NET release under data/onet/. Check out data/onet/<release>/ from the data/career-sources branch.');
  const release = path.basename(onetDir);
  const occ = occupationScores(onetDir);
  const fields = fieldOccupations(root_);
  const used = new Set();
  const fieldRows = fields.map((f) => {
    const scored = f.codes.filter((c) => occ.has(c));
    if (!scored.length) throw new Error(`${f.id}: none of its occupations (${f.codes.join(', ')}) has interest scores in O*NET ${release}. Choose careers that do; never invent scores.`);
    scored.forEach((c) => used.add(c));
    const mean = Object.fromEntries(KEYS.map((k) => [k, round(scored.reduce((s, c) => s + occ.get(c)[k], 0) / scored.length)]));
    const left = f.codes.filter((c) => !occ.has(c));
    const basis = f.own.length ? 'onet-linked' : 'listed-careers';
    const notes = [];
    if (basis === 'listed-careers') notes.push('no O*NET occupation for the field itself; derived from its listed careers');
    if (left.length) notes.push(`left out, no interest scores in this release: ${left.join(' ')}`);
    return { id: f.id, ...mean, onet_release: release, basis, occupations: scored.join(';'), note: notes.join('; ') };
  }).sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  const careerRows = [...used].sort().map((c) => ({ onet_soc: c, ...occ.get(c), onet_release: release }));
  if (write) {
    fs.writeFileSync(path.join(root_, 'catalog', 'career-interests.csv'), toCsv(['onet_soc', ...KEYS, 'onet_release'], careerRows));
    fs.writeFileSync(path.join(root_, 'catalog', 'field-riasec.csv'), toCsv(['id', ...KEYS, 'onet_release', 'basis', 'occupations', 'note'], fieldRows));
  }
  return { release, fieldRows, careerRows };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const dir = process.argv[2] ? path.resolve(process.argv[2]) : newestRelease();
  const r = run({ onetDir: dir });
  console.log(`O*NET ${r.release}: ${r.fieldRows.length} fields, ${r.careerRows.length} occupations; ${r.fieldRows.filter((x) => x.basis === 'listed-careers').length} from listed careers only.`);
}
