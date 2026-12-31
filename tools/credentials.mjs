#!/usr/bin/env node
// The open credentials list: one record for every credential, with an ID that never changes.
//
//   npm run credentials             what the list holds, wordings with no ID yet, and possible duplicates
//   npm run credentials -- --add    gives an ID to every wording that has none, at the end of the registry
//   npm run credentials -- --json   the published list, as built
//
// The ladder files stay the only source for which rung a credential sits on: ladder.yaml
// `credential_crosswalk` and each rung's front matter `credentials`. This tool joins them to
// catalog/credentials.csv, a registry that holds only what the ladders cannot: a permanent ID, one
// name, the kind, and whether the credential is still offered. docs/CREDENTIALS.md has the format.
//
// How a listing finds its record: its wording is reduced to a key (credentialKey) and looked up among
// each record's name, also_known_as and listed_as. A listed_as entry may be tied to one ladder
// ("ABRSM Grade 8 @piano") or one rung ("... @japanese/20"); the narrowest match wins. Records of
// other institutions never match, so one school's "Wilderness First Aid" is not another's. When unsure,
// two records stay apart: they can be merged later with replaced_by, but an ID is never given twice.

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';
import matter from 'gray-matter';
import { collectListings, normUrl } from './calibration.mjs';
import { parseCsv, loadInstitutions, matcher, issuerKey } from './institutions.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const SITE = 'https://firstrungs.org';
export const REGISTRY = 'catalog/credentials.csv';
export const CONFIRMATIONS = 'catalog/credential-confirmations.csv';
export const COLUMNS = ['id', 'name', 'kind', 'issuer', 'institution_ids', 'url', 'status', 'replaced_by', 'also_known_as', 'listed_as', 'note'];
export const CONFIRMATION_COLUMNS = ['credential_id', 'ladder', 'rung', 'confirmed_by', 'role', 'date', 'evidence_url'];
export const KINDS = ['merit badge', 'AP exam', 'exam', 'certificate', 'license', 'degree', 'apprenticeship', 'award', 'course', 'other'];
export const STATUSES = ['listed', 'withdrawn'];
const ID = /^[a-z0-9]+(-[a-z0-9]+)*$/;

// ---------- wordings ----------
// Words in brackets that say how a rung uses a credential ("cooking requirements only"), not which one it is.
const QUALIFIER = /\b(only|option|options|parts?|part of|about|working toward|toward|partial|partly|covers?|covering|meets|readiness|requirements?|proposal|related|not equivalent|passing score|score of|strand|eagle-required|one example|for example|example|examples|knowledge of|its|where|if|or equivalent|optional|test lab|whole|finished|in progress|started|begun|any|also|see|most|many|some|when|after|before|at this|at the)\b/i;
const isAcronym = (p) => /^[A-Z][A-Za-z0-9&.+/-]{1,9}$/.test(p) && /[A-Z].*[A-Z]/.test(p);
const BRACKETS = /\s*\(([^()]*(?:\([^()]*\)[^()]*)*)\)/g;

// The credential's own name, without how a ladder uses it: "AP Biology exam (score of 4 or 5)" → "AP Biology".
export function credentialName(wording, { keepAcronyms = false } = {}) {
  let s = String(wording ?? '').normalize('NFC').replace(/[‘’]/g, "'").replace(/[–—]/g, '-')
    .replace(/,?\s*\(?(mapped )?by name( only)?\)?$/i, '').replace(/, by name\)/i, ')')
    .replace(/,?\s*about this rung( or above)?$/i, '')
    .replace(/,?\s*at the (level|rating|class|band|level and score|score) mapped to this rung/i, '')
    .replace(/,\s*(working toward( it)?|in progress|passed|completed|earned|finished)$/i, '').trim()
    .replace(/^merit badge:\s*(.+?)(\s*\(.*)?$/i, '$1 merit badge').replace(/,?\s*Scouts BSA/i, '')
    .replace(BRACKETS, (m, p) => ((!keepAcronyms && isAcronym(p)) || QUALIFIER.test(p) ? '' : m))
    .replace(/,?\s*(with an? )?(exam )?(score of|scores of|passing score|credit-granting score|a score of).*$/i, '')
    .replace(/,\s*(working toward.*|in progress|passed|completed|earned|finished)$/i, '');
  if (/^AP /.test(s)) s = s.replace(/\s*(portfolio exam|portfolio|exam)$/i, '').replace('Physics C, ', 'Physics C: ');
  return s.replace(/\s*\(\s*\)/g, '').replace(/\s+/g, ' ').trim();
}

export const credentialKey = (wording) => credentialName(wording).toLowerCase()
  .replace(/^(the|an?) /, '').replace(/[^a-z0-9+#&\u00c0-\u024f]+/g, ' ').trim();

export const slug = (s) => String(s).normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  .replace(/&/g, ' and ').replace(/\+/g, ' plus ').replace(/#/g, ' sharp ').replace(/['.]/g, '')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

// ---------- files ----------
const split = (s) => String(s || '').split('|').map((x) => x.trim()).filter(Boolean);
const readCsv = (root, file) => (fs.existsSync(path.join(root, file)) ? parseCsv(fs.readFileSync(path.join(root, file), 'utf8')) : []);

export function parseRegistry(text) {
  return parseCsv(text).map((r) => ({
    ...r, institution_ids: split(r.institution_ids), also_known_as: split(r.also_known_as), listed_as: split(r.listed_as),
  }));
}
export const loadRegistry = (root = ROOT) => (fs.existsSync(path.join(root, REGISTRY)) ? parseRegistry(fs.readFileSync(path.join(root, REGISTRY), 'utf8')) : []);

export const csvCell = (v) => { const s = String(v ?? ''); return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
export const csvLine = (cells) => cells.map(csvCell).join(',');
const registryLine = (r) => csvLine(COLUMNS.map((c) => (Array.isArray(r[c]) ? r[c].join('|') : r[c] ?? '')));

// Every ladder's name, size, status and rungs. A skill rung answers to its slug and to its order,
// because rung pages use one and ladder.yaml the other.
export function ladderIndex(root = ROOT) {
  const out = new Map();
  const dir = path.join(root, 'ladders');
  for (const d of fs.readdirSync(dir).sort()) {
    const file = path.join(dir, d, 'ladder.yaml');
    if (!fs.existsSync(file)) continue;
    const h = YAML.parse(fs.readFileSync(file, 'utf8'));
    const skill = h.size === 'skill';
    const rungs = new Map();
    const list = [];
    const rd = path.join(dir, d, 'rungs');
    for (const f of (fs.existsSync(rd) ? fs.readdirSync(rd) : []).filter((x) => x.endsWith('.md')).sort()) {
      const r = matter(fs.readFileSync(path.join(rd, f), 'utf8')).data || {};
      const rung = { rung: skill ? null : Number(r.rung), slug: skill ? String(r.slug) : null, order: skill ? Number(r.order) : Number(r.rung), name: String(r.title || '') };
      list.push(rung);
      if (skill) { rungs.set(rung.slug, rung); rungs.set(String(rung.order), rung); } else rungs.set(String(rung.rung), rung);
    }
    list.sort((a, b) => a.order - b.order);
    out.set(h.id || d, { id: h.id || d, name: h.name, size: skill ? 'skill' : 'field', kind: h.kind, status: h.status, rungs, list });
  }
  return out;
}

export function credentialListings(root = ROOT) {
  const match = matcher(loadInstitutions(root));
  return collectListings(path.join(root, 'ladders'))
    // A reference standard's levels are levels, and First Rungs' own skill ladders are not credentials.
    .filter((x) => x.source !== 'external' && x.issuer !== 'First Rungs')
    .map((x) => ({ ...x, institution_ids: match(x.issuer) }));
}

// ---------- matching ----------
const SCOPE = /^(.*\S)\s+@([a-z0-9-]+)(?:\/([a-z0-9-]+))?$/;
const parseAlias = (a) => { const m = a.match(SCOPE); return m ? { text: m[1], ladder: m[2], rung: m[3] ?? null } : { text: a, ladder: null, rung: null }; };
const ownersMatch = (a, b) => (!a.length && !b.length) || a.some((x) => b.includes(x));

export function resolver(registry, ladders) {
  const byKey = new Map();
  const add = (text, r, ladder = null, rung = null) => {
    const k = credentialKey(text);
    if (!byKey.has(k)) byKey.set(k, []);
    byKey.get(k).push({ r, ladder, rung });
  };
  for (const r of registry) {
    if (r.replaced_by) continue; // a merged record keeps its ID and page; its wordings move to the record that replaced it
    add(r.name, r);
    r.also_known_as.forEach((a) => add(a, r));
    r.listed_as.forEach((a) => { const p = parseAlias(a); add(p.text, r, p.ladder, p.rung); });
  }
  const rungKeys = (x) => { const g = ladders.get(x.ladder)?.rungs.get(String(x.rung)); return g ? [g.slug, String(g.order)] : [String(x.rung)]; };
  return (x) => {
    const c = (byKey.get(credentialKey(x.credential)) || []).filter((e) => !e.ladder || (e.ladder === x.ladder && (!e.rung || rungKeys(x).includes(e.rung))));
    const uniq = (l) => [...new Set(l.map((e) => e.r))];
    const narrow = c.filter((e) => e.rung);
    if (narrow.length) return uniq(narrow);
    const onLadder = c.filter((e) => e.ladder);
    if (onLadder.length) return uniq(onLadder);
    return uniq(c.filter((e) => ownersMatch(e.r.institution_ids, x.institution_ids)));
  };
}

// Every listing grouped by the credential it names; a wording with no ID yet stands on its own.
export function credentialGroups(root = ROOT) {
  const find = resolver(loadRegistry(root), ladderIndex(root));
  const groups = new Map();
  for (const x of credentialListings(root)) {
    const records = find(x);
    for (const k of records.length ? records.map((r) => r.id) : [`${credentialKey(x.credential)} [${issuerKey(x.issuer)}]`]) {
      if (!groups.has(k)) groups.set(k, []);
      groups.get(k).push(x);
    }
  }
  return [...groups.values()];
}

// ---------- the list ----------
export const rungPath = (ladder, rung) => `/ladders/${ladder.id}/${ladder.size === 'skill' ? rung.slug : rung.rung}/`;

export function buildCredentials(root = ROOT) {
  const registry = loadRegistry(root);
  const ladders = ladderIndex(root);
  const find = resolver(registry, ladders);
  const institutions = loadInstitutions(root);
  const confirmed = new Map(readCsv(root, CONFIRMATIONS).map((c) => [`${c.credential_id}|${c.ladder}|${c.rung}`, c]));
  const placements = new Map(registry.map((r) => [r.id, new Map()]));
  const unregistered = [];
  const problems = [];
  for (const x of credentialListings(root)) {
    const ladder = ladders.get(x.ladder);
    const rung = ladder?.rungs.get(String(x.rung));
    if (!rung) { problems.push(`${x.ladder} ${x.where}: "${x.credential}" is placed at rung ${x.rung}, which that ladder does not have`); continue; }
    const records = find(x);
    if (!records.length) { unregistered.push(x); continue; }
    for (const r of records) {
      const key = `${ladder.id}|${rung.slug ?? rung.rung}`;
      const own = placements.get(r.id);
const wording = x.credential === r.name ? null : x.credential;
      const seen = own.get(key);
      // ladder.yaml carries the note, so its entry leads when the rung page lists the credential too.
      if (seen) { if (!seen.note && x.note) { seen.note = x.note; seen.wording = wording; } continue; }
      const c = confirmed.get(`${r.id}|${key}`);
      own.set(key, {
        ladder_id: ladder.id, ladder_name: ladder.name, ladder_size: ladder.size, ladder_status: ladder.status,
        rung: rung.rung, rung_slug: rung.slug, rung_name: rung.name, rung_url: SITE + rungPath(ladder, rung),
        wording, note: x.note || null,
        state: c ? 'confirmed' : 'proposed', confirmed_by: c ? c.confirmed_by : null, confirmed_role: c ? c.role : null,
      });
    }
  }
  const order = (p) => `${p.ladder_name}|${String(ladders.get(p.ladder_id).rungs.get(String(p.rung_slug ?? p.rung)).order).padStart(3, '0')}`;
  const credentials = registry.map((r) => {
    const list = [...placements.get(r.id).values()].sort((a, b) => (order(a) < order(b) ? -1 : 1));
    return {
      id: r.id, name: r.name, also_known_as: r.also_known_as, issuer: r.issuer, institution_ids: r.institution_ids, kind: r.kind,
      url: r.url || null, page_url: `${SITE}/credentials/?id=${r.id}`, status: r.status, replaced_by: r.replaced_by || null,
      note: r.note || null, waiting_for_ladder: r.status === 'listed' && !list.length, placements: list,
    };
  }).sort((a, b) => a.name.localeCompare(b.name, 'en') || (a.id < b.id ? -1 : 1));
  const used = new Set(credentials.flatMap((c) => c.institution_ids));
  return {
    credentials, unregistered, problems, ladders,
    institutions: institutions.filter((i) => used.has(i.id)).map((i) => ({
      id: i.id, name: i.name, url: /^https:/.test(i.url) ? i.url : null, type: i.type && i.type !== '—' ? i.type : null, facts_checked: i.verified === 'yes',
      credentials: credentials.filter((c) => c.institution_ids.includes(i.id)).length,
    })).sort((a, b) => a.name.localeCompare(b.name, 'en')),
  };
}

export const LICENSE = 'CC BY 4.0';
export const NOTICE = 'Every placement is a proposal by First Rungs unless its state is "confirmed". Institutions have not reviewed or endorsed this list.';
export const credentialsJson = (list) => ({
  version: 1, license: LICENSE, source: `${SITE}/credentials/`, notice: NOTICE, count: list.length, credentials: list,
});
export const CSV_FIELDS = ['id', 'name', 'also_known_as', 'issuer', 'institution_ids', 'kind', 'url', 'page_url', 'status', 'replaced_by', 'note', 'waiting_for_ladder'];
export const CSV_PLACEMENT_FIELDS = ['ladder_id', 'ladder_name', 'ladder_size', 'ladder_status', 'rung', 'rung_slug', 'rung_name', 'rung_url', 'wording', 'note', 'state', 'confirmed_by', 'confirmed_role'];
// One row per placement; a credential with none gets one row with the placement columns empty.
export function credentialsCsv(list) {
  // Spreadsheets run a cell that starts with = + - or @ as a formula; none of our text should.
  const guard = (v) => (typeof v === 'string' && /^[=+\-@]/.test(v) ? `'${v}` : v);
  const cell = (v) => guard(Array.isArray(v) ? v.join('|') : v ?? '');
  const head = [...CSV_FIELDS, ...CSV_PLACEMENT_FIELDS.map((f) => (f === 'note' ? 'placement_note' : f))];
  const rows = list.flatMap((c) => (c.placements.length ? c.placements : [{}]).map((p) => csvLine([...CSV_FIELDS.map((f) => cell(c[f])), ...CSV_PLACEMENT_FIELDS.map((f) => cell(p[f]))])));
  return [csvLine(head), ...rows].join('\n') + '\n';
}

// ---------- checks (npm run check) ----------
// A wording with no ID yet is only a notice, so a new ladder is never held up by it.
export function credentialProblems(root = ROOT, { baseRef = null } = {}) {
  const errors = [];
  const file = path.join(root, REGISTRY);
  if (!fs.existsSync(file)) return { errors, unregistered: [] };
  const head = fs.readFileSync(file, 'utf8').split('\n')[0].trim();
  if (head !== COLUMNS.join(',')) return { errors: [`the columns must be ${COLUMNS.join(',')}`], unregistered: [] };
  const registry = loadRegistry(root);
  const byId = new Map();
  const insts = new Set(loadInstitutions(root).map((i) => i.id));
  for (const r of registry) {
    if (!ID.test(r.id)) errors.push(`"${r.id}" is not a valid ID (lowercase letters, numbers and hyphens)`);
    if (byId.has(r.id)) errors.push(`${r.id} is used twice; an ID is never reused`);
    byId.set(r.id, r);
    if (!r.name) errors.push(`${r.id} has no name`);
    if (!r.issuer) errors.push(`${r.id} has no issuer`);
    if (!KINDS.includes(r.kind)) errors.push(`${r.id}: kind "${r.kind}" is not one of ${KINDS.join(', ')}`);
    if (!STATUSES.includes(r.status)) errors.push(`${r.id}: status must be listed or withdrawn`);
    if (r.url && !/^https?:\/\/\S+$/.test(r.url)) errors.push(`${r.id}: url must be a web address`);
    for (const i of r.institution_ids) if (!insts.has(i)) errors.push(`${r.id}: institution "${i}" is not in catalog/institutions.csv`);
  }
  for (const r of registry) {
    if (!r.replaced_by) continue;
    const t = byId.get(r.replaced_by);
    if (!t) errors.push(`${r.id}: replaced_by "${r.replaced_by}" is not in the registry`);
    else if (t.replaced_by) errors.push(`${r.id}: replaced_by must name the current record, not ${t.id}, which was replaced too`);
    if (r.status !== 'withdrawn') errors.push(`${r.id}: a record with replaced_by must have status withdrawn`);
  }
  const built = buildCredentials(root);
  errors.push(...built.problems);
  const placed = new Set(built.credentials.flatMap((c) => c.placements.map((p) => `${c.id}|${p.ladder_id}|${p.rung_slug ?? p.rung}`)));
  for (const c of built.credentials) if (c.status === 'withdrawn' && c.placements.length) errors.push(`${c.id} is withdrawn but ${c.placements[0].ladder_id} still lists it`);
  for (const c of readCsv(root, CONFIRMATIONS)) {
    const k = `${c.credential_id}|${c.ladder}|${c.rung}`;
    if (!placed.has(k)) errors.push(`${CONFIRMATIONS}: ${k} is not a placement on the list`);
    if (!['issuer', 'maintainer'].includes(c.role)) errors.push(`${CONFIRMATIONS}: ${k} must say role issuer or maintainer`);
    if (!c.confirmed_by || !/^\d{4}-\d{2}-\d{2}$/.test(c.date) || !/^https:\/\/\S+$/.test(c.evidence_url)) errors.push(`${CONFIRMATIONS}: ${k} needs confirmed_by, a date and an evidence_url`);
  }
  if (baseRef) {
    let before = '';
    try { before = execFileSync('git', ['show', `${baseRef}:${REGISTRY}`], { cwd: root, encoding: 'utf8', maxBuffer: 1 << 26, stdio: ['ignore', 'pipe', 'ignore'] }); } catch { /* new in this change */ }
    if (before) for (const r of parseRegistry(before)) if (!byId.has(r.id)) errors.push(`${r.id} was removed; keep the record and set its status to withdrawn (and replaced_by if another record took over)`);
  }
  return { errors, unregistered: built.unregistered };
}

// ---------- giving out IDs ----------
export function guessKind(name, institutionIds = []) {
  const n = name;
  if (/ merit badge$/.test(n) && institutionIds.includes('scouting-america')) return 'merit badge';
  if (/^AP /.test(n) && institutionIds.includes('college-board')) return 'AP exam';
  if (/apprentice|journey(man|worker)/i.test(n) && !/licen[sc]e/i.test(n)) return 'apprenticeship';
  if (/\b(licen[sc](e|ed|ure)|permit)\b/i.test(n) && !/\b(exam|test|course|degree)\b/i.test(n)) return 'license';
  if (/\b(bachelor|master's|doctor of|ph\.?d|degree|MBA|MFA|MSc?|BSc?|(master|bachelor) of)\b/i.test(n)) return 'degree';
  if (/\b(award|medal|placing|finalist|olympiad|scholarship|competition|contest|tournament|event)\b/i.test(n)) return 'award';
  if (/\bcertif/i.test(n)) return 'certificate';
  if (/\b(exam|examination|test|grade \d)\b/i.test(n)) return 'exam';
  if (/\b(course|class|training|program|workshop)\b/i.test(n)) return 'course';
  return 'other';
}

export function newRecords(root = ROOT) {
  const { unregistered } = buildCredentials(root);
  const taken = new Set(loadRegistry(root).map((r) => r.id));
  const groups = [];
  for (const x of unregistered) {
    const k = credentialKey(x.credential);
    const g = groups.find((y) => y.key === k && ownersMatch(y.institution_ids, x.institution_ids));
    if (g) { g.institution_ids = [...new Set([...g.institution_ids, ...x.institution_ids])]; continue; }
    groups.push({ key: k, x, institution_ids: x.institution_ids });
  }
  return groups.map(({ x, institution_ids }) => {
    let name = credentialName(x.credential, { keepAcronyms: true });
    const kind = guessKind(name, institution_ids);
    if (kind === 'AP exam') name += ' exam';
    const owner = institution_ids.length === 1 && kind !== 'degree' && !slug(name).startsWith(institution_ids[0]) ? `${institution_ids[0]}-` : '';
    let base = owner + slug(name);
    if (base.length > 90) base = base.slice(0, 91).replace(/-[^-]*$/, '').replace(/(-(or|and|of|a|an|the|with|for|at|in|from|to|by|on))+$/, '');
    let id = base;
    for (let i = 2; taken.has(id); i += 1) id = `${base}-${i}`;
    taken.add(id);
    return { id, name, kind, issuer: x.issuer || '', institution_ids, url: x.url || '', status: 'listed', replaced_by: '', also_known_as: [], listed_as: [], note: '' };
  });
}

// Records that may be one credential: same institution and nearly the same words. For a person to judge.
export function nearMatches(registry, only = null) {
  const skip = new Set('the a an of and or in for to with from by at on exam certification certificate certified course completion program training level'.split(' '));
  const words = (n) => new Set(n.toLowerCase().replace(/[^a-z0-9+&]+/g, ' ').split(' ').filter((w) => w && !skip.has(w)));
  const rows = registry.filter((r) => !r.replaced_by).map((r) => ({ r, w: words(r.name) }));
  const out = [];
  rows.forEach((a, i) => rows.slice(i + 1).forEach((b) => {
    if (only && !only.has(a.r.id) && !only.has(b.r.id)) return;
    if (!ownersMatch(a.r.institution_ids, b.r.institution_ids)) return;
    const both = [...a.w].filter((w) => b.w.has(w)).length;
    const score = both / new Set([...a.w, ...b.w]).size;
    if (score >= 0.8 || (score >= 0.6 && normUrl(a.r.url) && normUrl(a.r.url) === normUrl(b.r.url))) out.push([a.r.id, b.r.id, score]);
  }));
  return out.sort((x, y) => y[2] - x[2]);
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  if (process.argv.includes('--json')) console.log(JSON.stringify(credentialsJson(buildCredentials().credentials), null, 2));
  else {
    let added = null;
    if (process.argv.includes('--add')) {
      const rows = newRecords();
      if (rows.length) fs.appendFileSync(path.join(ROOT, REGISTRY), rows.map(registryLine).join('\n') + '\n');
      added = new Set(rows.map((r) => r.id));
      console.log(`Added ${rows.length} record${rows.length === 1 ? '' : 's'} to ${REGISTRY}. Check each name, kind and issuer before you commit:`);
      rows.forEach((r) => console.log(`  ${r.id}  (${r.kind})  ${r.name}`));
    }
    const b = buildCredentials();
    const count = (f) => b.credentials.filter(f).length;
    console.log(`${b.credentials.length} credentials from ${b.institutions.length} institutions; ${count((c) => c.waiting_for_ladder)} waiting for a ladder; ${count((c) => c.status === 'withdrawn')} withdrawn.`);
    for (const k of KINDS) console.log(`  ${String(count((c) => c.kind === k)).padStart(5)}  ${k}`);
    if (b.unregistered.length) {
      console.log(`\n${b.unregistered.length} listings have no ID yet (npm run credentials -- --add):`);
      b.unregistered.forEach((x) => console.log(`  ${x.ladder} ${x.rung}: ${x.credential} [${x.issuer}]`));
    }
    const near = nearMatches(loadRegistry(), added);
    console.log(`\n${near.length} pairs may be one credential${added ? ' among the new records' : ''}${near.length ? ' (merge with replaced_by, or leave them apart if unsure)' : ''}:`);
    near.slice(0, added ? 100 : 20).forEach(([x, y]) => console.log(`  ${x}  =?  ${y}`));
  }
}
