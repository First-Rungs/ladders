// Rung search on /ladders/: the search box also finds rungs inside the ladders by their titles
// ("knots", "budget", "first solo"), not only ladders by name. The build writes a small index of every
// rung title, /search/rungs.json (about 320 KB; 80 KB with brotli, 100 KB with gzip), which the page fetches from its own site only
// when someone types, so a visit that never searches downloads nothing extra. Nothing is sent anywhere:
// matching happens in the browser, and the words typed are never stored or counted.

// Index format (version 1): { v: 1, ladders: [[id, name, size, ref, [[key, pos, title], ...]], ...] }
// size is 'field' or 'skill'; ref is 1 for reference ladders; pos is the rung number (field) or order (skill).
export function buildRungIndex(ladders) {
  return {
    v: 1,
    ladders: ladders
      .filter((l) => l.rungsData && l.rungsData.length)
      .slice()
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((l) => [l.id, l.name, l.size === 'skill' ? 'skill' : 'field', l.kind === 'reference' ? 1 : 0,
        l.rungsData.filter((r) => r.title).map((r) => [String(r.key), l.size === 'skill' ? r.order : r.rung, String(r.title)])]),
  };
}

// Pure matcher, shared by the browser script (embedded with toString) and the tests. Every typed word must
// start a word of the rung title or its ladder's name, and at least one must be in the title, so "knots"
// finds "Ties five knots" and "statistics sample" finds Statistics rungs about samples. kind is the
// /ladders/ filter: all, field, skill, reference or coming (coming ladders have no rungs, so nothing).
export function rungMatches(index, q, kind) {
  var norm = function (s) { return ' ' + String(s).toLowerCase().replace(/[^a-z0-9]+/g, ' ') + ' '; };
  // Split on anything but letters and digits, as titles are normalised, so "first-solo" and "water-bath" match.
  var words = String(q || '').toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  if (!words.length || words.join('').length < 3 || kind === 'coming' || !index || !index.ladders) return [];
  var out = [];
  for (var i = 0; i < index.ladders.length; i++) {
    var L = index.ladders[i];
    if (kind === 'field' && L[2] !== 'field') continue;
    if (kind === 'skill' && L[2] !== 'skill') continue;
    if (kind === 'reference' && !L[3]) continue;
    var name = norm(L[1]);
    for (var j = 0; j < L[4].length; j++) {
      var R = L[4][j], title = norm(R[2]), inTitle = false, ok = true;
      for (var k = 0; k < words.length; k++) {
        var w = ' ' + words[k];
        if (title.indexOf(w) > -1) inTitle = true;
        else if (name.indexOf(w) < 0) { ok = false; break; }
      }
      if (ok && inTitle) out.push({ id: L[0], ladder: L[1], size: L[2], key: R[0], pos: R[1], title: R[2] });
    }
  }
  return out;
}

// The live region sits outside the section: a region inside a hidden section is not announced when the
// section first appears (site-rung-search review note), so the visible count is mirrored into #rung-live.
// The address of the index; the build adds ?v=<content hash> (writeSearchIndex in site/build.mjs).
export const RUNG_INDEX_SRC = '/search/rungs.json';
export const RUNG_HITS_HTML = `<p class="vh" id="rung-live" role="status" aria-live="polite"></p><section id="rung-hits" class="rung-hits" hidden data-src="${RUNG_INDEX_SRC}" aria-labelledby="h-rung-hits"><h2 id="h-rung-hits">Rungs that match</h2><p class="hint" id="rung-status"></p><ul class="results"></ul><p><button type="button" class="btn secondary sm" hidden>Show all</button></p></section>`;

const FIRST = 5;
const MAX = 200;
export const RUNG_SEARCH_JS = `
(function(){
  var sec=document.getElementById('rung-hits'), input=document.getElementById('q-all-ladders');
  if(!sec||!input||!window.fetch) return;
  var list=sec.querySelector('ul'), more=sec.querySelector('button'), status=document.getElementById('rung-status'), live=document.getElementById('rung-live');
  var kinds=[].slice.call(document.querySelectorAll('input[name=kind]')), index=null, loading=false, failed=false, all=false, timer=0;
  var match=${rungMatches.toString()}, src=sec.getAttribute('data-src')||'/search/rungs.json';
  function kind(){var c=kinds.filter(function(r){return r.checked})[0];return c?c.value:'all'}
  // One try per page view: a 404 or bad file must not refetch on every show() (it looped before).
  function load(){if(index||loading||failed)return;loading=true;fetch(src).then(function(r){if(!r.ok)throw r;return r.json()}).then(function(j){if(!j||!j.ladders)throw j;index=j;loading=false;show()}).catch(function(){loading=false;failed=true})}
  function show(){
    var q=input.value;
    if(!index){if(q.replace(/[^a-z0-9]/gi,'').length>=3)load();sec.hidden=true;return}
    var hits=match(index,q,kind()), n=hits.length, cap=all?Math.min(n,${MAX}):Math.min(n,${FIRST});
    list.textContent='';
    for(var i=0;i<cap;i++){var h=hits[i],li=document.createElement('li'),a=document.createElement('a'),s=document.createElement('span'),b=document.createElement('b'),m=document.createElement('small');
      a.href='/ladders/'+h.id+'/'+encodeURIComponent(h.key)+'/';b.textContent=h.title;m.textContent=h.ladder+' \\u00b7 Rung '+h.pos+(h.size==='skill'?' of a skill ladder':'');s.appendChild(b);s.appendChild(m);a.appendChild(s);li.appendChild(a);list.appendChild(li)}
    sec.hidden=!n;
    status.textContent=n?(n===1?'1 rung title matches':n+' rung titles match')+(n>cap?', showing '+cap:''):'';
    if(live&&live.textContent!==status.textContent)live.textContent=status.textContent;
    more.hidden=n<=cap||cap>=${MAX};more.textContent=n>${MAX}?'Show the first ${MAX}':'Show all '+n;
  }
  function soon(){all=false;clearTimeout(timer);timer=setTimeout(show,150)}
  input.addEventListener('input',soon);
  kinds.forEach(function(r){r.addEventListener('change',soon)});
  more.addEventListener('click',function(){all=true;show();var a=list.querySelectorAll('a')[${FIRST}];if(a)a.focus()});
  show();
})();`;
