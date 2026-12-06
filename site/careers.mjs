// Career pages, pilot (catalog/career-profiles/, method in docs/CAREER-PAGES.md).
// Each page shows a career's primary field ladder with its first job, decisive target bands on
// supporting and foundation ladders computed from O*NET importance ratings, and ways to build
// experience before anyone hires the learner. Pilot pages are noindex and linked from nowhere else.
import fs from 'node:fs';
import path from 'node:path';
import { parseCsv } from './questionnaire.mjs';

// O*NET OnLine importance (0–100) of the highest-rated element mapped to a ladder → a 10-rung band.
export const BANDS = [[70, 50, 60], [60, 40, 50], [50, 30, 40], [40, 20, 30], [0, 10, 20]];
export const bandFor = (imp) => { const b = BANDS.find(([min]) => imp >= min); return [b[1], b[2]]; };
export const FOUNDATIONS = ['Leadership', 'Communication', 'Reading', 'Entrepreneurship', 'Money'];
const SUPPORT_MIN = 50; // supporting ladders need an element rated 50 or more
const GAP_MIN = 60; // elements rated 60 or more with no ladder are listed as gaps
const MAX_SUPPORT = 6;

export function careerProfiles({ root, byId }) {
  const dir = path.join(root, 'catalog', 'career-profiles');
  if (!fs.existsSync(path.join(dir, 'pilot.json'))) return null;
  const pilot = JSON.parse(fs.readFileSync(path.join(dir, 'pilot.json'), 'utf8'));
  const imp = parseCsv(fs.readFileSync(path.join(dir, 'onet-importance.csv'), 'utf8'));
  const map = parseCsv(fs.readFileSync(path.join(dir, 'element-map.csv'), 'utf8'));
  const careers = pilot.careers.map((c) => {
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
    const FALLBACK = { Leadership: 'leadership', Communication: 'public-speaking', Reading: 'reading', Entrepreneurship: 'entrepreneurship', Money: 'personal-finance' };
    const foundations = FOUNDATIONS.flatMap((f) => {
      const hit = all.filter((e) => e.foundation === f).sort((a, b) => b.top - a.top);
      // No mapped element rated for this career: the lowest band, and say why.
      return (hit.length ? hit : [{ ladder: FALLBACK[f], foundation: f, basis: [], top: 0, band: bandFor(0) }]).map((e) => ({ ...e, group: f }));
    });
    const supporting = all.filter((e) => !e.foundation && e.top >= SUPPORT_MIN).sort((a, b) => b.top - a.top).slice(0, MAX_SUPPORT);
    const gaps = rows.filter((r) => !mapped.has(`${r.domain}|${r.element}`) && r.importance >= GAP_MIN && !(r.domain === 'skill' && r.element === 'Programming')).sort((a, b) => b.importance - a.importance);
    return { ...c, rows, foundations, supporting, gaps };
  });
  return { ...pilot, careers };
}

export function careerPages(ctx) {
  const { root, byId, esc, page, write, rungTrack, firstJob, orList, withArticle, iconImg, ui, draftChip, pct, ZONES } = ctx;
  const data = careerProfiles(ctx);
  if (!data) return 0;
  const csv = (f) => { const p = path.join(root, 'catalog', f); return fs.existsSync(p) ? parseCsv(fs.readFileSync(p, 'utf8')) : []; };
  const by = (rows) => Object.fromEntries(rows.map((r) => [r.onet_soc, r]));
  const facts = by(csv('career-data.csv')), traits = by(csv('career-traits.csv')), auto = by(csv('automation-exposure.csv'));
  const NOINDEX = '\n<meta name="robots" content="noindex, nofollow">';
  const rungAt = (l, n) => l.rungsData.find((r) => r.rung === n) || [...l.rungsData].reverse().find((r) => r.rung < n);
  const rungLink = (l, n) => { const r = l.rungsData.find((x) => x.rung === n); return r ? `<a href="/ladders/${l.id}/${r.key}/">rung ${n}</a>` : `rung ${n}`; };
  const css = `
.cp-band{position:relative;display:block;height:var(--rung-track-height-sm);border-radius:var(--radius-pill);background:var(--surface-sunken);margin:var(--space-2) 0 var(--space-1)}
.cp-band b{position:absolute;top:0;bottom:0;left:var(--lo);width:var(--w);border-radius:var(--radius-pill);background:var(--rung-track-fill)}
.cp-band i{position:absolute;top:0;bottom:0;left:var(--at);width:var(--border-thick);background:var(--text-muted)}
.cp-scale{display:flex;justify-content:space-between;font-size:var(--font-size-xs);color:var(--text-muted)}
.cp-list{list-style:none;padding:0;margin:0 0 var(--space-6)}
.cp-list>li{border-top:var(--border-hairline) solid var(--border);padding:var(--space-3) 0}
.cp-row{display:flex;align-items:center;gap:var(--space-2);flex-wrap:wrap}
.cp-row .cp-t{font-size:var(--font-size-lg);font-weight:var(--font-weight-bold);margin-left:auto;white-space:nowrap}
.cp-basis,.cp-what{font-size:var(--font-size-sm);color:var(--text-muted);margin:var(--space-1) 0 0}
.cp-group{font-size:var(--font-size-xs);font-weight:var(--font-weight-bold);letter-spacing:var(--font-letter-spacing-wide);text-transform:uppercase;color:var(--eyebrow)}
.cp-facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(14rem,1fr));gap:var(--space-3);margin:0 0 var(--space-6);padding:0;list-style:none}
.cp-facts li{border:var(--border-hairline) solid var(--border);border-radius:var(--radius-xl);padding:var(--space-3)}
.cp-facts b{display:block;font-size:var(--font-size-xs);color:var(--text-muted);font-weight:var(--font-weight-regular)}
.cp-kind{font-size:var(--font-size-xs);font-weight:var(--font-weight-bold);color:var(--eyebrow);text-transform:uppercase;letter-spacing:var(--font-letter-spacing-wide)}`;
  const DOMAIN = { skill: 'skill', knowledge: 'knowledge' };
  const basisText = (e) => !e.basis.length ? 'O*NET gives no rating for a related element for this career, so this ladder gets the lowest band.' : `O*NET importance: ${e.basis.map((r) => `${esc(r.element)} (${DOMAIN[r.domain]}) ${r.importance}`).join(', ')}`;
  const bandBar = (lo, hi, label) => `<span class="cp-band" role="img" aria-label="${esc(label)}" style="--lo:${pct(lo)};--w:${pct(hi - lo)}"><b></b></span><span class="cp-scale" aria-hidden="true"><span>0</span><span>50</span><span>100</span></span>`;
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
  const AUTO = { higher: 'higher exposure', some: 'some exposure', lower: 'lower exposure', unrated: 'not rated' };
  const ONET_CREDIT = (soc) => `Importance ratings from <a href="https://www.onetonline.org/link/details/${esc(soc)}">O*NET OnLine</a> (O*NET 31.0), retrieved ${esc(data.onet_retrieved)}, by the U.S. Department of Labor, Employment and Training Administration (USDOL/ETA), used under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. First Rungs mapped the ratings to its ladders and set the bands; USDOL/ETA has not approved, endorsed or tested these changes. O*NET&reg; is a trademark of USDOL/ETA.`;

  for (const c of data.careers) {
    const l = byId[c.primary];
    const fj = firstJob(l);
    const f = facts[c.onet_soc] || {}, t = traits[c.onet_soc] || {}, a = auto[c.onet_soc] || {};
    const fjRung = fj ? l.rungsData.find((r) => r.rung === fj.rung) : null;
    const entry = c.entry || null; // the career's own entry point when it sits above the field's first job
    const entryRung = entry ? l.rungsData.find((r) => r.rung === entry.rung) : null;
    const roleText = (roles, r) => { const t = orList(roles.map(withArticle)); return r && roles.length === 1 && r.title.toLowerCase().includes(roles[0].toLowerCase()) ? '' : `, as ${t}`; };
    const body = `<p class="eyebrow">Career · pilot</p>
<h1>${esc(c.title)}</h1>
<div class="banner">${ui('status-draft', 20)}<p><strong>Pilot for review.</strong> One of five trial career pages. The targets are a guide, not a hiring rule; employers set their own requirements, and any minimum age set by law or an employer always applies.</p></div>
<p class="lede">Where a young person should stand on First Rungs ladders to start work as ${esc(c.role)}, and how to build that experience before an employer will pay for it.</p>
<ul class="cp-facts">
<li><b>Main field ladder</b><a href="/ladders/${l.id}/">${esc(l.name)}</a></li>
${fj ? `<li><b>First job in the field</b>${rungLink(l, fj.rung)}: ${esc(fjRung?.title || '')}${esc(roleText(fj.roles, fjRung))}</li>` : ''}
${entry ? `<li><b>Entry as ${esc(c.role.replace(/^an? /, ''))}</b>${rungLink(l, entry.rung)}: ${esc(entryRung?.title || '')}</li>` : ''}
${f.zone_note ? `<li><b>Typical preparation (O*NET job zone ${esc(f.job_zone)})</b>${esc(f.zone_note)}</li>` : ''}
${a.overall_band ? `<li><b>AI and robots</b>${esc(AUTO[a.overall_band] || a.overall_band)} · <a href="/glossary/">what this means</a></li>` : ''}
${t.styles ? `<li><b>Work habits O*NET rates highest</b>${esc(t.styles.split(';').join(', '))}</li>` : ''}
${t.values ? `<li><b>What the work rewards</b>${esc(t.values.split(';').join(', '))}</li>` : ''}
</ul>
<h2 id="main-ladder">1. The main field ladder</h2>
<p>${esc(l.name)} is the ladder this career climbs. ${fj ? `A typical entry-level hire in the field starts at about rung ${fj.rung}.${entry ? ` Work as ${esc(c.role)} starts at rung ${entry.rung}.` : ''} First Rungs' aim is for a young person to be past the first job by the time they look for work.` : ''}</p>
${rungTrack(l)}
${l.who_masters?.summary ? `<p class="cp-what"><b>Who masters it.</b> ${esc(String(l.who_masters.summary).trim())} <a href="/ladders/${l.id}/#who-masters">More</a></p>` : ''}
<h2 id="foundations">2. Foundation ladders</h2>
<p>Every career draws on the same foundations. These are the target bands for this one.</p>
<ul class="cp-list">${c.foundations.map((e) => targetItem(e, { group: true })).join('')}</ul>
<h2 id="supporting">3. Supporting ladders</h2>
<p>Other field ladders this career rates as important, highest first.</p>
<ul class="cp-list">${c.supporting.map((e) => targetItem(e)).join('') || '<li>None rated 50 or more.</li>'}</ul>
${c.gaps.length ? `<p class="cp-basis"><b>Rated important but not yet on a ladder:</b> ${c.gaps.map((r) => `${esc(r.element)} (${r.importance})`).join(', ')}.</p>` : ''}
<h2 id="experience">4. Build experience before the job</h2>
<p>Ways to earn real experience before anyone hires you, and the rungs each one shows. Programs are run by the organizations named; check their age rules and requirements.</p>
<ul class="cp-list">${c.experience.map(expItem).join('')}</ul>
<h2 id="method">How the targets are set</h2>
<p>O*NET rates how important each skill and knowledge area is to this career on a 0 to 100 scale. First Rungs maps each one to a ladder and turns the highest rating into a 10-rung band: 70 and above sets 50–60; 60–69 sets 40–50; 50–59 sets 30–40; 40–49 sets 20–30; below 40 sets 10–20. Supporting ladders appear only when rated 50 or more. <a href="/careers/#method">Full method</a></p>
<p class="cp-basis">${ONET_CREDIT(c.onet_soc)} Automation bands: First Rungs' method (ae1) from published research.</p>`;
    write(`careers/${c.slug}`, page({ title: `${c.title} (pilot)`, desc: `Target rungs on First Rungs ladders for ${c.title.toLowerCase()}, and ways to build experience before the first job.`, crumbs: '<a href="/">Home</a> / <a href="/careers/">Careers (pilot)</a>', head: NOINDEX, css, body }));
  }

  const idx = `<p class="eyebrow">Careers · pilot</p><h1>Career pages (pilot)</h1>
<div class="banner">${ui('status-draft', 20)}<p><strong>Pilot for review.</strong> Five trial pages, one from each of five kinds of work. Not linked from the rest of the site.</p></div>
<p class="lede">Each career page shows the main field ladder and its first job, decisive target bands on the foundation and supporting ladders, and ways to build experience before the first job.</p>
<ul class="cp-list">${data.careers.map((c) => { const l = byId[c.primary]; return `<li><div class="cp-row">${iconImg(l, 28)}<a href="/careers/${c.slug}/"><b>${esc(c.title)}</b></a></div><p class="cp-what">Main ladder: ${esc(l.name)}${firstJob(l) ? ` · first job at rung ${firstJob(l).rung}` : ''}</p></li>`; }).join('')}</ul>
<h2 id="method">Method</h2>
<ol>
<li><b>Ratings.</b> O*NET rates how important each of its skills and knowledge areas is to each career, 0 to 100. The pilot uses O*NET 31.0 ratings as shown on O*NET OnLine.</li>
<li><b>Mapping.</b> First Rungs maps each rated element to the ladder that builds it, for example Speaking to Public Speaking, Reading Comprehension to Reading, Writing and English Language to Writing, Coordination and Management of Personnel Resources to Leadership, Persuasion and Management of Financial Resources to Entrepreneurship. The full table is in the repository (catalog/career-profiles/element-map.csv). Elements the career's main ladder already covers are not repeated.</li>
<li><b>Bands.</b> A ladder's band comes from the highest-rated element mapped to it: 70 and above sets rungs 50–60, the commit line, which is the ceiling; 60–69 sets 40–50; 50–59 sets 30–40; 40–49 sets 20–30; below 40 sets 10–20. Every band is 10 rungs wide.</li>
<li><b>What appears.</b> The five foundations (Leadership; Communication, as Public Speaking and Writing; Reading; Entrepreneurship; Money, as Personal Finance) always appear. Up to six supporting ladders appear when rated 50 or more. Elements rated 60 or more with no ladder yet are listed as gaps.</li>
<li><b>Limits.</b> Importance says how much an element matters, not how much of it a new hire has. The bands are a guide that the full data pass and expert review will refine.</li>
</ol>`;
  write('careers', page({ title: 'Career pages (pilot)', desc: 'Pilot career pages: target rungs on First Rungs ladders, and ways to build experience before the first job.', crumbs: '<a href="/">Home</a>', head: NOINDEX, css, body: idx }));
  return data.careers.length;
}
