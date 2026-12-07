// /compare/ data (site/compare.mjs): nothing invented. Every number in the JSON is traced back to the CSV
// cell it came from, every blank CSV cell stays blank, and every ladder fact matches the ladder's own files.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';
import matter from 'gray-matter';
import { compareData, LICENSE_RE, CRED_RUNGS, PREP } from '../site/compare.mjs';
import { careerProfiles } from '../site/careers.mjs';
import { parseCsv } from '../site/questionnaire.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const csv = (rel) => parseCsv(fs.readFileSync(path.join(ROOT, rel), 'utf8').replace(/\r/g, ''));
const catalog = Object.fromEntries(csv('catalog/catalog.csv').map((r) => [r.id, r]));

// The ladders as the build loads them: ladder.yaml, rung front matter, family from catalog.csv, the article flag.
const byId = {};
for (const id of fs.readdirSync(path.join(ROOT, 'ladders'))) {
  const f = path.join(ROOT, 'ladders', id, 'ladder.yaml');
  if (!fs.existsSync(f)) continue;
  const h = YAML.parse(fs.readFileSync(f, 'utf8'));
  const rdir = path.join(ROOT, 'ladders', id, 'rungs');
  const rungsData = h.size === 'field' && fs.existsSync(rdir) ? fs.readdirSync(rdir).filter((x) => x.endsWith('.md')).map((x) => matter(fs.readFileSync(path.join(rdir, x), 'utf8')).data).sort((a, b) => a.rung - b.rung) : [];
  byId[id] = { ...h, rungsData, family: catalog[id]?.family || '', article: fs.existsSync(path.join(ROOT, 'articles', `${id}.md`)) ? {} : null };
}
const careers = careerProfiles({ root: ROOT, byId })?.careers || [];
const D = compareData({ root: ROOT, byId, careers });
const facts = Object.fromEntries(csv('catalog/career-data.csv').map((r) => [r.onet_soc, r]));
const auto = Object.fromEntries(csv('catalog/automation-exposure.csv').map((r) => [r.onet_soc, r]));
const titles = Object.fromEntries(csv('catalog/onet-occupations.csv').map((r) => [r.onet_soc, r.title]));
const ep = Object.fromEntries(csv('data/bls/ep-occupational-projections-2025-35.csv').map((r) => [r.soc_code, r]));
const blank = (v) => v === undefined || String(v).trim() === '';

test('every field ladder is in the data, and nothing else', () => {
  const fields = Object.values(byId).filter((l) => l.size === 'field').map((l) => l.id).sort();
  assert.deepEqual(Object.keys(D.l).sort(), fields);
  assert.ok(Object.keys(D.c).length > 0, 'careers are in the data');
});

test('every pay, outlook and job-zone figure is the value in catalog/career-data.csv', () => {
  const pairs = [['w', 'wage_median', Number], ['wy', 'wage_year', String], ['g', 'outlook_pct', Number], ['gp', 'outlook_period', String], ['op', 'openings', Number], ['z', 'job_zone', Number]];
  for (const [soc, e] of Object.entries(D.o)) {
    const f = facts[soc] || {};
    for (const [k, col, as] of pairs) {
      const parent = { wy: 'w', gp: 'g' }[k]; // the year and period travel only with their figure
      if (blank(f[col]) || (parent && e[parent] === undefined)) assert.equal(e[k], undefined, `${soc} ${k}: no CSV value, so no data value`);
      else assert.equal(e[k], as(f[col]), `${soc} ${k} must equal career-data.csv ${col}`);
    }
    if (e.wh) assert.equal(f.wage_hourly, 'y');
    if (e.wn) { assert.equal(e.w, undefined); assert.equal(ep[soc.slice(0, 7)]?.median_annual_wage_2025, '', `${soc}: BLS prints no yearly median`); }
    if (e.z !== undefined) assert.equal(D.zn[e.z], f.zone_note, `${soc}: zone note`);
  }
});

test('every education, work experience and on-the-job training value is BLS wording copied from career-data.csv', () => {
  let n = 0;
  for (const [soc, e] of Object.entries(D.o)) {
    const f = facts[soc] || {};
    for (const [k, col] of PREP) {
      if (blank(f[col])) assert.equal(e[k], undefined, `${soc} ${k}`);
      else { assert.equal(e[k], f[col].trim(), `${soc} ${k}`); n++; }
    }
  }
  assert.ok(n > 0, 'the data carries the BLS entry columns');
});

test('the job-zone notes are copied from the CSV, one per zone', () => {
  for (const [z, note] of Object.entries(D.zn)) {
    const rows = Object.values(facts).filter((r) => r.job_zone === String(z));
    assert.ok(rows.length && rows.every((r) => r.zone_note === note), `zone ${z}`);
  }
});

test('every automation band is the value in catalog/automation-exposure.csv', () => {
  for (const [soc, e] of Object.entries(D.o)) {
    const a = auto[soc] || {};
    for (const [k, col] of [['a', 'overall_band'], ['ai', 'ai_band'], ['rb', 'robot_band']]) {
      if (blank(a[col]) || blank(a.overall_band)) assert.equal(e[k], undefined, `${soc} ${k}`);
      else assert.equal(e[k], a[col], `${soc} ${k}`);
    }
  }
});

test('every career title is O*NET\'s and every code a ladder or career points to has an entry', () => {
  for (const [soc, e] of Object.entries(D.o)) assert.equal(e.t, titles[soc] || auto[soc]?.title, soc);
  for (const [id, l] of Object.entries(D.l)) for (const s of [...(l.j || []), ...(l.s ? [l.s] : [])]) assert.ok(D.o[s], `${id}: ${s}`);
  for (const [slug, c] of Object.entries(D.c)) { assert.ok(D.o[c.s], `${slug}: ${c.s}`); assert.ok(D.l[c.l], `${slug}: ${c.l}`); }
  const slugs = new Set(careers.map((c) => c.slug));
  for (const e of Object.values(D.o)) if (e.p) assert.ok(slugs.has(e.p), e.p);
});

test('the years in the source note are the years in the data', () => {
  assert.deepEqual(D.wy, [...new Set(Object.values(D.o).map((e) => e.wy).filter(Boolean))].sort());
  assert.deepEqual(D.gp, [...new Set(Object.values(D.o).map((e) => e.gp).filter(Boolean))].sort());
});

test('every ladder fact matches the ladder\'s own files', () => {
  for (const [id, e] of Object.entries(D.l)) {
    const l = byId[id];
    assert.equal(e.n, l.name);
    assert.equal(e.r, l.rungsData.length || l.rungs.length, `${id}: rungs`);
    if (l.workforce_entry && l.rungsData.some((r) => r.rung === l.workforce_entry.rung)) assert.deepEqual(e.fj, [l.workforce_entry.rung, l.workforce_entry.roles]);
    else assert.equal(e.fj, undefined, `${id}: no first job is marked`);
    const cw = l.credential_crosswalk || [];
    const lic = cw.filter((c) => LICENSE_RE.test(c.credential));
    if (lic.length) assert.ok(lic.some((c) => c.credential === e.lic[0] && c.rung === e.lic[1]), `${id}: license`);
    else assert.equal(e.lic, undefined, `${id}: no license credential`);
    for (const n of CRED_RUNGS) {
      const at = cw.filter((c) => c.rung === n).map((c) => c.credential);
      assert.deepEqual(e[`c${n}`], at.length ? at : undefined, `${id}: credentials at ${n}`);
    }
    assert.equal(e.m, l.rungsData.find((r) => r.rung === 100)?.title, `${id}: rung 100`);
  }
});

test('the page script makes up no numbers of its own', () => {
  const js = fs.readFileSync(path.join(ROOT, 'site', 'public', 'js', 'compare.js'), 'utf8');
  // Only the column limit, the search's match ranks and the rungs named on the credential rows appear as numerals in the script.
  const nums = [...js.replace(/\/\/.*$/gm, '').matchAll(/(?<![\w.$-])\d+(?:\.\d+)?(?![\w])/g)].map((m) => Number(m[0]));
  for (const x of nums) assert.ok([0, 1, 2, 3, 4, 5, 70, 80, 100].includes(x), `unexpected number ${x} in compare.js`);
});

test('every row of the table reads its column: no row that is always empty', () => {
  const js = fs.readFileSync(path.join(ROOT, 'site', 'public', 'js', 'compare.js'), 'utf8');
  assert.ok(!/cell:\s*function\s*\(\s*\)/.test(js), 'a row whose cell ignores its column would show the same text in every column');
  for (const gone of ['Time to 100']) assert.ok(!js.includes(gone), `${gone}: no data in the repo for this row`);
  for (const row of ['Typical education to enter', 'Work experience needed', 'On-the-job training']) assert.ok(js.includes(`prepRow('${row}'`), `${row}: row in the table`);
});

test('career names in the search are single, singular job titles, with no O*NET catch-all rows', async () => {
  const { shortCareerName } = await import('../site/compare.mjs');
  assert.equal(shortCareerName('Administrative Law Judges, Adjudicators, and Hearing Officers'), 'Administrative Law Judge');
  assert.equal(shortCareerName('Medical Scientist, Except Epidemiologists'), 'Medical Scientist');
  assert.equal(shortCareerName('Electrician'), 'Electrician');
  assert.equal(shortCareerName('Agricultural Workers, All Other'), null);
  const names = Object.values(D.c).map((c) => c.n);
  for (const n of names) assert.doesNotMatch(n, /\ball other\b/i, n);
  for (const c of Object.values(D.c)) assert.doesNotMatch(titles[c.s] || '', /\ball other\b/i, c.s);
  const lower = names.map((n) => n.toLowerCase());
  assert.equal(new Set(lower).size, lower.length, 'no two careers share a name');
});

test('the careers index and every career page open the same compare page, ready for careers', () => {
  const src = fs.readFileSync(path.join(ROOT, 'site', 'careers.mjs'), 'utf8');
  assert.match(src, /<a class="btn" href="\/compare\/\?kind=careers">Compare careers side by side<\/a>/, '/careers/ links to /compare/ for careers');
  assert.match(src, /href="\/compare\/\?kind=careers&amp;c=\$\{c\.slug\}"/, 'each career page pre-fills its career');
  const js = fs.readFileSync(path.join(ROOT, 'site', 'public', 'js', 'compare.js'), 'utf8');
  assert.match(js, /get\('kind'\) === 'careers'/, 'the compare page reads kind=careers');
  assert.ok(!fs.existsSync(path.join(ROOT, 'site', 'compare-careers.mjs')), 'one compare page');
});
