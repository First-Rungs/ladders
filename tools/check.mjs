#!/usr/bin/env node
// First Rungs automatic checks (see CONTRIBUTING.md). Runs on every pull request.
//
//   npm run check                         checks ./ladders
//   node tools/check.mjs path/to/ladders  checks another folder of ladders
//   BASE_REF=origin/main npm run check    also checks that can-do IDs on the base
//                                         branch are unchanged unless the major
//                                         version went up
//
// Checks:
//   1 schema          ladder.yaml and every rung file match schema/*.json
//   2 rung coverage   field: 0, 100 and every multiple of 10, one file per rung;
//                     skill: 3-5 rungs, one file per rung
//   3 can-do set      3-6 can-dos, head, hands and heart each present
//   4 can-do IDs      pattern, unique, match ladder/rung/facet; stable vs BASE_REF
//   5 wording         "Can ..." openers; no percentages, points, ages, "children"
//   6 ways to learn   (offline part) 3+ distinct kinds, https only.
//                     Whether links resolve is tools/linkcheck.mjs (nightly).
//   7 headings        Summary, What it looks like, Evidence, Not yet
//   8 reference       reference ladders have external_standard (one, or a list side by side),
//                     every mapped rung is listed, rung pages (optional) have a Summary
//                     and no can-dos

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';
import matter from 'gray-matter';
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SCHEMA_DIR = path.join(HERE, '..', 'schema');
const REQUIRED_HEADINGS = ['Summary', 'What it looks like', 'Evidence', 'Not yet'];
const FACETS = ['head', 'hands', 'heart'];

let validators;
function getValidators() {
  if (validators) return validators;
  const ajv = new Ajv2020({ allErrors: true, strict: false });
  addFormats(ajv);
  const load = (f) => JSON.parse(fs.readFileSync(path.join(SCHEMA_DIR, f), 'utf8'));
  validators = { ladder: ajv.compile(load('ladder.schema.json')), rung: ajv.compile(load('rung.schema.json')) };
  return validators;
}

export const rungSegment = (n) => String(n).padStart(2, '0'); // 0 -> 00, 5 -> 05, 100 -> 100
export const fieldFileName = (n) => `${String(n).padStart(3, '0')}.md`;

function schemaErrors(validate, data) {
  if (validate(data)) return [];
  return validate.errors.filter((e) => e.keyword !== 'if').map((e) => {
    const where = e.instancePath || '(top level)';
    const extra = e.params?.additionalProperty ? ` "${e.params.additionalProperty}"` : '';
    return `${where} ${e.message}${extra}`;
  });
}

// ---------- reading ----------

function readLadder(dir) {
  const id = path.basename(dir);
  const out = { id, dir, header: null, rungFiles: [], problems: [] };
  const headerPath = path.join(dir, 'ladder.yaml');
  if (!fs.existsSync(headerPath)) {
    out.problems.push({ file: headerPath, check: 1, msg: 'missing ladder.yaml' });
    return out;
  }
  try {
    out.header = YAML.parse(fs.readFileSync(headerPath, 'utf8'));
  } catch (e) {
    out.problems.push({ file: headerPath, check: 1, msg: `ladder.yaml is not valid YAML: ${e.message.split('\n')[0]}` });
  }
  const rungsDir = path.join(dir, 'rungs');
  if (fs.existsSync(rungsDir)) {
    for (const f of fs.readdirSync(rungsDir).filter((f) => f.endsWith('.md')).sort()) {
      const file = path.join(rungsDir, f);
      try {
        const parsed = matter(fs.readFileSync(file, 'utf8'));
        out.rungFiles.push({ file, name: f, data: parsed.data, body: parsed.content });
      } catch (e) {
        out.problems.push({ file, check: 1, msg: `front matter is not valid YAML: ${e.message.split('\n')[0]}` });
      }
    }
  }
  return out;
}

export function listLadderDirs(root) {
  if (!fs.existsSync(root)) return [];
  return fs.readdirSync(root, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !d.name.startsWith('.') && !d.name.startsWith('_'))
    .map((d) => path.join(root, d.name))
    .sort();
}

// ---------- wording (check 5) ----------

const BANNED = [
  { re: /\d+\s*%/, why: 'a percentage ("%")' },
  { re: /\d+\s*points?\b/i, why: 'points ("N points")' },
  { re: /\bper\s?cent\b|\bpercentage\b/i, why: 'a percentage ("percent")' },
  { re: /year-old|years?\s+old/i, why: 'an age ("year-old" / "years old")' },
  { re: /\bage\s/i, why: 'an age ("age ")' },
  { re: /\bchild(ren)?\b/i, why: '"child"/"children" (say "kid"/"kids")' },
];

function wordingProblems(text) {
  return BANNED.filter((b) => b.re.test(text)).map((b) => b.why);
}

// ---------- the checks ----------

export function checkLadder(ladder, { rel = (p) => p } = {}) {
  const errs = [...ladder.problems.map((p) => ({ ...p, file: rel(p.file) }))];
  const add = (file, check, msg) => errs.push({ file: rel(file), check, msg });
  const h = ladder.header;
  const headerFile = path.join(ladder.dir, 'ladder.yaml');
  if (!h || typeof h !== 'object') return errs;
  const { ladder: vLadder, rung: vRung } = getValidators();

  // 1 schema
  for (const m of schemaErrors(vLadder, h)) add(headerFile, 1, `ladder.yaml: ${m}`);
  if (h.id !== ladder.id) add(headerFile, 1, `id "${h.id}" must match the folder name "${ladder.id}"`);
  for (const rf of ladder.rungFiles) {
    for (const m of schemaErrors(vRung, rf.data)) add(rf.file, 1, `front matter: ${m}`);
    if (rf.data.ladder !== ladder.id) add(rf.file, 1, `ladder "${rf.data.ladder}" must be "${ladder.id}"`);
  }

  const isRef = h.kind === 'reference';
  const isSkill = h.size === 'skill';

  // ladder-level wording
  for (const key of ['name', 'summary', 'why_it_matters', 'scope']) {
    if (typeof h[key] === 'string') for (const w of wordingProblems(h[key])) add(headerFile, 5, `${key} contains ${w}`);
  }

  // 8 reference ladders
  if (isRef) {
    // external_standard is one standard or (ruled 4 Dec 2026) a list of every major standard, side by side
    const stds = Array.isArray(h.external_standard) ? h.external_standard : (h.external_standard ? [h.external_standard] : []);
    if (stds.length === 0) add(headerFile, 8, 'reference ladder must have external_standard (name, publisher, url, level_mapping), or a list of them');
    const listed = new Set(Array.isArray(h.rungs) ? h.rungs : []);
    for (const s of stds) {
      for (const m of Array.isArray(s?.level_mapping) ? s.level_mapping : []) {
        if (!isSkill && Number.isInteger(m?.rung) && !listed.has(m.rung)) add(headerFile, 8, `${s.name}: "${m.external_level}" maps to rung ${m.rung}, which is not in ladder.yaml rungs`);
        if (typeof m?.note === 'string') for (const w of wordingProblems(m.note)) add(headerFile, 5, `${s.name}: note for "${m.external_level}" contains ${w}`);
      }
      if (typeof s?.note === 'string') for (const w of wordingProblems(s.note)) add(headerFile, 5, `${s?.name}: note contains ${w}`);
    }
    for (const rf of ladder.rungFiles) {
      if (!/^##\s+Summary\s*$/m.test(rf.body)) add(rf.file, 7, 'missing heading "## Summary" (reference rung pages need at least a summary)');
    }
    for (const rf of ladder.rungFiles) {
      if (Array.isArray(rf.data.can_dos) && rf.data.can_dos.length > 0) {
        add(rf.file, 8, `reference ladder rung has ${rf.data.can_dos.length} can-dos; reference ladders map an institution's standard and carry no authored can-dos`);
      }
    }
  } else if (h.external_standard) {
    add(headerFile, 8, 'external_standard is only for reference ladders (kind: reference)');
  }

  // 2 rung coverage + file mapping
  const byFile = new Map(ladder.rungFiles.map((rf) => [rf.name, rf]));
  const expected = new Map(); // file name -> descriptor
  if (Array.isArray(h.rungs)) {
    if (!isSkill) {
      const nums = h.rungs.filter((n) => Number.isInteger(n));
      for (const must of [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100]) {
        if (!nums.includes(must)) add(headerFile, 2, `field ladder rungs must include ${must} (0, 100 and every multiple of 10)`);
      }
      nums.forEach((n) => expected.set(fieldFileName(n), { rung: n }));
    } else {
      if (h.rungs.length < 3 || h.rungs.length > 5) add(headerFile, 2, `skill ladder must have 3-5 rungs, found ${h.rungs.length}`);
      h.rungs.forEach((r, i) => r && r.slug && expected.set(`${r.slug}.md`, { slug: r.slug, order: i + 1, name: r.name }));
    }
  }
  if (!isRef) {
    for (const [name] of expected) {
      if (!byFile.has(name)) add(path.join(ladder.dir, 'rungs', name), 2, `rung listed in ladder.yaml has no file rungs/${name}`);
    }
  }
  for (const rf of ladder.rungFiles) {
    const exp = expected.get(rf.name);
    if (!exp) { add(rf.file, 2, `rungs/${rf.name} is not listed in ladder.yaml rungs`); continue; }
    if (!isSkill && rf.data.rung !== exp.rung) add(rf.file, 2, `rung is ${rf.data.rung} but the file name says ${exp.rung}`);
    if (isSkill) {
      if (rf.data.slug !== exp.slug) add(rf.file, 2, `slug is "${rf.data.slug}" but the file name says "${exp.slug}"`);
      if (rf.data.order !== exp.order) add(rf.file, 2, `order is ${rf.data.order} but this is rung ${exp.order} in ladder.yaml`);
    }
  }

  // per-rung checks for authored ladders
  const seenIds = new Map();
  for (const rf of ladder.rungFiles) {
    const d = rf.data;
    const segment = isSkill ? (Number.isInteger(d.order) ? String(d.order) : null) : (Number.isInteger(d.rung) ? rungSegment(d.rung) : null);
    const cds = Array.isArray(d.can_dos) ? d.can_dos : [];

    if (!isRef) {
      // 3 can-do set
      if (cds.length < 3 || cds.length > 6) add(rf.file, 3, `rung has ${cds.length} can-dos; needs 3-6`);
      for (const f of FACETS) if (!cds.some((c) => c && c.facet === f)) add(rf.file, 3, `rung has no "${f}" can-do (head, hands and heart must each be present)`);

      // 4 IDs
      for (const c of cds) {
        if (!c || typeof c.id !== 'string') continue;
        const m = c.id.match(/^(.*)-(head|hands|heart)-([1-9][0-9]*)$/);
        const want = `${ladder.id}-${segment}-${c.facet}-`;
        if (!m || !c.id.startsWith(want) || !/^[1-9][0-9]*$/.test(c.id.slice(want.length))) {
          add(rf.file, 4, `${c.id}: ID must be "${want}<n>" (ladder-rung-facet-number, rung at least 2 digits)`);
        }
        if (seenIds.has(c.id)) add(rf.file, 4, `${c.id}: duplicate can-do ID (also in ${rel(seenIds.get(c.id))})`);
        else seenIds.set(c.id, rf.file);
      }

      // 6 (offline part) ways to learn
      const wtl = Array.isArray(d.ways_to_learn) ? d.ways_to_learn : [];
      const kinds = new Set(wtl.map((w) => w && w.kind).filter(Boolean));
      if (kinds.size < 3) add(rf.file, 6, `ways_to_learn has ${kinds.size} distinct kind(s) (${[...kinds].join(', ') || 'none'}); needs 3+ (book, video, course, program, tool, website, article)`);
      for (const w of wtl) if (w && typeof w.url === 'string' && !w.url.startsWith('https://')) add(rf.file, 6, `ways_to_learn link is not https: ${w.url}`);

      // 7 headings
      const headings = new Set([...rf.body.matchAll(/^##\s+(.+?)\s*#*\s*$/gm)].map((x) => x[1].trim().toLowerCase()));
      for (const hd of REQUIRED_HEADINGS) if (!headings.has(hd.toLowerCase())) add(rf.file, 7, `missing heading "## ${hd}"`);
    }

    // 5 wording (authored text only: not titles of outside books, credentials or URLs)
    for (const c of cds) {
      if (!c || typeof c.text !== 'string') continue;
      if (!/^Can\s/.test(c.text)) add(rf.file, 5, `${c.id}: can-do must start with "Can " (found "${c.text.slice(0, 30)}")`);
      for (const w of wordingProblems(c.text)) add(rf.file, 5, `${c.id}: can-do text contains ${w}`);
      if (typeof c.mentor_check === 'string') for (const w of wordingProblems(c.mentor_check)) add(rf.file, 5, `${c.id}: mentor_check contains ${w}`);
    }
    if (typeof d.title === 'string') for (const w of wordingProblems(d.title)) add(rf.file, 5, `title contains ${w}`);
    for (const s of Array.isArray(d.safety) ? d.safety : []) {
      if (s && typeof s.why === 'string') for (const w of wordingProblems(s.why)) add(rf.file, 5, `safety note for ${s.can_do} contains ${w}`);
    }
    const bodyNoLinks = rf.body.replace(/\]\([^)]*\)/g, ']').replace(/https?:\/\/\S+/g, '');
    for (const w of wordingProblems(bodyNoLinks)) add(rf.file, 5, `page text contains ${w}`);
  }

  return errs;
}

// ---------- check 4b: IDs stable against a base ref ----------

function git(args, cwd) {
  return execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
}

function readLadderAtRef(ref, repoRelDir, cwd) {
  let header;
  try { header = YAML.parse(git(['show', `${ref}:${repoRelDir}/ladder.yaml`], cwd)); } catch { return null; }
  const ids = new Set();
  let names = [];
  try { names = git(['ls-tree', '--name-only', `${ref}`, `${repoRelDir}/rungs/`], cwd).split('\n').filter((n) => n.endsWith('.md')); } catch { /* no rungs */ }
  for (const n of names) {
    try {
      const d = matter(git(['show', `${ref}:${n}`], cwd)).data;
      for (const c of Array.isArray(d.can_dos) ? d.can_dos : []) if (c && c.id) ids.add(c.id);
    } catch { /* unreadable on base: ignore */ }
  }
  return { header, ids };
}

const major = (v) => (typeof v === 'string' && /^\d+\./.test(v) ? parseInt(v, 10) : null);

export function checkAgainstBase(root, ladders, baseRef, cwd = process.cwd()) {
  const errs = [];
  const top = git(['rev-parse', '--show-toplevel'], cwd).trim();
  const rootRel = path.relative(top, path.resolve(cwd, root)).split(path.sep).join('/');
  let baseDirs = [];
  try {
    baseDirs = git(['ls-tree', '-d', '--name-only', baseRef, `${rootRel}/`], top).split('\n').filter(Boolean);
  } catch (e) {
    return [{ file: rootRel, check: 4, msg: `could not read base ref "${baseRef}": ${e.message.split('\n')[0]}` }];
  }
  const current = new Map(ladders.map((l) => [l.id, l]));
  for (const baseDir of baseDirs) {
    const id = path.posix.basename(baseDir);
    const base = readLadderAtRef(baseRef, baseDir, top);
    if (!base || base.ids.size === 0) continue;
    const cur = current.get(id);
    const curIds = new Set();
    for (const rf of cur ? cur.rungFiles : []) for (const c of Array.isArray(rf.data.can_dos) ? rf.data.can_dos : []) if (c && c.id) curIds.add(c.id);
    const bumped = cur && major(cur.header?.version) !== null && major(base.header?.version) !== null && major(cur.header.version) > major(base.header.version);
    if (bumped) continue;
    for (const oldId of base.ids) {
      if (!curIds.has(oldId)) {
        errs.push({ file: `${baseDir}/`, check: 4, msg: `${oldId}: can-do ID exists on ${baseRef} but is gone or renamed here; IDs are permanent unless the major version goes up (${base.header?.version ?? '?'} -> ${cur?.header?.version ?? 'ladder removed'})` });
      }
    }
  }
  return errs;
}

// ---------- runner ----------

export function runChecks(root, { baseRef = null, cwd = process.cwd() } = {}) {
  const absRoot = path.resolve(cwd, root);
  const rel = (p) => path.relative(cwd, p) || p;
  const ladders = listLadderDirs(absRoot).map(readLadder);
  const errors = ladders.flatMap((l) => checkLadder(l, { rel }));
  if (baseRef) errors.push(...checkAgainstBase(absRoot, ladders, baseRef, cwd));
  return { ladders: ladders.map((l) => l.id), errors };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const roots = process.argv.slice(2);
  if (roots.length === 0) roots.push('ladders');
  const baseRef = process.env.BASE_REF || null;
  let total = 0;
  for (const root of roots) {
    const { ladders, errors } = runChecks(root, { baseRef });
    console.log(`First Rungs checks: ${root} (${ladders.length} ladder${ladders.length === 1 ? '' : 's'}${baseRef ? `, IDs compared with ${baseRef}` : ''})`);
    for (const e of errors) console.log(`  x ${e.file} [check ${e.check}] ${e.msg}`);
    total += errors.length;
  }
  // Leftover merge-conflict markers anywhere in tracked text (ops/, docs/, ladders/, site/, tools/).
  const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
    ['node_modules', '.git', 'dist'].includes(e.name) ? [] : e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
  for (const dir of ['ops', 'docs', 'ladders', 'site', 'tools', 'catalog', 'brand']) {
    if (!fs.existsSync(dir)) continue;
    for (const f of walk(dir).filter((f) => /\.(md|ya?ml|csv|mjs|js|json)$/.test(f))) {
      if (/^(<{7} |>{7} )/m.test(fs.readFileSync(f, 'utf8'))) { console.log(`  x ${f} [markers] leftover merge-conflict markers`); total++; }
    }
  }
  if (total) { console.log(`\n${total} problem${total === 1 ? '' : 's'} found.`); process.exit(1); }
  console.log('All checks passed.');
}
