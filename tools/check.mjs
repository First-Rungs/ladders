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
//   4 can-do IDs      pattern, unique, match ladder/rung/facet; stable vs BASE_REF (a renamed ladder passes with
//                     a full rescale-map.csv, a major bump and a permanent redirect in vercel.json)
//   5 wording         "Can ..." openers; no percentages, points, ages
//   6 ways to learn   (offline part) 3+ distinct kinds, https only.
//                     Whether links resolve is tools/linkcheck.mjs (nightly).
//   7 headings        Summary, What it looks like, Evidence, Not yet
//   8 reference       reference ladders have external_standard (one, or a list side by side),
//                     every mapped rung is listed, rung pages (optional) have a Summary
//                     and no can-dos
//   9 voice           the formal First Rungs voice (brand/VOICE.md): no "kid"/"kids",
//                     no borrowed idiom (missions, patrol, troop, expedition,
//                     adventure, quest, bold agency) and no hype words (powerful,
//                     amazing, game-changing, epic, awesome, super), in ladders and,
//                     from the command line, in site copy, docs, schemas and templates.
//                     Quoted text, code, URLs and the proper names in VOICE_ALLOW pass.
//  10 who masters     field ladders only; habits written as things a learner grows, with no
//                     fixed-gift words (gifted, innate, natural talent, born leader, born to,
//                     a gift for, prodigy, talent).
//                     A field ladder without the block fails (WHO_MASTERS_REQUIRED); the
//                     message points to its row in catalog/field-traits.csv. See docs/WHO-MASTERS.md.
//  11 first job       workforce_entry (optional) is on field ladders only, its rung is one of the
//                     ladder's rungs, and its roles and note pass the wording and voice checks.
//                     See docs/FIRST-JOB.md.
//  12 cut-off text    in ladder.yaml and rung front matter, no unquoted value is followed on its
//                     line by " #": YAML reads the rest of the line as a comment and drops it.
//                     Quote the value. The templates' hint style passes (two or more spaces,
//                     "#", then a space).
//  select            every <select> in site/ and api/ source is the design system's Select:
//                     class "f" inside <span class="select-box"> (/design-system/#c-select).

import { checkWays } from './ways-to-climb.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { credentialProblems } from './credentials.mjs';
import YAML from 'yaml';
import matter from 'gray-matter';
import Ajv2020 from 'ajv/dist/2020.js';
// Safety entries without a tier are read as Safety Gates (safe default); listed as a notice so they get tiered.
const UNTIERED = [];
import addFormats from 'ajv-formats';
import { peopleProblems } from './contributors.mjs';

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

// ---------- cut-off text (check 12) ----------
// YAML ends an unquoted (plain) value at " #" and reads the rest of the line as a comment, so
// "title: Fact Sheet #58" loses "#58" without an error. Uses the YAML lexer, so quoted values, block
// scalars, full-line comments and "#" with no space before it pass. The hints in templates/ also pass,
// so a copied template still works: two or more spaces, "#", then a space ("order: 1   # position").
// It also drops a line that starts with "#" under an unquoted value. Such a line set deeper than the value's
// key (or list dash) reads as the value's next line, so it is flagged; a real comment lines up with the key.
// Returns [{line, value, lost}]. firstLine is the file's line number of the first line of text.
export function cutOffValues(text, firstLine = 1) {
  const out = [];
  let line = firstLine;
  let plain = null; // the plain value just read, while still on its line
  let gap = '';
  let next = false; // the lexer marks an unquoted scalar with \x1f just before it
  let above = null; // the plain value that ended on an earlier line, with nothing but "#" lines since
  let start = 1; // line of text where the plain value starts
  const src = text.split('\n');
  for (const tok of new YAML.Lexer().lex(text)) {
    if (tok === '\x1f') { next = true; continue; }
    if (tok === '\x02' || tok === '\x18') continue; // other lexer marks, not source text
    if (next) { plain = !tok || tok.endsWith('\n') ? null : tok; gap = ''; next = false; above = null; start = line - firstLine + 1; } // a block scalar is empty or ends with its line break
    else if (/^[ \t]+$/.test(tok)) gap += tok;
    else {
      if (tok.startsWith('#') && plain !== null && !(gap.length >= 2 && /^#\s/.test(tok))) out.push({ line, value: plain, lost: tok.trimEnd() });
      else if (tok.startsWith('#') && above && src[line - firstLine].indexOf('#') > above.parent) out.push({ line, value: above.value, lost: tok.trimEnd() });
      if (plain !== null && /^\r?\n/.test(tok)) above = { value: plain, parent: parentColumn(src, start - 1) };
      else if (!tok.startsWith('#') && !/^[\r\n]/.test(tok)) above = null;
      plain = null;
    }
    line += tok.split('\n').length - 1;
  }
  return out;
}
// Column of the key or list dash that holds the unquoted value starting on src[i].
function parentColumn(src, i) {
  const [lead, dashes] = /^\s*((?:-\s+)*)/.exec(src[i]);
  if (/^[^\s[{].*?:\s+\S/.test(src[i].slice(lead.length))) return lead.length; // key and value on one line
  if (dashes) return lead.trimEnd().length - 1; // a list item
  for (let j = i - 1; j >= 0; j--) { // the value has a line of its own: its key is above
    if (!src[j].trim() || /^\s*#/.test(src[j])) continue;
    return Math.min(/^(\s*(?:-\s+(?=[^\s#]))*)/.exec(src[j])[1].length, lead.length - 1);
  }
  return lead.length - 1;
}
function cutOffProblems(file, text) {
  let yaml = text.replace(/^\uFEFF/, '');
  let firstLine = 1;
  if (file.endsWith('.md')) {
    const m = /^---[^\n]*\n([\s\S]*?)(?:\r?\n---|$)/.exec(yaml);
    if (!m) return [];
    yaml = m[1];
    firstLine = 2;
  }
  const short = (s) => (s.length > 60 ? `${s.slice(0, 57)}...` : s);
  return cutOffValues(yaml, firstLine).map((c) => ({
    file: `${file}:${c.line}`,
    check: 12,
    msg: `text is cut off at " #": YAML drops "${short(c.lost)}" after the unquoted value "${short(c.value)}"; put the whole value in quotes (a real comment goes on its own line, lined up with the key or list dash)`,
  }));
}

// community/*.yaml holds names and credits too.
export function checkCommunityYaml(repoRoot = process.cwd()) {
  return expand(repoRoot, 'community/*.yaml').flatMap((f) => cutOffProblems(f, fs.readFileSync(path.join(repoRoot, f), 'utf8')));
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
  const headerText = fs.readFileSync(headerPath, 'utf8');
  out.problems.push(...cutOffProblems(headerPath, headerText));
  try {
    out.header = YAML.parse(headerText);
  } catch (e) {
    out.problems.push({ file: headerPath, check: 1, msg: `ladder.yaml is not valid YAML: ${e.message.split('\n')[0]}` });
  }
  const rungsDir = path.join(dir, 'rungs');
  if (fs.existsSync(rungsDir)) {
    for (const f of fs.readdirSync(rungsDir).filter((f) => f.endsWith('.md')).sort()) {
      const file = path.join(rungsDir, f);
      const text = fs.readFileSync(file, 'utf8');
      out.problems.push(...cutOffProblems(file, text));
      try {
        const parsed = matter(text);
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
];

function wordingProblems(text) {
  return BANNED.filter((b) => b.re.test(text)).map((b) => b.why);
}

// ---------- who masters (check 10) ----------
// Traits are written as habits a learner grows by practice (readiness, not ages or gifts).
export const FIXED_TRAIT_BANNED = [
  { re: /\b(?:gifted|innate|inborn|in-born|god-given)\b/i, why: 'a fixed-gift word ("gifted", "innate", "inborn")' },
  { re: /\bnatural(?:ly)?[- ](?:talents?|abilit(?:y|ies)|gifts?|born|ear|eye|knack)\b|\bnaturals\b|\ba natural(?: (?:at|with|for)\b|[.,;:!?]|$)/i, why: 'a fixed-gift phrase ("natural talent", "a natural")' },
  { re: /\bborn (?:with|leaders?|to)\b|\bborn (?!under\b|after\b|in\b)[a-z]+ers?\b/i, why: 'a fixed-gift phrase ("born with", "born leader", "born to")' },
  { re: /\b(?:a|the) gift for\b|\bprodig(?:y|ies)\b/i, why: 'a fixed-gift phrase ("a gift for", "prodigy")' },
  { re: /\b(?:you|they|learners?) (?:either )?(?:have it|has it) or (?:you|they) (?:don't|do not)\b/i, why: 'a fixed-gift phrase ("have it or don\'t")' },
  { re: /\btalent(?:ed|s)?\b/i, why: '"talent" (name the habit and how it grows instead)' },
];
// true since every field ladder carries who_masters (6 Dec 2026): a field ladder without it fails.
export const WHO_MASTERS_REQUIRED = true;
let _ftRows;
// The field's row from catalog/field-traits.csv as {release, careers} (careers [] when the row has
// none, so authored), or undefined when the field has no row or the file is missing.
function fieldTraitsRow(id) {
  if (_ftRows === undefined) {
    const f = path.join(HERE, '..', 'catalog', 'field-traits.csv');
    _ftRows = new Map(fs.existsSync(f) ? fs.readFileSync(f, 'utf8').split(/\r?\n/).slice(1).filter(Boolean).map((l) => l.split(',')).map((c) => [c[0], { release: c[1], careers: c[3] ? c[3].split(';') : [] }]) : []);
  }
  return _ftRows.get(id);
}
export function missingWhoMastersMessage(id, isRef) {
  const row = fieldTraitsRow(id);
  const careers = row?.careers ?? [];
  const from = careers.length
    ? `fill it from the "${id}" row in catalog/field-traits.csv (basis: {method: onet-careers, onet_release: "${row.release}", careers: [${careers.join(', ')}]}) with habit names from catalog/work-styles.csv`
    : `catalog/field-traits.csv has no careers for "${id}", so write it from the field's own sources and rungs with basis: {method: authored}`;
  return `field ladder needs who_masters: add it after why_it_matters (copy the block from templates/${isRef ? 'reference' : 'field'}-ladder/ladder.yaml) and ${from}. See docs/WHO-MASTERS.md`;
}
let _wsIds;
function workStyleIds() {
  if (_wsIds !== undefined) return _wsIds;
  const f = path.join(HERE, '..', 'catalog', 'work-styles.csv');
  _wsIds = fs.existsSync(f) ? new Set(fs.readFileSync(f, 'utf8').split(/\r?\n/).slice(1).map((l) => l.split(',')[0]).filter(Boolean)) : null;
  return _wsIds;
}
export function fixedTraitProblems(text) {
  return FIXED_TRAIT_BANNED.filter((b) => b.re.test(String(text ?? ''))).map((b) => b.why);
}

// ---------- voice (check 9) ----------
// "child"/"children" are allowed (Jordan, 4 Dec 2026). The standard says "the learner";
// parent pages say "your child", "children and teens", "parents and caregivers".
export const VOICE_BANNED = [
  { re: /\bkid(?:s|'s|s'|dos?)?\b|\bkiddos?\b/i, why: '"kid"/"kids" (say "the learner", "your child", "children" or "young people")' },
  { re: /\bmissions?\b/i, why: 'borrowed idiom "mission"' },
  { re: /\bpatrol(?:s|led|ling|ler|lers)?\b/i, why: 'borrowed idiom "patrol"' },
  { re: /\btroops?\b/i, why: 'borrowed idiom "troop"' },
  { re: /\bexpeditions?\b/i, why: 'borrowed idiom "expedition"' },
  { re: /\badventures?\b/i, why: 'borrowed idiom "adventure"' },
  { re: /\bquests?\b/i, why: 'borrowed idiom "quest"' },
  { re: /\bbold agency\b/i, why: 'borrowed idiom "bold agency"' },
  { re: /\b(?:powerful|amazing|game-changing|epic|awesome)\b/i, why: 'a hype word' },
  { re: /\bsuper\b/, why: 'a hype word ("super")' },
  // The purpose (Jordan, 6 Dec 2026): young people start work already past the first rungs of the field they choose.
  // Never present sampling many fields, or the low rungs, as the goal. See brand/VOICE.md, "The purpose (ruled)".
  { re: /\bClimb the first rungs early\b/i, why: 'the retired tagline (say "Automation is taking out the first career rungs.")' },
  { re: /\bExplore every field\b/i, why: 'the retired descriptor (say "Explore fields with your child and be their first career mentor before finding the right expert to assist them toward mastery.")' },
  { re: /\b(?:explore|explores|exploring|try|trying|sample|sampling) (?:many|several|lots of|a lot of) fields\b/i, why: 'sampling many fields as the goal (the aim is to climb past the first rungs of one chosen field)' },
  { re: /\bexplore widely\b/i, why: 'sampling as the goal (say "choose a field early")' },
  { re: /\bExplore zone\b/, why: 'the retired zone name (rungs 0 to 50 are the Foundations zone)' },
  { re: /\btaste of (?:a|the|this|that) field\b/i, why: 'a skill ladder as a sample (say "one skill within a field")' },
  { re: /\bskill ladders? (?:is|are) (?:a )?(?:short )?tasters?\b/i, why: 'a skill ladder as a taster (say it counts toward a rung of a field ladder)' },
];
// Proper names and credential titles that contain a word above. Quote anything else.
export const VOICE_ALLOW = [
  /\bski patrol\w*/gi, /\bNational Ski Patrol\b/g, /\b(?:ski )?patrol director\b/gi, /\bSenior and Certified Patroller\b/g, /\bYoung Adult Patroller\b/g,
  /\b(?:senior )?patrol leader(?:, Scouts BSA)?/gi, /\bScouts BSA patrols\b/g, /\bTroop leadership positions\b/g,
  /\bAdventure Cycling Association\b/g, /\bSuper Intelligence\b/g, /\bPowerful Tools for Caregivers\b/g,
  /America's Test Kitchen Kids/g, /\bCrash Course Kids\b/g, /\bSafe Kids Worldwide\b/g, /\bSciShow Kids\b/g, /\bTate Kids\b/g,
  /\bArt for Kids Hub\b/g, /\bPBS KIDS\b/g, /\bKids Eat Right\b/g, /\bMachine Learning for Kids\b/g, /\bKids Workshops\b/g,
  /\bWoodshop for Kids\b/g, /\bMade for Kids\b/g, /\bPublic Speaking for Kids\b/g, /\bSwim Lessons for Kids\b/g, /\bKids sewing projects\b/g,
  /\bChinmaya Mission\b/g, /\bUS Kids Golf\b/g,
  /\bCivil Air Patrol\b/g, /\bcivil-air-patrol-service\b/g,
];
// kind: 'prose' (Markdown, YAML: quoted text passes) or 'code' (JS, JSON: string literals are copy, so quotes don't exempt).
// The founding supporter is named only in the README credit line, on /about (Supporters, and the founder's
// disclosure), in the same disclosure in GOVERNANCE.md, and as an entry in
// community/adopters.yaml (homepage adopters and backers row, /adopt/) and community/apps.yaml (/apps/); ruled 5, 6 and 22 Dec 2026.
// tests/check.test.mjs also checks that site/build.mjs names it only inside the /about page.
export const VOICE_FILE_ALLOW = {
  'README.md': [/^Founded and maintained by Jordan Clive\. Founding supporter: [^(.]+/g],
  'site/build.mjs': [/^<p>Founding supporter: [^<:]+<\/p>/g],
};
export function voiceProblems(text, { kind = 'prose', allow = [] } = {}) {
  let t = String(text ?? '')
    .replace(/https?:\/\/\S+/g, ' ')
    .replace(/\]\([^)]*\)/g, ']')
    .replace(/[\w.-]*\/[\w./-]*kids?[\w./-]*/gi, ' ');
  if (kind === 'prose') t = t.replace(/`[^`\n]*`/g, ' ').replace(/"[^"\n]*"|“[^”\n]*”/g, ' ');
  for (const re of [...allow, ...VOICE_ALLOW]) t = t.replace(re, ' ');
  return VOICE_BANNED.filter((b) => b.re.test(t)).map((b) => b.why);
}
// Copy outside ladders/ that speaks for First Rungs. brand/VOICE.md is exempt: it lists the words to avoid.
export const VOICE_FILES = {
  prose: ['README.md', 'CONTRIBUTING.md', 'GOVERNANCE.md', 'CODE_OF_CONDUCT.md', 'docs/*.md', 'docs/dossiers/*.md', 'articles/*.md', 'templates/**', 'ladders/README.md', 'ladders/*/CHANGELOG.md', 'clients/js/README.md'],
  code: ['site/build.mjs', 'site/careers.mjs', 'site/compare.mjs', 'site/design-system.mjs', 'site/questionnaire.mjs', 'api/_forms.js', 'site/public/js/*.js', 'schema/*.json', 'clients/js/*.mjs', 'api/adopt.js'],
};
function expand(repoRoot, pattern) {
  const parts = pattern.split('/');
  let dirs = [''];
  for (let i = 0; i < parts.length; i++) {
    const part = parts[i]; const last = i === parts.length - 1; const next = [];
    for (const d of dirs) {
      const abs = path.join(repoRoot, d);
      if (!fs.existsSync(abs) || !fs.statSync(abs).isDirectory()) continue;
      if (part === '**') {
        const walk = (rel) => fs.readdirSync(path.join(repoRoot, rel), { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(rel, e.name)) : [path.join(rel, e.name)]);
        next.push(...walk(d)); continue;
      }
      const re = new RegExp(`^${part.replace(/\./g, '\\.').replace(/\*/g, '[^/]*')}$`);
      for (const e of fs.readdirSync(abs, { withFileTypes: true })) if (re.test(e.name) && (last ? e.isFile() : e.isDirectory())) next.push(path.join(d, e.name));
    }
    dirs = next;
  }
  return dirs;
}
export function checkVoiceFiles(repoRoot = process.cwd(), files = VOICE_FILES) {
  const errs = [];
  for (const [kind, patterns] of Object.entries(files)) {
    for (const rel of [...new Set(patterns.flatMap((p) => expand(repoRoot, p)))].sort()) {
      const lines = fs.readFileSync(path.join(repoRoot, rel), 'utf8').split('\n');
      const key = rel.split(path.sep).join('/');
      // A changelog records what a ladder said before, so the retired zone name may appear in past entries.
      const allow = [...(VOICE_FILE_ALLOW[key] || []), ...(/(^|\/)CHANGELOG\.md$/.test(key) ? [/\bExplore zone\b/g] : [])];
      lines.forEach((ln, i) => { for (const w of voiceProblems(ln, { kind, allow })) errs.push({ file: `${rel}:${i + 1}`, check: 9, msg: `contains ${w}` }); });
    }
  }
  return errs;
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
    if (typeof h[key] === 'string') for (const w of voiceProblems(h[key])) add(headerFile, 9, `${key} contains ${w}`);
  }
  // who_masters (field ladders): habits that grow with practice, never fixed gifts. See docs/WHO-MASTERS.md.
  const wm = h.who_masters;
  if (!isSkill && !wm && WHO_MASTERS_REQUIRED) add(headerFile, 10, missingWhoMastersMessage(ladder.id, isRef));
  if (wm && typeof wm === 'object') {
    if (isSkill) add(headerFile, 10, 'who_masters belongs on field ladders only');
    const known = workStyleIds();
    for (const x of Array.isArray(wm.habits) ? wm.habits : []) {
      if (known && x?.work_style && !known.has(x.work_style)) add(headerFile, 10, `who_masters habit "${x.habit}": work_style ${x.work_style} is not in catalog/work-styles.csv`);
    }
    const texts = [['who_masters summary', wm.summary], ...(Array.isArray(wm.habits) ? wm.habits.flatMap((x, i) => [[`who_masters habit ${i + 1}`, x?.habit], [`who_masters habit ${i + 1} how_it_grows`, x?.how_it_grows]]) : [])];
    for (const [label, s] of texts) {
      if (typeof s !== 'string') continue;
      for (const w of wordingProblems(s)) add(headerFile, 5, `${label} contains ${w}`);
      for (const w of voiceProblems(s)) add(headerFile, 9, `${label} contains ${w}`);
      for (const w of fixedTraitProblems(s)) add(headerFile, 10, `${label} contains ${w}`);
    }
  }
  // 11 first job (field ladders, optional): where a typical entry-level hire stands. See docs/FIRST-JOB.md.
  const fj = h.workforce_entry;
  if (fj && typeof fj === 'object') {
    if (isSkill) add(headerFile, 11, 'workforce_entry belongs on field ladders only');
    else if (Number.isInteger(fj.rung) && Array.isArray(h.rungs) && !h.rungs.includes(fj.rung)) add(headerFile, 11, `workforce_entry rung ${fj.rung} is not in ladder.yaml rungs`);
    const texts = [...(Array.isArray(fj.roles) ? fj.roles.map((x, i) => [`workforce_entry role ${i + 1}`, x]) : []), ['workforce_entry basis note', fj.basis?.note]];
    for (const [label, s] of texts) {
      if (typeof s !== 'string') continue;
      for (const w of wordingProblems(s)) add(headerFile, 5, `${label} contains ${w}`);
      for (const w of voiceProblems(s)) add(headerFile, 9, `${label} contains ${w}`);
    }
  }
  // 9 voice in the rest of the header's own words (not the titles of outside works or credentials)
  for (const c of Array.isArray(h.credential_crosswalk) ? h.credential_crosswalk : []) {
    if (c && typeof c.note === 'string') for (const w of voiceProblems(c.note)) add(headerFile, 9, `credential_crosswalk note for "${c.credential}" contains ${w}`);
  }
  for (const s of Array.isArray(h.sources) ? h.sources : []) {
    if (s && typeof s.used_for === 'string') for (const w of voiceProblems(s.used_for)) add(headerFile, 9, `sources used_for of "${s.title}" contains ${w}`);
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
        if (typeof m?.note === 'string') for (const w of voiceProblems(m.note)) add(headerFile, 9, `${s.name}: note for "${m.external_level}" contains ${w}`);
      }
      if (typeof s?.note === 'string') for (const w of wordingProblems(s.note)) add(headerFile, 5, `${s?.name}: note contains ${w}`);
      if (typeof s?.note === 'string') for (const w of voiceProblems(s.note)) add(headerFile, 9, `${s?.name}: note contains ${w}`);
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
      for (const w of voiceProblems(c.text)) add(rf.file, 9, `${c.id}: can-do text contains ${w}`);
      if (typeof c.mentor_check === 'string') for (const w of voiceProblems(c.mentor_check)) add(rf.file, 9, `${c.id}: mentor_check contains ${w}`);
    }
    if (typeof d.title === 'string') for (const w of wordingProblems(d.title)) add(rf.file, 5, `title contains ${w}`);
    if (typeof d.title === 'string') for (const w of voiceProblems(d.title)) add(rf.file, 9, `title contains ${w}`);
    for (const s of Array.isArray(d.safety) ? d.safety : []) {
      if (s && s.tier === undefined) add(rf.file, 5, `safety entry for ${s.can_do} has no tier: add tier gate or note (ops/PACKET.md, Safety tiers)`);
      if (s && typeof s.why === 'string') for (const w of wordingProblems(s.why)) add(rf.file, 5, `safety note for ${s.can_do} contains ${w}`);
      if (s && typeof s.why === 'string') for (const w of voiceProblems(s.why)) add(rf.file, 9, `safety note for ${s.can_do} contains ${w}`);
    }
    const bodyNoLinks = rf.body.replace(/\]\([^)]*\)/g, ']').replace(/https?:\/\/\S+/g, '');
    for (const w of wordingProblems(bodyNoLinks)) add(rf.file, 5, `page text contains ${w}`);
    for (const w of voiceProblems(bodyNoLinks)) add(rf.file, 9, `page text contains ${w}`);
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

// A ladder renamed from oldId passes check 4 when a current ladder (1) has a rescale-map.csv whose old_id column
// covers every can-do ID oldId had on the base ref, (2) maps each to an ID it really has, (3) went up a major
// version, and (4) vercel.json permanently redirects /ladders/<oldId>/ to /ladders/<newId>/.
const canDoIds = (l) => new Set(l.rungFiles.flatMap((rf) => (Array.isArray(rf.data.can_dos) ? rf.data.can_dos : []).map((c) => c && c.id).filter(Boolean)));
function readRescaleMap(dir) {
  const f = path.join(dir, 'rescale-map.csv');
  if (!fs.existsSync(f)) return null;
  const split = (r) => [...r.matchAll(/(?:^|,)(?:"((?:[^"]|"")*)"|([^,]*))/g)].map((m) => (m[1] !== undefined ? m[1].replace(/""/g, '"') : m[2]));
  const [head, ...rows] = fs.readFileSync(f, 'utf8').trim().split(/\r?\n/);
  const cols = split(head).map((c) => c.trim());
  const oi = cols.indexOf('old_id'), ni = cols.indexOf('new_id');
  if (oi < 0 || ni < 0) return null;
  return new Map(rows.filter(Boolean).map(split).map((v) => [String(v[oi] || '').trim(), String(v[ni] || '').trim()]));
}
function renamedLadder(oldId, base, ladders, top) {
  // Candidates map at least one of the old ladder's exact IDs; prefer one that maps them all.
  const cands = ladders.map((l) => [l, readRescaleMap(l.dir)]).filter(([, m]) => m && [...base.ids].some((x) => m.has(x)));
  cands.sort(([, a], [, b]) => [...base.ids].filter((x) => b.has(x)).length - [...base.ids].filter((x) => a.has(x)).length);
  for (const [l, map] of cands.slice(0, 1)) {
    const problems = [];
    const missing = [...base.ids].filter((x) => !map.has(x));
    if (missing.length) problems.push(`ladder renamed to ${l.id}: ladders/${l.id}/rescale-map.csv does not map ${missing.join(', ')}`);
    const have = canDoIds(l);
    const dangling = [...base.ids].filter((x) => map.has(x) && !have.has(map.get(x)));
    if (dangling.length) problems.push(`ladder renamed to ${l.id}: rescale-map.csv maps ${dangling.map((x) => `${x} -> ${map.get(x)}`).join(', ')}, which ${l.id} does not have`);
    if (!(major(l.header?.version) !== null && major(base.header?.version) !== null && major(l.header.version) > major(base.header.version)))
      problems.push(`ladder renamed to ${l.id}: a rename moves every can-do ID, so the major version must go up (${base.header?.version ?? '?'} -> ${l.header?.version ?? '?'})`);
    let redirects = [];
    try { redirects = JSON.parse(fs.readFileSync(path.join(top, 'vercel.json'), 'utf8')).redirects || []; } catch { /* no vercel.json */ }
    const ok = redirects.some((r) => r && r.permanent === true && String(r.source || '').startsWith(`/ladders/${oldId}/`) && String(r.destination || '').startsWith(`/ladders/${l.id}/`));
    if (!ok) problems.push(`ladder renamed to ${l.id}: vercel.json needs a permanent redirect from /ladders/${oldId}/:path* to /ladders/${l.id}/:path*`);
    return { to: l.id, ok: problems.length === 0, problems };
  }
  return { to: null, ok: false, problems: [] };
}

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
    let cur = current.get(id);
    if (!cur) {
      // A renamed ladder: its old folder is gone, and a current ladder's rescale-map.csv maps every old ID.
      const renamed = renamedLadder(id, base, ladders, top);
      if (renamed.ok) continue;
      if (renamed.to) { for (const msg of renamed.problems) errs.push({ file: `${baseDir}/`, check: 4, msg }); continue; }
    }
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

// ---------- the one Select (design system #c-select) ----------
// Every <select> written by site and app source is the standard: class "f" (the field style) and inside
// <span class="select-box"> (appearance: none plus the chevron-down icon). A bare <select> shows the
// browser's own grey box and arrow. Returns ["file:line: message"].
export function selectProblems(text, label = 'source') {
  const out = [];
  for (const m of text.matchAll(/<select\b[^>]*>/g)) {
    const at = `${label}:${text.slice(0, m.index).split('\n').length}`;
    if (!/\bclass=(["'])(?:[^"']*\s)?f(?:\s[^"']*)?\1/.test(m[0])) out.push(`${at}: <select> without class "f"; use the Select in /design-system/#c-select`);
    if (!/<span\b[^>]*\bclass=(["'])(?:[^"']*\s)?select-box(?:\s[^"']*)?\1[^>]*>\s*$/.test(text.slice(Math.max(0, m.index - 160), m.index))) out.push(`${at}: <select> not inside <span class="select-box">; use the Select in /design-system/#c-select`);
  }
  return out;
}
export const SELECT_SOURCES = ['site', 'api'];
export function checkSelects(root) {
  const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
    ['node_modules', '.git', 'dist'].includes(e.name) ? [] : e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
  const errs = [];
  for (const dir of SELECT_SOURCES.map((d) => path.join(root, d)).filter((d) => fs.existsSync(d))) {
    for (const f of walk(dir).filter((f) => /\.(mjs|js|html)$/.test(f))) errs.push(...selectProblems(fs.readFileSync(f, 'utf8'), path.relative(root, f)));
  }
  return errs;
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
  // 9 voice in site copy, docs, schemas and templates (only when checking this repository's own ladders).
  if (process.argv.length <= 2) {
    const verrs = checkVoiceFiles(process.cwd());
    if (verrs.length) console.log(`First Rungs voice: site copy, docs, schemas and templates`);
    for (const e of verrs) console.log(`  x ${e.file} [check ${e.check}] ${e.msg}`);
    total += verrs.length;
  }
  // community/contributors.yaml: required fields, lengths, LinkedIn link format, consent flag, voice.
  if (process.argv.length <= 2) {
    const perrs = peopleProblems(process.cwd());
    const pf = path.join(process.cwd(), 'community', 'contributors.yaml');
    if (fs.existsSync(pf)) {
      for (const p of ((YAML.parse(fs.readFileSync(pf, 'utf8')) || {}).contributors || [])) {
        for (const k of ['headline', 'summary']) if (p && typeof p[k] === 'string') for (const w of voiceProblems(p[k])) perrs.push(`contributors (${p.name}): ${k} contains ${w}`);
      }
    }
    for (const m of perrs) console.log(`  x community/contributors.yaml [people] ${m}`);
    total += perrs.length;
  }
  // Ways to climb: real rungs, none with a Safety Gate or a parent note, drafts only, voice (docs/WAYS-TO-CLIMB.md).
  if (process.argv.length <= 2) {
    for (const m of checkWays(process.cwd(), (t) => voiceProblems(t, { kind: 'code' }))) { console.log(`  x ${m} [ways]`); total++; }
  }
  // Open credentials list: permanent IDs, real rungs and institutions (docs/CREDENTIALS.md). A wording with no ID yet is only a notice.
  if (process.argv.length <= 2) {
    const { errors, unregistered } = credentialProblems(process.cwd(), { baseRef });
    for (const m of errors) { console.log(`  x catalog/credentials.csv [credentials] ${m}`); total++; }
    if (unregistered.length) console.log(`Notice: ${unregistered.length} credential listing${unregistered.length === 1 ? '' : 's'} with no ID yet, so not on /credentials/. Run: npm run credentials -- --add\n  ${unregistered.slice(0, 10).map((x) => `${x.ladder} ${x.rung}: ${x.credential}`).join('\n  ')}${unregistered.length > 10 ? '\n  …' : ''}`);
  }
  // 12 cut-off text in community/*.yaml.
  if (process.argv.length <= 2) {
    for (const e of checkCommunityYaml(process.cwd())) { console.log(`  x ${e.file} [check ${e.check}] ${e.msg}`); total++; }
  }
  // The one Select: no bare <select> in site or app source.
  if (process.argv.length <= 2) {
    for (const m of checkSelects(process.cwd())) { console.log(`  x ${m} [select]`); total++; }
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
  if (!WHO_MASTERS_REQUIRED && process.argv.length <= 2 && fs.existsSync('ladders')) {
    const missing = listLadderDirs(path.resolve('ladders')).map(readLadder).filter((l) => l.header?.size === 'field' && !l.header?.who_masters).length;
    if (missing) console.log(`Notice: ${missing} field ladder${missing === 1 ? '' : 's'} without who_masters yet (docs/WHO-MASTERS.md).`);
  }
  if (UNTIERED.length) console.log(`Notice: ${UNTIERED.length} safety entr${UNTIERED.length === 1 ? 'y has' : 'ies have'} no tier and count as Safety Gates; add tier gate or note (ops/PACKET.md, Safety tiers):\n  ${UNTIERED.slice(0, 20).join('\n  ')}${UNTIERED.length > 20 ? '\n  …' : ''}`);
  if (process.argv.length <= 2 && fs.existsSync('ladders')) {
    const noJob = listLadderDirs(path.resolve('ladders')).map(readLadder).filter((l) => l.header?.size === 'field' && !l.header?.workforce_entry).length;
    if (noJob) console.log(`Notice: ${noJob} field ladder${noJob === 1 ? '' : 's'} without a first-job marker (workforce_entry) yet (docs/FIRST-JOB.md).`);
  }
  if (total) { console.log(`\n${total} problem${total === 1 ? '' : 's'} found.`); process.exit(1); }
  console.log('All checks passed.');
}
