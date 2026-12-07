// Career pages (catalog/career-profiles/, method in docs/CAREER-PAGES.md): the five hand-written pilot
// careers in pilot.json plus a generated page for every O*NET career a live field ladder prepares for
// (catalog/coverage/soc-coverage.csv).
// Each page shows a career's primary field ladder with its first job, decisive target bands on
// supporting and foundation ladders computed from O*NET importance ratings, and ways to build
// experience before anyone hires the learner. Public since 6 Dec 2026 (Jordan): indexed, in the sitemap, and in the main navigation.
import fs from 'node:fs';
import path from 'node:path';
import { parseCsv } from './questionnaire.mjs';

// O*NET OnLine importance (0–100) of the highest-rated element mapped to a ladder → a 10-rung band.
export const BANDS = [[70, 50, 60], [60, 40, 50], [50, 30, 40], [40, 20, 30], [0, 10, 20]];
export const bandFor = (imp) => { const b = BANDS.find(([min]) => imp >= min); return [b[1], b[2]]; };
const FOUNDATION_MIN = 30; // list a Foundations or Life Skills ladder only when its band starts at 30 or above
const GROUP_LABEL = { foundation: 'Foundations', 'life-skill': 'Life skills' };
// The Foundations and Life Skills ladders: one list, catalog/foundations.csv (id, group, reason), shared with the ladder pages.
export const foundationList = (root) => { const f = path.join(root, 'catalog', 'foundations.csv'); return fs.existsSync(f) ? parseCsv(fs.readFileSync(f, 'utf8')).filter((r) => r.id && GROUP_LABEL[r.group]) : []; };
const SUPPORT_MIN = 50; // supporting ladders need an element rated 50 or more
const GAP_MIN = 60; // elements rated 60 or more with no ladder are listed as gaps
const MAX_SUPPORT = 6;
const MAX_GAPS = 6; // gaps shown on a page, highest first; the rest are counted
export const careerSlug = (t) => t.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Singular job title from an O*NET title where the change is mechanical ("Electrical Engineers" to
// "Electrical Engineer", "Accountants and Auditors" to "Accountant or Auditor"); otherwise the title as O*NET gives it.
const NOT_PLURAL = /(ss|us|is)$|^(sales|arts|sciences|services|operations|relations|communications|systems|goods|products|materials|parts|records|sports|games|foods|grounds|funds|customs|logistics|athletics|economics|physics|mathematics|graphics|electronics|robotics|mechatronics|genetics|news|mass|gas|promotions|benefits|activities|resources|utilities|industries|studies|humanities|technologies|forces|arms|lands|waters|wetlands|grounds|weights|means|series|species)$/i;
export const one = (w) => {
  if (NOT_PLURAL.test(w) || !/s$/.test(w)) return null;
  if (/wives$/i.test(w)) return w.slice(0, -3) + 'fe';
  if (/[^aeiou]ies$/i.test(w)) return w.slice(0, -3) + 'y';
  if (/(sses|ches|shes|xes|zzes)$/i.test(w)) return w.slice(0, -2);
  return w.slice(0, -1);
};
// An earlier part of "X and Y Workers" is a job of its own only when it names people ("Hunters and Trappers").
export const PERSON = /(ers|ors|ists|ysts|ants|ents|ians|ives|aries|mechanics|eons|chefs|cooks|clerks|pilots|guards|aides|judges|coaches|nurses|models|athletes|architects|paralegals|postmasters|superintendents)$/i;
const singularTitle = (t) => {
  if (/--/.test(t) || /,\s*(and|or)\s|\ball other\b/i.test(t)) return t;
  let [head, ...rest] = t.split(', ');
  // "First-Line Supervisors of Retail Sales Workers": only the people before "of" become singular.
  let tail = '';
  const ofAt = head.match(/^(.+?)( of .+)$/);
  if (ofAt && PERSON.test(ofAt[1].split(' ').pop())) [head, tail] = [ofAt[1], ofAt[2]];
  if (/\b(of|in|for|to|on|with|except|by|from)\b/i.test(head)) return t;
  const parts = head.split(' and ');
  const last = (p) => p.split(/[ -]/).pop();
  // "Engineers/Architects": each side of the slash is singular too (sing() handles it).
  const sing = (p) => { const w = last(p); return p.slice(0, p.length - w.length) + w.split('/').map((x) => one(x) || x).join('/'); };
  if (!one(last(parts[parts.length - 1]))) return t;
  // Unclear cases stay as O*NET gives them: a list after the comma ("Examiners, Investigators and Analysts"),
  // or an earlier part that looks plural but is not a person ("Cooks and Bakers" is fine; "Lands and Waters" is not).
  if (rest.some((r) => !/^(Including|Except)\b/.test(r) && PERSON.test(last(r)))) return t;
  if (parts.slice(0, -1).some((p) => one(last(p)) !== null && !PERSON.test(last(p)))) return t;
  const job = parts.map((p, i) => one(last(p)) !== null && (i === parts.length - 1 || PERSON.test(last(p))));
  return [parts.map((p, i) => (i ? (job[i] && job[i - 1] ? ' or ' : ' and ') : '') + (job[i] ? sing(p) : p)).join('') + tail, ...rest].join(', ');
};

// BLS Employment Projections publishes some occupations only as an aggregate whose code does not end in 0
// (21-1018 covers 21-1011 and 21-1014). Each career code maps to [aggregate code, BLS title]. tools/career-data.mjs
// joins the outlook through the same map.
export const EP_AGGREGATE = {
  '21-1011': ['21-1018', 'Substance abuse, behavioral disorder, and mental health counselors'],
  '21-1014': ['21-1018', 'Substance abuse, behavioral disorder, and mental health counselors'],
  '25-2055': ['25-2052', 'Special education teachers, kindergarten and elementary school'],
  '25-2056': ['25-2052', 'Special education teachers, kindergarten and elementary school'],
  '25-9042': ['25-9045', 'Teaching assistants, except postsecondary'],
  '25-9043': ['25-9045', 'Teaching assistants, except postsecondary'],
  '25-9049': ['25-9045', 'Teaching assistants, except postsecondary'],
  '51-2022': ['51-2028', 'Electrical, electronic, and electromechanical assemblers, except coil winders, tapers, and finishers'],
  '51-2023': ['51-2028', 'Electrical, electronic, and electromechanical assemblers, except coil winders, tapers, and finishers'],
  '53-1042': ['53-1047', 'First-line supervisors of transportation and material moving workers, except aircraft cargo handling supervisors'],
  '53-1043': ['53-1047', 'First-line supervisors of transportation and material moving workers, except aircraft cargo handling supervisors'],
  '53-1044': ['53-1047', 'First-line supervisors of transportation and material moving workers, except aircraft cargo handling supervisors'],
  '53-1049': ['53-1047', 'First-line supervisors of transportation and material moving workers, except aircraft cargo handling supervisors'],
};
// Careers BLS Employment Projections does not project at all: legislators, and military occupations (55-), since
// the projections cover civilian employment only. Their outlook tile says so instead of "Coming".
export const noBlsOutlook = (soc) => /^55-/.test(soc) || soc.slice(0, 7) === '11-1031';

export const outlookTile = (f, soc = '') => {
  const p = Number(f.outlook_pct);
  if (f.outlook_pct === undefined || f.outlook_pct === '' || !Number.isFinite(p)) {
    if (noBlsOutlook(soc)) return `<li><b>Job outlook (BLS)</b>BLS does not publish a job outlook for this job.</li>`;
    return `<li class="cp-coming"><b>Job outlook (BLS)</b>Coming. The outlook will appear when the BLS data is added.</li>`;
  }
  const n = (x) => x.toLocaleString('en-US');
  const period = f.outlook_period ? ` (BLS Employment Projections, ${String(f.outlook_period).replace('-', '–').replace(/[<>&"']/g, '')})` : ' (BLS Employment Projections)';
  return `<li><b>Job outlook${period}</b>${p > 0 ? '+' : ''}${p}% change${f.openings ? `; about ${n(Number(f.openings))} openings a year` : ''}</li>`;
};

// Education, work experience and on-the-job training to enter, in BLS Employment Projections' own words
// (catalog/career-data.csv). A blank value shows no tile; "None" hides the experience and training tiles but
// not education (Jordan, 7 Dec 2026).
export const PREP_TILES = [['education', 'Typical education to enter', true], ['experience', 'Work experience needed', false], ['training', 'On-the-job training', false]];
export const prepTiles = (f) => {
  const e = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return PREP_TILES.map(([k, label, keepNone]) => {
    const v = String(f[k] ?? '').trim();
    if (!v || (!keepNone && v.toLowerCase() === 'none')) return '';
    const src = f.outlook_period ? `BLS Employment Projections, ${String(f.outlook_period).replace('-', '–').replace(/[<>&"']/g, '')}` : 'BLS Employment Projections';
    return `<li><b>${label} (${src})</b>${e(v)}</li>`;
  }).filter(Boolean).join('\n');
};

// "Build experience before the job": shown only when the career has experience items. A public page shows no
// empty section (Coordinator, 6 Dec 2026); the lede mentions experience only when the section is there.
export const experienceSection = (c, l, { esc, expItem }) => (c.experience?.length ? `<h2 id="experience">4. Build experience before the job</h2>
<p>Ways to earn real experience before anyone hires you, and the rungs each one shows. Programs are run by the organizations named; check their age rules and requirements.</p>
<ul class="cp-list">${c.experience.map(expItem).join('')}</ul>
` : '');

// The skill ladders a career page lists under its main field ladder (at most eight, by name). Shared with site/needs-contributors.mjs.
export const skillLaddersFor = (byId, fieldId) => Object.values(byId).filter((x) => x.size === 'skill' && (x.counts_toward || []).some((t) => t.ladder === fieldId)).sort((a, b) => a.name.localeCompare(b.name)).slice(0, 8);

// One computation per build: the home page (Field of the week), /contribute/ (needs ranking) and the career pages share it.
const PROFILES = new WeakMap();
export function careerProfiles({ root, byId }) {
  const key = PROFILES.get(byId);
  if (key && key.root === root) return key.data;
  const data = careerProfilesOnce({ root, byId });
  PROFILES.set(byId, { root, data });
  return data;
}

function careerProfilesOnce({ root, byId }) {
  const dir = path.join(root, 'catalog', 'career-profiles');
  if (!fs.existsSync(path.join(dir, 'pilot.json'))) return null;
  const pilot = JSON.parse(fs.readFileSync(path.join(dir, 'pilot.json'), 'utf8'));
  const imp = parseCsv(fs.readFileSync(path.join(dir, 'onet-importance.csv'), 'utf8'));
  const map = parseCsv(fs.readFileSync(path.join(dir, 'element-map.csv'), 'utf8'));
  // Every career a live field ladder prepares for gets a page; pilot.json careers keep their hand-written content.
  const covFile = path.join(root, 'catalog', 'coverage', 'soc-coverage.csv');
  const cov = fs.existsSync(covFile) ? parseCsv(fs.readFileSync(covFile, 'utf8')) : [];
  const inPilot = new Set(pilot.careers.map((c) => c.onet_soc));
  const slugs = new Set(pilot.careers.map((c) => c.slug));
  const generated = [];
  for (const r of cov) {
    const primary = (r.live_ladders || '').split(';').find((id) => byId[id]?.size === 'field');
    if (!primary || inPilot.has(r.key)) continue;
    const name = singularTitle(r.title); // one job title, as the pilot pages use ("Electrical Engineer")
    let slug = careerSlug(name);
    if (slugs.has(slug)) slug = `${slug}-${r.key.replace(/\D/g, '')}`;
    slugs.add(slug);
    generated.push({ onet_soc: r.key, slug, title: r.title, name, role: '', primary, fit: r.fit, generated: true, overrides: {}, experience: [] });
  }
  const fl = foundationList(root);
  const fGroup = Object.fromEntries(fl.map((r) => [r.id, GROUP_LABEL[r.group]]));
  const fOrder = Object.fromEntries(fl.map((r, i) => [r.id, i]));
  const careers = [...pilot.careers, ...generated].map((c) => {
    const rows = imp.filter((r) => r.onet_soc === c.onet_soc).map((r) => ({ ...r, importance: Number(r.importance) }));
    const per = {}; // ladder → { foundation, basis: [rows] }
    const mapped = new Set();
    for (const r of rows) {
      const key = `${r.domain}|${r.element}`;
      const targets = key in (c.overrides || {}) ? [{ ladder: c.overrides[key], foundation: '' }] : map.filter((m) => m.domain === r.domain && m.element === r.element);
      for (const m of targets) {
        mapped.add(key);
        if (!m.ladder || m.ladder === c.primary || !byId[m.ladder]) continue;
        const e = (per[m.ladder] ||= { ladder: m.ladder, foundation: m.foundation || '', basis: [] });
        e.basis.push(r);
      }
    }
    const all = Object.values(per).map((e) => {
      e.basis.sort((a, b) => b.importance - a.importance);
      e.top = e.basis[0].importance;
      e.band = bandFor(e.top);
      return e;
    });
    // A ladder listed in catalog/foundations.csv counts as Foundations or Life Skills, in the file's order.
    const foundations = all.filter((e) => e.ladder in fGroup).sort((a, b) => fOrder[a.ladder] - fOrder[b.ladder]).map((e) => ({ ...e, group: fGroup[e.ladder] }));
    const supporting = all.filter((e) => !(e.ladder in fGroup) && e.top >= SUPPORT_MIN).sort((a, b) => b.top - a.top).slice(0, MAX_SUPPORT);
    const gaps = rows.filter((r) => !mapped.has(`${r.domain}|${r.element}`) && r.importance >= GAP_MIN && !(r.domain === 'skill' && r.element === 'Programming')).sort((a, b) => b.importance - a.importance || a.element.localeCompare(b.element));
    // Foundations and Life Skills ladders appear only when the career needs them at rung 30 or above (Jordan, 6 Dec 2026).
    return { ...c, rows, foundations: foundations.filter((e) => e.band[0] >= FOUNDATION_MIN), supporting, gaps };
  });
  return { ...pilot, careers };
}

export function careerPages(ctx) {
  const { videoAsk = () => '', root, byId, esc, page, write, term, rungTrack, rungBar, familySlug, familyImg, firstJob, orList, withArticle, iconImg, ui, pct, requestButton = () => '', REQUEST_JS = '' } = ctx;
  const n = (x) => x.toLocaleString('en-US');
  const data = careerProfiles(ctx);
  if (!data) return 0;
  const csv = (f) => { const p = path.join(root, 'catalog', f); return fs.existsSync(p) ? parseCsv(fs.readFileSync(p, 'utf8')) : []; };
  const by = (rows) => Object.fromEntries(rows.map((r) => [r.onet_soc, r]));
  const facts = by(csv('career-data.csv')), traits = by(csv('career-traits.csv')), auto = by(csv('automation-exposure.csv'));
  const rungAt = (l, n) => l.rungsData.find((r) => r.rung === n) || [...l.rungsData].reverse().find((r) => r.rung < n);
  const rungLink = (l, n) => { const r = l.rungsData.find((x) => x.rung === n); return r ? `<a href="/ladders/${l.id}/${r.key}/">rung ${n}</a>` : `rung ${n}`; };
  const css = `
.cp-band{position:relative;display:block;height:var(--rung-track-height-sm);border-radius:var(--radius-pill);background:var(--track-rail);margin:var(--space-2) 0 var(--space-1)}
.cp-band b{position:absolute;top:0;bottom:0;left:var(--lo);width:var(--w);border-radius:var(--radius-pill);background:var(--rung-track-fill)}
.cp-band i{position:absolute;top:0;bottom:0;left:var(--at);width:var(--border-thick);background:var(--text-muted)}
.cp-scale{position:relative;display:block;height:calc(var(--font-size-xs) * var(--font-line-height-snug));font-size:var(--font-size-xs);font-weight:var(--font-weight-bold);color:var(--text)}
.cp-scale span{position:absolute;top:0;left:var(--at)}
.cp-scale .lo{transform:translateX(-50%)}.cp-scale .hi{transform:translateX(-50%)}
.cp-scale .end{transform:none;color:var(--text-muted);font-weight:var(--font-weight-regular)}.cp-scale .end.r{transform:translateX(-100%)}
.cp-list{list-style:none;padding:0;margin:0 0 var(--space-6)}
.cp-list>li{padding:0;margin:0 0 var(--space-10)}
.cp-list>li:last-child{margin-bottom:0}
.cp-list .cp-basis{margin-top:var(--space-1-5)}
.cp-list .cp-what{margin-top:var(--space-2-5)}
.cp-list .cp-scale{margin-bottom:var(--space-1)}
.cp-row{display:flex;align-items:center;gap:var(--space-2);flex-wrap:wrap}
.cp-row .cp-t{font-size:var(--font-size-lg);font-weight:var(--font-weight-bold);margin-left:auto;white-space:nowrap}
.cp-basis,.cp-what{font-size:var(--font-size-sm);color:var(--text-muted);margin:var(--space-1) 0 0}
.cp-group{font-size:var(--font-size-xs);font-weight:var(--font-weight-bold);letter-spacing:var(--font-letter-spacing-wide);text-transform:uppercase;color:var(--eyebrow)}
.cp-facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(14rem,1fr));gap:var(--space-3);margin:0 0 var(--space-6);padding:0;list-style:none}
.cp-facts li{border:var(--border-hairline) solid var(--border);border-radius:var(--radius-xl);padding:var(--space-3)}
.cp-facts b{display:block;font-size:var(--font-size-xs);color:var(--text-muted);font-weight:var(--font-weight-regular)}
.cp-facts li.cp-coming{border-style:dashed;color:var(--text-muted)}
.cp-loose{grid-template-columns:repeat(auto-fill,minmax(var(--size-grid-chip),1fr));margin:0 0 var(--space-6)}
.vlad{list-style:none;margin:0 0 var(--space-6);padding:0 var(--space-3);border-left:var(--border-rail) solid var(--career-accent-border);border-right:var(--border-rail) solid var(--career-accent-border);max-width:var(--max-width-text)}
.vlad li{border-bottom:var(--border-rail) solid var(--career-accent-border);padding:var(--space-2) 0}
.vlad li:last-child{border-bottom:0}
.vlad a{display:flex;align-items:baseline;gap:var(--space-3);color:var(--text);text-decoration:none}
.vlad a:hover .vt{text-decoration:underline}
.vlad .vn{min-width:var(--size-num-min);font-weight:var(--font-weight-bold);color:var(--text-muted);text-align:right}
.vlad .vt{position:static;display:flex;flex-wrap:wrap;align-items:baseline;gap:var(--space-1) var(--space-2)}
.vlad .vpill{position:static;white-space:nowrap;font-size:var(--font-size-2xs);font-weight:var(--font-weight-bold);color:var(--accent-text);background:var(--career-accent);border-radius:var(--radius-pill);padding:0 var(--space-2)}
.vlad li.vmark .vn{color:var(--career-accent)}
.vlad .vnote{margin:var(--space-1) 0 0 calc(var(--size-num-min) + var(--space-3));font-size:var(--font-size-sm);color:var(--text-muted)}
.cp-kind{font-size:var(--font-size-xs);font-weight:var(--font-weight-bold);color:var(--eyebrow);text-transform:uppercase;letter-spacing:var(--font-letter-spacing-wide)}`;
  const CAREER_CSS_ALL = `\nbody{--accent:var(--career-accent);--accent-soft:var(--career-accent-soft);--accent-border:var(--career-accent-border);--accent-icon:var(--career-accent);--link:var(--career-accent);--link-hover:var(--career-accent);--eyebrow:var(--career-accent);--focus-ring:var(--career-accent);--track-fill:var(--career-accent);--rung-track-fill:var(--career-accent);--field-card-accent:var(--career-accent);--skill-chip-border-hover:var(--career-accent);--card-border-hover:var(--career-accent);--zone-commit:var(--career-accent-border);--rung-track-zone-commit:var(--career-accent-border);--zone-master:var(--career-accent);--rung-track-zone-master:var(--career-accent);--field-ladder-bg:var(--career-accent-soft);--field-ladder-border:var(--career-accent-border);--field-ladder-accent:var(--career-accent)}`;
  const skillsFor = (f) => skillLaddersFor(byId, f.id);
  // Vertical ladder of the main field ladder, master level at the top; markers for first job, entry and job ready.
  const vLadder = (l, fj, entry, jr) => {
    const marks = (n) => [fj && fj.rung === n ? 'First job' : '', entry && entry.rung === n ? `Entry as ${entry.roles[0]}` : '', jr && jr.rung === n ? 'Definitely job ready' : ''].filter(Boolean);
    return `<ol class="vlad" aria-label="${esc(l.name)} rungs, from master level down to 0">${[...l.rungsData].sort((a, b) => b.rung - a.rung).map((r) => { const m = marks(r.rung); return `<li${m.length ? ' class="vmark"' : ''}><a href="/ladders/${l.id}/${r.key}/"><span class="vn">${r.rung}</span><span class="vt">${esc(r.title)}${m.map((x) => `<span class="vpill">${esc(x)}</span>`).join('')}</span></a>${jr && jr.rung === r.rung ? `<p class="vnote">${esc(jr.basis)}</p>` : ''}</li>`; }).join('')}</ol>`;
  };
  const c0 = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const DOMAIN = { skill: 'skill', knowledge: 'knowledge' };
  const basisText = (e) => !e.basis.length ? 'O*NET gives no rating for a related element for this career, so this ladder gets the lowest band.' : `O*NET importance: ${e.basis.map((r) => `${esc(r.element)} (${DOMAIN[r.domain]}) ${r.importance}`).join(', ')}`;
  const bandBar = (lo, hi, label) => `<span class="cp-band" role="img" aria-label="${esc(label)}" style="--lo:${pct(lo)};--w:${pct(hi - lo)}"><b></b></span><span class="cp-scale" aria-hidden="true"><span class="end" style="--at:0%">0</span><span class="lo" style="--at:${pct(lo)}">${lo}</span><span class="hi" style="--at:${pct(hi)}">${hi}</span><span class="end r" style="--at:100%">100</span></span>`;
  const targetItem = (e, { group = false } = {}) => {
    const l = byId[e.ladder];
    const [lo, hi] = e.band;
    const a = rungAt(l, lo), b = rungAt(l, hi);
    return `<li>${group ? `<span class="cp-group">${esc(e.group)}</span>` : ''}<div class="cp-row">${iconImg(l, 28)}<a href="/ladders/${l.id}/"><b>${esc(l.name)}</b></a><span class="cp-t">${lo}–${hi}</span></div>
${bandBar(lo, hi, `${l.name}: target rungs ${lo} to ${hi} of 100`)}
<p class="cp-what">From ${rungLink(l, a?.rung ?? lo)}${a ? `, ${esc(a.title)}` : ''}, to ${rungLink(l, b?.rung ?? hi)}${b ? `, ${esc(b.title)}` : ''}.</p>
<p class="cp-basis">${basisText(e)}</p></li>`;
  };
  const proves = (p) => p.map((x) => { const l = byId[x.ladder]; return l ? `<a href="/ladders/${l.id}/${l.rungsData.find((r) => r.rung === x.rung)?.key ?? ''}">${esc(l.name)} ${x.rung}</a>` : ''; }).filter(Boolean).join(', ');
  const expItem = (x) => `<li><span class="cp-kind">${esc(x.kind)}</span><div class="cp-row"><b>${esc(x.title)}</b></div><p class="cp-what">${esc(x.what)}${x.org ? ` <a href="${esc(x.org.url)}">${esc(x.org.name)}</a>.` : ''}</p><p class="cp-basis">Shows: ${x.proves.length ? proves(x.proves) : 'exposure to the work, not a rung'}</p></li>`;
  const AUTO_RISK = { higher: 'Higher', some: 'Some', lower: 'Lower', unrated: 'Not rated' };
  const AUTO_DEF = 'How much of a job\'s work current AI or robots can already do or speed up, compared with other U.S. jobs. It is not a forecast of job loss: in many exposed jobs AI helps people do more, though entry-level tasks change first.';
  const ONET_CREDIT = (soc) => `Includes information from the <a href="https://www.onetcenter.org/database.html">O*NET 31.0 Database</a> (importance of Skills and Knowledge, shown 0 to 100 as <a href="https://www.onetonline.org/link/details/${esc(soc)}">O*NET OnLine</a> shows it) by the U.S. Department of Labor, Employment and Training Administration (USDOL/ETA), used under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. First Rungs mapped the ratings to its ladders and set the bands; USDOL/ETA has not approved, endorsed or tested these changes. O*NET&reg; is a trademark of USDOL/ETA.`;

  // Pay and outlook come from BLS (catalog/career-data.csv); until those files land, the tiles say they are coming.
  // Employment Projections rows (data/bls): a career with no row of its own takes its group's figures (code ending in 0),
  // and a blank median is a dash in the BLS table: BLS publishes no yearly median for that job.
  const epFile = path.join(root, 'data', 'bls', 'ep-occupational-projections-2025-35.csv');
  const ep = fs.existsSync(epFile) ? Object.fromEntries(parseCsv(fs.readFileSync(epFile, 'utf8').replace(/\r/g, '')).map((r) => [r.soc_code, r])) : {};
  const EP_GROUP = { ...Object.fromEntries(Object.values(EP_AGGREGATE)), '13-1020': 'Buyers and purchasing agents', '13-2020': 'Property appraisers and assessors', '29-2010': 'Clinical laboratory technologists and technicians', '31-1120': 'Home health and personal care aides', '39-7010': 'Tour and travel guides', '47-4090': 'Miscellaneous construction and related workers', '51-2090': 'Miscellaneous assemblers and fabricators' };
  const blsGroup = (soc) => { const s = soc.slice(0, 7), g = EP_AGGREGATE[s]?.[0] || s.slice(0, 6) + '0'; return !ep[s] && ep[g] && EP_GROUP[g] ? EP_GROUP[g] : ''; };
  const noMedian = (soc) => { const r = ep[soc.slice(0, 7)]; return !!r && r.median_annual_wage_2025 === ''; };
  const money = (v, hourly) => { const x = Number(v); return v === '' || !Number.isFinite(x) ? '' : hourly ? `$${x.toFixed(2)} an hour` : `$${n(Math.round(x))} a year`; };
  const payTile = (f, soc) => {
    const hourly = f.wage_hourly === 'y';
    const mid = money(f.wage_median ?? '', hourly);
    if (!mid && noMedian(soc)) return `<li><b>Pay (BLS)</b>BLS does not publish a yearly median for this job. Any hourly figure it publishes will appear when the BLS wage data is added.</li>`;
    if (!mid) return `<li class="cp-coming"><b>Pay (BLS)</b>Coming. Pay figures will appear when the BLS data is added.</li>`;
    const lo = money(f.wage_p10 ?? '', hourly), hi = money(f.wage_p90 ?? '', hourly);
    return `<li><b>Pay${f.wage_year ? ` (BLS OEWS, May ${esc(f.wage_year)})` : ' (BLS OEWS)'}</b>Middle ${mid}${lo && hi ? `; lowest tenth ${lo}, highest tenth ${hi}${f.wage_topcoded === 'y' ? ' or more' : ''}` : ''}</li>`;
  };
  const BLS_CREDIT = (f) => (f.wage_median || f.outlook_pct || f.education ? ' Pay from the U.S. Bureau of Labor Statistics (BLS) Occupational Employment and Wage Statistics; outlook, typical education, work experience and on-the-job training from BLS Employment Projections; both public domain.' : '');

  for (const c of data.careers) {
    const l = byId[c.primary];
    const fj = firstJob(l);
    const f = facts[c.onet_soc] || {}, t = traits[c.onet_soc] || {}, a = auto[c.onet_soc] || {};
    const fjRung = fj ? l.rungsData.find((r) => r.rung === fj.rung) : null;
    const jr = c.job_ready; const jrRung = jr ? l.rungsData.find((r) => r.rung === jr.rung) : null;
    const entry = c.entry || null; // the career's own entry point when it sits above the field's first job
    const entryRung = entry ? l.rungsData.find((r) => r.rung === entry.rung) : null;
    const roleText = (roles, r) => { const t = orList(roles.map(withArticle)); return r && roles.length === 1 && r.title.toLowerCase().includes(roles[0].toLowerCase()) ? '' : `, as ${t}`; };
    const forWork = c.role ? `for work as ${esc(c.role)}` : 'for this career';
    const unrated = !c.rows.length;
    const body = `<p class="eyebrow">Career · ${c.generated ? 'draft' : 'pilot'}</p>
<h1>${esc(c.name)}</h1>
<div class="banner">${ui('status-draft', 20)}<p><strong>${c.generated ? 'Draft for review.' : 'Pilot for review.'}</strong> ${c.generated ? 'Built from O*NET ratings by the same method as the five pilot pages.' : 'One of the five hand-written pilot career pages.'} The targets are a guide, not a hiring rule; employers set their own requirements, and any minimum age set by law or an employer always applies.</p></div>
<p class="lede">No career has a ladder of its own. The field and skill ladders below best prepare a young person ${forWork}, and the same ladders lead to many other careers. This page shows how far up each one to climb${c.experience.length ? ', and how to build that experience before an employer will pay for it' : ''}.</p>
<ul class="cp-facts">
<li><b>Field ladder that prepares you most</b><a href="/ladders/${l.id}/">${esc(l.name)}</a></li>
${fj ? `<li><b>First job in the field</b>${rungLink(l, fj.rung)}: ${esc(fjRung?.title || '')}${esc(roleText(fj.roles, fjRung))}</li>` : ''}
${entry ? `<li><b>Entry as ${esc(c.role.replace(/^an? /, ''))}</b>${rungLink(l, entry.rung)}: ${esc(entryRung?.title || '')}</li>` : ''}
${jr ? `<li><b>Definitely job ready</b>${rungLink(l, jr.rung)}: ${esc(jrRung?.title || '')}</li>` : ''}
${f.zone_note ? `<li><b>Typical preparation (O*NET job zone ${esc(f.job_zone)})</b>${esc(f.zone_note)}</li>` : ''}
${a.overall_band ? `<li><b>${term('Automation Risk', AUTO_DEF)}</b>${esc(AUTO_RISK[a.overall_band] || a.overall_band)}</li>` : ''}
${t.styles ? `<li><b>Work habits O*NET rates highest</b>${esc(t.styles.split(';').join(', '))}</li>` : ''}
${t.values ? `<li><b>What the work rewards</b>${esc(t.values.split(';').join(', '))}</li>` : ''}
${payTile(f, c.onet_soc)}
${outlookTile(f, c.onet_soc)}${prepTiles(f) ? `\n${prepTiles(f)}` : ''}${blsGroup(c.onet_soc) && (f.wage_median || f.outlook_pct || f.education) ? `\n<li><b>About these figures</b>Figures are for the BLS group &ldquo;${esc(blsGroup(c.onet_soc))}&rdquo;, which includes this job.</li>` : ''}
</ul>
<p class="actions"><a class="btn secondary" href="/compare/?kind=careers&amp;c=${c.slug}">Compare with other careers</a></p>
${REQUEST_JS ? `<div class="reqrow">${requestButton('career', c.onet_soc, { label: 'I want this career' })}<p class="hint">A request tells First Rungs which careers people want built out first. Requests are anonymous and counted only as totals.</p></div>` : ''}
<h2 id="ladders">These field and skill ladders best prepare you for this career</h2>
<p class="cp-what">Climb these. They are the same ladders every young person in the field climbs; the career is where they can lead.</p>
<ul class="chips cp-loose cp-prep">${[[l, 'Field ladder that prepares you most'], ...c.foundations.map((e) => [byId[e.ladder], `Foundations and Life Skills · aim for ${e.band[0]}–${e.band[1]}`]), ...c.supporting.map((e) => [byId[e.ladder], `Supporting · aim for ${e.band[0]}–${e.band[1]}`])].map(([x, m]) => `<li><a class="chip" href="/ladders/${x.id}/">${iconImg(x, 28)}<span><b>${esc(x.name)}</b><small>${ui('ladder-field', 14)}${esc(m)}</small></span></a></li>`).join('')}${skillsFor(l).map((x) => `<li><a class="chip" href="/ladders/${x.id}/">${iconImg(x, 28)}<span><b>${esc(x.name)}</b><small>${ui('ladder-skill', 14)}Skill ladder · counts toward ${esc(l.name)}</small></span></a></li>`).join('')}</ul>
<h2 id="main-ladder">1. The main field ladder: ${esc(l.name)}</h2>
${vLadder(l, fj, entry, jr)}
${l.who_masters?.summary ? `<p class="cp-what"><b>Who masters it.</b> ${esc(String(l.who_masters.summary).trim())} <a href="/ladders/${l.id}/#who-masters">More</a></p>` : ''}
<h2 id="foundations">2. Foundations and Life Skills ladders</h2>
<p>Ladders every young person benefits from. Only those this career needs at rung 30 or above are listed.</p>
${c.foundations.length ? `<ul class="cp-list">${c.foundations.map((e) => targetItem(e, { group: true })).join('')}</ul>` : `<p class="cp-what">${unrated ? 'O*NET has not yet rated the skills and knowledge of this career, so no targets are set.' : 'This career needs none of them at rung 30 or above.'}</p>`}
<h2 id="supporting">3. Supporting field ladders</h2>
<p>Other field ladders that build what this career rates as important, highest first.</p>
<ul class="cp-list">${c.supporting.map((e) => targetItem(e)).join('') || `<li>${unrated ? 'Not rated by O*NET yet.' : 'None rated 50 or more.'}</li>`}</ul>
${c.gaps.length ? `<p class="cp-basis"><b>Rated important but not yet on a ladder:</b> ${c.gaps.slice(0, MAX_GAPS).map((r) => `${esc(r.element)} (${r.importance})`).join(', ')}${c.gaps.length > MAX_GAPS ? `, and ${c.gaps.length - MAX_GAPS} more` : ''}.</p>` : ''}
${experienceSection(c, l, { esc, expItem })}
${videoAsk('career', c.slug, c.name)}
<h2 id="method">How the targets are set</h2>
<p>O*NET rates how important each skill and knowledge area is to this career on a 0 to 100 scale. First Rungs maps each one to a ladder and turns the highest rating into a 10-rung band: 70 and above sets 50–60; 60–69 sets 40–50; 50–59 sets 30–40; 40–49 sets 20–30; below 40 sets 10–20. Supporting ladders appear only when rated 50 or more. <a href="/careers/#method">Full method</a></p>
<p class="cp-basis">${ONET_CREDIT(c.onet_soc)}${BLS_CREDIT(f)} Automation bands: First Rungs' method (ae1) from published research.</p>${REQUEST_JS ? `\n<script>${REQUEST_JS}</script>` : ''}`;
    write(`careers/${c.slug}`, page({ title: `${c.name} (${c.generated ? 'draft' : 'pilot'})`, desc: c.role ? `The First Rungs ladders that best prepare a young person to work as ${c.role}, and ways to build experience before the first job.` : `${c.name}: the First Rungs ladders that best prepare a young person for this career, and how far up each to climb.`, crumbs: '<a href="/">Home</a> / <a href="/careers/">Careers</a>', css: css + CAREER_CSS_ALL, body }));
  }

  // ---------- /careers/: the index, laid out like /ladders/ ----------
  // Umbrella career fields use the field-ladder card (one per field ladder that careers climb);
  // the careers under each use the skill-ladder chip. Blue accent (semantic.career-accent) across the page.
  const cov = csv('coverage/soc-coverage.csv').map((r) => ({ ...r, onet_soc: r.key }));
  const pilotBy = Object.fromEntries(data.careers.map((c) => [c.onet_soc, c]));
  const fieldOf = (r) => (r.live_ladders || '').split(';').find((id) => byId[id]?.size === 'field');
  const umbrellas = {};
  const waiting = [];
  for (const r of cov) { const f = fieldOf(r); if (f) (umbrellas[f] ||= []).push(r); else waiting.push(r); }
  const famNames = [...new Set(Object.keys(umbrellas).map((id) => byId[id].family))].sort((a, b) => a.localeCompare(b));
  const BANDNAME = { higher: 'Higher automation risk', some: 'Some automation risk', lower: 'Lower automation risk' };
  const careerText = (r, f) => esc(`${r.title} ${f ? f.name : ''} ${f ? f.family : ''}`.toLowerCase().replace(/\s+/g, ' '));
  const tagsOf = (r) => [auto[r.onet_soc]?.overall_band || '', pilotBy[r.onet_soc] ? 'page' : '', pilotBy[r.onet_soc] && !pilotBy[r.onet_soc].generated ? 'pilot' : ''].filter(Boolean).join(' ');
  const careerChip = (r, f) => {
    const p = pilotBy[r.onet_soc];
    const band = auto[r.onet_soc]?.overall_band;
    const meta = [p && !p.generated ? 'Career page (pilot)' : p ? (r.fit === 'direct' ? `Career page · prepared by ${f.name}` : `Career page · partly prepared by ${f.name}`) : (f ? (r.fit === 'direct' ? `Prepared by ${f.name}` : `Partly prepared by ${f.name}`) : 'No field ladder yet'), BANDNAME[band] || ''].filter(Boolean).join(' · ');
    const href = p ? `/careers/${p.slug}/` : (f ? `/ladders/${f.id}/` : `https://www.onetonline.org/link/summary/${esc(r.onet_soc)}`);
    return `<a class="chip dest${p && !p.generated ? ' ready' : ''}" href="${href}" data-text="${careerText(r, f)}" data-tags="${tagsOf(r)}">${ui('first-job', 24)}<span><b>${esc(p ? p.name : r.title)}</b><small>${esc(meta)}</small></span></a>`;
  };
  const umbrellaCard = (f, rows) => {
    const fj = firstJob(f);
    return `<a class="fcard" href="/ladders/${f.id}/" data-item><span class="ftop"><span class="tile">${iconImg(f, 44)}</span><span><span class="kchip field">${ui('first-job', 16)}Career field</span><span class="fname">${esc(f.name)} careers</span></span></span>
<span class="fline">Careers the ${esc(f.name)} field ladder prepares a young person for.</span>
<span class="fmeta"><span><b>${rows.length}</b> ${rows.length === 1 ? 'career' : 'careers'}</span><span>${ui('ladder-field', 14)}Prepared by the ${esc(f.name)} ladder</span></span></a>`;
  };
  const group = (id) => { const f = byId[id]; const rows = umbrellas[id].sort((a, b) => a.title.localeCompare(b.title)); return `<li class="fgroup" data-fgroup>${umbrellaCard(f, rows)}<ul class="chips" aria-label="Careers in ${esc(f.name)}">${rows.map((r) => `<li data-item>${careerChip(r, f)}</li>`).join('')}</ul></li>`; };
  const fams = famNames.map((name) => ({ name, slug: familySlug(name), ids: Object.keys(umbrellas).filter((id) => byId[id].family === name).sort((a, b) => byId[a].name.localeCompare(byId[b].name)) }));
  const totalCareers = cov.length;
  const FILTERS = [['all', 'All careers'], ['pilot', 'Pilot pages'], ['lower', 'Lower automation risk'], ['some', 'Some automation risk'], ['higher', 'Higher automation risk']];
  const CAREER_JS = `(function(){var f=document.querySelector('[data-career-search]');if(!f)return;var q=f.querySelector('input[type=search]'),rs=[].slice.call(f.querySelectorAll('input[name=ckind]')),scope=document.getElementById('all-careers'),items=[].slice.call(scope.querySelectorAll('.chip[data-text]')),st=document.getElementById('c-status'),em=document.getElementById('c-empty');f.querySelector('fieldset').hidden=false;var P=new URLSearchParams(location.search);if(P.get('q'))q.value=P.get('q');rs.forEach(function(r){if(r.value===P.get('kind'))r.checked=true});
function k(){var c=rs.filter(function(r){return r.checked})[0];return c?c.value:'all'}
function run(){var w=q.value.trim().toLowerCase().split(/\\s+/).filter(Boolean),kk=k(),n=0;items.forEach(function(el){var t=' '+el.getAttribute('data-text').replace(/[^a-z0-9]+/g,' '),tags=' '+el.getAttribute('data-tags')+' ',hit=w.every(function(x){return t.indexOf(' '+x.replace(/[^a-z0-9]+/g,''))>-1})&&(kk==='all'||tags.indexOf(' '+kk+' ')>-1);el.closest('[data-item]').hidden=!hit;if(hit)n++});
[].forEach.call(scope.querySelectorAll('[data-fgroup]'),function(g){g.hidden=![].some.call(g.querySelectorAll('.chip'),function(c){return !c.closest('[data-item]').hidden});var c=g.querySelector('.fcard');if(c)c.hidden=false});
[].forEach.call(scope.querySelectorAll('[data-group]'),function(g){g.hidden=![].some.call(g.querySelectorAll('.chip'),function(c){return !c.closest('[data-item]').hidden})});
var filtering=w.length||kk!=='all';em.hidden=!(filtering&&!n);st.textContent=filtering?(n+' '+(n===1?'career':'careers')):'';try{var u=new URL(location.href);if(q.value.trim())u.searchParams.set('q',q.value.trim());else u.searchParams.delete('q');if(kk!=='all')u.searchParams.set('kind',kk);else u.searchParams.delete('kind');history.replaceState(null,'',u.pathname+u.search+u.hash)}catch(e){}}
q.addEventListener('input',run);rs.forEach(function(r){r.addEventListener('change',run)});f.addEventListener('submit',function(e){e.preventDefault();run()});run();})();`;
  const CAREER_CSS = `
body{--accent:var(--career-accent);--accent-hover:var(--career-accent);--accent-soft:var(--career-accent-soft);--accent-border:var(--career-accent-border);--accent-icon:var(--career-accent);--link:var(--career-accent);--link-hover:var(--career-accent);--eyebrow:var(--career-accent);--focus-ring:var(--career-accent);--bg-wash:var(--career-accent-soft);
--field-ladder-bg:var(--career-accent-soft);--field-ladder-border:var(--career-accent-border);--field-ladder-accent:var(--career-accent);--track-fill:var(--career-accent);--zone-commit:var(--career-accent-border);
--field-card-bg:var(--career-accent-soft);--field-card-border:var(--career-accent-border);--field-card-border-hover:var(--career-accent);--field-card-accent:var(--career-accent);--skill-chip-border-hover:var(--career-accent);--rung-track-fill:var(--career-accent);--rung-track-zone-commit:var(--career-accent-border);--zone-master:var(--career-accent);--rung-track-zone-master:var(--career-accent);
--chip-field-bg:var(--career-accent);--kind-chip-field-bg:var(--career-accent-soft);--kind-chip-field-border:var(--career-accent-border);--button-primary-bg:var(--career-accent);--button-primary-bg-hover:var(--career-accent);--button-secondary-text:var(--career-accent);--button-border:var(--career-accent);--card-border-hover:var(--career-accent);--input-border-focus:var(--career-accent);--theme-toggle-hover-border:var(--career-accent);--tile-bg:var(--career-accent-soft);--rung-head-bg:var(--career-accent);--rung-badge-rail-hover:var(--career-accent)}
.chip.dest{border-left:var(--border-rail) solid var(--career-accent-border);background:var(--surface)}.chip.dest svg{flex-shrink:0}.chip.ready{border-color:var(--career-accent);border-left-color:var(--career-accent)}`;
  const idx = `<h1>Careers</h1>
<p class="lede">Where each field ladder can take your child, with pay and outlook from BLS.</p>
<p class="actions"><a class="btn" href="/compare/?kind=careers">Compare careers side by side</a></p>
<form class="search" role="search" data-career-search action="/careers/" method="get"><label for="q-careers">Search the careers</label><div class="sbox"><input id="q-careers" type="search" name="q" autocomplete="off" placeholder="Try nurse, electrician, designer, pilot"><button type="submit">Search</button></div>
<fieldset class="kindfilter" hidden><legend class="vh">Show</legend>${FILTERS.map(([v, t], i) => `<label><input type="radio" name="ckind" value="${v}"${i ? '' : ' checked'}><span>${t}</span></label>`).join('')}</fieldset><p class="hint" id="c-status" role="status" aria-live="polite"></p></form>
<nav class="famjump" aria-label="Categories">${fams.map((f) => `<a href="#${f.slug}">${familyImg({ slug: f.slug }, 24)}${esc(f.name)}</a>`).join('')}<a href="#waiting">${ui('first-job', 24)}No ladder yet</a></nav>
<p class="hint" id="c-empty" hidden>No career matches that yet.</p>
<div id="all-careers">${fams.map((f) => { const count = f.ids.reduce((m, id) => m + umbrellas[id].length, 0); return `<section class="family" id="${f.slug}" data-group aria-labelledby="h-${f.slug}"><h2 id="h-${f.slug}">${familyImg({ slug: f.slug }, 36)}${esc(f.name)} <span class="count">${f.ids.length} ${f.ids.length === 1 ? 'field' : 'fields'} · ${count} ${count === 1 ? 'career' : 'careers'}</span></h2>
<ul class="fgroups">${f.ids.map(group).join('')}</ul></section>`; }).join('')}
<section class="family" id="waiting" data-group aria-labelledby="h-waiting"><h2 id="h-waiting">No field ladder prepares for these yet <span class="count">${waiting.length} careers</span></h2>
<p class="cp-what">No live field ladder prepares for these careers yet. They link to O*NET OnLine until one does.${REQUEST_JS ? ' Request a ladder for any of them; requests are anonymous and counted only as totals.' : ''}</p>
<ul class="chips cp-loose">${waiting.sort((a, b) => a.title.localeCompare(b.title)).map((r) => `<li data-item${REQUEST_JS ? ' class="reqitem"' : ''}>${careerChip(r, null)}${requestButton('career', r.onet_soc, { label: 'Request a ladder', name: r.title, small: true })}</li>`).join('')}</ul></section></div>
<h2 id="method">How career pages set their targets</h2>
<ol>
<li><b>Ratings.</b> O*NET rates how important each of its skills and knowledge areas is to each career, 0 to 100. Career pages use the O*NET 31.0 Database ratings, shown 0 to 100 as on O*NET OnLine.</li>
<li><b>Mapping.</b> First Rungs maps each rated element to the ladder that builds it, for example Speaking to Public Speaking, Reading Comprehension to Reading, Writing and English Language to Writing, Coordination and Management of Personnel Resources to Leadership, Persuasion and Management of Financial Resources to Entrepreneurship. Elements the career's main ladder already covers are not repeated.</li>
<li><b>Bands.</b> A ladder's band comes from the highest-rated element mapped to it: 70 and above sets rungs 50–60, the commit line, which is the ceiling; 60–69 sets 40–50; 50–59 sets 30–40; 40–49 sets 20–30; below 40 sets 10–20. Every band is 10 rungs wide.</li>
<li><b>What appears.</b> Foundations and Life Skills ladders (the list shown first on the <a href="/ladders/#foundations">Ladders page</a>) appear only when the career needs them at rung 30 or above. Up to six supporting ladders appear when rated 50 or more. Elements rated 60 or more with no ladder yet are listed as gaps, up to six on a page.</li>
<li><b>Limits.</b> Importance says how much an element matters, not how much of it a new hire has. The bands are a guide that the full data pass and expert review will refine.</li>
</ol>
<p class="cp-basis">Career list and ratings from the <a href="https://www.onetcenter.org/database.html">O*NET&reg; Database</a> by USDOL/ETA, used under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. First Rungs grouped the careers under its ladders; USDOL/ETA has not approved, endorsed or tested these changes. O*NET&reg; is a trademark of USDOL/ETA.</p>
<script>${CAREER_JS}</script>${REQUEST_JS ? `<script>${REQUEST_JS}</script>` : ''}`;
  write('careers', page({ wide: true, title: 'Careers', desc: 'Careers grouped under the First Rungs field ladder that best prepares for each one, with pay and outlook from BLS.', crumbs: '<a href="/">Home</a>', css: css + CAREER_CSS + '\n.cp-loose{grid-template-columns:repeat(auto-fill,minmax(var(--size-grid-chip),1fr))}', body: idx }));
  return data.careers.length;
}
