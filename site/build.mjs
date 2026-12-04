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

// ---------- families (catalog/catalog.csv `family` column) ----------
const splitCsvRow = (r) => [...r.matchAll(/(?:^|,)(?:"((?:[^"]|"")*)"|([^,]*))/g)].map((m) => (m[1] !== undefined ? m[1].replace(/""/g, '"') : m[2]).trim());
const catalogFamily = (() => {
  const f = path.join(root, 'catalog', 'catalog.csv');
  if (!fs.existsSync(f)) return {};
  const [head, ...rows] = fs.readFileSync(f, 'utf8').trim().split(/\r?\n/);
  const cols = splitCsvRow(head); const iId = cols.indexOf('id'); const iFam = cols.indexOf('family');
  return Object.fromEntries(rows.filter(Boolean).map((r) => { const v = splitCsvRow(r); return [v[iId], v[iFam]]; }));
})();
// Display order: the families most kids start in first.
const FAMILY_ORDER = ['Outdoors & movement', 'Arts', 'Sciences & math', 'Technology', 'Language & communication', 'Trades & making', 'Food & farming', 'Health & care', 'Business & money', 'Leadership & service', 'Heritage & history'];
const familySlug = (name) => name.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
for (const l of ladders) l.family = l.family || catalogFamily[l.id] || 'More ladders';
const families = [...new Set([...FAMILY_ORDER, ...ladders.map((l) => l.family)])]
  .map((name) => ({ name, slug: familySlug(name), ladders: ladders.filter((l) => l.family === name).sort((a, b) => a.name.localeCompare(b.name) || (a.size === 'skill' ? -1 : 1)) }))
  .filter((f) => f.ladders.length);
const familyIcon = (f) => fs.existsSync(path.join(iconDir, `family-${f.slug}.svg`)) ? `family-${f.slug}` : 'ladder';
// One plain line from a ladder's summary: the part before ", from …" or ": …".
const plainLine = (l) => {
  const s = String(l.summary || '').trim().replace(/\s+/g, ' ');
  const cut = s.split(/(?:,|:)\s+from\s|:\s|\.\s/)[0].replace(/[,.;:]+$/, '');
  if (cut.length > 12 && cut.length < 120) return `${cut}.`;
  const first = s.split(/(?<=\.)\s/)[0];
  return first.length < 140 ? first : `${first.split(/,\s/)[0].replace(/[,.;:]+$/, '')}.`;
};
const sizeWords = (l) => l.size === 'skill' ? 'A skill you can finish' : 'A lifelong path from 0 to 100';

// ---------- institutions the ladders point to (sources, credential issuers, reference standards) ----------
const INSTITUTION_ALIASES = [
  [/^O\*NET/i, 'O*NET OnLine (U.S. Department of Labor)'],
  [/^U\.S\. Department of Labor/i, 'U.S. Department of Labor'],
  [/^National Restaurant Association/i, 'National Restaurant Association'],
  [/^American Culinary Federation/i, 'American Culinary Federation'],
  [/^Wisconsin 4-H|^National 4-H|^4-H/i, '4-H'],
  [/^Professional Ski Instructors|^PSIA/i, 'PSIA-AASI (Professional Ski Instructors of America and American Association of Snowboard Instructors)'],
  [/^American Academy of Pediatrics/i, 'American Academy of Pediatrics'],
];
const NOT_AN_INSTITUTION = /^(First Rungs|Wikipedia|Accredited|Most |Various|Any |Local |Community|State |Your )|example|or another/i;
const institutions = (() => {
  const seen = new Map();
  const add = (raw, id) => {
    if (!raw) return;
    let name = String(raw).replace(/\s*\([^)]*\)\s*$/, '').split(/,\s| or /)[0].trim();
    if (!name || NOT_AN_INSTITUTION.test(String(raw))) return;
    for (const [re, to] of INSTITUTION_ALIASES) if (re.test(name)) { name = to; break; }
    if (!seen.has(name)) seen.set(name, new Set());
    seen.get(name).add(id);
  };
  for (const l of ladders) {
    (l.sources || []).forEach((s) => add(s.publisher, l.id));
    (l.credential_crosswalk || []).forEach((c) => add(c.issuer, l.id));
    (Array.isArray(l.external_standard) ? l.external_standard : (l.external_standard ? [l.external_standard] : [])).forEach((s) => add(s.publisher, l.id));
    l.rungsData.forEach((r) => (r.credentials || []).forEach((c) => add(c.issuer, l.id)));
  }
  return [...seen].map(([name, ids]) => ({ name, count: ids.size })).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
})();
const reviewCount = (() => { const d = path.join(root, 'docs', 'reviews'); return fs.existsSync(d) ? fs.readdirSync(d).filter((f) => f.endsWith('.md')).length : 0; })();
const canDoCount = ladders.reduce((n, l) => n + l.rungsData.reduce((m, r) => m + (r.can_dos || []).length, 0), 0);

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
table{border-collapse:collapse;width:100%;font-size:15px}td,th{border-bottom:1px solid var(--line);padding:8px 6px;text-align:left;vertical-align:top}[hidden]{display:none!important}
:focus-visible{outline:3px solid var(--green);outline-offset:3px;border-radius:6px}
.skip{position:absolute;left:-9999px;top:8px;background:#fff;padding:8px 14px;border:2px solid var(--green);border-radius:8px;z-index:20}.skip:focus{left:12px}
.wrap.wide{max-width:1120px}
footer p{margin:0 0 6px}
.btn{display:inline-block;padding:12px 22px;border-radius:999px;font-weight:700;text-decoration:none;border:2px solid var(--green);margin:0 8px 10px 0}
.btn.primary{background:var(--green);color:#fff}.btn.primary:hover{background:#09643f}.btn.secondary{color:var(--green);background:#fff}.btn.secondary:hover{background:var(--wash)}
.hero2{display:grid;grid-template-columns:1.25fr 1fr;gap:48px;align-items:center;padding:24px 0 32px}
.hero2 h1{font-size:54px;margin-bottom:16px}.hero2 .tagline{color:var(--green);font-weight:700;font-size:15px;letter-spacing:.04em;text-transform:uppercase;margin:0 0 12px}
.hero-art{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;justify-items:center}.hero-art .tile{width:96px;height:96px;border-radius:22px;margin:0}.hero-art .ico{width:52px;height:52px}
.band{border-top:1px solid var(--line);padding:40px 0 8px}.band>h2{margin-top:0;font-size:30px;letter-spacing:-.01em}
.sub{color:var(--muted);font-size:18px;max-width:680px;margin:0 0 20px}
.rungdemo{border:2px solid var(--green);border-radius:18px;padding:24px}
.rd-head{display:flex;gap:16px;align-items:flex-start}.rd-head .tile{flex-shrink:0;margin:0}.rd-head h3{margin:2px 0 4px;font-size:26px}.rd-head p{margin:0}
.eyebrow{color:var(--green)!important;font-weight:700;font-size:14px;letter-spacing:.04em;text-transform:uppercase}
.facets{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin:20px 0}
.facet-col{background:var(--wash);border-radius:12px;padding:14px 16px}.facet-col h4{margin:0 0 8px;font-size:15px;color:var(--muted);font-weight:400}.facet-col h4 span{display:block;color:var(--green);font-weight:700;font-size:13px;letter-spacing:.06em;text-transform:uppercase}
.facet-col ul,.mcheck ul{margin:0;padding-left:18px}.facet-col li{margin:6px 0;font-size:16px}
.mcheck{border-top:1px solid var(--line);padding-top:12px}.mcheck h4{margin:0 0 4px;font-size:16px}.mcheck p{margin:0 0 4px}.more{margin:12px 0 0;font-weight:700}
.search{margin:0 0 16px;max-width:640px}.search label{display:block;font-weight:700;margin-bottom:6px}
.sbox{display:flex;gap:8px}.sbox input{flex:1;min-width:0;font:inherit;border:2px solid #8a929e;border-radius:12px;padding:10px 14px}.sbox input:focus{border-color:var(--green)}
.sbox button{font:inherit;font-weight:700;background:var(--ink);color:#fff;border:0;border-radius:12px;padding:0 18px;cursor:pointer}
.results{list-style:none;padding:0;margin:0 0 20px;max-width:640px;border:1px solid var(--line);border-radius:12px}
.results li{border-top:1px solid var(--line)}.results li:first-child{border-top:0}
.results a{display:flex;gap:12px;align-items:center;padding:10px 14px;color:var(--ink);text-decoration:none}.results a:hover b{color:var(--green)}
.famgrid{list-style:none;padding:0;margin:8px 0 16px;display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:12px}
.fam{display:flex;align-items:center;gap:12px;border:1px solid var(--line);border-radius:14px;padding:14px;color:var(--ink);text-decoration:none;height:100%}
.fam:hover{border-color:var(--green)}.fam b{display:block;line-height:1.3}.fam span span{color:var(--muted);font-size:14px}.fam img{flex-shrink:0}
.inst{columns:2;column-gap:32px;padding-left:20px;margin:0 0 12px}.inst li{break-inside:avoid;margin:0 0 8px}.inst .hint{display:block;font-size:13px}
.steps{padding-left:22px;max-width:720px}.steps li{margin:0 0 10px;padding-left:4px}
.stats{display:flex;flex-wrap:wrap;gap:16px;margin:20px 0}.stats div{border:1px solid var(--line);border-radius:14px;padding:14px 20px;min-width:150px}.stats b{display:block;font-size:34px;line-height:1.1;color:var(--green)}.stats span{color:var(--muted);font-size:15px}
.cta{}.cta p{max-width:680px}
.paths{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}.paths>div{border:1px solid var(--line);border-radius:14px;padding:16px 18px}.paths h3{margin:0 0 6px}.paths p{margin:0 0 8px;font-size:16px}
.founder{background:var(--wash);border-radius:18px;padding:20px 24px;max-width:720px}.founder p{margin:0 0 10px}.sig{font-weight:700}
.famjump{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 8px}.famjump a{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--line);border-radius:999px;padding:4px 12px 4px 6px;color:var(--ink);text-decoration:none;font-size:14px}.famjump a:hover{border-color:var(--green)}
.family h2{display:flex;align-items:center;gap:10px}.family .count{color:var(--muted);font-weight:400;font-size:17px}
ul.cards{list-style:none;padding:0;grid-template-columns:repeat(auto-fill,minmax(240px,1fr))}ul.cards li{display:flex}
.lcard{display:flex;gap:14px;align-items:flex-start;width:100%}.lcard .tile{flex-shrink:0;margin:0;width:56px;height:56px;border-radius:14px}
.lbody{display:flex;flex-direction:column;gap:2px}.lname{font-weight:700;font-size:18px}.lline{color:var(--muted);font-size:15px}.lsize{font-size:13px;font-weight:700;color:var(--green);margin-top:4px}
.gates li{margin:0 0 6px}
@media(min-width:1000px){.famgrid{grid-template-columns:repeat(6,1fr)}}
@media(max-width:900px){.paths{grid-template-columns:1fr 1fr}.hero2{grid-template-columns:1fr;gap:16px}.hero-art{display:none}}
@media(max-width:640px){.hero2 h1{font-size:36px}.band>h2{font-size:24px}.sub{font-size:16px}.facets{grid-template-columns:1fr}.paths{grid-template-columns:1fr}.inst{columns:1}.rungdemo{padding:16px}.rd-head h3{font-size:22px}.famgrid{grid-template-columns:1fr 1fr;gap:8px}.fam{padding:10px;gap:8px}.fam img{width:32px;height:32px}.stats div{min-width:0;flex:1}.stats b{font-size:26px}.btn{padding:11px 18px}}`;
function page({ title, desc, body, crumbs, wide }) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title ? `${title} · First Rungs` : 'First Rungs · Climb the first rungs early')}</title>
<meta name="description" content="${esc(desc || 'Open capability ladders for youth, from 0 to 100, in every field.')}">
<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(MARK.replace('class="mark"', 'xmlns="http://www.w3.org/2000/svg"').replace(/currentColor/g, '#14181F'))}">
<style>${CSS}</style></head><body>
<a class="skip" href="#main">Skip to content</a>
<header class="site"><div class="wrap${wide ? ' wide' : ''}"><a class="brand" href="/">${MARK}first rungs</a>
<nav class="top" aria-label="Main"><a href="/ladders/">Ladders</a><a href="/how-it-works/">How it works</a><a href="/contribute/">Contribute</a><a href="/about/">About</a></nav>
<details class="mnav"><summary aria-label="Menu"><span class="bars" aria-hidden="true"></span><span class="mlabel">Menu</span></summary>
<nav aria-label="Main"><a href="/ladders/">Ladders</a><a href="/how-it-works/">How it works</a><a href="/contribute/">Contribute</a><a href="/about/">About</a></nav></details></div></header>
<main id="main"><div class="wrap${wide ? ' wide' : ''}">${crumbs ? `<p class="crumbs">${crumbs}</p>` : ''}${body}</div></main>
<footer><div class="wrap${wide ? ' wide' : ''}"><p>First Rungs · open capability ladders for youth · Founded by Jordan Clive</p><p>Ladders <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, code <a href="https://www.apache.org/licenses/LICENSE-2.0">Apache 2.0</a> · <a href="/about/">About</a> · <a href="/safety/">Safety</a> · <a href="/terms/">Terms</a> · <a href="/governance/">Governance</a> · <a href="/conduct/">Code of conduct</a> · <a href="${REPO}">Source</a></p></div></footer>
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
const searchText = (l) => esc(`${l.name} ${plainLine(l)} ${l.summary} ${l.family}`.toLowerCase().replace(/\s+/g, ' '));
const ladderCard = (l) => `<a class="card lcard" href="/ladders/${l.id}/" data-text="${searchText(l)}"><span class="tile">${iconImg(l, 40)}</span><span class="lbody"><span class="lname">${esc(l.name)}</span><span class="lline">${esc(plainLine(l))}</span><span class="lsize">${sizeWords(l)}</span></span></a>`;
const SEARCH_JS = `
(function(){
  var boxes=document.querySelectorAll('[data-search]');
  [].forEach.call(boxes,function(box){
    var input=box.querySelector('input[type=search]'); if(!input) return;
    var mode=box.getAttribute('data-search');
    var scope=document.getElementById(box.getAttribute('data-scope'));
    var items=[].slice.call(scope.querySelectorAll('[data-text]'));
    var empty=document.getElementById(box.getAttribute('data-empty'));
    var status=document.getElementById(box.getAttribute('data-status'));
    var q0=new URLSearchParams(location.search).get('q'); if(q0&&!input.value) input.value=q0;
    function run(){
      var words=input.value.trim().toLowerCase().split(/\\s+/).filter(Boolean), n=0;
      items.forEach(function(el){var t=' '+el.getAttribute('data-text').replace(/[^a-z0-9]+/g,' ');var hit=words.length?words.every(function(w){return t.indexOf(' '+w.replace(/[^a-z0-9]+/g,''))>-1}):mode==='all';var li=el.closest('li')||el;li.hidden=!hit;if(hit)n++});
      if(mode==='all'){[].forEach.call(scope.querySelectorAll('[data-group]'),function(g){g.hidden=![].some.call(g.querySelectorAll('[data-text]'),function(e){return !(e.closest('li')||e).hidden})})}
      else{scope.hidden=!words.length}
      if(empty) empty.hidden=!(words.length&&!n);
      if(status) status.textContent=words.length?(n+(n===1?' ladder matches':' ladders match')):'';
    }
    input.addEventListener('input',run);
    if(mode==='all') box.addEventListener('submit',function(e){e.preventDefault();run()});
    run();
  });
})();`;
const searchBox = ({ mode, scope, empty, status, label, action }) => `<form class="search" role="search" data-search="${mode}" data-scope="${scope}" data-empty="${empty}" data-status="${status}" action="${action}" method="get">
<label for="q-${scope}">${label}</label><div class="sbox"><input id="q-${scope}" type="search" name="q" autocomplete="off" placeholder="Try skiing, cooking, robots, writing"><button type="submit">Search</button></div><p class="hint" id="${status}" role="status" aria-live="polite"></p></form>`;
const familyTiles = (hrefBase) => `<ul class="famgrid">${families.map((f) => `<li><a class="fam" href="${hrefBase}#${f.slug}"><img src="/icons/${familyIcon(f)}.svg" width="40" height="40" alt=""><span><b>${esc(f.name)}</b><span>${f.ladders.length} ${f.ladders.length === 1 ? 'ladder' : 'ladders'}</span></span></a></li>`).join('')}</ul>`;

// ---------- pages ----------
fs.rmSync(out, { recursive: true, force: true });

// "See a rung": one real rung, rendered from its file.
const demoLadder = byId.skiing || ladders[0];
const demoRung = demoLadder.rungsData.find((r) => r.key === 'blue-runs') || demoLadder.rungsData[Math.floor(demoLadder.rungsData.length / 2)];
const FACET_LONG = { head: 'what they know', hands: 'what they can do', heart: 'how they carry it' };
const demoChecks = [...new Set((demoRung.can_dos || []).map((c) => c.mentor_check).filter(Boolean))];
const seeARung = `<div class="rungdemo">
<div class="rd-head"><span class="tile">${iconImg(demoLadder, 40)}</span><div><p class="eyebrow">${esc(demoLadder.name)} · ${demoLadder.size === 'skill' ? `rung ${demoRung.order} of ${demoLadder.rungsData.length}` : `rung ${demoRung.rung}`}</p><h3>${esc(demoRung.title)}</h3><p>${esc(summaryOf(demoRung))}</p></div></div>
<div class="facets">${['head', 'hands', 'heart'].map((f) => `<div class="facet-col"><h4><span>${FACET[f]}</span> ${FACET_LONG[f]}</h4><ul>${(demoRung.can_dos || []).filter((c) => c.facet === f).map((c) => `<li>${inline(c.text)}</li>`).join('')}</ul></div>`).join('')}</div>
<div class="mcheck"><h4>How a mentor checks it</h4>${demoChecks.length === 1 ? `<p>${inline(demoChecks[0])}</p>` : `<ul>${(demoRung.can_dos || []).filter((c) => c.mentor_check).map((c) => `<li>${inline(c.mentor_check)}</li>`).join('')}</ul>`}<p class="hint">Yes or not yet. No points, no grades.</p></div>
<p class="more"><a href="/ladders/${demoLadder.id}/${demoRung.key}/">See the whole rung: evidence, what it looks like, safety and ways to learn</a></p></div>`;

const FOUNDER_NOTE = `<p>I'm a dad of four, an Eagle Scout and a designer. I started First Rungs because the first rungs of many careers are disappearing. AI and robots now do much of the beginner work that used to teach people a trade or a profession, so kids can't wait until their twenties to start climbing.</p>
<p>I believe every kid was born to do something, and deserves a clear way to find it and start early. My hope is that by 18 a kid can stand at master level in one thing they love, and know the next rung in several more.</p>
<p>First Rungs is my attempt to write those steps down in the open, point to the people who already set the bar in each field, and give the ladders away for anyone to use.</p>`;
const FOUNDER_SIG = `<p class="sig">Jordan Clive, founder and maintainer</p>`;

const HERO_ICONS = ['skiing', 'dance', 'robotics', 'carpentry', 'chess', 'photography', 'culinary-arts', 'swimming', 'music-performance'].filter((id) => byId[id]);
const topInstitutions = institutions.slice(0, 12);
const draftCount = ladders.filter((l) => l.status === 'draft').length;
const n = (x) => x.toLocaleString('en-US');

write('', page({ wide: true, body: `
<section class="hero2"><div>
<p class="tagline">Climb the first rungs early</p>
<h1>What was your kid born to do?</h1>
<p class="lede">First Rungs is a free, open set of ladders that show, rung by rung, what a kid can do in a field, from a first try to master level.</p>
<p class="actions"><a class="btn primary" href="#browse">Find a ladder</a> <a class="btn secondary" href="/how-it-works/">How it works</a></p>
</div><div class="hero-art" aria-hidden="true">${HERO_ICONS.map((id) => `<span class="tile">${iconImg(byId[id], 40)}</span>`).join('')}</div></section>

<section class="band" aria-labelledby="see-rung"><h2 id="see-rung">See a rung</h2>
<p class="sub">Every ladder is a short climb of rungs. Each rung lists a few things a kid can do, in head, hands and heart, written so a mentor can watch and say yes or not yet.</p>
${seeARung}</section>

<section class="band" id="browse" aria-labelledby="browse-h"><h2 id="browse-h">Browse by family</h2>
<p class="sub">${ladders.length} ladders in ${families.length} families so far, from snow sports to software. Pick a family, or search for what your kid already loves.</p>
${searchBox({ mode: 'peek', scope: 'home-results', empty: 'home-empty', status: 'home-status', label: 'Search the ladders', action: '/ladders/' })}
<ul class="results" id="home-results" hidden>${ladders.slice().sort((a, b) => a.name.localeCompare(b.name)).map((l) => `<li hidden><a href="/ladders/${l.id}/" data-text="${searchText(l)}">${iconImg(l, 28)}<span><b>${esc(l.name)}</b> <span class="hint">${sizeWords(l)}</span></span></a></li>`).join('')}</ul>
<p class="hint" id="home-empty" hidden>No ladder matches that yet. <a href="/ladders/">See every ladder</a> or <a href="/contribute/new-ladder/">propose a new one</a>.</p>
${familyTiles('/ladders/')}
<p><a href="/ladders/">See all ${ladders.length} ladders</a></p></section>

<section class="band" aria-labelledby="trust-h"><h2 id="trust-h">Built on standards you trust</h2>
<p class="sub">We don't invent the top of a field. Each ladder points to the institutions that already set the bar there, and links to their own work. These are the ones our ladders cite most often, as sources and as the credentials that match a rung.</p>
<ul class="inst">${topInstitutions.map((i) => `<li>${esc(i.name)} <span class="hint">cited by ${i.count} ${i.count === 1 ? 'ladder' : 'ladders'}</span></li>`).join('')}</ul>
<p class="hint">We point to these institutions; they have not reviewed, approved or endorsed First Rungs. Their names and standards belong to them.</p></section>

<section class="band" aria-labelledby="made-h"><h2 id="made-h">How every ladder is made</h2>
<ol class="steps">
<li><b>Researched from leading sources.</b> We start at the top: what master's programs, professional standards, licensing and apprenticeship rules expect. Youth programs shape the first rungs.</li>
<li><b>Drafted.</b> Rungs from 0 to 100 (or a short skill ladder), every can-do something a mentor can check.</li>
<li><b>Independently reviewed.</b> A separate reviewer checks each draft against its sources and the template before it goes out.</li>
<li><b>Published as Draft.</b> Open for anyone to read, use and question, and clearly labelled.</li>
<li><b>Expert reviewed.</b> Named experts in the field review it rung by rung. Only then does the Draft label come off.</li>
</ol>
<div class="stats"><div><b>${n(ladders.length)}</b><span>ladders</span></div><div><b>${n(canDoCount)}</b><span>can-dos</span></div><div><b>${n(reviewCount)}</b><span>independent reviews on file</span></div></div>
<p>${draftCount === ladders.length ? 'Every ladder is a Draft today: none has finished expert review yet, and we say so on every page.' : `${draftCount} of ${ladders.length} ladders are still Drafts, and we say so on every page.`} Everything is open and free to use under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>: copy it, adapt it, build on it, and credit First Rungs. <a href="${REPO}/tree/main/docs/reviews">Read the reviews</a>.</p></section>

<section class="band cta" aria-labelledby="help-h"><h2 id="help-h">Know a field? Help review it.</h2>
<p>A ladder leaves Draft only when people who know the field have checked it. If you teach, coach, practise or hire in a field, your review is the most useful thing you can give. No account needed.</p>
<p class="actions"><a class="btn primary" href="/contribute/nominate/">Nominate an expert, or yourself</a> <a class="btn secondary" href="/contribute/">Other ways to help</a></p></section>

<section class="band" aria-labelledby="paths-h"><h2 id="paths-h">Where to start</h2>
<div class="paths">
<div><h3>Parents</h3><p>Find a ladder that fits what your kid already loves, see which rung they're on, and aim together at the next one.</p><p><a href="/ladders/">Browse ladders</a></p></div>
<div><h3>Mentors &amp; teachers</h3><p>Every can-do comes with a one-line check. Watch, ask, and say yes or not yet. Each rung lists ways to learn.</p><p><a href="/how-it-works/#mentors">How mentors use ladders</a></p></div>
<div><h3>Programs &amp; schools</h3><p>Map your classes, badges or certificates to rungs, so families can see where your program leads.</p><p><a href="/how-it-works/#programs">Use ladders in a program</a></p></div>
<div><h3>Developers</h3><p>Every ladder as JSON, with permanent can-do IDs and a clear version contract.</p><p><a href="/developers/">The ladder feed</a></p></div>
</div></section>

<section class="band" aria-labelledby="why-h"><h2 id="why-h">Why First Rungs</h2>
<div class="founder"><p>I'm a dad of four, an Eagle Scout and a designer. I started First Rungs because the first rungs of many careers are disappearing, and kids can't wait until their twenties to start climbing.</p>${FOUNDER_SIG}<p><a href="/about/#founder">Read the founder's note</a></p></div></section>
<script>${SEARCH_JS}</script>` }));

write('ladders', page({ wide: true, title: 'Ladders', crumbs: '<a href="/">Home</a>', body: `<h1>Ladders</h1>
<p class="lede">${ladders.length} ladders in ${families.length} families so far, and hundreds more catalogued. A <strong>skill</strong> ladder is a few rungs you can finish. A <strong>field</strong> ladder is a lifelong path from 0, knowing nothing, to 100, master level.</p>
${searchBox({ mode: 'all', scope: 'all-ladders', empty: 'all-empty', status: 'all-status', label: 'Search the ladders', action: '/ladders/' })}
<nav class="famjump" aria-label="Families">${families.map((f) => `<a href="#${f.slug}"><img src="/icons/${familyIcon(f)}.svg" width="24" height="24" alt="">${esc(f.name)}</a>`).join('')}</nav>
<p class="hint" id="all-empty" hidden>No ladder matches that yet. <a href="/contribute/new-ladder/">Propose a new one</a>.</p>
<div id="all-ladders">${families.map((f) => `<section class="family" id="${f.slug}" data-group aria-labelledby="h-${f.slug}"><h2 id="h-${f.slug}"><img src="/icons/${familyIcon(f)}.svg" width="36" height="36" alt="">${esc(f.name)} <span class="count">${f.ladders.length}</span></h2>
<ul class="cards">${f.ladders.map((l) => `<li>${ladderCard(l)}</li>`).join('')}</ul></section>`).join('')}</div>
<script>${SEARCH_JS}</script>` }));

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
${rs.some((r) => (r.safety || []).length) ? `<h2>Safety Gates</h2><p>Some can-dos need a parent, instructor or other qualified adult to confirm them. They're marked on each rung. <a href="/safety/">What Safety Gates mean</a>.</p>` : ''}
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
    const safetyMd = (String(body).match(/(?:^|\n)## Safety\s+([\s\S]*?)(?=\n## |$)/) || [])[1] || '';
    const bodyNoSafety = body.replace(/(?:^|\n)## Safety\s+[\s\S]*?(?=\n## |$)/, '\n');
    const gateList = (r.safety || []).map((g) => { const c = (r.can_dos || []).find((x) => x.id === g.can_do); return `<li><strong>Safety Gate:</strong> ${c ? inline(c.text) : esc(g.can_do)} ${inline(g.why)}</li>`; }).join('');
    const safetySection = `<h2 id="safety">Safety</h2>${safetyMd.trim() ? md(safetyMd) : ''}${gateList ? `<ul class="gates">${gateList}</ul>` : ''}<p class="hint">First Rungs describes what someone can do; it never runs activities. A responsible adult supervises, and anything risky is learned from a qualified, certified instructor and under local rules. Read <a href="/safety/">Safety and Safety Gates</a> and the <a href="/terms/">terms of use</a>.</p>`;
    const checks = [...new Set((r.can_dos || []).map((c) => c.mentor_check).filter(Boolean))];
    const sharedCheck = checks.length === 1 && (r.can_dos || []).length > 1 ? checks[0] : null;
    write(`ladders/${l.id}/${r.key}`, page({ title: `${l.name}: ${r.title}`, desc: summaryOf(r), crumbs: `<a href="/">Home</a> / <a href="/ladders/">Ladders</a> / <a href="/ladders/${l.id}/">${esc(l.name)}</a>`, body: `
${draftBanner(l)}<p class="tag">${l.size === 'skill' ? `Rung ${r.order} of ${rs.length}` : `Rung ${r.rung}`}</p><h1>${esc(r.title)}</h1><p class="lede">${esc(summaryOf(r))}</p>
${standardsOf(l).length ? `<h2>Standards at this rung</h2><ul>${standardsOf(l).map((s) => { const ms = levelsAt(s, r.rung); return `<li><a href="${esc(s.url)}">${esc(s.name)}</a>: ${ms.length ? ms.map((m) => `${levelLink(s, m)}${m.note ? ` (${inline(m.note)})` : ''}`).join('; ') : 'no level here'}</li>`; }).join('')}</ul><p class="hint">These placements are First Rungs' own; where a publisher has not linked its levels to the others, the placement is our judgment. Read each level's description at its publisher.</p>` : ''}
${(r.can_dos || []).length ? '<h2>Can-dos</h2>' : ''}${(r.can_dos || []).map((c) => `<div class="cando"><span class="facet">${FACET[c.facet]}</span><p>${inline(c.text)}</p>${c.mentor_check && !sharedCheck ? `<p class="check">How a mentor checks it: ${inline(c.mentor_check)}</p>` : ''}${gates.has(c.id) ? `<p class="check"><strong>Safety Gate:</strong> ${inline(gates.get(c.id))}</p>` : ''}<code>${esc(c.id)}</code></div>`).join('')}
${sharedCheck ? `<h2>How a mentor checks it</h2><p>${inline(sharedCheck)}</p>` : ''}
${md(bodyNoSafety)}
${safetySection}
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
<h2 id="parents">For parents</h2><p>Pick a ladder that fits what your kid already loves. Read a few rungs together, agree on the one they're on, and aim at the next. Every rung lists free and low-cost ways to learn.</p>
<h2 id="mentors">For mentors and teachers</h2><p>A learner who can say "I'm on this rung; help me reach the next" hands you a ready plan. Each can-do has a one-line check: watch or ask, then say yes or not yet. Every ladder has a printable list of its can-dos on its rung pages. A family's app can also ask you for a <a href="/mentor-checks/">mentor check</a>.</p>
<h2 id="programs">For programs and schools</h2><p>Use a ladder as a measuring stick. Map your classes, badges, certificates or apprenticeship steps to rungs so families can see where your program leads. <a href="/contribute/credential/">Map a credential to a rung</a>.</p>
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
<h2>Mentor checks</h2><p>An open protocol lets any app ask a trusted adult to check can-dos and get back a signed record the family keeps. First Rungs holds no kid data. <a href="/mentor-checks/">How mentor checks work</a> · <a href="${REPO}/blob/main/docs/MENTOR-CHECKS.md">Read the draft spec</a> (Draft v0.1, open for comment).</p>
<p><a href="${REPO}">The repository</a> · <a href="${REPO}/blob/main/ladders/README.md">File format</a> · <a href="${REPO}/tree/main/schema">Schemas</a> · <a href="/contribute/guide/">Contributing guide</a></p>` }));

// Named stepIcon, not ui: the tokens branch adds its own ui() helper (inline SVG); switch to it once that lands.
const stepIcon = (name, size = 40) => `<img src="/icons/ui/${name}.svg" width="${size}" height="${size}" alt="">`;
write('mentor-checks', page({ title: 'Mentor checks', desc: 'How a trusted adult a parent chooses can check a kid\'s can-dos, with the result kept by the family.', crumbs: '<a href="/">Home</a> / <a href="/how-it-works/">How it works</a>', body: `
<h1>Mentor checks</h1><p class="lede">A trusted adult you choose watches and confirms a can-do.</p>
<p class="notice ok"><strong>Draft v0.1 — open for comment.</strong> This is a first draft. <a href="/contribute/suggest/">Suggest a change</a>.</p>
<h2>What a mentor check is</h2><p>Every can-do has a one-line "how a mentor checks it". A mentor check is a coach, teacher, neighbour, relative or another parent, chosen by a kid's parent, using that line to watch or ask, then saying <strong>yes</strong> or <strong>not yet</strong>. The result is a mentor-attested record that belongs to the family.</p>
<h2>How it works</h2>
<div class="cards">
<div class="card">${stepIcon('can-dos')}<h3>1. The parent asks</h3><p>In the family's app, the parent picks the can-dos and a mentor they know, and sends a link or QR code.</p></div>
<div class="card">${stepIcon('mentor-check')}<h3>2. The mentor checks</h3><p>With a simple app, the mentor sees each can-do and its "how a mentor checks it" line, then marks yes or not yet.</p></div>
<div class="card">${stepIcon('evidence')}<h3>3. The result goes home</h3><p>The signed result goes back to the family's app. The parent confirms it and keeps it.</p></div>
</div>
<h2>What First Rungs never does</h2>
<ul><li>Find, list or vet mentors. <strong>Parents choose who mentors their kid, and are responsible for that choice.</strong></li>
<li>Let mentors and kids message each other. Everything goes through the parent.</li>
<li>Hold any data about kids. Checks travel between the family's app and the mentor's app, never through First Rungs.</li>
<li>Replace a Safety Gate. A gated can-do still needs a qualified adult, and the mentor must confirm they are one. <a href="/safety/">About Safety Gates</a>.</li></ul>
<h2>For app makers</h2><p>Mentor checks are an open protocol any app can build in, free to use. Requests and records name can-dos by their permanent IDs in the <a href="/developers/">ladder feed</a>, are signed on the device, and carry only a nickname the parent chooses. First Rungs will also publish a free, simple mentor app, so mentors never need to learn your app.</p>
<p><a href="${REPO}/blob/main/docs/MENTOR-CHECKS.md">Read the draft spec</a> · <a href="${REPO}/tree/main/schema">Schemas</a> · <a href="${REPO}/tree/main/docs/examples">Examples</a></p>` }));

write('maintainers', page({ title: 'Maintainers', crumbs: '<a href="/">Home</a> / <a href="/governance/">Governance</a>', body: `
<h1>Maintainers</h1><p class="lede">Each field has two or three maintainers, who are peers. Being a maintainer is a status kept by staying active.</p>
<table><tr><th>Ladder</th><th>Maintainers</th></tr>${ladders.map((l) => `<tr><td><a href="/ladders/${l.id}/">${esc(l.name)}</a></td><td>${(l.maintainers || []).length ? l.maintainers.map(esc).join(', ') : 'None yet. <a href="/contribute/nominate/">Nominate someone, or yourself</a>.'}</td></tr>`).join('')}</table>
<p>Emeritus maintainers are thanked here by name once there are any. Read <a href="/governance/">how maintainers are chosen</a>.</p>` }));

write('about', page({ title: 'About', crumbs: '<a href="/">Home</a>', body: `
<h1>About First Rungs</h1><p class="lede">Find what you were born to do.</p>
<p>AI and robots are taking the first rungs of more careers every year, and climbing higher as they grow more capable. First Rungs is an open source project that defines clear, checkable capability ladders for every field, from knowing nothing to master level, for kids, their parents and mentors. Any school, college, apprenticeship or training program can use them as a measuring stick.</p>
<p>We point to the leading institutions in every field and never take their credit. Ladders are licensed <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>; schemas and code <a href="https://www.apache.org/licenses/LICENSE-2.0">Apache 2.0</a>. No accounts and no data about kids are collected on this site.</p>
<h2 id="founder">A note from the founder</h2>
<div class="founder">${FOUNDER_NOTE}${FOUNDER_SIG}</div>

<h2 id="origins">Origins</h2>
<p>First Rungs began as capability ladders Jordan developed at Patrol Family, his family company, and was opened up in December 2026 as a free, neutral standard anyone can use or build on.</p>
<h2 id="supporters">Supporters</h2>
<p><a href="https://patrolfamily.com">Patrol Family</a>: founding supporter (in kind: the founding work and hosting costs).</p>
<p>Supporters get credit, never a say in what the ladders contain. Patrol Family uses the same public feed and suggestion forms as every adopter.</p>
<p><a href="/governance/">Governance</a> · <a href="/maintainers/">Maintainers</a> · <a href="/conduct/">Code of conduct</a> · <a href="${REPO}">Source</a></p>` }));

// ---------- safety and terms ----------
const gated = ladders.map((l) => ({ l, rungs: l.rungsData.filter((r) => (r.safety || []).length) })).filter((x) => x.rungs.length).sort((a, b) => a.l.name.localeCompare(b.l.name) || (a.l.size === 'skill' ? -1 : 1));
write('safety', page({ title: 'Safety', desc: 'What Safety Gates are, and who is responsible for safety when a kid climbs a ladder.', crumbs: '<a href="/">Home</a>', body: `
<h1>Safety</h1><p class="lede">First Rungs describes what someone can do. It never runs activities, and it never replaces a qualified adult.</p>
<h2>What a Safety Gate is</h2><p>Some can-dos carry real risk: belaying a climber, using a chef's knife or a table saw, swimming in open water, giving CPR. On those can-dos we mark a <strong>Safety Gate</strong>. It means a parent, a certified instructor or another qualified adult should teach the skill, watch it done, and confirm it before a kid tries it alone. Each gate says why it is there.</p>
<p>A Safety Gate is a reminder, not a safety plan. A ladder that has no gates on a rung is not a promise that the rung is safe.</p>
<h2>Who is responsible</h2>
<ul><li><strong>First Rungs</strong> writes and publishes ladders. It does not run lessons, camps, classes, trips or any other activity, and it does not check anyone's skills.</li>
<li><strong>Adults supervise.</strong> Parents, guardians and mentors decide what a kid is ready for and stay with them while they learn.</li>
<li><strong>Qualified instructors teach risky skills.</strong> Where a field has certified instructors, lifeguards, guides, coaches or licensed trades people, learn from them and follow their direction.</li>
<li><strong>Local rules come first.</strong> Follow the rules of the place you are in: the resort, the pool, the gym, the shop, the park, and the law.</li>
<li><strong>Programs that adopt a ladder</strong> run their own activities and are responsible for their own safety rules, staff and insurance.</li></ul>
<h2>Ladders with Safety Gates</h2>
${gated.length ? `<p>${gated.length} ladders have at least one gate. Each gate is shown on its rung page.</p><ul class="gates">${gated.map(({ l, rungs }) => `<li><a href="/ladders/${l.id}/">${esc(l.name)}</a> <span class="hint">(${l.size === 'skill' ? 'skill' : 'field'}; gates on ${rungs.length} ${rungs.length === 1 ? 'rung' : 'rungs'}: ${rungs.map((r) => `<a href="/ladders/${l.id}/${r.key}/#safety">${esc(l.size === 'skill' ? r.title : String(r.rung))}</a>`).join(', ')})</span></li>`).join('')}</ul>` : '<p>No ladder has a Safety Gate yet.</p>'}
<h2>Something unsafe on a rung?</h2><p>Tell us right away: <a href="/contribute/suggest/">suggest a change</a> and say it is about safety. Safety fixes go first. Read the <a href="/terms/">terms of use</a> too.</p>` }));

write('terms', page({ title: 'Terms of use', desc: 'First Rungs is information, not instruction. Plain-words terms of use.', crumbs: '<a href="/">Home</a>', body: `
<div class="banner"><strong>Draft — pending legal review.</strong> These terms are written in plain words and have not yet been reviewed by a lawyer. They may change.</div>
<h1>Terms of use</h1><p class="lede">The short version: First Rungs is free information. Use it with care and good judgment, and keep kids safe.</p>
<h2>Information, not instruction</h2><p>The ladders, rungs, can-dos and links on this site describe what people can do in a field. They are not lessons, training, medical, legal, financial or safety advice, and they do not teach anyone how to do anything safely. Reaching a rung is not a license, certificate or qualification.</p>
<h2>No warranty</h2><p>First Rungs is offered as it is, as available, with no promises of any kind. We do our best to be accurate, but we don't promise that anything here is complete, correct, current or fit for your purpose. As far as the law allows, the people and organisations behind First Rungs are not liable for any loss or harm that comes from using it. This follows the disclaimer in the <a href="https://creativecommons.org/licenses/by/4.0/legalcode">Creative Commons Attribution 4.0 license</a> the ladders are published under, which applies in full.</p>
<h2>Adults are responsible for supervision</h2><p>Parents, guardians, mentors and teachers decide what a kid is ready to try, supervise them, and choose qualified, certified instructors for anything risky. Follow the rules of the place you are in and the law. See <a href="/safety/">Safety</a>.</p>
<h2>Adopters run their own programs</h2><p>Schools, clubs, companies, apps and anyone else who uses a ladder are responsible for their own programs, activities, staff, safety rules, insurance and claims. Using a ladder does not mean First Rungs has reviewed, approved or endorsed you, and you may not say that it has.</p>
<h2>Links to others</h2><p>We point to institutions, books, videos, courses and tools that we don't control. Their content and terms are their own. Naming an institution is not an endorsement by it, or of it.</p>
<h2>Using the ladders</h2><p>Ladders are licensed <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>: you may copy, adapt and share them if you credit First Rungs and link to firstrungs.org. Code and schemas are <a href="https://www.apache.org/licenses/LICENSE-2.0">Apache 2.0</a>.</p>
<h2>No accounts, no kid data</h2><p>You don't need an account to use this site, and it collects no data about kids. If you send a review or suggestion, what you write is published for the team to act on; your email, if you give one, is seen only by maintainers.</p>` }));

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
