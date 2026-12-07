// Ladders needing contributors (Jordan, 6 Dec 2026): every ladder that is not yet Expert reviewed, or that has no
// named Ladder Maintainer, ranked by how many career pages list it (main, Foundations and Life Skills, supporting, or
// a skill ladder under the main field ladder), most first; ties by category, then name. Built from repo data only:
// the same careerProfiles() data and skill-ladder list the career pages use.
import { careerProfiles, skillLaddersFor } from './careers.mjs';
import { NOT_PEOPLE } from '../tools/contributors.mjs';

const named = (m) => String(typeof m === 'string' ? m : m?.name || '').replace(/\s+/g, ' ').trim();
export const hasMaintainer = (l) => (l.maintainers || []).some((m) => !NOT_PEOPLE.includes(named(m).toLowerCase()));
export const needsReview = (l) => l.status !== 'expert-reviewed';

// Every ladder a career page lists: its main field ladder, its Foundations and Life Skills ladders, its supporting
// ladders, and the skill ladders that count toward its main field ladder.
export const careerLadders = (c, byId = {}) => new Set([c.primary, ...c.foundations.map((e) => e.ladder), ...c.supporting.map((e) => e.ladder), ...skillLaddersFor(byId, c.primary).map((x) => x.id)]);

export function careerCounts(careers, byId) {
  const count = {};
  for (const c of careers) for (const id of careerLadders(c, byId)) count[id] = (count[id] || 0) + 1;
  return count;
}

export function ladderNeeds({ root, ladders, byId }) {
  const data = careerProfiles({ root, byId });
  const careers = data ? data.careers : [];
  const count = careerCounts(careers, byId);
  return ladders
    .filter((l) => needsReview(l) || !hasMaintainer(l))
    .map((l) => ({ ladder: l, review: needsReview(l), maintainer: !hasMaintainer(l), careers: count[l.id] || 0, category: l.family || '' }))
    .sort((a, b) => b.careers - a.careers || a.category.localeCompare(b.category) || a.ladder.name.localeCompare(b.ladder.name))
    .map((r, i) => ({ ...r, rank: i + 1 }));
}

// The table, shared by /contribute/ (top ten) and /contribute/ladders-needing-contributors/ (all).
// data-* attributes feed the filters on the full page; data-label gives each cell its label in the phone layout.
export function needsTable(rows, { esc, ui, caption, id = '' }) {
  const badges = (r) => [
    r.review ? `<span class="kchip draft">${ui('status-draft', 16)}Expert review</span>` : '',
    r.maintainer ? `<span class="kchip">${ui('nominate', 16)}Maintainer</span>` : '',
  ].filter(Boolean).join(' ');
  const actions = (r) => [
    r.review ? `<a href="/ladders/${r.ladder.id}/review/">Review this ladder<span class="vh">: ${esc(r.ladder.name)}</span></a>` : '',
    r.maintainer ? `<a href="/contribute/maintain/">Become a Ladder Maintainer<span class="vh"> of ${esc(r.ladder.name)}</span></a>` : '',
  ].filter(Boolean).join('<br>');
  const need = (r) => [r.review ? 'review' : '', r.maintainer ? 'maintainer' : ''].filter(Boolean).join(' ');
  return `<div class="tablewrap needs stack" role="region" aria-label="${esc(caption)}" tabindex="0"><table${id ? ` id="${id}"` : ''}>
<caption class="vh">${esc(caption)}</caption>
<thead><tr><th scope="col">Rank</th><th scope="col">Ladder</th><th scope="col">What it needs</th><th scope="col">Career pages</th><th scope="col">Category</th><th scope="col">How to help</th></tr></thead>
<tbody>${rows.map((r) => `<tr data-cat="${esc(r.category)}" data-need="${need(r)}" data-text="${esc(`${r.ladder.name} ${r.category}`.toLowerCase())}"><td class="num" data-label="Rank">${r.rank}</td><th scope="row" data-label="Ladder"><a href="/ladders/${r.ladder.id}/">${esc(r.ladder.name)}</a></th><td class="needs-b" data-label="What it needs">${badges(r)}</td><td class="num" data-label="Career pages">${r.careers}</td><td class="needs-c" data-label="Category">${esc(r.category)}</td><td class="needs-how" data-label="How to help">${actions(r)}</td></tr>`).join('')}</tbody>
</table></div>`;
}

// Filters for the full page: search by name, category, and need; shows 50 rows at a time. Without script every row shows.
export const NEEDS_PAGE_SIZE = 50;
export function needsFilters(rows, { esc }) {
  const cats = [...new Set(rows.map((r) => r.category))].sort((a, b) => a.localeCompare(b));
  return `<form class="search needsf" id="needs-f" role="search" hidden>
<div class="needsf-q"><label for="needs-q">Search by ladder name</label><input id="needs-q" type="search" name="q" autocomplete="off" placeholder="Try nursing, welding, piano"></div>
<div><label for="needs-cat">Category</label><span class="select-box"><select class="f" id="needs-cat" name="cat"><option value="">All categories</option>${cats.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join('')}</select></span></div>
<div><label for="needs-need">What it needs</label><span class="select-box"><select class="f" id="needs-need" name="need"><option value="">All needs</option><option value="review">Expert review</option><option value="maintainer">Maintainer</option></select></span></div>
<p class="hint" id="needs-status" role="status" aria-live="polite"></p></form>`;
}
export const NEEDS_JS = `
(function(){
  var f=document.getElementById('needs-f'), t=document.getElementById('needs-table'); if(!f||!t) return;
  var rows=[].slice.call(t.tBodies[0].rows), q=f.elements.q, cat=f.elements.cat, need=f.elements.need;
  var status=document.getElementById('needs-status'), more=document.getElementById('needs-more'), empty=document.getElementById('needs-empty');
  var size=${NEEDS_PAGE_SIZE}, shown=size; f.hidden=false;
  function run(){
    var words=q.value.trim().toLowerCase().split(/\\s+/).filter(Boolean), c=cat.value, nd=need.value, hits=[];
    rows.forEach(function(r){var ok=(!c||r.getAttribute('data-cat')===c)&&(!nd||(' '+r.getAttribute('data-need')+' ').indexOf(' '+nd+' ')>-1)&&words.every(function(w){return r.getAttribute('data-text').indexOf(w)>-1});r.hidden=true;if(ok)hits.push(r)});
    hits.forEach(function(r,i){r.hidden=i>=shown});
    var vis=Math.min(shown,hits.length);
    status.textContent='Showing '+vis+' of '+hits.length+(hits.length===1?' ladder':' ladders')+'.';
    more.hidden=hits.length<=shown; empty.hidden=hits.length>0;
  }
  function reset(){shown=size;run()}
  q.addEventListener('input',reset); cat.addEventListener('change',reset); need.addEventListener('change',reset);
  f.addEventListener('submit',function(e){e.preventDefault()});
  more.addEventListener('click',function(){var first=rows.filter(function(r){return !r.hidden}).length;shown+=size;run();var vis=rows.filter(function(r){return !r.hidden});if(vis[first])vis[first].querySelector('a').focus()});
  run();
})();`;
