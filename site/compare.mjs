// /compare/: "What reaching 100 opens up", side by side, for two to four field ladders or careers.
// The build writes one compact JSON file (/compare/data.json) from data already in the repo, and
// site/public/js/compare.js draws the table in the browser. Nothing here is estimated: every figure is a
// value copied from catalog/career-data.csv or catalog/automation-exposure.csv, or a field of a ladder's
// own ladder.yaml and rung files. A missing value stays missing and the page says why. Apache-2.0.
import fs from 'node:fs';
import path from 'node:path';
import { parseCsv } from './questionnaire.mjs';
import { one, PERSON } from './careers.mjs';

// The name a career goes by in the compare search: one job title, singular, as the career pages use. O*NET
// titles that list several jobs keep the first ("Administrative Law Judges, Adjudicators, and Hearing
// Officers" to "Administrative Law Judge"); a list of kinds of one job keeps the kinds ("Child, Family, and
// School Social Workers" to "Child, Family, or School Social Worker"); qualifiers after the job stay
// ("Art, Drama, and Music Teachers, Postsecondary"). O*NET's catch-all rows ("..., All Other") are not one
// job and are left out: null.
export function shortCareerName(name) {
  if (/\ball other\b/i.test(name)) return null;
  const last = (t) => t.replace(/ of .*$/, '').split(/[ -]/).pop();
  // A part names a job when its last word is a person or a plural ("Umpires", "Mates"); "Postsecondary" and
  // "Metal and Plastic" are qualifiers.
  const isPerson = (t) => PERSON.test(last(t)) || one(last(t)) !== null;
  const single = (t) => { const ofAt = t.search(/ of /), headT = ofAt > -1 ? t.slice(0, ofAt) : t, rest = ofAt > -1 ? t.slice(ofAt) : ''; const w = headT.split(/[ -]/).pop(), o = one(w); return (o ? headT.slice(0, headT.length - w.length) + o : headT) + rest; };
  const helper = name.match(/^Helpers--([^,]+?)s?(,|$)/);
  if (helper) return `${helper[1].replace(/ie$/, 'y')} Helper`;
  const segs = name.replace(/,? (Except|Including)\b.*$/, '').trim().split(', ');
  const p = segs.findIndex(isPerson);
  if (p < 0) return segs.length === 1 ? single(segs[0]) : name;
  // Qualifiers after the last job named ("Postsecondary", "Metal and Plastic") stay.
  let q = segs.length; while (q > p + 1 && !isPerson(segs[q - 1])) q--;
  const quals = segs.slice(q);
  let job;
  if (p === 0) {
    const parts = segs[0].split(' and ');
    job = single(parts.length > 1 && isPerson(parts[0]) ? parts[0] : segs[0]);
    const of = segs[q - 1].match(/ of .*$/);
    if (q > 1 && of && !/ of /.test(job)) job += of[0];
  } else {
    const seg = segs[p].replace(/^(and|or) /, '');
    const parts = seg.split(' and ');
    const jobSeg = parts.length > 1 && parts.every(isPerson) ? parts.map(single).join(' or ') : single(seg);
    job = [...segs.slice(0, p), `or ${jobSeg}`].join(', ');
  }
  return [job, ...quals].join(', ');
}

// A credential counts as a license when its own name says so ("Journeyman electrician license").
export const LICENSE_RE = /\blicen[cs]e\b/i;
export const CRED_RUNGS = [70, 80, 100];
const MAX_JOBS = 4;
// Data keys for the three BLS entry rows and the career-data.csv columns they copy.
export const PREP = [['ed', 'education'], ['ex', 'experience'], ['tr', 'training']];

const num = (v) => { if (v === undefined || v === null || String(v).trim() === '') return null; const x = Number(v); return Number.isFinite(x) ? x : null; };

// The data the page needs, keyed for size: l = field ladders, c = careers, o = O*NET careers (facts by code).
export function compareData({ root, byId, careers = [] }) {
  const csv = (rel) => { const p = path.join(root, rel); return fs.existsSync(p) ? parseCsv(fs.readFileSync(p, 'utf8').replace(/\r/g, '')) : []; };
  const facts = Object.fromEntries(csv('catalog/career-data.csv').map((r) => [r.onet_soc, r]));
  const auto = Object.fromEntries(csv('catalog/automation-exposure.csv').map((r) => [r.onet_soc, r]));
  const titles = Object.fromEntries(csv('catalog/onet-occupations.csv').map((r) => [r.onet_soc, r.title]));
  const catalog = Object.fromEntries(csv('catalog/catalog.csv').map((r) => [r.id, r]));
  const cov = csv('catalog/coverage/soc-coverage.csv');
  // BLS Employment Projections: a blank median there means BLS publishes no yearly median for the job.
  const ep = Object.fromEntries(csv('data/bls/ep-occupational-projections-2025-35.csv').map((r) => [r.soc_code, r]));
  const careerBySoc = Object.fromEntries(careers.map((c) => [c.onet_soc, c]));

  const o = {}, zn = {};
  const addOcc = (soc) => {
    if (o[soc]) return soc;
    const f = facts[soc] || {}, a = auto[soc] || {};
    const e = { t: titles[soc] || a.title || soc };
    if (careerBySoc[soc]) e.p = careerBySoc[soc].slug;
    const w = num(f.wage_median);
    if (w !== null) { e.w = w; if (f.wage_year) e.wy = String(f.wage_year); if (f.wage_hourly === 'y') e.wh = 1; }
    else if (ep[soc.slice(0, 7)] && ep[soc.slice(0, 7)].median_annual_wage_2025 === '') e.wn = 1;
    const g = num(f.outlook_pct);
    if (g !== null) { e.g = g; if (f.outlook_period) e.gp = String(f.outlook_period); }
    const op = num(f.openings);
    if (op !== null) e.op = op;
    const z = num(f.job_zone);
    if (z !== null) { e.z = z; if (f.zone_note) zn[z] = f.zone_note; } // one note per job zone, kept once in zn
    // BLS Employment Projections' typical education, work experience and on-the-job training, in its own words.
    for (const [k, col] of PREP) if (String(f[col] ?? '').trim()) e[k] = String(f[col]).trim();
    if (a.overall_band) { e.a = a.overall_band; if (a.ai_band) e.ai = a.ai_band; if (a.robot_band) e.rb = a.robot_band; }
    o[soc] = e;
    return soc;
  };

  const l = {};
  for (const x of Object.values(byId).filter((y) => y.size === 'field').sort((p, q) => p.name.localeCompare(q.name))) {
    const rungs = (x.rungsData.length ? x.rungsData.map((r) => r.rung) : (x.rungs || [])).filter((n) => typeof n === 'number');
    const e = { n: x.name, f: x.family || '', r: rungs.length, st: x.status };
    const fj = x.workforce_entry && rungs.includes(x.workforce_entry.rung) ? x.workforce_entry : null;
    if (fj) e.fj = [fj.rung, fj.roles || []];
    const cw = x.credential_crosswalk || [];
    const lic = cw.filter((c) => LICENSE_RE.test(c.credential || '')).sort((p, q) => p.rung - q.rung)[0];
    if (lic) e.lic = [lic.credential, lic.rung];
    for (const n of CRED_RUNGS) { const at = cw.filter((c) => c.rung === n).map((c) => c.credential); if (at.length) e[`c${n}`] = at; }
    const top = x.rungsData.find((r) => r.rung === 100);
    if (top) e.m = top.title;
    if (x.article) e.art = 1;
    // Jobs it opens: careers the ladder directly prepares for (catalog/coverage/soc-coverage.csv, the same
    // grouping /careers/ uses), most yearly openings first; else the codes the catalog maps to the field.
    const direct = cov.filter((r) => r.fit === 'direct' && (r.live_ladders || '').split(';').find((id) => byId[id]?.size === 'field') === x.id).map((r) => r.key);
    const mapped = String(catalog[x.id]?.onet_codes || '').split(';').map((s) => s.trim()).filter(Boolean);
    const pool = [...new Set(direct.length ? direct : mapped)].filter((s) => titles[s] || facts[s]);
    const jobs = pool.sort((p, q) => (num(facts[q]?.openings) ?? -1) - (num(facts[p]?.openings) ?? -1)).slice(0, MAX_JOBS);
    jobs.forEach(addOcc);
    if (jobs.length) e.j = jobs;
    // The lead career, for the pay, outlook, education and automation rows: the first code the catalog maps
    // to the field, else the first job above.
    const lead = mapped.find((s) => titles[s] || facts[s]) || jobs[0];
    if (lead) { addOcc(lead); e.s = lead; }
    l[x.id] = e;
  }

  // Careers: the singular name each goes by (shortCareerName), O*NET's catch-all rows left out. Two careers
  // whose short names would match keep their full career-page names, so no two options read the same.
  const c = {};
  const picks = careers.filter((k) => byId[k.primary] && (titles[k.onet_soc] || facts[k.onet_soc]) && !/\ball other\b/i.test(`${k.name} ${titles[k.onet_soc] || ''}`));
  const shortOf = new Map(picks.map((k) => [k, shortCareerName(k.name) || k.name]));
  const seen = {};
  for (const k of picks) { const s = shortOf.get(k).toLowerCase(); seen[s] = (seen[s] || 0) + 1; }
  for (const k of picks) {
    addOcc(k.onet_soc);
    const sn = shortOf.get(k);
    c[k.slug] = { n: seen[sn.toLowerCase()] > 1 ? k.name : sn, s: k.onet_soc, l: k.primary };
  }

  const years = (key) => [...new Set(Object.values(o).map((e) => e[key]).filter(Boolean))].sort();
  return { v: 1, wy: years('wy'), gp: years('gp'), zn, l, c, o };
}

export function comparePage(ctx) {
  const { root, byId, careers, page, write, out } = ctx;
  const data = compareData({ root, byId, careers });
  fs.mkdirSync(path.join(out, 'compare'), { recursive: true });
  fs.writeFileSync(path.join(out, 'compare', 'data.json'), JSON.stringify(data));
  const yr = (xs, fmt) => xs.map(fmt).join(' and ');
  const wageYears = yr(data.wy, (y) => `May ${y}`) || 'the newest year published';
  const period = yr(data.gp, (p) => p.replace('-', '–'));
  const body = `<p class="eyebrow">Compare</p>
<h1>What reaching 100 opens up, side by side</h1>
<p class="lede">Choose two to four field ladders or careers. The table sets them side by side: the field, the jobs it leads to, pay, outlook, education and training, automation and the path to master level.</p>
<form class="search cmp-pick" data-compare-form><label for="cmp-q">Add a field ladder or career</label><div class="cmp-combo"><input id="cmp-q" type="search" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="cmp-list" autocomplete="off" spellcheck="false" placeholder="Try nursing, electrician, software" aria-describedby="cmp-status" disabled>
<ul id="cmp-list" class="cmp-listbox" role="listbox" aria-label="Matching field ladders and careers" hidden></ul></div><p class="hint" id="cmp-status" role="status" aria-live="polite"></p></form>
<noscript><p class="hint">The comparison table needs JavaScript. Each field ladder's page and its <em>What reaching 100 opens up</em> page show the same figures.</p></noscript>
<div class="cmp-empty" data-compare-empty hidden><p>Nothing to compare yet. Add at least two, or start with an example: <a href="/compare/?l=electrical-trade,nursing,software-development">Electrical Trade, Nursing and Software Development</a>.</p></div>
<div class="cmpwrap" data-compare-table tabindex="0" role="region" aria-label="Comparison table" hidden></div>
<p class="actions cmp-actions" data-compare-actions hidden><button type="button" class="btn secondary sm" data-compare-copy>Copy link to this comparison</button></p>
<p class="hint cmp-sources">Sources: pay is the median yearly wage from the U.S. Bureau of Labor Statistics (BLS), ${esc(wageYears)}; outlook is BLS Employment Projections, ${esc(period)}; typical preparation is the O*NET 31.0 job zone (USDOL/ETA, CC BY 4.0); typical education to enter, work experience needed and on-the-job training are BLS Employment Projections, ${esc(period)}; automation bands are First Rungs' own method from published research; every other row comes from the ladder's own file. Pay, outlook, education and automation are for the career in the row &ldquo;Figures below are for&rdquo;.</p>`;
  write('compare', page({ title: 'Compare fields and careers', desc: 'What reaching 100 opens up, side by side: jobs, pay, outlook, training and automation for two to four field ladders or careers.', wide: true, body: `${body}\n<script src="/js/compare.js" defer></script>` }));
  return data;
}

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
