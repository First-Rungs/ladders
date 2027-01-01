#!/usr/bin/env node
// The open credentials list: one record for every credential, with an ID that never changes.
//
//   npm run credentials             what the list holds, wordings with no ID yet, and possible duplicates
//   npm run credentials -- --add    gives an ID to every wording that has none, at the end of the registry.
//                                   If one looks like a credential that has an ID, it stops, adds nothing and asks.
//                                   Answer with --same new-id=existing-id or --new new-id (both can repeat)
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
import os from 'node:os';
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
// Credentials that left their last ladder on purpose, so npm run check can tell that from a broken match.
export const REMOVALS = 'catalog/credential-removals.csv';
export const REMOVAL_COLUMNS = ['credential_id', 'date', 'reason'];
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

// The registry as it is used: each record also belongs to the institutions its issuer names today, so adding an
// institution or an alias links its credentials by itself. A merged institution hands over to the one that replaced it.
export function linkedRegistry(root = ROOT) {
  const insts = loadInstitutions(root);
  const match = matcher(insts);
  const now = new Map(insts.map((i) => [i.id, i.replaced_by || i.id]));
  return loadRegistry(root).map((r) => ({ ...r, institution_ids: [...new Set([...r.institution_ids.map((i) => now.get(i) || i), ...match(r.issuer)])] }));
}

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
const sameOwner = (r, x) => ownersMatch(r.institution_ids, x.institution_ids) || (!!x.issuer && !!r.issuer && issuerKey(r.issuer) === issuerKey(x.issuer));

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
    return uniq(c.filter((e) => sameOwner(e.r, x)));
  };
}

// Every listing grouped by the credential it names; a wording with no ID yet stands on its own.
export function credentialGroups(root = ROOT) {
  const find = resolver(linkedRegistry(root), ladderIndex(root));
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
  const registry = linkedRegistry(root);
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
  return {
    credentials, unregistered, problems, ladders,
    institutions: institutions.map((i) => ({
      id: i.id, name: i.name, url: /^https:/.test(i.url) ? i.url : null, type: i.type && i.type !== '—' ? i.type : null, facts_checked: i.verified === 'yes', replaced_by: i.replaced_by || null,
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

// ---------- what changed since the base branch ----------
// What the ladders and the list said at a git ref, read with today's rules. null when the list was not there yet.
function atRef(root, ref) {
  const git = (...a) => execFileSync('git', a, { cwd: root, maxBuffer: 1 << 29, stdio: ['ignore', 'pipe', 'ignore'] });
  try { git('cat-file', '-e', `${ref}:${REGISTRY}`); } catch { return null; }
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'fr-base-'));
  try {
    execFileSync('tar', ['-x', '-C', dir], { input: git('archive', ref, 'catalog', 'ladders'), stdio: ['pipe', 'ignore', 'ignore'] });
    const find = resolver(linkedRegistry(dir), ladderIndex(dir));
    return {
      listings: credentialListings(dir).map((x) => ({ x, ids: find(x).map((r) => r.id) })),
      built: buildCredentials(dir),
      removals: new Set(readCsv(dir, REMOVALS).map((r) => Object.values(r).join('|'))),
    };
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
}

// Credentials that lost a rung without anyone saying so. broken: the ladder still lists it, word for word, but it no
// longer finds its record. reworded: its wording is gone from a place where a wording with no ID now stands. lost: it is on no ladder now.
export function lostSince(root, ref) {
  const base = atRef(root, ref);
  if (!base) return { broken: [], reworded: [], lost: [] };
  const now = buildCredentials(root);
  const byId = new Map(now.credentials.map((c) => [c.id, c]));
  const live = (id) => byId.get(byId.get(id)?.replaced_by || id);
  const text = (x) => `${x.ladder}|${x.credential}`;
  const spot = (ladders, x) => { const g = ladders.get(x.ladder)?.rungs.get(String(x.rung)); return `${x.ladder}|${g?.slug ?? g?.rung}`; };
  const unmatched = new Set(now.unregistered.map(text));
  const before = new Set(base.listings.map(({ x }) => text(x)));
  const fresh = now.unregistered.filter((x) => !before.has(text(x)));
  const pairs = (list) => [...new Map(list.map((e) => [`${e.id}|${text(e.x)}`, e])).values()];
  const broken = pairs(base.listings.flatMap(({ x, ids }) => (unmatched.has(text(x)) ? ids.map((id) => ({ id, x })) : [])));
  // Compared place by place (ladder.yaml and the rung page each list credentials), so a change to only one of them counts.
  const place = (ladders, x) => `${spot(ladders, x)}|${x.source}`;
  const still = new Set(credentialListings(root).map((x) => `${place(now.ladders, x)}|${x.credential}`));
  const reworded = pairs(base.listings.flatMap(({ x: old, ids }) => {
    const here = place(base.built.ladders, old);
    if (!ids.length || still.has(`${here}|${old.credential}`)) return [];
    return ids.map(live).filter((c) => c && c.status === 'listed').flatMap((c) => fresh.filter((x) => place(now.ladders, x) === here).map((x) => ({ id: c.id, x })));
  }));
  const meant = new Set(readCsv(root, REMOVALS).filter((r) => !base.removals.has(Object.values(r).join('|'))).map((r) => r.credential_id));
  const lost = base.built.credentials.filter((c) => c.placements.length && byId.get(c.id)?.waiting_for_ladder && !meant.has(c.id)).map((c) => ({ id: c.id, from: c.placements[0].ladder_id }));
  return { broken, reworded, lost };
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
  const instRows = loadInstitutions(root);
  const insts = new Map(instRows.map((i) => [i.id, i]));
  for (const i of instRows) {
    if (!i.replaced_by) continue;
    const t = insts.get(i.replaced_by);
    if (!t) errors.push(`catalog/institutions.csv: ${i.id}: replaced_by "${i.replaced_by}" is not in the file`);
    else if (t.replaced_by) errors.push(`catalog/institutions.csv: ${i.id}: replaced_by must name the current institution, not ${t.id}, which was replaced too`);
  }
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
  for (const r of readCsv(root, REMOVALS)) {
    if (!byId.has(r.credential_id)) errors.push(`${REMOVALS}: "${r.credential_id}" is not in the registry`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(r.date) || !r.reason) errors.push(`${REMOVALS}: ${r.credential_id} needs a date and a reason`);
  }
  if (baseRef) {
    const show = (f) => { try { return execFileSync('git', ['show', `${baseRef}:${f}`], { cwd: root, encoding: 'utf8', maxBuffer: 1 << 26, stdio: ['ignore', 'pipe', 'ignore'] }); } catch { return ''; /* new in this change */ } };
    for (const i of parseCsv(show('catalog/institutions.csv') || 'id\n')) if (!insts.has(i.id)) errors.push(`catalog/institutions.csv: ${i.id} was removed; keep the row, and set replaced_by if another institution took over`);
    const before = show(REGISTRY);
    const gone = lostSince(root, baseRef);
    for (const { id, x } of gone.broken) errors.push(`${id} lost ${x.ladder} ${x.rung}: the ladder still lists "${x.credential}" [${x.issuer}], but it no longer finds this record. If its institution changed, add that institution's ID to the record's institution_ids; if its name changed, add the wording to listed_as`);
    for (const { id, x } of gone.reworded) errors.push(`${id} was listed at ${x.ladder} ${x.rung}, where "${x.credential}" now stands with no ID. If it is the same credential in new words, run: npm run credentials -- --add, and answer --same <new-id>=${id}. If not, answer --new <new-id>`);
    const said = new Set([...gone.broken, ...gone.reworded].map((e) => e.id));
    for (const { id, from } of gone.lost) if (!said.has(id)) errors.push(`${id} is on no ladder now (it was on ${from}). If that is on purpose, add it to ${REMOVALS} with the date and the reason, or set its status to withdrawn`);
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
  // Each group keeps its listings, so a wording can be filed under an existing record instead.
  const groups = [];
  for (const x of unregistered) {
    const k = credentialKey(x.credential);
    const g = groups.find((y) => y.key === k && ownersMatch(y.institution_ids, x.institution_ids));
    if (g) { g.institution_ids = [...new Set([...g.institution_ids, ...x.institution_ids])]; g.listings.push(x); continue; }
    groups.push({ key: k, x, institution_ids: x.institution_ids, listings: [x] });
  }
  return groups.map(({ x, institution_ids, listings }) => {
    let name = credentialName(x.credential, { keepAcronyms: true });
    const kind = guessKind(name, institution_ids);
    if (kind === 'AP exam') name += ' exam';
    const owner = institution_ids.length === 1 && kind !== 'degree' && !slug(name).startsWith(institution_ids[0]) ? `${institution_ids[0]}-` : '';
    let base = owner + slug(name);
    if (base.length > 90) base = base.slice(0, 91).replace(/-[^-]*$/, '').replace(/(-(or|and|of|a|an|the|with|for|at|in|from|to|by|on))+$/, '');
    let id = base;
    for (let i = 2; taken.has(id); i += 1) id = `${base}-${i}`;
    taken.add(id);
    return { id, name, kind, issuer: x.issuer || '', institution_ids, url: x.url || '', status: 'listed', replaced_by: '', also_known_as: [], listed_as: [], note: '', listings };
  });
}

// Records that may be one credential: same institution and nearly the same words. For a person to judge.
const SKIP = new Set('the a an of and or in for to with from by at on exam certification certificate certified course completion program training level'.split(' '));
const words = (n) => new Set(n.toLowerCase().replace(/\badvanced placement\b/g, 'ap').replace(/[^a-z0-9+&]+/g, ' ').split(' ').filter((w) => w && !SKIP.has(w)));
const overlap = (a, b) => { const both = [...a].filter((w) => b.has(w)).length; return both / (a.size + b.size - both || 1); };
const sameUrl = (a, b) => !!normUrl(a) && normUrl(a) === normUrl(b);

export function nearMatches(registry, only = null) {
  const rows = registry.filter((r) => !r.replaced_by).map((r) => ({ r, w: words(r.name) }));
  const out = [];
  rows.forEach((a, i) => rows.slice(i + 1).forEach((b) => {
    if (only && !only.has(a.r.id) && !only.has(b.r.id)) return;
    if (!ownersMatch(a.r.institution_ids, b.r.institution_ids)) return;
    const score = overlap(a.w, b.w);
    if (score >= 0.8 || (score >= 0.6 && sameUrl(a.r.url, b.r.url))) out.push([a.r.id, b.r.id, score]);
  }));
  return out.sort((x, y) => y[2] - x[2]);
}

// Existing records that a new one may really be. Wider than nearMatches, because a second ID for one credential
// cannot be taken back: the same name at any institution, nearly the same words, a loose match to a record that is
// on no ladder (its wording may have just changed), or the record that held the same rung on the base branch.
export function closeRecords(row, credentials, reworded = []) {
  const w = words(row.name);
  const key = credentialKey(row.name);
  const mine = new Set(row.listings.map((x) => `${x.ladder}|${x.credential}`));
  const was = new Set(reworded.filter((e) => mine.has(`${e.x.ladder}|${e.x.credential}`)).map((e) => e.id));
  return credentials.filter((c) => {
    if (c.replaced_by) return false;
    if (was.has(c.id)) return true;
    const names = [c.name, ...c.also_known_as];
    if (names.some((n) => credentialKey(n) === key)) return true;
    if (row.institution_ids.length && c.institution_ids.length && !ownersMatch(row.institution_ids, c.institution_ids)) return false;
    const score = Math.max(...names.map((n) => overlap(w, words(n))));
    return score >= 0.8 || (score >= 0.6 && sameUrl(row.url, c.url)) || (c.waiting_for_ladder && (score >= 0.5 || (score > 0 && sameUrl(row.url, c.url))));
  }).map((c) => c.id);
}

// --add. Writes nothing while any new record may be an existing one and nobody has said which.
// same: { 'new-id': 'existing-id' } files its wordings under that record. fresh: ['new-id'] says it is its own credential.
export function addRecords(root = ROOT, { same = {}, fresh = [], baseRef = null } = {}) {
  const rows = newRecords(root);
  const { credentials } = buildCredentials(root);
  const reworded = baseRef ? lostSince(root, baseRef).reworded : [];
  const registry = loadRegistry(root);
  const ids = new Map(registry.map((r) => [r.id, r]));
  const errors = [];
  for (const id of [...Object.keys(same), ...fresh]) if (!rows.some((r) => r.id === id)) errors.push(`"${id}" is not one of the new IDs`);
  for (const id of Object.values(same)) if (!ids.has(id) || ids.get(id).replaced_by) errors.push(`"${id}" is not a current record`);
  const asked = rows.filter((r) => !same[r.id] && !fresh.includes(r.id)).map((r) => ({ row: r, close: closeRecords(r, credentials, reworded) })).filter((a) => a.close.length);
  if (asked.length || errors.length) return { added: [], filed: [], asked, errors };
  const filed = rows.filter((r) => same[r.id]);
  for (const r of filed) {
    const to = ids.get(same[r.id]);
    to.listed_as = [...new Set([...to.listed_as, ...r.listings.map((x) => `${credentialName(x.credential, { keepAcronyms: true })} @${x.ladder}`)])];
  }
  const added = rows.filter((r) => !same[r.id]);
  if (rows.length) fs.writeFileSync(path.join(root, REGISTRY), [COLUMNS.join(','), ...[...registry, ...added].map(registryLine)].join('\n') + '\n');
  return { added, filed, asked, errors };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  if (process.argv.includes('--json')) console.log(JSON.stringify(credentialsJson(buildCredentials().credentials), null, 2));
  else {
    let added = null;
    if (process.argv.includes('--add')) {
      const values = (flag) => process.argv.flatMap((a, i) => (a === flag ? String(process.argv[i + 1] || '').split(',') : []));
      const done = addRecords(ROOT, { same: Object.fromEntries(values('--same').map((v) => v.split('='))), fresh: values('--new'), baseRef: process.env.BASE_REF || 'origin/main' });
      if (done.errors.length || done.asked.length) {
        done.errors.forEach((e) => console.error(e));
        if (done.asked.length) console.error(`Nothing was added. ${done.asked.length} new wording${done.asked.length === 1 ? ' looks' : 's look'} like a credential that already has an ID:\n`);
        for (const { row, close } of done.asked) {
          console.error(`  "${row.name}" [${row.issuer}] on ${[...new Set(row.listings.map((x) => `${x.ladder} ${x.rung}`))].join(', ')}`);
          close.slice(0, 5).forEach((id) => console.error(`    the same credential?   --same ${row.id}=${id}`));
          console.error(`    a different one?       --new ${row.id}`);
        }
        console.error('\nRun it again with one answer for each: npm run credentials -- --add --same … --new …');
        process.exit(1);
      }
      const rows = done.added;
      done.filed.forEach((r) => console.log(`Filed "${r.name}" under its existing record`));
      added = new Set(rows.map((r) => r.id));
      console.log(`Added ${rows.length} record${rows.length === 1 ? '' : 's'} to ${REGISTRY}. Check each name, kind and issuer before you commit:`);
      rows.forEach((r) => console.log(`  ${r.id}  (${r.kind})  ${r.name}`));
    }
    const b = buildCredentials();
    const count = (f) => b.credentials.filter(f).length;
    console.log(`${b.credentials.length} credentials from ${b.institutions.filter((i) => i.credentials).length} institutions; ${count((c) => c.waiting_for_ladder)} waiting for a ladder; ${count((c) => c.status === 'withdrawn')} withdrawn.`);
    for (const k of KINDS) console.log(`  ${String(count((c) => c.kind === k)).padStart(5)}  ${k}`);
    if (b.unregistered.length) {
      console.log(`\n${b.unregistered.length} listings have no ID yet (npm run credentials -- --add):`);
      b.unregistered.forEach((x) => console.log(`  ${x.ladder} ${x.rung}: ${x.credential} [${x.issuer}]`));
    }
    const near = nearMatches(linkedRegistry(), added);
    console.log(`\n${near.length} pairs may be one credential${added ? ' among the new records' : ''}${near.length ? ' (merge with replaced_by, or leave them apart if unsure)' : ''}:`);
    near.slice(0, added ? 100 : 20).forEach(([x, y]) => console.log(`  ${x}  =?  ${y}`));
  }
}
