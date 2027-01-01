// The open credentials list at /credentials/: search every credential, with filters for kind, institution and
// ladder. The records come from tools/credentials.mjs; this file holds the page, its compact index
// (/search/credentials.json) and the matcher. Matching happens in the browser; the words typed are never
// stored or counted. ?q=, ?kind=, ?institution= and ?ladder= open a filtered list, ?id= one record.
import { KINDS } from '../tools/credentials.mjs';

// Index format (version 1): institutions [[id, name]], ladders [[id, name, isSkill]], credentials
// [id, name, kind no., issuer ('' when it is the one institution's name), [institution no.], url, withdrawn,
// replaced_by, also known as, note, [[ladder no., rung, rung name, ladder's own wording, confirmed]]].
export function buildCredentialIndex({ credentials, institutions: all, ladders }) {
  const institutions = all.filter((i) => i.credentials);
  const used = [...new Set(credentials.flatMap((c) => c.placements.map((p) => p.ladder_id)))]
    .map((id) => ladders.get(id)).sort((a, b) => a.name.localeCompare(b.name));
  const li = new Map(used.map((l, i) => [l.id, i]));
  const ii = new Map(institutions.map((x, i) => [x.id, i]));
  return {
    v: 1, kinds: KINDS,
    institutions: institutions.map((i) => [i.id, i.name]),
    // Merged institutions, old ID to new, so a link with the old one still works.
    moved: Object.fromEntries(all.filter((i) => i.replaced_by).map((i) => [i.id, i.replaced_by])),
    ladders: used.map((l) => [l.id, l.name, l.size === 'skill' ? 1 : 0]),
    credentials: credentials.map((c) => [
      c.id, c.name, KINDS.indexOf(c.kind),
      c.institution_ids.length === 1 && institutions[ii.get(c.institution_ids[0])].name === c.issuer ? '' : c.issuer,
      c.institution_ids.map((i) => ii.get(i)), c.url || '', c.status === 'withdrawn' ? 1 : 0, c.replaced_by || '',
      c.also_known_as.join(' · '), c.note || '',
      c.placements.map((p) => [li.get(p.ladder_id), p.rung_slug ?? p.rung, p.rung_name, p.wording || '', p.state === 'confirmed' ? 1 : 0]),
    ]),
  };
}

// Pure matcher, shared by the page (embedded with toString) and the tests. Every typed word must start a word of
// the credential's name, other names, issuer, institutions or ladders. f: { q, kind, institution, ladder, id }.
// ladder is a ladder ID, or "waiting" for credentials no ladder fits yet.
export function credentialMatches(index, f) {
  var norm = function (s) { return ' ' + String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9+#]+/g, ' ') + ' '; };
  var words = norm(f.q || '').split(' ').filter(Boolean), kind = index.kinds.indexOf(f.kind);
  return index.credentials.filter(function (c) {
    if (f.id) return c[0] === f.id;
    if (f.kind && c[2] !== kind) return false;
    if (f.institution && !c[4].some(function (i) { return index.institutions[i][0] === f.institution; })) return false;
    if (f.ladder === 'waiting') { if (c[10].length || c[6]) return false; }
    else if (f.ladder && !c[10].some(function (p) { return index.ladders[p[0]][0] === f.ladder; })) return false;
    if (!words.length) return true;
    if (!c.text) c.text = norm([c[1], c[8], c[3]].concat(c[4].map(function (i) { return index.institutions[i][1]; }), c[10].map(function (p) { return index.ladders[p[0]][1]; })).join(' '));
    return words.every(function (w) { return c.text.indexOf(' ' + w) > -1; });
  });
}

export const CREDENTIAL_INDEX_MARK = '/search/credentials.json?v=@CINDEX@';
export const PAGE_SIZE = 50;

export const CREDENTIALS_JS = `
(function(){
  var f=document.getElementById('cred-f'), list=document.getElementById('cred-list'); if(!f||!list) return;
  var match=${credentialMatches.toString()};
  var status=document.getElementById('cred-status'), more=document.getElementById('cred-more'), empty=document.getElementById('cred-empty'), one=document.getElementById('cred-one');
  var q=f.elements.q, kind=f.elements.kind, inst=f.elements.institution, lad=f.elements.ladder, idx=null, hits=[], shown=0, id='', timer;
  var el=function(t,c,s){var e=document.createElement(t);if(c)e.className=c;if(s!=null)e.textContent=s;return e};
  var link=function(h,s){var a=el('a','',s);a.href=h;return a};
  function item(c){
    var li=el('li'), h=el('h3','cred-name'), url=/^https?:\\/\\//.test(c[5])?c[5]:'';
    h.appendChild(url?link(url,c[1]):document.createTextNode(c[1])); li.appendChild(h);
    var m=el('p','cred-meta'); m.appendChild(el('span','tag',idx.kinds[c[2]]));
    if(c[6]) m.appendChild(el('span','tag',c[7]?'Replaced':'Withdrawn'));
    m.appendChild(document.createTextNode(' '+(c[3]||c[4].map(function(i){return idx.institutions[i][1]}).join('; ')))); li.appendChild(m);
    if(c[8]) li.appendChild(el('p','hint','Also known as: '+c[8]));
    if(c[7]){var r=el('p','hint','Now recorded as ');r.appendChild(link('/credentials/?id='+c[7],c[7]));li.appendChild(r)}
    if(c[9]) li.appendChild(el('p','hint',c[9]));
    if(c[10].length){var ul=el('ul','cred-on');c[10].forEach(function(p){var L=idx.ladders[p[0]],x=el('li');
      x.appendChild(link('/ladders/'+L[0]+'/'+p[1]+'/',L[1]+(L[2]?': ':' '+p[1]+': ')+p[2]));
      x.appendChild(el('span','cred-state',p[4]?'Confirmed':'Proposed'));
      if(p[3]) x.appendChild(el('span','hint','Listed there as “'+p[3]+'”'));
      ul.appendChild(x)});li.appendChild(ul)}
    else if(!c[6]) li.appendChild(el('p','hint','Waiting for a ladder that fits.'));
    var pl=el('p','hint cred-id','ID '); pl.appendChild(link('/credentials/?id='+c[0],c[0])); li.appendChild(pl);
    return li}
  function add(){var to=Math.min(hits.length,shown+${PAGE_SIZE});for(;shown<to;shown++)list.appendChild(item(hits[shown]));more.hidden=shown>=hits.length}
  function run(){
    if(!idx) return;
    hits=match(idx,{q:q.value,kind:kind.value,institution:inst.value,ladder:lad.value,id:id});
    list.textContent='';shown=0;add();
    empty.hidden=hits.length>0; one.hidden=!id;
    status.textContent=id?'':hits.length.toLocaleString('en-US')+(hits.length===1?' credential':' credentials')+(shown<hits.length?', showing the first '+shown:'')}
  function url(){var p=new URLSearchParams();[q,kind,inst,lad].forEach(function(e){if(e.value.trim())p.set(e.name,e.value.trim())});var s=p.toString();history.replaceState(null,'',location.pathname+(s?'?'+s:''))}
  function changed(){id='';run();url()}
  function fill(sel,rows){rows.forEach(function(r){var o=el('option','',r[1]);o.value=r[0];sel.appendChild(o)})}
  q.addEventListener('input',function(){clearTimeout(timer);timer=setTimeout(changed,150)});
  [kind,inst,lad].forEach(function(e){e.addEventListener('change',changed)});
  f.addEventListener('submit',function(e){e.preventDefault();clearTimeout(timer);changed()});
  more.querySelector('button').addEventListener('click',function(){var from=shown;add();status.textContent=hits.length.toLocaleString('en-US')+' credentials, showing the first '+shown;var a=list.children[from]&&list.children[from].querySelector('a');if(a)a.focus()});
  status.textContent='Loading the list…';
  fetch(list.getAttribute('data-src')).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){
    idx=j;fill(kind,j.kinds.map(function(k){return [k,k.charAt(0).toUpperCase()+k.slice(1)]}));fill(inst,j.institutions);fill(lad,[['waiting','Waiting for a ladder']].concat(j.ladders));
    var p=new URLSearchParams(location.search);id=p.get('id')||'';
    [q,kind,inst,lad].forEach(function(e){var v=p.get(e.name);if(v&&e===inst)v=j.moved[v]||v;if(v)e.value=v});
    f.hidden=false;run();
  }).catch(function(){status.textContent='The list could not be loaded just now. You can still download it below.'});
})();`;

const pick = (name, label, all) => `<div><label for="cred-${name}">${label}</label><span class="select-box"><select class="f" id="cred-${name}" name="${name}"><option value="">${all}</option></select></span></div>`;

export function credentialsBody({ credentials, institutions, ladders }, { esc, n, REPO }) {
  const placed = credentials.filter((c) => c.placements.length);
  const waiting = credentials.filter((c) => c.waiting_for_ladder);
  const confirmed = credentials.reduce((s, c) => s + c.placements.filter((p) => p.state === 'confirmed').length, 0);
  const total = credentials.reduce((s, c) => s + c.placements.length, 0);
  const count = (k) => credentials.filter((c) => c.kind === k).length;
  const onLadders = new Set(placed.flatMap((c) => c.placements.map((p) => p.ladder_id))).size;
  return `
<h1>Open credentials list</h1>
<p class="lede">${n(credentials.length)} real credentials from ${n(institutions.filter((i) => i.credentials).length)} named institutions and many state agencies, colleges and programs: badges, exams, certificates, licenses, degrees and more. Nearly all link to the ladders and rungs they fit; the rest wait for a ladder.</p>
<p class="hint">${confirmed ? `${n(confirmed)} of ${n(total)} placements are confirmed by the issuer or a Ladder Maintainer. The rest are proposals by First Rungs.` : 'Every placement is a proposal by First Rungs until the issuer or a Ladder Maintainer confirms it.'} The institutions have not reviewed, approved or endorsed this list.</p>
<form class="search needsf credf" id="cred-f" role="search" action="/credentials/" method="get" hidden>
<div class="needsf-q"><label for="cred-q">Search the credentials</label><input id="cred-q" type="search" name="q" autocomplete="off" placeholder="Try welding, first aid, AP Biology"></div>
${pick('kind', 'Kind', 'All kinds')}${pick('institution', 'Institution', 'All institutions')}${pick('ladder', 'Ladder', 'All ladders')}</form>
<p class="hint" id="cred-status" role="status" aria-live="polite"></p>
<p id="cred-one" hidden><a href="/credentials/">See every credential</a></p>
<noscript><p>Searching needs JavaScript. The whole list is in the files below.</p></noscript>
<h2 class="vh" id="cred-h">Credentials</h2>
<ul class="creds" id="cred-list" data-src="${CREDENTIAL_INDEX_MARK}"></ul>
<p id="cred-empty" hidden>No credential matches that. Try a shorter word, or <a href="/contribute/credential/">add one</a>.</p>
<p class="needs-more" id="cred-more" hidden><button type="button" class="btn secondary">Show more</button></p>
<h2 id="add">Add a credential</h2>
<p>Anyone can add one, from any source, without an account. It needs the issuer's own page and a rung on a ladder. <a href="/contribute/credential/">Map a credential to a rung</a></p>
<h2 id="download">Download the whole list</h2>
<ul><li><a href="/credentials/v1/credentials.json">credentials.json</a>: every credential with its placements.</li>
<li><a href="/credentials/v1/credentials.csv">credentials.csv</a>: the same list for a spreadsheet, one row for each placement.</li>
<li><a href="/credentials/v1/institutions.json">institutions.json</a>: every institution that awards one.</li></ul>
<p>Free to use under <a href="/license/">CC BY 4.0</a>, from any app or website. <a href="${REPO}/blob/main/docs/CREDENTIALS.md">What each field means</a></p>
<h2 id="how">How the list works</h2>
<ul><li>The ladders decide which rung a credential fits. This list is made from them each time a ladder changes, and covers ${n(onLadders)} ladders today.</li>
<li>Each credential has a permanent ID that is never given to another. If one is withdrawn or merged with another, its record stays and says so.</li>
<li>${n(waiting.length)} credentials are <a href="/credentials/?ladder=waiting">waiting for a ladder</a>, because none fits them yet.</li>
<li>When we can't tell whether two names mean one credential, they stay as two records.</li></ul>
<div class="tablewrap" role="region" tabindex="0" aria-label="Credentials by kind"><table class="cred-kinds"><caption>Credentials by kind</caption><thead><tr><th scope="col">Kind</th><th scope="col" class="num">Credentials</th></tr></thead><tbody>${KINDS.map((k) => `<tr><th scope="row"><a href="/credentials/?kind=${encodeURIComponent(k)}">${esc(k[0].toUpperCase() + k.slice(1))}</a></th><td class="num">${n(count(k))}</td></tr>`).join('')}</tbody></table></div>
<script>${CREDENTIALS_JS}</script>`;
}
