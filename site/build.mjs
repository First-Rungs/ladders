// Builds firstrungs.org as static HTML from the ladder files in ../ladders.
// Usage: node site/build.mjs  → writes site/dist/
// Apache-2.0. No accounts, no tracking, no kid data.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';
import matter from 'gray-matter';
import { FORMS, COMMON } from '../api/_forms.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const out = path.join(here, 'dist');
const REPO = 'https://github.com/First-Rungs/ladders';
const FEATURED = ['skiing', 'snowboarding'];

// ---------- helpers ----------
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const inline = (s) => esc(s)
  .replace(/\[([^\]]+)\]\(((?:https:\/\/|\/)[^)\s]*)\)/g, '<a href="$2">$1</a>')
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  .replace(/\*([^*]+)\*/g, '<em>$1</em>')
  .replace(/`([^`]+)`/g, '<code>$1</code>');
function md(text, shift = 1) {
  const blocks = []; let list = null; let para = [];
  const flush = () => { if (para.length) { blocks.push(`<p>${inline(para.join(' '))}</p>`); para = []; } if (list) { blocks.push(`<ul>${list.map((l) => `<li>${inline(l)}</li>`).join('')}</ul>`); list = null; } };
  for (const raw of String(text || '').split('\n')) {
    const line = raw.trimEnd();
    if (!line.trim()) { flush(); continue; }
    const h = line.match(/^(#{2,4})\s+(.*)$/);
    if (h) { flush(); const lv = Math.min(h[1].length + shift, 4); blocks.push(`<h${lv}>${inline(h[2])}</h${lv}>`); continue; }
    if (/^\|.*\|$/.test(line.trim())) { flush(); (md._t ||= []).push(line.trim()); continue; }
    if (md._t) { blocks.push(table(md._t)); md._t = null; }
    const li = line.match(/^\s*[-*]\s+(.*)$/);
    if (li) { if (para.length) { blocks.push(`<p>${inline(para.join(' '))}</p>`); para = []; } (list ||= []).push(li[1]); continue; }
    if (list) flush();
    para.push(line.trim());
  }
  flush();
  if (md._t) { blocks.push(table(md._t)); md._t = null; }
  return blocks.join('\n');
}
function table(rows) {
  const cells = (r) => r.replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
  const body = rows.filter((r) => !/^\|[\s:|-]+\|$/.test(r));
  const [head, ...rest] = body;
  return `<table><tr>${cells(head).map((c) => `<th>${inline(c)}</th>`).join('')}</tr>${rest.map((r) => `<tr>${cells(r).map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</table>`;
}
function write(rel, html) {
  const file = path.join(out, rel, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}
const FACET = { head: 'Head', hands: 'Hands', heart: 'Heart' };
const KIND_LABEL = { book: 'Book', video: 'Video', course: 'Course', program: 'Program', tool: 'Tool', website: 'Website', article: 'Article', audio: 'Audio' };

// ---------- load ladders ----------
const ladders = [];
const ldir = path.join(root, 'ladders');
for (const id of fs.readdirSync(ldir)) {
  const hfile = path.join(ldir, id, 'ladder.yaml');
  if (!fs.existsSync(hfile)) continue;
  const h = YAML.parse(fs.readFileSync(hfile, 'utf8'));
  const rdir = path.join(ldir, id, 'rungs');
  const rungs = fs.existsSync(rdir) ? fs.readdirSync(rdir).filter((f) => f.endsWith('.md')).map((f) => {
    const g = matter(fs.readFileSync(path.join(rdir, f), 'utf8'));
    return { ...g.data, body: g.content, file: f };
  }) : [];
  if (h.size === 'skill') rungs.sort((a, b) => a.order - b.order);
  else rungs.sort((a, b) => a.rung - b.rung);
  for (const r of rungs) r.key = h.size === 'skill' ? r.slug : String(r.rung);
  const cl = path.join(ldir, id, 'CHANGELOG.md');
  const af = path.join(root, 'articles', `${id}.md`);
  const article = fs.existsSync(af) ? matter(fs.readFileSync(af, 'utf8')) : null;
  ladders.push({ ...h, article, rungsData: rungs, changelog: fs.existsSync(cl) ? fs.readFileSync(cl, 'utf8').replace(/^# .*\n/, '') : '' });
}
// Icons: icons/<name>.svg, shared by a skill ladder and its field ladder (ladder.yaml `icon`), else the ladder id.
const iconDir = path.join(root, 'icons');
const iconFor = (l) => { const n = l.icon || l.id; return fs.existsSync(path.join(iconDir, `${n}.svg`)) ? n : 'ladder'; };
const iconImg = (l, size = 48) => `<img class="ico" src="/icons/${iconFor(l)}.svg" width="${size}" height="${size}" alt="" loading="lazy">`;
const byId = Object.fromEntries(ladders.map((l) => [l.id, l]));
ladders.sort((a, b) => (FEATURED.indexOf(a.id) + 1 || 99) - (FEATURED.indexOf(b.id) + 1 || 99) || a.name.localeCompare(b.name));

// ---------- layout ----------
const MARK = `<svg class="mark" viewBox="0 0 32 40" aria-hidden="true"><path d="M8 2v36M24 2v36" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M8 33h16M8 25h16" stroke="#0B7A53" stroke-width="4" stroke-linecap="round"/><path d="M8 17h16M8 9h16" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity=".3"/></svg>`;
const CSS = `
@font-face{font-family:'Atkinson Hyperlegible Next';font-weight:400;font-display:swap;src:url(/fonts/atkinson-hyperlegible-next-latin-400-normal.woff2) format('woff2')}@font-face{font-family:'Atkinson Hyperlegible Next';font-weight:700;font-display:swap;src:url(/fonts/atkinson-hyperlegible-next-latin-700-normal.woff2) format('woff2')}
:root{--ink:#14181F;--green:#0B7A53;--muted:#5b6370;--line:#e4e7eb;--wash:#f4f7f5}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}
body{margin:0;background:#fff;color:var(--ink);font:17px/1.6 "Atkinson Hyperlegible Next","Atkinson Hyperlegible",system-ui,sans-serif}
a{color:var(--green);text-underline-offset:2px}a:hover{text-decoration-thickness:2px}
.wrap{max-width:880px;margin:0 auto;padding:0 20px}
header.site{border-bottom:1px solid var(--line)}header.site .wrap{display:flex;align-items:center;justify-content:space-between;height:64px;gap:16px}
.brand{display:flex;align-items:center;gap:10px;white-space:nowrap;flex-shrink:0;color:var(--ink);text-decoration:none;font-weight:700;font-size:20px;letter-spacing:-.01em}
.mark{width:22px;height:28px;color:var(--ink)}
nav.top a{color:var(--ink);text-decoration:none;margin-left:20px;font-size:15px}nav.top a:hover{color:var(--green)}
header.site{position:relative}.mnav{display:none}
.mnav summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:8px;padding:8px 12px;border:1px solid var(--line);border-radius:999px;font-size:15px;font-weight:700;user-select:none}
.mnav summary::-webkit-details-marker{display:none}
.bars,.bars::before,.bars::after{display:block;width:16px;height:2px;background:var(--ink);border-radius:2px;position:relative;transition:transform .15s}
.bars::before,.bars::after{content:"";position:absolute;left:0}.bars::before{top:-5px}.bars::after{top:5px}
.mnav[open] .bars{background:transparent}.mnav[open] .bars::before{top:0;transform:rotate(45deg)}.mnav[open] .bars::after{top:0;transform:rotate(-45deg)}
.mnav nav{position:absolute;left:0;right:0;top:64px;background:#fff;border-bottom:1px solid var(--line);box-shadow:0 12px 24px rgba(20,24,31,.08);padding:8px 20px 16px;z-index:10}
.mnav nav a{display:block;padding:14px 0;border-bottom:1px solid var(--line);color:var(--ink);text-decoration:none;font-size:18px;font-weight:700}.mnav nav a:last-child{border-bottom:0}
main{padding:40px 0 64px}
h1{font-size:40px;line-height:1.15;letter-spacing:-.02em;margin:0 0 12px}h2{font-size:24px;margin:40px 0 12px}h3{font-size:19px;margin:28px 0 8px}
.lede{font-size:20px;color:var(--muted);margin:0 0 28px;max-width:640px}
.tag{display:inline-block;font-size:13px;font-weight:700;border:1px solid var(--line);border-radius:999px;padding:2px 10px;margin:0 6px 6px 0;color:var(--muted)}
.tag.draft{border-color:#e9c46a;background:#fff8e6;color:#7a5a00}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:16px;margin:16px 0}
.card{display:block;border:1px solid var(--line);border-radius:14px;padding:20px;color:var(--ink);text-decoration:none;transition:border-color .15s}
.card:hover{border-color:var(--green)}.card h3{margin:6px 0 6px}.card p{margin:0;color:var(--muted);font-size:15px}
.hero{padding:24px 0 8px}.hero .tagline{color:var(--green);font-weight:700;font-size:15px;letter-spacing:.04em;text-transform:uppercase;margin:0 0 10px}
.rungs{list-style:none;padding:0;margin:16px 0;counter-reset:r}
.rungs li{border-left:4px solid var(--line);padding:10px 0 10px 18px;margin:0}
.notice a{color:var(--green)}input[type=url]{width:100%;font:inherit;font-size:15px;border:1px solid #c9ced6;border-radius:10px;padding:8px 10px;margin:4px 0 10px}
.tile{display:inline-flex;align-items:center;justify-content:center;width:64px;height:64px;border-radius:16px;background:var(--wash);border:1px solid var(--line);margin-bottom:10px}.tile.big{width:84px;height:84px;border-radius:20px;margin:0}
.lhead{display:flex;gap:18px;align-items:center;margin-bottom:8px}.lhead h1{margin:4px 0 0}@media(max-width:640px){.tile.big{width:64px;height:64px}.tile.big .ico{width:44px;height:44px}}
.rv-rung{border:1px solid var(--line);border-radius:14px;padding:16px 18px;margin:16px 0}
.rv-cd{border-top:1px solid var(--line);padding:12px 0}.rv-cd:first-of-type{border-top:0}
.rv-opts{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}.rv-opts label{border:1px solid var(--line);border-radius:999px;padding:4px 12px;font-size:14px;cursor:pointer}
.rv-opts input{margin-right:6px}.rv-opts label:has(input:checked){border-color:var(--green);background:var(--wash)}
textarea,input[type=text],input[type=email]{width:100%;font:inherit;font-size:15px;border:1px solid #c9ced6;border-radius:10px;padding:8px 10px;margin:4px 0 10px}
textarea{min-height:64px;resize:vertical}label.f{display:block;font-weight:700;font-size:15px;margin-top:8px}
.hint{color:var(--muted);font-size:14px;margin:0}.hp{position:absolute;left:-9999px}
button.send{background:var(--green);color:#fff;border:0;border-radius:999px;padding:12px 24px;font:inherit;font-weight:700;cursor:pointer}button.send:disabled{opacity:.5}
.notice{border-radius:12px;padding:12px 16px;margin:16px 0}.notice.ok{background:var(--wash);border:1px solid #b9dccb}.notice.err{background:#fdf0ee;border:1px solid #efc2bb}
.rungs li:hover{border-left-color:var(--green)}.rungs a{font-weight:700;text-decoration:none}.rungs .sum{color:var(--muted);font-size:15px;margin:2px 0 0}
.num{display:inline-block;min-width:28px;color:var(--muted);font-weight:700}
.cando{border:1px solid var(--line);border-radius:12px;padding:12px 16px;margin:10px 0}
.cando .facet{font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--green)}
.cando p{margin:4px 0}.cando .check{color:var(--muted);font-size:14px}.cando code{font-size:12px;color:var(--muted)}
.banner{background:#fff8e6;border:1px solid #f0d58a;border-radius:12px;padding:12px 16px;margin:0 0 24px;font-size:15px}
.gate{background:#fdf0ee;border:1px solid #efc2bb;border-radius:12px;padding:12px 16px;margin:12px 0;font-size:15px}
.crumbs{font-size:14px;color:var(--muted);margin:0 0 16px}.crumbs a{color:var(--muted)}
.pager{display:flex;justify-content:space-between;gap:12px;margin-top:40px;border-top:1px solid var(--line);padding-top:16px}
footer{border-top:1px solid var(--line);color:var(--muted);font-size:14px;padding:24px 0 40px}footer a{color:var(--muted)}
figure.chart{margin:20px 0;max-width:560px}figure.chart svg{display:block;width:100%;height:auto}.tablewrap{overflow-x:auto;-webkit-overflow-scrolling:touch}.tablewrap table{min-width:640px}.article p em,.article figcaption{color:var(--muted);font-size:14px}
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:16px}@media(max-width:700px){nav.top{display:none}.mnav{display:block}}
@media(max-width:640px){.grid2{grid-template-columns:1fr}body{font-size:16px}h1{font-size:30px}h2{font-size:21px;margin-top:32px}.lede{font-size:18px}main{padding:28px 0 48px}.wrap{padding:0 18px}.card{padding:16px}.tag{font-size:12px;padding:2px 8px}.cando{padding:10px 12px}footer{font-size:13px}}
table{border-collapse:collapse;width:100%;font-size:15px}td,th{border-bottom:1px solid var(--line);padding:8px 6px;text-align:left;vertical-align:top}`;
function page({ title, desc, body, crumbs }) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title ? `${title} · First Rungs` : 'First Rungs · Climb the first rungs early')}</title>
<meta name="description" content="${esc(desc || 'Open capability ladders for youth, from 0 to 100, in every field.')}">
<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(MARK.replace('class="mark"', 'xmlns="http://www.w3.org/2000/svg"').replace(/currentColor/g, '#14181F'))}">
<style>${CSS}</style></head><body>
<header class="site"><div class="wrap"><a class="brand" href="/">${MARK}first rungs</a>
<nav class="top" aria-label="Main"><a href="/ladders/">Ladders</a><a href="/how-it-works/">How it works</a><a href="/contribute/">Contribute</a></nav>
<details class="mnav"><summary aria-label="Menu"><span class="bars" aria-hidden="true"></span><span class="mlabel">Menu</span></summary>
<nav aria-label="Main"><a href="/ladders/">Ladders</a><a href="/how-it-works/">How it works</a><a href="/contribute/">Contribute</a><a href="/about/">About</a></nav></details></div></header>
<main><div class="wrap">${crumbs ? `<p class="crumbs">${crumbs}</p>` : ''}${body}</div></main>
<footer><div class="wrap">First Rungs · open capability ladders for youth · Ladders <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, code <a href="https://www.apache.org/licenses/LICENSE-2.0">Apache 2.0</a> · <a href="/about/">About</a> · <a href="/governance/">Governance</a> · <a href="/conduct/">Code of conduct</a> · <a href="${REPO}">Source</a></div></footer>
</body></html>`;
}
const draftBanner = (l) => l.status === 'draft' ? `<div class="banner"><strong>Draft.</strong> Written and checked, but not yet reviewed by named experts in ${esc(l.name.toLowerCase())}. <a href="/ladders/${l.id}/review/">Help review this ladder</a> or <a href="/contribute/#nominate">nominate an expert</a>.</div>` : '';
const tags = (l) => `<span class="tag">${l.size === 'skill' ? 'Skill ladder' : 'Field ladder'}</span><span class="tag">${l.kind === 'reference' ? 'Reference' : 'Authored'}</span>${l.status === 'draft' ? '<span class="tag draft">Draft</span>' : ''}<span class="tag">v${esc(l.version)}</span>`;
const rungLabel = (l, r) => l.size === 'skill' ? `${r.order}` : `${r.rung}`;
const summaryOf = (r) => { const m = String(r.body).match(/## Summary\s+([\s\S]*?)(?=\n## |$)/); return m ? m[1].trim().split('\n')[0] : ''; };
// Reference ladders: every major standard side by side (external_standard is one standard or a list).
const standardsOf = (l) => l.kind !== 'reference' ? [] : (Array.isArray(l.external_standard) ? l.external_standard : (l.external_standard ? [l.external_standard] : []));
const levelsAt = (s, n) => (s.level_mapping || []).filter((m) => m.rung === n);
const levelLink = (s, m) => `<a href="${esc(m.url || s.url)}">${esc(m.external_level)}</a>`;
const standardsTable = (l) => {
  const stds = standardsOf(l);
  if (!stds.length) return '';
  const rows = (l.rungsData.length ? l.rungsData.map((r) => r.rung) : (l.rungs || [])).map((n) => {
    const r = l.rungsData.find((x) => x.rung === n);
    return `<tr><td>${r ? `<a href="/ladders/${l.id}/${r.key}/">${n}</a>` : n}</td>${stds.map((s) => `<td>${levelsAt(s, n).map((m) => levelLink(s, m)).join(', ') || '<span class="hint">no level here</span>'}</td>`).join('')}</tr>`;
  }).join('');
  return `<h2>The standards, side by side</h2><p>Each level name links to its publisher. The placements are First Rungs' own; the descriptions belong to the publishers, so read them there.</p>
<table><tr><th>Rung</th>${stds.map((s) => `<th><a href="${esc(s.url)}">${esc(s.name)}</a></th>`).join('')}</tr>${rows}</table>
${stds.filter((s) => s.note).map((s) => `<p class="hint"><strong>${esc(s.name)}.</strong> ${inline(s.note)}</p>`).join('')}`;
};
const ladderCard = (l) => `<a class="card" href="/ladders/${l.id}/"><span class="tile">${iconImg(l, 40)}</span><div>${tags(l)}</div><h3>${esc(l.name)}</h3><p>${esc(l.summary)}</p></a>`;

// ---------- pages ----------
fs.rmSync(out, { recursive: true, force: true });
const featured = ladders.filter((l) => FEATURED.includes(l.id));
const others = ladders.filter((l) => !FEATURED.includes(l.id));

write('', page({ body: `
<section class="hero"><p class="tagline">Climb the first rungs early</p>
<h1>Open capability ladders for youth, from 0 to 100, in every field.</h1>
<p class="lede">AI and robots are taking the first rungs of more careers every year. First Rungs lays out clear, checkable steps in head, hands and heart, so kids can find what they were born to do and climb its first rungs early.</p></section>
<h2>Ready for this ski season</h2><div class="cards">${featured.map(ladderCard).join('')}</div>
${others.length ? `<h2>More ladders</h2><div class="cards">${others.map(ladderCard).join('')}</div>` : ''}
<h2>Use a ladder</h2>
<div class="grid2"><div><h3>Kids and parents</h3><p>Pick a ladder, find the rung you're on, and aim at the next one. Every rung lists what you can do, how a mentor checks it, and free ways to learn.</p></div>
<div><h3>Mentors</h3><p>A learner who can say "I'm on this rung; help me reach the next" hands you a ready plan. Each can-do says how to check it.</p></div></div>
<p><a href="/how-it-works/">How First Rungs works</a> · <a href="/contribute/">Help build it</a></p>` }));

write('ladders', page({ title: 'Ladders', crumbs: '<a href="/">Home</a>', body: `<h1>Ladders</h1><p class="lede">${ladders.length} published so far, every one labelled honestly. Hundreds more are catalogued and on the way.</p><div class="cards">${ladders.map(ladderCard).join('')}</div>` }));

for (const l of ladders) {
  const rs = l.rungsData;
  const ct = (l.counts_toward || []).map((c) => byId[c.ladder] ? `<a href="/ladders/${c.ladder}/">${esc(byId[c.ladder].name)}</a> rung ${c.rung}` : `the ${esc(c.ladder.replace(/-field$/, ''))} field ladder, rung ${c.rung} (coming later)`).join('; ');
  const scaleNote = l.size === 'skill'
    ? `<p>A <strong>skill ladder</strong>: ${rs.length} named rungs that end where most people stop.${ct ? ` Finishing it counts toward ${ct}.` : ''}</p>`
    : `<p>A <strong>field ladder</strong>: 0 knows nothing; 100 is master level, what a highly capable 24-year-old can do.</p>`;
  const refNote = l.kind === 'reference' ? `<p>A <strong>reference ladder</strong>: First Rungs writes no can-dos here. Leading institutions already define this field well, so we place their levels on our 0 to 100 scale and point to them.</p>` : '';
  write(`ladders/${l.id}`, page({ title: l.name, desc: l.summary, crumbs: `<a href="/">Home</a> / <a href="/ladders/">Ladders</a>`, body: `
${draftBanner(l)}<div class="lhead"><span class="tile big">${iconImg(l, 56)}</span><div><div>${tags(l)}</div><h1>${esc(l.name)}</h1></div></div><p class="lede">${esc(l.summary)}</p>
${scaleNote}${refNote}<p><strong>Why it matters.</strong> ${esc(l.why_it_matters)}</p>
${l.article ? `<p><a href="/ladders/${l.id}/opportunities/"><strong>What ${l.size === 'skill' ? 'finishing' : 'reaching 100 on'} this ladder opens up</strong></a>: jobs, pay, growth and how AI is changing the first rungs, with every number cited.</p>` : ''}
${standardsTable(l)}<h2>The rungs</h2><ol class="rungs">${rs.map((r) => `<li><span class="num">${rungLabel(l, r)}</span><a href="/ladders/${l.id}/${r.key}/">${esc(r.title)}</a><p class="sum">${esc(summaryOf(r))}</p></li>`).join('')}</ol>
${rs.some((r) => (r.safety || []).length) ? `<h2>Safety Gates</h2><p>Some can-dos need a parent, instructor or other qualified adult to confirm them. They're marked on each rung.</p>` : ''}
<h2>About this ladder</h2><p><strong>Scope.</strong> ${esc(l.scope)}</p>
${(l.sources || []).length ? `<p><strong>Sources consulted</strong> (cited, never copied): ${l.sources.map((s) => `<a href="${esc(s.url)}">${esc(s.title)}</a> (${esc(s.publisher)})`).join('; ')}.</p>` : ''}
<p><strong>Contributors.</strong> ${(l.contributors_and_reviewers || []).map((c) => `${esc(c.name)}, ${esc(c.role)}`).join('; ')}. <strong>Maintainers:</strong> ${(l.maintainers || []).length ? l.maintainers.map(esc).join(', ') : 'none yet; we are looking for them.'}</p>
<h2>Help improve it</h2><p><a href="/ladders/${l.id}/review/">Review this ladder</a> · <a href="/contribute/suggest/?ladder=${l.id}">Suggest a change</a> · <a href="/contribute/nominate/?ladder=${l.id}">Nominate an expert</a></p>
${l.changelog ? `<h2>Changelog</h2>${md(l.changelog)}` : ''}
<p class="hint">Developers: <a href="${REPO}/tree/main/ladders/${l.id}">source files</a> and <a href="/developers/">file format</a>.</p>` }));

  if (l.article) {
    // articles/<id>.md → /ladders/<id>/opportunities/. Chart lines `![alt](data/<id>/<chart>.svg)` are inlined as SVG.
    const src = String(l.article.content).replace(/^# .*\n/m, '');
    const figs = [];
    const text = src.replace(/^!\[([^\]]*)\]\((data\/[a-z0-9-]+\/[a-z0-9-]+\.svg)\)\s*$/gm, (m, alt, rel) => {
      const f = path.join(root, 'articles', rel);
      if (!fs.existsSync(f)) throw new Error(`articles/${l.id}.md: missing chart ${rel}`);
      figs.push(`<figure class="chart" aria-label="${esc(alt)}">${fs.readFileSync(f, 'utf8')}</figure>`);
      return `\n@@FIG${figs.length - 1}@@\n`;
    });
    const html = md(text, 0).replace(/<p>@@FIG(\d+)@@<\/p>/g, (m, n) => figs[n]).replace(/<table>/g, '<div class="tablewrap"><table>').replace(/<\/table>/g, '</table></div>');
    const title = l.article.data.title || `What ${l.name} opens up`;
    write(`ladders/${l.id}/opportunities`, page({ title, desc: `Jobs, pay, growth and how AI is changing the first rungs: what the ${l.name} ladder opens up.`, crumbs: `<a href="/">Home</a> / <a href="/ladders/">Ladders</a> / <a href="/ladders/${l.id}/">${esc(l.name)}</a>`, body: `
${l.article.data.status === 'draft' ? `<div class="banner"><strong>Draft.</strong> Numbers as of ${esc(l.article.data.numbers_as_of || '')}. Not yet reviewed by named experts. <a href="${REPO}/blob/main/articles/${l.id}.md">Source and data</a>.</div>` : ''}<h1>${esc(title)}</h1><div class="article">${html}</div>
<p class="hint"><a href="/ladders/${l.id}/">Back to the ${esc(l.name)} ladder</a> · <a href="${REPO}/tree/main/articles/data/${l.id}">Chart data (CSV)</a></p>` }));
  }

  rs.forEach((r, i) => {
    const prev = rs[i - 1], next = rs[i + 1];
    const gates = new Map((r.safety || []).map((s) => [s.can_do, s.why]));
    const body = String(r.body).replace(/## Summary\s+[\s\S]*?(?=\n## |$)/, '');
    const checks = [...new Set((r.can_dos || []).map((c) => c.mentor_check).filter(Boolean))];
    const sharedCheck = checks.length === 1 && (r.can_dos || []).length > 1 ? checks[0] : null;
    write(`ladders/${l.id}/${r.key}`, page({ title: `${l.name}: ${r.title}`, desc: summaryOf(r), crumbs: `<a href="/">Home</a> / <a href="/ladders/">Ladders</a> / <a href="/ladders/${l.id}/">${esc(l.name)}</a>`, body: `
${draftBanner(l)}<p class="tag">${l.size === 'skill' ? `Rung ${r.order} of ${rs.length}` : `Rung ${r.rung}`}</p><h1>${esc(r.title)}</h1><p class="lede">${esc(summaryOf(r))}</p>
${standardsOf(l).length ? `<h2>Standards at this rung</h2><ul>${standardsOf(l).map((s) => { const ms = levelsAt(s, r.rung); return `<li><a href="${esc(s.url)}">${esc(s.name)}</a>: ${ms.length ? ms.map((m) => `${levelLink(s, m)}${m.note ? ` (${inline(m.note)})` : ''}`).join('; ') : 'no level here'}</li>`; }).join('')}</ul><p class="hint">These placements are First Rungs' own; where a publisher has not linked its levels to the others, the placement is our judgment. Read each level's description at its publisher.</p>` : ''}
${(r.can_dos || []).length ? '<h2>Can-dos</h2>' : ''}${(r.can_dos || []).map((c) => `<div class="cando"><span class="facet">${FACET[c.facet]}</span><p>${inline(c.text)}</p>${c.mentor_check && !sharedCheck ? `<p class="check">How a mentor checks it: ${inline(c.mentor_check)}</p>` : ''}${gates.has(c.id) ? `<p class="check"><strong>Safety Gate:</strong> ${inline(gates.get(c.id))}</p>` : ''}<code>${esc(c.id)}</code></div>`).join('')}
${sharedCheck ? `<h2>How a mentor checks it</h2><p>${inline(sharedCheck)}</p>` : ''}
${md(body)}
${l.kind === 'reference' && (r.credentials || []).length && !/^## Credentials/m.test(body) ? `<h2>Credentials</h2><ul>${r.credentials.map((c) => `<li>${c.url ? `<a href="${esc(c.url)}">${esc(c.credential)}</a>` : esc(c.credential)} (${esc(c.issuer)})</li>`).join('')}</ul>` : ''}
${(r.ways_to_learn || []).length ? '<h2>Ways to learn</h2>' : ''}<ul>${(r.ways_to_learn || []).map((w) => `<li>${KIND_LABEL[w.kind] || esc(w.kind)}: ${w.url ? `<a href="${esc(w.url)}">${esc(w.title)}</a>` : esc(w.title)}${w.sponsor ? ' (sponsor)' : ''}</li>`).join('')}</ul>
<p class="hint" style="margin-top:24px">Something wrong or missing on this rung? <a href="/contribute/suggest/?ladder=${l.id}&amp;rung=${encodeURIComponent(l.size === 'skill' ? r.title : String(r.rung))}">Suggest a change</a>, or <a href="/ladders/${l.id}/review/">review the whole ladder</a>.</p>
<div class="pager"><span>${prev ? `← <a href="/ladders/${l.id}/${prev.key}/">${esc(prev.title)}</a>` : ''}</span><span>${next ? `<a href="/ladders/${l.id}/${next.key}/">${esc(next.title)}</a> →` : ''}</span></div>` }));
  });
}


// ---------- review pages (no GitHub account needed) ----------
const REVIEW_JS = `
(function(){
  var f=document.getElementById('rv'); if(!f) return;
  var key='fr-review-'+f.dataset.ladder, t0=Date.now();
  function save(){try{var o={};new FormData(f).forEach(function(v,k){if(k!=='website')o[k]=v});o.credit=f.elements.credit.checked?'1':'';localStorage.setItem(key,JSON.stringify(o))}catch(e){}}
  try{var saved=JSON.parse(localStorage.getItem(key)||'null');if(saved){Object.keys(saved).forEach(function(k){var els=f.querySelectorAll('[name="'+k+'"]');els.forEach(function(el){if(el.type==='radio'){el.checked=(el.value===saved[k])}else if(el.type==='checkbox'){el.checked=!!saved[k]}else{el.value=saved[k]}})})}}catch(e){}
  f.addEventListener('input',save);f.addEventListener('change',save);
  f.addEventListener('submit',function(ev){
    ev.preventDefault();
    var fd=new FormData(f), msg=document.getElementById('rv-msg'), btn=f.querySelector('button.send');
    var rungs=[].map.call(f.querySelectorAll('.rv-rung'),function(r){
      var k=r.dataset.key;
      return {label:r.dataset.label,title:r.dataset.title,pitch:fd.get('pitch-'+k)||'',missing:fd.get('missing-'+k)||'',
        canDos:[].map.call(r.querySelectorAll('.rv-cd'),function(c){var id=c.dataset.id;return {id:id,text:c.dataset.text,verdict:fd.get('v-'+id)||'keep',note:fd.get('n-'+id)||''}})};
    });
    var body={ladder:f.dataset.ladder,ladderName:f.dataset.name,name:fd.get('name')||'',expertise:fd.get('expertise')||'',email:fd.get('email')||'',
      credit:!!fd.get('credit'),overall:fd.get('overall')||'',website:fd.get('website')||'',elapsedSeconds:Math.round((Date.now()-t0)/1000),rungs:rungs};
    btn.disabled=true;msg.className='notice';msg.textContent='Sending…';
    fetch('/api/review/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
      .then(function(r){return r.json().then(function(j){return {ok:r.ok&&j.ok,j:j}})})
      .then(function(x){
        if(x.ok){try{localStorage.removeItem(key)}catch(e){}msg.className='notice ok';msg.innerHTML='<strong>Thank you.</strong> Your review is in, and the First Rungs team will work through it. '+(x.j.url?'You can follow it <a href="'+x.j.url+'">here</a> (no account needed to read it).':'');f.querySelectorAll('input,textarea,button').forEach(function(e){e.disabled=true})}
        else{btn.disabled=false;msg.className='notice err';msg.textContent=(x.j&&x.j.error)||'Something went wrong. Your answers are saved in this browser; please try again.'}
      }).catch(function(){btn.disabled=false;msg.className='notice err';msg.textContent='Could not reach the server. Your answers are saved in this browser; please try again.'});
  });
})();`;
for (const l of ladders) {
  const rs = l.rungsData;
  const rungHtml = rs.map((r) => {
    const label = l.size === 'skill' ? `Rung ${r.order}` : `Rung ${r.rung}`;
    return `<fieldset class="rv-rung" data-key="${esc(r.key)}" data-label="${esc(label)}" data-title="${esc(r.title)}" style="border:1px solid var(--line)">
<legend class="tag">${esc(label)}</legend><h3 style="margin-top:0">${esc(r.title)}</h3><p class="hint">${esc(summaryOf(r))} <a href="/ladders/${l.id}/${r.key}/" target="_blank" rel="noopener">See the full rung</a></p>
${(r.can_dos || []).map((c) => `<div class="rv-cd" data-id="${esc(c.id)}" data-text="${esc(c.text)}"><span class="facet" style="font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--green)">${FACET[c.facet]}</span><p style="margin:4px 0">${inline(c.text)}</p>
<div class="rv-opts">${['keep', 'change', 'remove'].map((v) => `<label><input type="radio" name="v-${esc(c.id)}" value="${v}"${v === 'keep' ? ' checked' : ''}>${v[0].toUpperCase() + v.slice(1)}</label>`).join('')}</div>
<textarea name="n-${esc(c.id)}" placeholder="Suggested wording, or why (optional)" rows="2"></textarea></div>`).join('')}
<p class="hint" style="margin-top:8px"><strong>Is this rung pitched right?</strong></p>
<div class="rv-opts">${[['easy', 'Too easy for its place'], ['right', 'About right'], ['hard', 'Too hard for its place']].map(([v, t]) => `<label><input type="radio" name="pitch-${esc(r.key)}" value="${v}">${t}</label>`).join('')}</div>
<textarea name="missing-${esc(r.key)}" placeholder="Anything missing at this rung? (optional)" rows="2"></textarea></fieldset>`;
  }).join('');
  write(`ladders/${l.id}/review`, page({ title: `Review ${l.name}`, desc: `Review the ${l.name} ladder, rung by rung.`, crumbs: `<a href="/">Home</a> / <a href="/ladders/">Ladders</a> / <a href="/ladders/${l.id}/">${esc(l.name)}</a>`, body: `
<h1>Review ${esc(l.name)}</h1>
<p class="lede">Know ${esc(l.name.toLowerCase())} well? Go through the ladder rung by rung. ${l.kind === 'reference' ? 'Tell us whether each rung is placed right against the standards it maps, and what\'s missing.' : 'For each can-do, keep it, change it or remove it, and tell us what\'s missing.'} It takes about ${Math.max(10, rs.length * 4)} minutes, and you don't need any account.</p>
<p class="hint">Your review goes to the First Rungs team as a public note, credited by name if you agree. Your email, if you give it, is never published: only maintainers see it, to follow up with you. Your answers are saved in this browser as you go.</p>
<form id="rv" data-ladder="${esc(l.id)}" data-name="${esc(l.name)}">
<label class="f" for="rv-name">Your name</label><input id="rv-name" type="text" name="name" required maxlength="120" autocomplete="name">
<label class="f" for="rv-exp">Your experience in ${esc(l.name.toLowerCase())}</label><p class="hint">Work, training, credentials, years teaching or doing it. Plain words are fine. This is shown with your review.</p><textarea id="rv-exp" name="expertise" required maxlength="3000" rows="3"></textarea>
<label class="f" for="rv-email">Email (optional, never published)</label><input id="rv-email" type="email" name="email" maxlength="200" autocomplete="email">
<label style="display:block;margin:4px 0 12px"><input type="checkbox" name="credit" value="1" checked> Credit me by name on this ladder</label>
<input class="hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
<h2>The rungs</h2>${rungHtml}
<h2>Overall</h2><textarea name="overall" placeholder="Anything else: rungs missing between these, better sources, safety, how the whole ladder reads. (optional)" rows="4"></textarea>
<p><button class="send" type="submit">Send my review</button></p><div id="rv-msg" role="status"></div></form>
<script>${REVIEW_JS}</script>` }));
}

write('how-it-works', page({ title: 'How it works', crumbs: '<a href="/">Home</a>', body: `
<h1>How First Rungs works</h1><p class="lede">Every ladder makes two choices, and every rung is written so an observer can answer yes or no.</p>
<table><tr><th></th><th>Authored</th><th>Reference</th></tr>
<tr><th>Field ladder</th><td>First Rungs writes it, 0 to 100</td><td>A leading institution's standard, mapped to 0 to 100</td></tr>
<tr><th>Skill ladder</th><td>First Rungs writes it, 3 to 5 named rungs</td><td>An existing short credential, mapped to a field rung</td></tr></table>
<h2>Field ladders and skill ladders</h2><p><strong>Field ladders</strong> are the size of a working life. They always run from 0, knowing nothing, to 100, master level: what a highly capable 24-year-old can do, with master's-degree depth in knowledge fields or master-craftsperson skill in the trades. A 70 means the same depth of mastery in every field.</p>
<p><strong>Skill ladders</strong> are the size of a merit badge: a few named rungs that end where most people stop, like skiing the whole mountain. Each counts toward a rung of a field ladder, so nothing is climbed twice.</p>
<h2>Authored and reference</h2><p>Where no one has defined a field well, First Rungs writes the ladder. Where a leading institution already has a strong standard, we map our scale to theirs and point to them. We never rewrite or copy their work.</p>
<h2>Head, hands and heart</h2><p>Every rung has three to six can-dos covering what a learner knows, what they can do, and how they carry it: character, judgment and care for others.</p>
<h2>Evidence and status</h2><p>A rung can be parent-attested, mentor-attested or credentialed, and adopters show which honestly. Every ladder is labelled <em>draft</em>, <em>under review</em> or <em>expert-reviewed</em>, and stays a draft until named experts review it.</p>
<h2>What's not in the standard</h2><p>Lessons, activities and curricula. Families, troops, co-ops, libraries and apps build those on top, which keeps First Rungs a neutral measuring stick.</p>` }));

// ---------- contribute: hub, forms (no account needed), and docs pages ----------
const ladderOpts = ladders.map((l) => `<option value="${esc(l.id)}">${esc(l.name)}</option>`).join('');
const FORM_JS = `
(function(){
  var f=document.getElementById('cf'); if(!f) return; var t0=Date.now(), key='fr-form-'+f.dataset.kind;
  var q=new URLSearchParams(location.search);
  try{var saved=JSON.parse(localStorage.getItem(key)||'null');if(saved)Object.keys(saved).forEach(function(k){var el=f.elements[k];if(el&&el.type!=='checkbox')el.value=saved[k];else if(el)el.checked=!!saved[k]})}catch(e){}
  ['ladder','rung'].forEach(function(k){if(q.get(k)&&f.elements[k])f.elements[k].value=q.get(k)});
  function save(){try{var o={};[].forEach.call(f.elements,function(el){if(el.name&&el.name!=='website')o[el.name]=el.type==='checkbox'?el.checked:el.value});localStorage.setItem(key,JSON.stringify(o))}catch(e){}}
  f.addEventListener('input',save);f.addEventListener('change',save);
  f.addEventListener('submit',function(ev){
    ev.preventDefault();var msg=document.getElementById('cf-msg'),btn=f.querySelector('button.send');
    var body={kind:f.dataset.kind,elapsedSeconds:Math.round((Date.now()-t0)/1000)};
    [].forEach.call(f.elements,function(el){if(el.name)body[el.name]=el.type==='checkbox'?el.checked:el.value});
    var sel=f.elements.ladder; if(sel&&sel.selectedOptions&&sel.selectedOptions[0])body.ladderName=sel.selectedOptions[0].text;
    btn.disabled=true;msg.className='notice';msg.textContent='Sending…';
    fetch('/api/submit/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
      .then(function(r){return r.json().then(function(j){return {ok:r.ok&&j.ok,j:j}})})
      .then(function(x){
        if(x.ok){try{localStorage.removeItem(key)}catch(e){}msg.className='notice ok';msg.innerHTML='<strong>Thank you.</strong> It\\'s with the maintainers now.'+(x.j.url?' You can follow it <a href="'+x.j.url+'">here</a> (no account needed to read it).':'');[].forEach.call(f.elements,function(e){e.disabled=true})}
        else{btn.disabled=false;msg.className='notice err';msg.textContent=(x.j&&x.j.error)||'Something went wrong. Your answers are saved in this browser; please try again.'}
      }).catch(function(){btn.disabled=false;msg.className='notice err';msg.textContent='Could not reach the server. Your answers are saved in this browser; please try again.'});
  });
})();`;
function field(key, f) {
  const req = f.required ? ' required' : '';
  const hint = f.hint ? `<p class="hint">${esc(f.hint)}</p>` : '';
  const id = `cf-${key}`;
  let input;
  if (f.type === 'textarea') input = `<textarea id="${id}" name="${key}" maxlength="${f.max || 4000}" rows="4"${req}></textarea>`;
  else if (f.type === 'ladder') input = `<select id="${id}" name="${key}"${req} style="width:100%;font:inherit;padding:8px;border:1px solid #c9ced6;border-radius:10px;margin:4px 0 10px"><option value="">Choose a ladder</option>${ladderOpts}</select>`;
  else if (f.type === 'select') input = `<select id="${id}" name="${key}"${req} style="width:100%;font:inherit;padding:8px;border:1px solid #c9ced6;border-radius:10px;margin:4px 0 10px"><option value="">Choose one</option>${f.options.map((o) => `<option>${esc(o)}</option>`).join('')}</select>`;
  else input = `<input id="${id}" type="${f.type === 'email' ? 'email' : f.type === 'url' ? 'url' : 'text'}" name="${key}" maxlength="${f.max || 200}"${req}>`;
  return `<label class="f" for="${id}">${esc(f.label)}${f.required ? '' : ' <span class="hint" style="font-weight:400">(optional)</span>'}</label>${hint}${input}`;
}
for (const [kind, form] of Object.entries(FORMS)) {
  write(`contribute/${form.path}`, page({ title: form.title, crumbs: '<a href="/">Home</a> / <a href="/contribute/">Contribute</a>', body: `
<h1>${esc(form.title)}</h1><p class="lede">${esc(form.lede)}</p>
<p class="hint">No account needed. What you write here is published for the First Rungs team to act on, credited by name if you leave one. Anything marked private, and your email, is never published. Your answers are saved in this browser as you go.</p>
<form id="cf" data-kind="${esc(kind)}">
${Object.entries(form.fields).map(([k, f]) => field(k, f)).join('\n')}
<h2 style="font-size:19px">About you</h2>
${field('name', COMMON.name)}${field('email', COMMON.email)}
<label style="display:block;margin:4px 0 12px"><input type="checkbox" name="credit" checked> Credit me by name if I left one</label>
<input class="hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
<p><button class="send" type="submit">Send</button></p><div id="cf-msg" role="status"></div></form>
<p class="hint">By taking part you agree to the <a href="/conduct/">code of conduct</a>.</p>
<script>${FORM_JS}</script>` }));
}

write('contribute', page({ title: 'Contribute', crumbs: '<a href="/">Home</a>', body: `
<h1>Help build First Rungs</h1><p class="lede">Everything is public and open, every contributor is credited by name, and you don't need an account for any of it.</p>
<h2 id="review">Review a ladder</h2><p>Know a field well? Go through a ladder rung by rung: keep, change or remove each can-do, and say what's missing. Reviews count toward a ladder becoming expert-reviewed.</p>
<div class="cards">${ladders.map((l) => `<a class="card" href="/ladders/${l.id}/review/"><h3>Review ${esc(l.name)}</h3><p>${l.rungsData.length} rungs · about ${Math.max(10, l.rungsData.length * 4)} minutes</p></a>`).join('')}</div>
<h2 id="nominate">Nominate an expert</h2><p>Know someone who should review or help maintain a ladder, or want to put yourself forward? <a href="/contribute/nominate/">Nominate them</a>. Maintainers make the invitation.</p>
<h2>Suggest a change</h2><p>Spotted something wrong on a rung? <a href="/contribute/suggest/">Suggest a change</a>. There's a link at the bottom of every rung page too.</p>
<h2>Propose a new ladder</h2><p>Is there a field or skill with no ladder yet? <a href="/contribute/new-ladder/">Propose it</a>.</p>
<h2>Map a credential</h2><p>Run a program, badge, certificate or license? <a href="/contribute/credential/">Map it to a rung</a>.</p>
<h2>How it works</h2><p>Every contribution goes to the First Rungs team, and to that ladder's maintainers once it has them, who review it in the open. Read the <a href="/contribute/guide/">contributing guide</a>, <a href="/governance/">how First Rungs is run</a> and the <a href="/conduct/">code of conduct</a>.</p>
<p class="hint">Developers can also work directly in the <a href="${REPO}">source repository</a>.</p>` }));

// Docs pages, built from the repo's own files so the site and the repo never drift apart.
const docLinks = (t) => t
  .replace(/\]\((?:\.\/)?CONTRIBUTING\.md\)/g, '](/contribute/guide/)')
  .replace(/\]\((?:\.\/)?CODE_OF_CONDUCT\.md\)/g, '](/conduct/)')
  .replace(/\]\((?:\.\/)?GOVERNANCE\.md\)/g, '](/governance/)')
  .replace(/\]\(https:\/\/firstrungs\.org(\/[^)#?]*)?([#?][^)]*)?\)/g, (m, p1 = '/', rest = '') => `](${p1.endsWith('/') ? p1 : `${p1}/`}${rest})`)
  .replace(/\]\((?!https?:|\/|#)([^)]+)\)/g, `](${REPO}/blob/main/$1)`);
const docPage = (rel, file, title, crumbs) => {
  const raw = fs.readFileSync(path.join(root, file), 'utf8').replace(/^# .*\n/, '');
  write(rel, page({ title, crumbs, body: `<h1>${esc(title)}</h1>${md(docLinks(raw))}<p class="hint" style="margin-top:32px">This page is built from <a href="${REPO}/blob/main/${file}">${file}</a> in the First Rungs repository.</p>` }));
};
docPage('contribute/guide', 'CONTRIBUTING.md', 'Contributing guide', '<a href="/">Home</a> / <a href="/contribute/">Contribute</a>');
docPage('conduct', 'CODE_OF_CONDUCT.md', 'Code of conduct', '<a href="/">Home</a>');
docPage('governance', 'GOVERNANCE.md', 'Governance', '<a href="/">Home</a>');

write('developers', page({ title: 'Developers', crumbs: '<a href="/">Home</a>', body: `
<h1>Developers</h1><p class="lede">Every ladder is plain files in an open repository, licensed for reuse.</p>
<p>Each ladder is a folder with a <code>ladder.yaml</code> header and one Markdown page per rung, checked against open JSON Schemas on every change. Ladders are <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>; schemas and code are <a href="https://www.apache.org/licenses/LICENSE-2.0">Apache 2.0</a>. Can-do IDs are permanent within a major version, so apps and programs can rely on them.</p>
<h2>Keep your app in sync</h2><p>Every published ladder is available as JSON at <a href="/feed/v1/index.json">/feed/v1/index.json</a>, rebuilt whenever a ladder changes. Poll it daily, compare each ladder's <code>content_hash</code>, and follow the version contract: patch is wording, minor adds can-dos or rungs, major re-scales and ships a map from old can-do IDs to new ones so you can move earned credit. <a href="${REPO}/blob/main/docs/FEED.md">Read the feed guide</a>.</p>
<p><a href="${REPO}">The repository</a> · <a href="${REPO}/blob/main/ladders/README.md">File format</a> · <a href="${REPO}/tree/main/schema">Schemas</a> · <a href="/contribute/guide/">Contributing guide</a></p>` }));

write('maintainers', page({ title: 'Maintainers', crumbs: '<a href="/">Home</a> / <a href="/governance/">Governance</a>', body: `
<h1>Maintainers</h1><p class="lede">Each field has two or three maintainers, who are peers. Being a maintainer is a status kept by staying active.</p>
<table><tr><th>Ladder</th><th>Maintainers</th></tr>${ladders.map((l) => `<tr><td><a href="/ladders/${l.id}/">${esc(l.name)}</a></td><td>${(l.maintainers || []).length ? l.maintainers.map(esc).join(', ') : 'None yet. <a href="/contribute/nominate/">Nominate someone, or yourself</a>.'}</td></tr>`).join('')}</table>
<p>Emeritus maintainers are thanked here by name once there are any. Read <a href="/governance/">how maintainers are chosen</a>.</p>` }));

write('about', page({ title: 'About', crumbs: '<a href="/">Home</a>', body: `
<h1>About First Rungs</h1><p class="lede">Find what you were born to do.</p>
<p>AI and robots are taking the first rungs of more careers every year, and climbing higher as they grow more capable. First Rungs is an open source project that defines clear, checkable capability ladders for every field, from knowing nothing to master level, for kids, their parents and mentors. Any school, college, apprenticeship or training program can use them as a measuring stick.</p>
<p>We point to the leading institutions in every field and never take their credit. Ladders are licensed <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>; schemas and code <a href="https://www.apache.org/licenses/LICENSE-2.0">Apache 2.0</a>. No accounts and no data about kids are collected on this site.</p>
<p>The First Rungs team is the founding maintainer.</p>
<p><a href="/governance/">Governance</a> · <a href="/maintainers/">Maintainers</a> · <a href="/conduct/">Code of conduct</a> · <a href="${REPO}">Source</a></p>` }));

fs.mkdirSync(out, { recursive: true });
fs.cpSync(path.join(here, 'public'), out, { recursive: true });
fs.cpSync(iconDir, path.join(out, 'icons'), { recursive: true });
fs.writeFileSync(path.join(out, '404.html'), page({ title: 'Not found', body: '<h1>That page isn\'t here.</h1><p><a href="/">Back to First Rungs</a></p>' }));
// ---------- ladder feed for adopters (apps, programs): /feed/v1/ ----------
// Adopters poll index.json, compare version + content_hash, and fetch changed ladders.
// Contract (docs/FEED.md): can-do IDs never change within a major version; a major
// version ships rescale_map (old ID → new ID) so adopters can migrate credits.
{
  const crypto = await import('node:crypto');
  const feedDir = path.join(out, 'feed', 'v1');
  fs.mkdirSync(path.join(feedDir, 'ladders'), { recursive: true });
  const SITE = 'https://firstrungs.org';
  const sections = (body) => {
    const outS = {};
    for (const m of String(body).matchAll(/^## (.+)\n([\s\S]*?)(?=^## |(?![\s\S]))/gm)) outS[m[1].trim().toLowerCase().replace(/[^a-z]+/g, '_').replace(/^_|_$/g, '')] = m[2].trim();
    return outS;
  };
  const readCsv = (file) => {
    if (!fs.existsSync(file)) return null;
    // RFC 4180 fields: quoted values may hold commas and doubled quotes ("").
    const splitRow = (r) => [...r.matchAll(/(?:^|,)(?:"((?:[^"]|"")*)"|([^,]*))/g)].map((m) => (m[1] !== undefined ? m[1].replace(/""/g, '"') : m[2]).trim());
    const [head, ...rows] = fs.readFileSync(file, 'utf8').trim().split(/\r?\n/);
    const cols = splitRow(head);
    return rows.filter(Boolean).map((r) => { const v = splitRow(r); return Object.fromEntries(cols.map((c, i) => [c, v[i] ?? ''])); });
  };
  const index = [];
  for (const l of ladders) {
    const { rungsData, changelog, ...header } = l;
    const doc = {
      feed_version: 1,
      ladder: header,
      icon_url: `${SITE}/icons/${iconFor(l)}.svg`,
      page_url: `${SITE}/ladders/${l.id}/`,
      rungs: rungsData.map((r) => {
        const { body, file, key, ...fm } = r;
        return { ...fm, ...(Array.isArray(fm.can_dos) ? {} : { can_dos: [] }), key, page_url: `${SITE}/ladders/${l.id}/${key}/`, sections: sections(body) };
      }),
      rescale_map: readCsv(path.join(ldir, l.id, 'rescale-map.csv')),
      changelog: changelog || '',
    };
    const json = JSON.stringify(doc, null, 2);
    const content_hash = 'sha256:' + crypto.createHash('sha256').update(json).digest('hex');
    fs.writeFileSync(path.join(feedDir, 'ladders', `${l.id}.json`), json);
    index.push({
      id: l.id, name: l.name, size: l.size, kind: l.kind, status: l.status, version: l.version,
      can_do_count: rungsData.reduce((n, r) => n + (r.can_dos || []).length, 0),
      icon_url: doc.icon_url, page_url: doc.page_url,
      json_url: `${SITE}/feed/v1/ladders/${l.id}.json`, content_hash,
    });
  }
  fs.writeFileSync(path.join(feedDir, 'index.json'), JSON.stringify({ feed_version: 1, generated_at: new Date().toISOString(), docs: `${REPO}/blob/main/docs/FEED.md`, license: 'Ladders CC BY 4.0 (credit First Rungs and link firstrungs.org)', ladders: index }, null, 2));
}

const count = ladders.reduce((n, l) => n + l.rungsData.length, 0);
console.log(`Built ${ladders.length} ladders, ${count} rung pages → site/dist`);
