// Builds firstrungs.org as static HTML from the ladder files in ../ladders.
// Usage: node site/build.mjs  → writes site/dist/
// Apache-2.0. No accounts, no tracking, no kid data.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';
import matter from 'gray-matter';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const out = path.join(here, 'dist');
const REPO = 'https://github.com/First-Rungs/ladders';
const FEATURED = ['skiing', 'snowboarding'];

// ---------- helpers ----------
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const inline = (s) => esc(s)
  .replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g, '<a href="$2">$1</a>')
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  .replace(/\*([^*]+)\*/g, '<em>$1</em>')
  .replace(/`([^`]+)`/g, '<code>$1</code>');
function md(text) {
  const blocks = []; let list = null; let para = [];
  const flush = () => { if (para.length) { blocks.push(`<p>${inline(para.join(' '))}</p>`); para = []; } if (list) { blocks.push(`<ul>${list.map((l) => `<li>${inline(l)}</li>`).join('')}</ul>`); list = null; } };
  for (const raw of String(text || '').split('\n')) {
    const line = raw.trimEnd();
    if (!line.trim()) { flush(); continue; }
    const h = line.match(/^(#{2,4})\s+(.*)$/);
    if (h) { flush(); const lv = Math.min(h[1].length + 1, 4); blocks.push(`<h${lv}>${inline(h[2])}</h${lv}>`); continue; }
    const li = line.match(/^\s*[-*]\s+(.*)$/);
    if (li) { if (para.length) { blocks.push(`<p>${inline(para.join(' '))}</p>`); para = []; } (list ||= []).push(li[1]); continue; }
    if (list) flush();
    para.push(line.trim());
  }
  flush();
  return blocks.join('\n');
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
  ladders.push({ ...h, rungsData: rungs });
}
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
.brand{display:flex;align-items:center;gap:10px;color:var(--ink);text-decoration:none;font-weight:700;font-size:20px;letter-spacing:-.01em}
.mark{width:22px;height:28px;color:var(--ink)}
nav.top a{color:var(--ink);text-decoration:none;margin-left:20px;font-size:15px}nav.top a:hover{color:var(--green)}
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
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:16px}@media(max-width:640px){.grid2{grid-template-columns:1fr}h1{font-size:32px}nav.top a{margin-left:12px}}
table{border-collapse:collapse;width:100%;font-size:15px}td,th{border-bottom:1px solid var(--line);padding:8px 6px;text-align:left;vertical-align:top}`;
function page({ title, desc, body, crumbs }) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title ? `${title} · First Rungs` : 'First Rungs · Climb the first rungs early')}</title>
<meta name="description" content="${esc(desc || 'Open capability ladders for youth, from 0 to 100, in every field.')}">
<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(MARK.replace('class="mark"', 'xmlns="http://www.w3.org/2000/svg"').replace(/currentColor/g, '#14181F'))}">
<style>${CSS}</style></head><body>
<header class="site"><div class="wrap"><a class="brand" href="/">${MARK}first rungs</a>
<nav class="top"><a href="/ladders/">Ladders</a><a href="/how-it-works/">How it works</a><a href="/contribute/">Contribute</a></nav></div></header>
<main><div class="wrap">${crumbs ? `<p class="crumbs">${crumbs}</p>` : ''}${body}</div></main>
<footer><div class="wrap">First Rungs · open capability ladders for youth · Ladders <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, code <a href="https://www.apache.org/licenses/LICENSE-2.0">Apache 2.0</a> · <a href="${REPO}">GitHub</a> · <a href="/about/">About</a></div></footer>
</body></html>`;
}
const draftBanner = (l) => l.status === 'draft' ? `<div class="banner"><strong>Draft.</strong> Written and checked, but not yet reviewed by named experts in ${esc(l.name.toLowerCase())}. <a href="/ladders/${l.id}/review/">Help review this ladder</a> or <a href="/contribute/#nominate">nominate an expert</a>.</div>` : '';
const tags = (l) => `<span class="tag">${l.size === 'skill' ? 'Skill ladder' : 'Field ladder'}</span><span class="tag">${l.kind === 'reference' ? 'Reference' : 'Authored'}</span>${l.status === 'draft' ? '<span class="tag draft">Draft</span>' : ''}<span class="tag">v${esc(l.version)}</span>`;
const rungLabel = (l, r) => l.size === 'skill' ? `${r.order}` : `${r.rung}`;
const summaryOf = (r) => { const m = String(r.body).match(/## Summary\s+([\s\S]*?)(?=\n## |$)/); return m ? m[1].trim().split('\n')[0] : ''; };
const ladderCard = (l) => `<a class="card" href="/ladders/${l.id}/"><div>${tags(l)}</div><h3>${esc(l.name)}</h3><p>${esc(l.summary)}</p></a>`;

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
  write(`ladders/${l.id}`, page({ title: l.name, desc: l.summary, crumbs: `<a href="/">Home</a> / <a href="/ladders/">Ladders</a>`, body: `
${draftBanner(l)}<div>${tags(l)}</div><h1>${esc(l.name)}</h1><p class="lede">${esc(l.summary)}</p>
${scaleNote}<p><strong>Why it matters.</strong> ${esc(l.why_it_matters)}</p>
<h2>The rungs</h2><ol class="rungs">${rs.map((r) => `<li><span class="num">${rungLabel(l, r)}</span><a href="/ladders/${l.id}/${r.key}/">${esc(r.title)}</a><p class="sum">${esc(summaryOf(r))}</p></li>`).join('')}</ol>
${rs.some((r) => (r.safety || []).length) ? `<h2>Safety Gates</h2><p>Some can-dos need a parent, instructor or other qualified adult to confirm them. They're marked on each rung.</p>` : ''}
<h2>About this ladder</h2><p><strong>Scope.</strong> ${esc(l.scope)}</p>
${(l.sources || []).length ? `<p><strong>Sources consulted</strong> (cited, never copied): ${l.sources.map((s) => `<a href="${esc(s.url)}">${esc(s.title)}</a> (${esc(s.publisher)})`).join('; ')}.</p>` : ''}
<p><strong>Contributors.</strong> ${(l.contributors_and_reviewers || []).map((c) => `${esc(c.name)}, ${esc(c.role)}`).join('; ')}. <strong>Maintainers:</strong> ${(l.maintainers || []).length ? l.maintainers.map(esc).join(', ') : 'none yet; we are looking for them.'}</p>
<p><a href="${REPO}/tree/main/ladders/${l.id}">See the source files</a> · <a href="${REPO}/blob/main/ladders/${l.id}/CHANGELOG.md">Changelog</a></p>` }));

  rs.forEach((r, i) => {
    const prev = rs[i - 1], next = rs[i + 1];
    const gates = new Map((r.safety || []).map((s) => [s.can_do, s.why]));
    const body = String(r.body).replace(/## Summary\s+[\s\S]*?(?=\n## |$)/, '');
    const checks = [...new Set((r.can_dos || []).map((c) => c.mentor_check).filter(Boolean))];
    const sharedCheck = checks.length === 1 && (r.can_dos || []).length > 1 ? checks[0] : null;
    write(`ladders/${l.id}/${r.key}`, page({ title: `${l.name}: ${r.title}`, desc: summaryOf(r), crumbs: `<a href="/">Home</a> / <a href="/ladders/">Ladders</a> / <a href="/ladders/${l.id}/">${esc(l.name)}</a>`, body: `
${draftBanner(l)}<p class="tag">${l.size === 'skill' ? `Rung ${r.order} of ${rs.length}` : `Rung ${r.rung}`}</p><h1>${esc(r.title)}</h1><p class="lede">${esc(summaryOf(r))}</p>
<h2>Can-dos</h2>${(r.can_dos || []).map((c) => `<div class="cando"><span class="facet">${FACET[c.facet]}</span><p>${inline(c.text)}</p>${c.mentor_check && !sharedCheck ? `<p class="check">How a mentor checks it: ${inline(c.mentor_check)}</p>` : ''}${gates.has(c.id) ? `<p class="check"><strong>Safety Gate:</strong> ${inline(gates.get(c.id))}</p>` : ''}<code>${esc(c.id)}</code></div>`).join('')}
${sharedCheck ? `<h2>How a mentor checks it</h2><p>${inline(sharedCheck)}</p>` : ''}
${md(body)}
<h2>Ways to learn</h2><ul>${(r.ways_to_learn || []).map((w) => `<li>${KIND_LABEL[w.kind] || esc(w.kind)}: ${w.url ? `<a href="${esc(w.url)}">${esc(w.title)}</a>` : esc(w.title)}${w.sponsor ? ' (sponsor)' : ''}</li>`).join('')}</ul>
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
        if(x.ok){try{localStorage.removeItem(key)}catch(e){}msg.className='notice ok';msg.innerHTML='<strong>Thank you.</strong> Your review is in, and the ladder\\'s maintainers will work through it. '+(x.j.url?'You can follow it <a href="'+x.j.url+'">here</a> (no account needed to read it).':'');f.querySelectorAll('input,textarea,button').forEach(function(e){e.disabled=true})}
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
<p class="lede">Know ${esc(l.name.toLowerCase())} well? Go through the ladder rung by rung. For each can-do, keep it, change it or remove it, and tell us what's missing. It takes about ${Math.max(10, rs.length * 4)} minutes, and you don't need any account.</p>
<p class="hint">Your review goes to this ladder's maintainers as a public note, credited by name if you agree. Your email, if you give it, is never published: only maintainers see it, to follow up with you. Your answers are saved in this browser as you go.</p>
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

write('contribute', page({ title: 'Contribute', crumbs: '<a href="/">Home</a>', body: `
<h1>Help build First Rungs</h1><p class="lede">Everything is public and open, and every contributor is credited by name.</p>
<h2 id="review">Review a ladder</h2><p>Know a field well? Go through a ladder rung by rung: keep, change or remove each can-do, and say what's missing. Reviews count toward expert-reviewed status, credited by name. Review on this site, no account needed: ${ladders.map((l) => `<a href="/ladders/${l.id}/review/">${esc(l.name)}</a>`).join(', ')}. Or <a href="${REPO}/issues/new?template=5-review-a-ladder.yml">review on GitHub</a>.</p>
<h2 id="nominate">Nominate an expert</h2><p>Know someone who should review a ladder? <a href="${REPO}/issues/new?template=4-nominate-an-expert.yml">Nominate them</a>. Maintainers make the invitation.</p>
<h2>Suggest a change</h2><p>Spotted something wrong on a rung? <a href="${REPO}/issues/new?template=1-suggest-a-change.yml">Suggest a change</a>.</p>
<h2>Propose a new ladder</h2><p><a href="${REPO}/issues/new?template=2-new-ladder.yml">Tell us the field</a>, why it matters, and who could maintain it.</p>
<h2>Map a credential</h2><p>Run a program or badge? <a href="${REPO}/issues/new?template=3-credential-mapping.yml">Map it to a rung</a>.</p>
<p>Simple forms for the rest that don't need a GitHub account are coming soon. Read the <a href="${REPO}/blob/main/CONTRIBUTING.md">contributing guide</a> and <a href="${REPO}/blob/main/CODE_OF_CONDUCT.md">code of conduct</a>.</p>` }));

write('about', page({ title: 'About', crumbs: '<a href="/">Home</a>', body: `
<h1>About First Rungs</h1><p class="lede">Find what you were born to do.</p>
<p>AI and robots are taking the first rungs of more careers every year, and climbing higher as they grow more capable. First Rungs is an open source project that defines clear, checkable capability ladders for every field, from knowing nothing to master level, for kids, their parents and mentors. Any school, college, apprenticeship or training program can use them as a measuring stick.</p>
<p>We point to the leading institutions in every field and never take their credit. Ladders are licensed <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>; schemas and code <a href="https://www.apache.org/licenses/LICENSE-2.0">Apache 2.0</a>. No accounts and no data about kids are collected on this site.</p>
<p>Patrol Family is the founding maintainer.</p>
<p><a href="${REPO}">First Rungs on GitHub</a> · <a href="${REPO}/blob/main/GOVERNANCE.md">Governance</a></p>` }));

fs.mkdirSync(out, { recursive: true });
fs.cpSync(path.join(here, 'public'), out, { recursive: true });
fs.writeFileSync(path.join(out, '404.html'), page({ title: 'Not found', body: '<h1>That page isn\'t here.</h1><p><a href="/">Back to First Rungs</a></p>' }));
const count = ladders.reduce((n, l) => n + l.rungsData.length, 0);
console.log(`Built ${ladders.length} ladders, ${count} rung pages → site/dist`);
