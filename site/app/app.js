// The First Rungs app (Draft v0.1): a parent side and a mentor side in one offline-capable web app.
// docs/FAMILY-APP.md is the spec. Everything stays on the device (site/app/store.js); the only network
// requests are GETs for the app's own files and the public ladder feed. No analytics, no third-party code.
// Apache-2.0.
import * as P from './protocol.js';
import * as S from './store.js';

const ICONS = /*@ICONS*/{};
const SITE = /*@SITE*/'https://firstrungs.org';
const FAMILIES = /*@FAMILIES*/[];
const app = document.getElementById('app');
const nav = document.getElementById('tabs');
const sideSwitch = document.getElementById('side');
const RETURN_LINK = location.origin + '/app/';

// ---------- helpers ----------
const h = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const icon = (n) => ICONS[n] || '';
const FACET = { head: 'Head', hands: 'Hands', heart: 'Heart' };
const go = (hash) => { if (location.hash === hash) render(); else location.hash = hash; };
const flash = (msg, kind = 'ok') => { const el = document.getElementById('flash'); el.textContent = msg; el.className = `flash ${kind}`; el.hidden = false; clearTimeout(flash.t); flash.t = setTimeout(() => { el.hidden = true; }, 4000); };
const rungName = (ladder, r) => ladder.ladder.size === 'skill' ? `Rung ${r.order}: ${r.title || r.name || r.slug}` : `Rung ${r.rung}${r.title ? `: ${r.title}` : ''}`;
const fmtDate = (iso) => new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
function download(name, obj) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json' }));
  a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
function pickFile() {
  return new Promise((res) => {
    const i = document.createElement('input'); i.type = 'file'; i.accept = '.json,application/json';
    i.onchange = () => { const f = i.files[0]; if (!f) return res(null); if (f.size > 1024 * 1024) { flash('That file is too large.', 'err'); return res(null); } f.text().then((t) => { try { res(JSON.parse(t)); } catch { flash('That file is not readable JSON.', 'err'); res(null); } }); };
    i.click();
  });
}
async function share(text, url) {
  if (navigator.share) { try { await navigator.share({ text, url }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  await copy(text ? `${text} ${url}` : url);
}
async function copy(text) { try { await navigator.clipboard.writeText(text); flash('Link copied.'); } catch { prompt('Copy this link:', text); } }

// ---------- state ----------
const st = { settings: null, family: null, mentor: null, children: [], inbox: [], work: { pending: [], handbacks: [] }, openRungs: null, made: null };
async function load() {
  [st.settings, st.family, st.mentor, st.children, st.inbox, st.work] = await Promise.all([S.get('settings'), S.get('family'), S.get('mentor'), S.get('children'), S.get('inbox'), S.get('mentorWork')]);
  // Mentor side: requests to check and records to send back are kept only until handed back or expired (FAMILY-APP.md section 5).
  st.work = st.work || { pending: [], handbacks: [] };
  await pruneWork();
  st.children = st.children || []; st.inbox = st.inbox || [];
}
const saveSettings = () => S.set('settings', st.settings);
const saveChildren = () => S.set('children', st.children);
const saveInbox = () => S.set('inbox', st.inbox);
const saveWork = () => S.set('mentorWork', st.work);
// Drop expired requests and records, from memory and from the device.
async function pruneWork() {
  const live = (req) => Date.parse(req.expires_at) > Date.now();
  const before = st.work.pending.length + st.work.handbacks.length;
  st.work.pending = st.work.pending.filter(live); st.work.handbacks = st.work.handbacks.filter((x) => live(x.request));
  if (st.work.pending.length + st.work.handbacks.length !== before) await saveWork();
}
const child = (lid) => st.children.find((c) => c.learner.learner_id === lid);
// A mentor revoked for any child is refused for every child.
const revokedKeys = () => st.children.flatMap((k) => k.mentors).filter((m) => m.status === 'revoked').map((m) => m.public_key);
async function family() { if (!st.family) { st.family = await P.newKeys(); await S.set('family', st.family); } return st.family; }

// ---------- feed (same origin, cached by the service worker for offline use) ----------
let indexP; const ladderP = new Map();
// Same-origin requests only, so sending this site's own cookies is safe; a protected preview needs them.
let feedProblem = null;
const feedJson = (r) => { if (!r.ok) { feedProblem = r.status; throw new Error('feed'); } feedProblem = null; return r.json(); };
const feedIndex = () => (indexP = indexP || fetch('/feed/v1/index.json', { credentials: 'same-origin' }).then(feedJson, (e) => { feedProblem = null; throw e; }).catch((e) => { indexP = null; throw e; }));
const feedLadder = (id) => { if (!ladderP.has(id)) ladderP.set(id, fetch(`/feed/v1/ladders/${encodeURIComponent(id)}.json`, { credentials: 'same-origin' }).then(feedJson, (e) => { feedProblem = null; throw e; }).catch((e) => { ladderP.delete(id); throw e; })); return ladderP.get(id); };
const entryOf = async (id) => (await feedIndex()).ladders.find((l) => l.id === id);
const iconSrc = (e) => { try { return new URL(e.icon_url).pathname; } catch { return '/icons/ladder.svg'; } };
const tile = (e) => `<span class="tile"><img src="${h(iconSrc(e))}" alt="" width="28" height="28"></span>`;
const OFFLINE = '<div class="notice err"><p>The ladders could not be loaded. Connect to the internet once, and the app keeps the ladders you open for offline use.</p></div>';
const offlineView = () => feedProblem ? `<div class="notice err"><p>The ladders could not be loaded: the server answered ${h(feedProblem)}. Reload the page; if it keeps happening, the site may be down for a moment.</p></div>` : OFFLINE;

// ---------- chrome: side switch and tabs ----------
function chrome(side) {
  const both = st.settings && st.settings.sides.length === 2;
  sideSwitch.hidden = !both;
  sideSwitch.innerHTML = both ? ['parent', 'mentor'].map((s) => `<button type="button" data-act="side" data-side="${s}" aria-pressed="${s === side}">${s === 'parent' ? 'Parent' : 'Mentor'}</button>`).join('') : '';
  const tabs = !st.settings ? [] : side === 'parent'
    ? [['#/', 'Home', 'can-dos'], ['#/inbox', `Inbox${st.inbox.length ? ` <b class="count">${st.inbox.length}</b>` : ''}`, 'evidence'], ['#/mentors', 'Mentors', 'mentor-check'], ['#/settings', 'Settings', 'menu']]
    : [['#/m', 'Home', 'mentor-check'], ['#/m/fields', 'My fields', 'ladder-field'], ['#/settings', 'Settings', 'menu']];
  const hh = location.hash || '#/';
  const here = ['#/inbox', '#/mentors', '#/settings', '#/m/fields'].find((t) => hh.startsWith(t)) || (hh.startsWith('#/m/setup') ? '#/m/fields' : hh.startsWith('#/m') ? '#/m' : '#/');
  nav.hidden = !tabs.length;
  nav.innerHTML = tabs.map(([href, label, ic]) => `<a href="${href}"${here === href ? ' aria-current="page"' : ''}>${icon(ic)}<span>${label}</span></a>`).join('');
}

// ---------- router ----------
async function render() {
  const hash = location.hash || '#/';
  // Incoming links: a request for the mentor side (#r=), a record for the parent side (#k=).
  if (hash.startsWith('#r=') || hash.startsWith('#k=')) {
    const payload = hash.slice(3);
    history.replaceState(null, '', location.pathname); // clear the fragment from the address bar
    return hash[1] === 'r' ? incomingRequest(payload) : incomingRecord(payload);
  }
  if (!st.settings) return welcome();
  if (st.openRungs && hash !== `#/child/${st.openRungs.at.replace('/', '/ladder/')}`) st.openRungs = null;
  const parts = hash.slice(2).split('/').map(decodeURIComponent);
  const mentorRoute = parts[0] === 'm';
  const side = mentorRoute ? 'mentor' : (parts[0] === 'settings' ? st.settings.side : 'parent');
  if (!st.settings.sides.includes(side)) return go(st.settings.side === 'mentor' ? '#/m' : '#/');
  if (side !== st.settings.side && parts[0] !== 'settings') { st.settings.side = side; await saveSettings(); }
  chrome(side);
  app.setAttribute('aria-busy', 'true');
  try {
    if (mentorRoute) {
      if (!st.mentor && parts[1] !== 'setup') return mentorSetup();
      if (parts[1] === 'setup' || parts[1] === 'fields') return mentorSetup();
      if (parts[1] === 'check') return mentorCheck(parts[2]);
      if (parts[1] === 'done') return mentorDone(parts[2]);
      return mentorHome();
    }
    if (parts[0] === 'settings') return settings();
    if (parts[0] === 'inbox') return inbox(parts[1]);
    if (parts[0] === 'mentors') return mentors();
    if (parts[0] === 'add') return addChild();
    if (parts[0] === 'invite') return invite();
    if (parts[0] === 'child' && child(parts[1])) {
      if (parts[2] === 'explore') return explore(parts[1], parts[3]);
      if (parts[2] === 'ladder') return ladderView(parts[1], parts[3]);
      if (parts[2] === 'ask') return askDone(parts[1]);
      return childView(parts[1]);
    }
    return children();
  } finally { app.removeAttribute('aria-busy'); app.focus({ preventScroll: true }); window.scrollTo(0, 0); }
}
const view = (html) => { app.innerHTML = html; };

// ---------- welcome ----------
function welcome() {
  chrome(null);
  view(`<section class="welcome"><p class="eyebrow">The First Rungs app</p><h1>Automation is taking out the first career rungs.</h1>
<p class="lede">Follow your child's climb in the field they choose, past the first rungs. You check rungs up to 30; a mentor you trust checks the rest.</p>
<div class="choices">
<button class="choice" type="button" data-act="start" data-side="parent">${icon('can-dos')}<b>I'm a parent or caregiver</b><span>Follow each child's climb in their field. You check the early rungs; mentors check the rest.</span></button>
<button class="choice" type="button" data-act="start" data-side="mentor">${icon('mentor-check')}<b>I'm a mentor</b><span>Check can-dos in one or two fields you have mastered, when a family asks.</span></button>
</div>
<p class="hint">You can turn on the other side later in Settings. Free, no account, no ads. Everything stays on this device. <a href="${SITE}/mentor-checks/">How Mentor Checks work</a></p></section>`);
}

// ---------- parent: children ----------
// What a child does next on one ladder: the first can-do not yet checked, or the rung a mentor checks next.
function nextStep(c, L) {
  const p = P.progress(c, L);
  for (const r of L.rungs) for (const cd of r.can_dos || []) {
    const x = p.state[cd.id], mine = P.parentMayCheckRung(L, r);
    if (x && (x.mentors.length || (mine && x.parent === 'yes'))) continue;
    return mine ? { text: cd.text, rung: r } : { mentor: true, rung: r };
  }
  return null;
}
const openRequests = (c) => c.requests.filter((x) => x.status === 'open' && Date.parse(x.request.expires_at) > Date.now());
const requestLink = (req) => `${location.origin}/app/#r=${P.packRequest(req)}`;
const requestText = (req, ladderName, rung) => `Would you check ${req.kid_nickname} on ${ladderName}${rung ? `, ${rung}` : ''}? Open this link in the First Rungs app (free, no account):`;
// One open request: what it asks, and its link to send again.
async function requestRow(c, x) {
  const req = x.request;
  let name = req.ladder.id, rung = '';
  try { const L = await feedLadder(req.ladder.id); name = L.ladder.name; const r = P.rungOf(L, req.can_do_ids[0]); if (r) rung = rungName(L, r); } catch {}
  const link = requestLink(req);
  return `<li class="card reqrow"><p><b>${h(c.learner.nickname)} · ${h(name)}</b><small>${h(rung ? `${rung} · ` : '')}${req.can_do_ids.length} can-dos · waiting on a mentor until ${h(fmtDate(req.expires_at))}</small></p>
<p class="acts"><button class="btn primary sm" type="button" data-act="share" data-text="${h(requestText(req, name, rung))}" data-url="${h(link)}">Send the link to the mentor</button><button class="btn secondary sm" type="button" data-act="copy" data-url="${h(link)}">Copy</button></p></li>`;
}
// One field for one child: progress and the next step.
async function fieldSummary(c, e) {
  const lid = c.learner.learner_id;
  try {
    const L = await feedLadder(e.id);
    if (L.ladder.kind === 'reference') return '';
    const p = P.progress(c, L), n = nextStep(c, L);
    const reached = p.reached ? (L.ladder.size === 'skill' ? `Rung ${p.reached.order} of ${L.rungs.length}` : `Rung ${p.reached.rung}`) : 'Not started';
    const next = !n ? 'Every can-do checked.' : n.mentor ? `Next: a mentor checks ${rungName(L, n.rung).replace(/:.*/, '')}.` : `Next: ${n.text}`;
    return `<li><a class="card fieldsum" href="#/child/${h(lid)}/ladder/${h(e.id)}">${tile(e)}<span><b>${h(e.name)}</b><small>${h(reached)} · ${p.checked} of ${p.total} can-dos</small><progress max="${p.total || 1}" value="${p.checked}" aria-label="${h(`${p.checked} of ${p.total} can-dos checked`)}"></progress><small class="next">${h(next)}</small></span>${icon('chevron-right')}</a></li>`;
  } catch { return `<li><a class="card fieldsum" href="#/child/${h(lid)}/ladder/${h(e.id)}">${tile(e)}<span><b>${h(e.name)}</b><small>Open once online to see progress</small></span>${icon('chevron-right')}</a></li>`; }
}
async function children() {
  let idx = null; try { idx = await feedIndex(); } catch {}
  const waiting = st.children.flatMap((c) => openRequests(c).map((x) => [c, x]));
  const kids = await Promise.all(st.children.map(async (c) => {
    const lid = c.learner.learner_id;
    const fields = idx ? (c.exploring || []).map((id) => idx.ladders.find((l) => l.id === id)).filter(Boolean) : [];
    const rows = (await Promise.all(fields.map((e) => fieldSummary(c, e)))).join('');
    return `<section class="child"><h2 class="childhead"><a href="#/child/${h(lid)}"><span class="avatar" aria-hidden="true">${h([...c.learner.nickname][0].toUpperCase())}</span>${h(c.learner.nickname)}</a></h2>
${rows ? `<ul class="stack">${rows}</ul>` : `<p class="hint">${(c.exploring || []).length ? `Climbing ${(c.exploring || []).length} ${(c.exploring || []).length === 1 ? 'field' : 'fields'}. Open once online to see progress.` : 'No fields yet.'}</p>`}
<p><a class="btn secondary sm" href="#/child/${h(lid)}/explore">Add a field</a></p></section>`;
  }));
  const needs = [
    st.inbox.length ? `<li><a class="card fieldrow" href="#/inbox"><span class="avatar" aria-hidden="true">${icon('evidence')}</span><span><b>${st.inbox.length === 1 ? 'One check from a mentor' : `${st.inbox.length} checks from mentors`} to review</b><small>Accept them to add them to the climb.</small></span>${icon('chevron-right')}</a></li>` : '',
    ...(await Promise.all(waiting.map(([c, x]) => requestRow(c, x)))),
  ].join('');
  view(`<h1>Home</h1>
${needs ? `<h2 class="subhead">Needs you</h2><ul class="stack">${needs}</ul>` : ''}
${st.children.length ? inviteCard() : ''}
${st.children.length ? kids.join('') : '<p class="lede">Add each child under a nickname. The app keeps their climb on this device only.</p>'}
${!idx && st.children.length ? offlineView() : ''}
<p><a class="btn ${st.children.length ? 'secondary' : 'primary'}" href="#/add">Add a child</a></p>`);
}
// Parent and mentor connect through a link: the parent's request. These make it easy to find.
const inviteCard = () => `<div class="invitecard"><p><b>Invite a mentor</b>A mentor connects through a link you send them. Choose a child and a field, and the app makes the link.</p><p><a class="btn primary" href="#/invite">${icon('mentor-check')}Invite a mentor</a></p></div>`;
async function invite() {
  if (!st.children.length) return view(`<p class="crumbs"><a href="#/">Home</a></p><h1>Invite a mentor</h1><p class="lede">Add a child first. Then choose a field, and the app makes a link to send a mentor.</p><p><a class="btn primary" href="#/add">Add a child</a></p>`);
  const head = '<p class="crumbs"><a href="#/">Home</a></p><h1>Invite a mentor</h1>';
  let idx; try { idx = await feedIndex(); } catch { return view(head + offlineView()); }
  const blocks = await Promise.all(st.children.map(async (c) => {
    const lid = c.learner.learner_id;
    let offline = false;
    const rows = (await Promise.all((c.exploring || []).map(async (id) => {
      const e = idx.ladders.find((l) => l.id === id); if (!e) return '';
      let L; try { L = await feedLadder(id); } catch { offline = true; return ''; }
      if (L.ladder.kind === 'reference') return '';
      const open = openRequests(c).find((x) => x.request.ladder.id === id);
      if (open) return requestRow(c, open);
      const p = P.progress(c, L);
      const r = L.rungs.find((x) => (x.can_dos || []).length && !P.parentMayCheckRung(L, x) && x.can_dos.some((cd) => !(p.state[cd.id] && p.state[cd.id].mentors.length)));
      if (!r) return '';
      return `<li class="card invrow" data-lid="${h(lid)}" data-ladder="${h(id)}">${tile(e)}<span><b>${h(e.name)}</b><small>A mentor checks ${h(rungName(L, r))}</small></span><button class="btn primary sm" type="button" data-act="ask" data-rung="${h(r.key)}">Make the link</button></li>`;
    }))).join('');
    return `<h2 class="subhead">${h(c.learner.nickname)}</h2>${rows ? `<ul class="stack">${rows}</ul>` : offline ? offlineView() : (c.exploring || []).length ? `<p class="hint">No rung in ${h(c.learner.nickname)}'s fields is waiting for a mentor.</p>` : `<p class="hint">Choose a field for ${h(c.learner.nickname)} first.</p><p><a class="btn secondary sm" href="#/child/${h(lid)}/explore">Explore a field</a></p>`}`;
  }));
  view(`${head}
<p class="lede">A mentor is an adult you trust who has mastered the field. Choose the field below; the app makes a link for the next rung a mentor checks. Send it by text, email or chat. The mentor opens it in the First Rungs app, checks, and sends a link back.</p>
${blocks.join('')}
<p class="hint">The link carries the child's nickname and the can-dos to check; nothing else about the child. It works for 14 days.</p>`);
}
function addChild() {
  view(`<p class="crumbs"><a href="#/">Home</a></p><h1>Add a child</h1>
<form data-form="add" class="form"><label for="nick">Nickname</label>
<input type="text" id="nick" name="nick" maxlength="24" required autocomplete="off" autocapitalize="words" spellcheck="false">
<p class="hint">Not your child's real name. A nickname you will recognise, such as "Bear" or "Number 2". It is the only thing that names your child anywhere in the app, and mentors see it.</p>
<p><button class="btn primary" type="submit">Add</button></p></form>`);
}
async function childView(lid) {
  const c = child(lid);
  let list = '';
  try {
    const idx = await feedIndex();
    list = (await Promise.all((c.exploring || []).map((id) => idx.ladders.find((l) => l.id === id)).filter(Boolean).map((e) => fieldSummary(c, e)))).join('');
  } catch { list = offlineView(); }
  const waiting = (await Promise.all(openRequests(c).map((x) => requestRow(c, x)))).join('');
  view(`<p class="crumbs"><a href="#/">Home</a></p><h1>${h(c.learner.nickname)}</h1>
${waiting ? `<h2 class="subhead">Waiting on a mentor</h2><ul class="stack">${waiting}</ul>` : ''}
${(c.exploring || []).length ? `<h2 class="subhead">Fields being climbed</h2><ul class="stack">${list}</ul>` : `<p class="lede">Choose the field ${h(c.learner.nickname)} loves most, and climb it past entry level.</p>`}
<p><a class="btn primary" href="#/child/${h(lid)}/explore">Choose a field</a></p>`);
}
// Explore: category tiles first, as on the homepage; then one category's ladders in the site's order.
// Search covers every ladder from either step.
const ladderRow = (lid, e, c) => `<li data-item data-text="${h((e.name + ' ' + (e.family || '')).toLowerCase())}"><a class="card fieldrow" href="#/child/${h(lid)}/ladder/${h(e.id)}">${tile(e)}<span><b>${h(e.name)}</b><small>${e.size === 'field' ? 'Field ladder, 0 to 100' : 'Skill ladder'}${e.kind === 'reference' ? ' · maps outside standards' : ''}</small>${(c.exploring || []).includes(e.id) ? `<span class="badge">On ${h(c.learner.nickname)}'s list</span>` : ''}</span>${icon('chevron-right')}</a></li>`;
async function explore(lid, slug) {
  let idx; try { idx = await feedIndex(); } catch { return view(offlineView()); }
  const c = child(lid);
  const byId = new Map(idx.ladders.map((l) => [l.id, l]));
  const fams = FAMILIES.map((f) => ({ ...f, list: f.ids.map((id) => byId.get(id)).filter(Boolean) })).filter((f) => f.list.length);
  // Ladders the build did not place (newer in the feed than this app) go under their family, after the rest.
  for (const l of idx.ladders) if (!fams.some((f) => f.ids.includes(l.id))) { const name = l.family || 'Other'; let f = fams.find((x) => x.name === name); if (!f) fams.push(f = { name, slug: name.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), icon: '', ids: [], list: [] }); f.list.push(l); }
  const fam = slug && fams.find((f) => f.slug === slug);
  const all = `<div class="searchall" data-group hidden><ul class="stack">${idx.ladders.slice().sort((a, b) => a.name.localeCompare(b.name)).map((e) => ladderRow(lid, e, c)).join('')}</ul></div>`;
  const search = `<label class="vh" for="q">Search every ladder</label><input id="q" class="search" type="search" placeholder="Search every ladder" data-search-all autocomplete="off">`;
  if (fam) {
    const az = (a, b) => a.name.localeCompare(b.name);
    const fields = fam.list.filter((e) => e.size === 'field').sort(az), skills = fam.list.filter((e) => e.size !== 'field').sort(az);
    return view(`<p class="crumbs"><a href="#/child/${h(lid)}">${h(c.learner.nickname)}</a> / <a href="#/child/${h(lid)}/explore">Fields</a></p><h1>${h(fam.name)}</h1>${search}
<div data-browse>${fields.length ? `<h2 class="subhead">Field ladders</h2><ul class="stack">${fields.map((e) => ladderRow(lid, e, c)).join('')}</ul>` : ''}${skills.length ? `<h2 class="subhead">Skill ladders</h2><ul class="stack">${skills.map((e) => ladderRow(lid, e, c)).join('')}</ul>` : ''}</div>${all}`);
  }
  const tiles = `<ul class="famgrid">${fams.map((f) => { const nf = f.list.filter((e) => e.size === 'field').length, ns = f.list.length - nf; return `<li><a class="fam" href="#/child/${h(lid)}/explore/${h(f.slug)}">${f.icon}<span class="ft"><b>${h(f.name)}</b><span class="fc" aria-hidden="true">${[nf ? `${nf} field` : '', ns ? `${ns} skill` : ''].filter(Boolean).join(' · ')}</span><span class="vh">${[nf ? `${nf} field ${nf === 1 ? 'ladder' : 'ladders'}` : '', ns ? `${ns} skill ${ns === 1 ? 'ladder' : 'ladders'}` : ''].filter(Boolean).join(' and ')}</span></span></a></li>`; }).join('')}</ul>`;
  view(`<p class="crumbs"><a href="#/child/${h(lid)}">${h(c.learner.nickname)}</a></p><h1>Choose a field</h1>
<p class="lede">Choose a category, or search every ladder.</p>${search}<div data-browse>${tiles}</div>${all}`);
}

// ---------- parent: a ladder for one child ----------
async function ladderView(lid, id) {
  const c = child(lid);
  let L, e; try { [L, e] = await Promise.all([feedLadder(id), entryOf(id)]); } catch { return view(offlineView()); }
  if (!(c.exploring || []).includes(id)) { c.exploring = [...(c.exploring || []), id]; await saveChildren(); }
  const back = `<p class="crumbs"><a href="#/child/${h(lid)}">${h(c.learner.nickname)}</a></p>`;
  const head = `<div class="lhead">${tile(e)}<div><h1>${h(L.ladder.name)}</h1><p class="hint">${L.ladder.size === 'field' ? 'Field ladder' : 'Skill ladder'} · ${h(L.ladder.status === 'draft' ? 'Draft' : L.ladder.status)} · <a href="${h(e.page_url)}">Ladder page</a></p></div></div>`;
  if (L.ladder.kind === 'reference') {
    return view(`${back}${head}<div class="notice"><p>This ladder maps the levels of leading standards side by side, and has no can-dos to check. Its ladder page shows which level sits on each rung, and where to be assessed.</p></div>`);
  }
  const p = P.progress(c, L);
  const keep = st.openRungs && st.openRungs.at === `${lid}/${id}` ? st.openRungs.keys : null;
  const firstOpen = L.rungs.find((r) => (r.can_dos || []).length && r !== p.reached && !(r.can_dos || []).every((cd) => { const s = p.state[cd.id]; return s && (s.mentors.length || (P.parentMayCheckRung(L, r) && s.parent === 'yes')); }));
  const rungs = L.rungs.filter((r) => (r.can_dos || []).length).map((r) => {
    const mine = P.parentMayCheckRung(L, r);
    const pend = c.requests.filter((x) => x.status === 'open' && x.request.ladder.id === id && x.request.can_do_ids.some((cid) => r.can_dos.some((cd) => cd.id === cid))).length;
    const rows = r.can_dos.map((cd) => {
      const s = p.state[cd.id] || { parent: null, mentors: [] };
      const gated = P.isGated(L, cd.id), high = gated && P.isHighRisk(L, cd.id);
      const status = s.mentors.length ? `<span class="state mentor">${icon('mentor-check')}Mentor-checked by ${h(s.mentors.join(', '))}</span>`
        : s.parent === 'yes' ? `<span class="state parent">${icon('can-dos')}Checked by you${mine ? '' : ' (a mentor checks this rung)'}</span>`
        : s.parent === 'not-yet' ? `<span class="state notyet">${icon('not-yet')}Not yet</span>` : '';
      const actions = mine && !s.mentors.length && s.parent !== 'yes'
        ? `<div class="acts"><button class="btn primary sm" type="button" data-act="pcheck" data-r="yes" data-cd="${h(cd.id)}"${gated ? ' data-gated="1"' : ''}>${gated ? 'Yes, I saw it done safely' : 'Yes, I\'ve seen this'}</button><button class="btn secondary sm" type="button" data-act="pcheck" data-r="not-yet" data-cd="${h(cd.id)}">Not yet</button></div>` : '';
      return `<li class="checkrow"><p class="cdtext"><span class="facet ${h(cd.facet)}">${icon(`facet-${cd.facet}`)}<span class="vh">${FACET[cd.facet]}: </span></span>${h(cd.text)}</p>${gated ? `<p class="gate">${icon('safety-gate')}<span><b>${high ? 'High-risk Safety Gate' : 'Safety Gate'}.</b> ${h(P.gateWhy(L, cd.id))}</span></p>` : P.noteOf(L, cd.id) ? `<p class="how">${icon('safety')}<span><b>Note for parents.</b> ${h(P.noteOf(L, cd.id))}</span></p>` : ''}${status}${actions}</li>`;
    }).join('');
    const reached = p.reached === r;
    const isOpen = keep ? keep.has(String(r.key)) : r === firstOpen;
    return `<details class="rungbox" data-key="${h(String(r.key))}"${isOpen ? ' open' : ''}><summary><span class="rnum">${h(L.ladder.size === 'skill' ? r.order : r.rung)}</span><span class="rt"><b>${h(r.title || '')}</b><small>${mine ? 'You can check this rung' : 'A mentor checks this rung'}${reached ? ' · highest rung reached' : ''}${pend ? ` · ${pend} request open` : ''}</small></span></summary>
<ul class="checklist">${rows}</ul>${mine ? '' : `<p class="askrow"><button class="btn secondary" type="button" data-act="ask" data-rung="${h(r.key)}">${icon('mentor-check')}Ask a mentor to check this rung</button></p>`}</details>`;
  }).join('');
  const n = nextStep(c, L);
  const mentorRung = L.rungs.find((r) => (r.can_dos || []).length && !P.parentMayCheckRung(L, r) && r.can_dos.some((cd) => !(p.state[cd.id] && p.state[cd.id].mentors.length)));
  const waiting = (await Promise.all(openRequests(c).filter((x) => x.request.ladder.id === id).map((x) => requestRow(c, x)))).join('');
  view(`${back}${head}
${waiting ? `<h2 class="subhead">Waiting on a mentor</h2><ul class="stack">${waiting}</ul>` : ''}
${mentorRung && !waiting ? `<div class="askcta" data-lid="${h(lid)}" data-ladder="${h(id)}"><p>${n && !n.mentor ? `${h(c.learner.nickname)} is working on the rungs you check. ` : ''}A mentor checks ${h(rungName(L, mentorRung))}.</p><p><button class="btn ${n && n.mentor ? 'primary' : 'secondary'}" type="button" data-act="ask" data-rung="${h(mentorRung.key)}">${icon('mentor-check')}Ask a mentor to check it</button></p></div>` : ''}
<p class="progress"><b>${p.reached ? h(rungName(L, p.reached)) : "No rung reached yet"}</b><span>${p.checked} of ${p.total} can-dos checked</span></p>
<p class="hint">You check rungs up to 30 yourself. Above 30, an adult who has mastered ${h(L.ladder.name.toLowerCase())} checks them.</p>
<div class="rungs" data-lid="${h(lid)}" data-ladder="${h(id)}">${rungs}</div>`);
}
async function parentCheck(lid, id, cdId, result, gated, btn) {
  const c = child(lid);
  const [L, e] = await Promise.all([feedLadder(id), entryOf(id)]);
  let safety_gate;
  if (gated && result === 'yes') {
    const why = P.gateWhy(L, cdId);
    if (P.isHighRisk(L, cdId)) { if (!(await confirmGate(why))) return; }
    else if (!(st.settings.gate_ok || []).includes(`${id}@${e.content_hash}`)) return gateAsk(btn, cdId);
    safety_gate = { affirmed: true, statement: P.gateStatement(why) };
  }
  const pc = await P.makeParentCheck({ family: await family(), learner: c.learner, ladderEntry: e, ladder: L, results: [{ can_do_id: cdId, result, ...(safety_gate ? { safety_gate } : {}) }] });
  c.parent_checks.push(pc); await saveChildren();
  await rerenderKeeping(lid, id);
}
// Re-render a ladder after a check without closing the rungs that were open or moving the page.
async function rerenderKeeping(lid, id) {
  st.openRungs = { at: `${lid}/${id}`, keys: new Set([...app.querySelectorAll('details.rungbox[open]')].map((d) => d.dataset.key)) };
  const y = window.scrollY; await render(); window.scrollTo(0, y);
}
// Standard gates: asked once per ladder, inline in the row, never as a pop-up.
function gateAsk(btn, cdId) {
  const acts = btn && btn.closest('.acts');
  if (!acts) return;
  acts.outerHTML = `<div class="gateask" role="group" aria-label="Safety Gate"><p>Marking this yes also confirms its Safety Gate: you meet the condition above and saw it done safely. On this ladder you are asked once; after this, one tap covers both.</p>
<p class="acts"><button class="btn primary sm" type="button" data-act="gate-ok" data-cd="${h(cdId)}">Confirm and check</button><button class="btn secondary sm" type="button" data-act="gate-cancel">Cancel</button></p></div>`;
  const b = document.querySelector(`.gateask [data-cd="${CSS.escape(cdId)}"]`); if (b) b.focus();
}
// High-risk gates (physical danger): confirmed every time.
function confirmGate(why) {
  return new Promise((res) => {
    const d = document.getElementById('dialog');
    d.innerHTML = `<form method="dialog"><h2>${icon('safety-gate')}High-risk Safety Gate</h2><p>${h(why)}</p><p>Mark this yes only if you meet this condition and saw it done safely.</p>
<p class="acts"><button class="btn primary" value="yes">I meet it and saw it done safely</button><button class="btn secondary" value="no">Cancel</button></p></form>`;
    d.returnValue = '';
    d.onclose = () => res(d.returnValue === 'yes');
    d.showModal();
  });
}
async function ask(lid, id, rungKey) {
  const c = child(lid);
  const [L, e] = await Promise.all([feedLadder(id), entryOf(id)]);
  const r = L.rungs.find((x) => String(x.key) === String(rungKey));
  const p = P.progress(c, L);
  const ids = r.can_dos.map((cd) => cd.id).filter((cid) => !(p.state[cid] && p.state[cid].mentors.length)).slice(0, 30);
  if (!ids.length) return flash('Every can-do on this rung is already mentor-checked.');
  const request = await P.makeRequest({ family: await family(), learner: c.learner, ladderEntry: e, canDoIds: ids, link: RETURN_LINK });
  c.requests.push({ status: 'open', request }); await saveChildren();
  st.made = { lid, request, ladderName: L.ladder.name, rung: rungName(L, r), page: e.page_url };
  go(`#/child/${encodeURIComponent(lid)}/ask`);
}
function askDone(lid) {
  const m = st.made;
  if (!m || m.lid !== lid) return go(`#/child/${encodeURIComponent(lid)}`);
  const link = requestLink(m.request);
  const text = requestText(m.request, m.ladderName, m.rung);
  view(`<p class="crumbs"><a href="#/child/${h(lid)}/ladder/${h(m.request.ladder.id)}">${h(m.ladderName)}</a></p><h1>Ask a mentor</h1>
<p class="lede">Send this link to an adult you trust who has mastered ${h(m.ladderName.toLowerCase())}, the way you usually reach them.</p>
<div class="handoff"><p><b>${h(m.rung)}</b><br><span class="hint">${m.request.can_do_ids.length} can-dos · open until ${h(fmtDate(m.request.expires_at))}</span></p>
<p class="acts"><button class="btn primary" type="button" data-act="share" data-text="${h(text)}" data-url="${h(link)}">Send the link to the mentor</button><button class="btn secondary" type="button" data-act="copy" data-url="${h(link)}">Copy</button><button class="btn secondary" type="button" data-act="save-request">Save as a file</button></p></div>
<h2 class="subhead">Who makes a good mentor</h2>
<p>Someone who has mastered the field: a teacher, coach, tradesperson or professional your family already knows. The <a href="${h(m.page)}">ladder page</a> lists the credentials and institutions that mark mastery in ${h(m.ladderName.toLowerCase())}. First Rungs never suggests a person; you choose.</p>
<p class="hint">The mentor checks with the First Rungs app and sends a link back. Open it on this device and the checks land in your inbox for you to accept. Until then, this request waits on your Home screen, where you can send the link again.</p>`);
}

// ---------- parent: incoming records and the inbox ----------
async function incomingRecord(payload) {
  if (!st.settings || !st.settings.sides.includes('parent')) { st.settings = st.settings || { sides: ['parent'], side: 'parent' }; if (!st.settings.sides.includes('parent')) st.settings.sides.push('parent'); await saveSettings(); }
  let rec; try { rec = await P.unpackRecord(payload); } catch (e) { location.hash = '#/inbox'; return flash(e.message || 'This link could not be read.', 'err'); }
  await receive(rec);
}
async function receive(rec) {
  if (!P.validRecord(rec)) { flash('That is not a valid First Rungs check record.', 'err'); return go('#/inbox'); }
  if (!st.inbox.some((x) => x.record.record_id === rec.record_id)) { st.inbox.push({ record: rec, received_at: P.now() }); await saveInbox(); }
  go(`#/inbox/${encodeURIComponent(rec.record_id)}`);
}
async function inbox(recordId) {
  if (!recordId) {
    view(`<h1>Inbox</h1>${st.inbox.length ? `<ul class="stack">${st.inbox.map((x) => `<li><a class="card fieldrow" href="#/inbox/${h(x.record.record_id)}"><span class="avatar" aria-hidden="true">${icon('mentor-check')}</span><span><b>${h(x.record.mentor.display_name)}</b><small>${h(x.record.results.length)} can-dos for ${h(x.record.kid_nickname)} · ${h(fmtDate(x.received_at))}</small></span>${icon('chevron-right')}</a></li>`).join('')}</ul>` : '<p class="lede">Checks from mentors arrive here for you to accept. Open the link a mentor sends back on this device, or open a record file.</p>'}
<p class="acts"><button class="btn secondary" type="button" data-act="open-record">Open a record file</button><button class="btn secondary" type="button" data-act="paste-record">Paste a link</button></p>`);
    return;
  }
  const item = st.inbox.find((x) => x.record.record_id === recordId);
  if (!item) return go('#/inbox');
  const rec = item.record;
  const c = st.children.find((k) => k.requests.some((e) => e.request.request_id === rec.request_id));
  let problems = [], L = null;
  if (!c) problems = ['This record answers a request this app did not send, or one that was deleted.'];
  else {
    try { L = await feedLadder(rec.ladder.id); } catch {}
    const v = await P.verifyRecord(rec, c.requests, { ladder: L, revokedKeys: revokedKeys(), received: item.received_at });
    problems = v.problems;
  }
  const known = c && c.mentors.find((m) => P.sameKey(m.public_key, rec.mentor.public_key));
  const sameName = c && st.children.flatMap((k) => k.mentors).find((m) => !P.sameKey(m.public_key, rec.mentor.public_key) && m.display_name.toLowerCase() === rec.mentor.display_name.toLowerCase());
  const fp = await P.fingerprint(rec.mentor.public_key);
  const text = (cid) => { const cd = L && L.rungs.flatMap((r) => r.can_dos || []).find((x) => x.id === cid); return cd ? cd.text : cid; };
  view(`<p class="crumbs"><a href="#/inbox">Inbox</a></p><h1>Checks from ${h(rec.mentor.display_name)}</h1>
<p class="hint">For ${h(rec.kid_nickname)} · ${h(L ? L.ladder.name : rec.ladder.id)} · key ${h(fp)}</p>
${problems.length ? `<div class="notice err"><p><b>This record cannot be accepted.</b></p><ul>${problems.map((x) => `<li>${h(x)}</li>`).join('')}</ul></div>` : ''}
${sameName ? `<div class="notice warn"><p><b>Key changed.</b> You have had checks from a mentor named ${h(sameName.display_name)} before, signed with a different key. Confirm with them in person, or by a channel you already trust, that this is really them.</p></div>` : !known && !problems.length ? `<div class="notice"><p>This is the first check from ${h(rec.mentor.display_name)}. Make sure it is the adult you asked. You can compare the key above with the one on their app.</p></div>` : ''}
<ul class="checklist">${rec.results.map((r) => `<li class="checkrow"><p class="cdtext">${h(text(r.can_do_id))}</p><span class="state ${r.result === 'yes' ? 'mentor' : 'notyet'}">${icon(r.result === 'yes' ? 'mentor-check' : 'not-yet')}${r.result === 'yes' ? 'Yes' : 'Not yet'}</span>${r.note ? `<p class="note">${h(r.note)}</p>` : ''}</li>`).join('')}</ul>
<p class="acts">${problems.length ? '' : `<button class="btn primary" type="button" data-act="accept" data-id="${h(rec.record_id)}">Accept</button>`}<button class="btn secondary" type="button" data-act="reject" data-id="${h(rec.record_id)}">${problems.length ? 'Remove' : 'Reject'}</button></p>
${problems.length ? '' : '<p class="hint">Rejecting leaves the request open, so you can send it again.</p>'}`);
}
async function accept(recordId) {
  const item = st.inbox.find((x) => x.record.record_id === recordId);
  const rec = item.record;
  const c = st.children.find((k) => k.requests.some((e) => e.request.request_id === rec.request_id));
  const L = await feedLadder(rec.ladder.id).catch(() => null);
  const v = await P.verifyRecord(rec, c.requests, { ladder: L, revokedKeys: revokedKeys(), received: item.received_at });
  if (!v.ok) return flash(v.problems[0], 'err');
  c.mentor_records.push(rec);
  c.requests.find((e) => e.request.request_id === rec.request_id).status = 'answered';
  if (!c.mentors.some((m) => P.sameKey(m.public_key, rec.mentor.public_key))) c.mentors.push({ display_name: rec.mentor.display_name, public_key: rec.mentor.public_key, status: 'trusted', first_seen_at: P.now() });
  st.inbox = st.inbox.filter((x) => x.record.record_id !== recordId);
  await Promise.all([saveChildren(), saveInbox()]);
  flash('Checks accepted.');
  go(`#/child/${encodeURIComponent(c.learner.learner_id)}/ladder/${encodeURIComponent(rec.ladder.id)}`);
}

// ---------- parent: mentors ----------
async function mentors() {
  const all = [];
  for (const c of st.children) for (const m of c.mentors) {
    let row = all.find((x) => P.sameKey(x.public_key, m.public_key));
    if (!row) all.push(row = { ...m, kids: [] });
    row.kids.push(c.learner.nickname);
    if (m.status === 'revoked') row.status = 'revoked';
  }
  const rows = await Promise.all(all.map(async (m) => `<li class="card mrow"><span><b>${h(m.display_name)}</b><small>Checked ${h(m.kids.join(', '))} · key ${h(await P.fingerprint(m.public_key))}${m.status === 'revoked' ? ' · revoked' : ''}</small></span>${m.status === 'revoked' ? '' : `<button class="btn secondary sm" type="button" data-act="revoke" data-x="${h(m.public_key.x)}">Revoke</button>`}</li>`));
  view(`<h1>Mentors</h1>${st.children.length ? `<p><a class="btn primary" href="#/invite">${icon('mentor-check')}Invite a mentor</a></p>` : ''}${all.length ? `<ul class="stack">${rows.join('')}</ul>` : '<p class="lede">The mentors who have checked your children appear here.</p>'}
<p class="hint">Revoking a mentor refuses any further checks from them and closes their open requests. The checks they already made stay, unless you delete the child's record. First Rungs never finds or suggests mentors; you choose who mentors your child.</p>`);
}
async function revoke(x) {
  if (!confirm('Revoke this mentor? Further checks from them will be refused, and their open requests closed.')) return;
  for (const c of st.children) {
    for (const m of c.mentors) if (m.public_key.x === x) m.status = 'revoked';
  }
  // A request does not name its mentor, so open requests that this mentor answered before are left; the record check refuses their key.
  await saveChildren(); render();
}

// ---------- settings ----------
function settings() {
  const s = st.settings;
  view(`<h1>Settings</h1>
<section class="setsec"><h2 class="subhead">Sides</h2>
<label class="tick"><input type="checkbox" data-act="toggle-side" data-side="parent"${s.sides.includes('parent') ? ' checked' : ''}${s.sides.length === 1 && s.sides[0] === 'parent' ? ' disabled' : ''}> Parent side: your children and their climb</label>
<label class="tick"><input type="checkbox" data-act="toggle-side" data-side="mentor"${s.sides.includes('mentor') ? ' checked' : ''}${s.sides.length === 1 && s.sides[0] === 'mentor' ? ' disabled' : ''}> Mentor side: check can-dos in your fields when a family asks</label>
<p class="hint">The two sides keep separate data. Your mentor side never sees your own children, and checks above rung 30 for your own children come from another adult.</p></section>
${s.sides.includes('parent') ? `<section class="setsec"><h2 class="subhead">Your children's records</h2>
<p>Save a child's record as a file to keep a backup, move to another app, or share with another caregiver, who opens it in their First Rungs app.</p>
<ul class="stack">${st.children.map((c) => `<li class="card mrow"><span><b>${h(c.learner.nickname)}</b><small>${c.parent_checks.length} parent checks · ${c.mentor_records.length} mentor records</small></span><span class="acts"><button class="btn secondary sm" type="button" data-act="export" data-lid="${h(c.learner.learner_id)}">Save file</button><button class="btn secondary sm danger" type="button" data-act="delete-child" data-lid="${h(c.learner.learner_id)}">Delete</button></span></li>`).join('')}</ul>
<p><button class="btn secondary" type="button" data-act="import">Open a child's record file</button></p></section>` : ''}
<section class="setsec"><h2 class="subhead">Privacy</h2>
<p>Everything stays on this device. First Rungs never receives your children's data, runs no accounts, shows no ads and tracks nothing. The app downloads only the public ladders. Clearing this site's data in your browser deletes everything in the app, so save your children's records first.</p>
<p><button class="btn secondary danger" type="button" data-act="wipe">Delete everything on this device</button></p></section>
<p class="hint">First Rungs app, Draft v0.1. Open source under Apache 2.0. <a href="${SITE}/mentor-checks/">Mentor Checks</a> · <a href="${SITE}/safety/">Safety</a></p>`);
}
async function importFile() {
  const doc = await pickFile(); if (!doc) return;
  const ladders = {};
  if (doc && typeof doc === 'object') for (const id of P.ladderIdsIn(doc)) { try { ladders[id] = await feedLadder(id); } catch {} }
  let read; try { read = await P.readLearnerRecord(doc, { ladders }); } catch (e) { return flash(e.message, 'err'); }
  const prev = child(read.child.learner.learner_id);
  if (prev) {
    if (!confirm(`Merge this file into ${prev.learner.nickname}'s record? Checks from both are kept.`)) return;
    Object.assign(prev, P.mergeLearner(prev, read.child));
  } else {
    if (!confirm(`Add ${read.child.learner.nickname} from this file?`)) return;
    const ids = new Set([...read.child.parent_checks, ...read.child.mentor_records].map((d) => d.ladder.id));
    st.children.push({ ...read.child, exploring: [...ids] });
  }
  await saveChildren();
  flash(read.problems.length ? `Imported, but ${read.problems.length} item(s) did not verify and were left out.` : 'Imported.', read.problems.length ? 'warn' : 'ok');
  render();
}

// ---------- mentor side ----------
async function mentorSetup() {
  let idx; try { idx = await feedIndex(); } catch { return view(offlineView()); }
  const m = st.mentor || { display_name: '', fields: [] };
  const fields = idx.ladders.filter((l) => l.size === 'field' && l.kind !== 'reference').sort((a, b) => a.name.localeCompare(b.name));
  view(`<h1>${st.mentor ? 'My fields' : 'Set up the mentor side'}</h1>
<form data-form="mentor" class="form">
<label for="dn">How families will see you</label><input type="text" id="dn" name="dn" maxlength="60" required value="${h(m.display_name)}" placeholder="For example, Coach Dana" autocomplete="off">
<p class="hint">Shown to the parent with every check you make. No account, no profile, no contact details.</p>
<fieldset><legend>Your fields: one or two in which you have earned mastery</legend>
<label class="vh" for="fq">Search fields</label><input id="fq" class="search" type="search" placeholder="Search fields" data-filter autocomplete="off">
<div class="fieldpick" data-group>${fields.map((f) => `<label class="tick" data-item data-text="${h(f.name.toLowerCase())}"><input type="checkbox" name="field" value="${h(f.id)}"${m.fields.includes(f.id) ? ' checked' : ''} data-act="limit2"> ${h(f.name)}</label>`).join('')}</div></fieldset>
<label class="tick"><input type="checkbox" name="affirm" required${st.mentor ? ' checked' : ''}> I have mastered these fields and can judge each can-do on their ladders.</label>
<p><button class="btn primary" type="submit">Save</button></p></form>
<p class="hint">You can check these fields, and the skill ladders that count toward them. Change them at any time; never more than two at once.</p>`);
}
async function mentorHome() {
  await pruneWork();
  const m = st.mentor;
  let idx = null; try { idx = await feedIndex(); } catch {}
  const fields = m.fields.map((id) => {
    const e = idx && idx.ladders.find((l) => l.id === id);
    if (!e) return `<li class="card fieldrow"><span><b>${h(id)}</b></span></li>`;
    const skills = idx.ladders.filter((l) => (l.counts_toward || []).some((x) => x.ladder === id)).length;
    return `<li><a class="card fieldrow" href="${h(e.page_url)}">${tile(e)}<span><b>${h(e.name)}</b><small>Field ladder${skills ? ` · ${skills} skill ${skills === 1 ? 'ladder counts' : 'ladders count'} toward it` : ''}</small></span>${icon('chevron-right')}</a></li>`;
  }).join('');
  const sendBack = (await Promise.all(st.work.handbacks.map(async (x) => {
    const link = await handBackLink(x);
    return `<li class="card reqrow"><p><b>${h(x.request.kid_nickname)} · ${h(x.ladderName)}</b><small>Signed ${h(fmtDate(x.record.created_at))} · send it back to the parent</small></p>
<p class="acts">${link ? `<button class="btn primary sm" type="button" data-act="share" data-text="${h(handBackText(x))}" data-url="${h(link)}">Send the link to the parent</button><button class="btn secondary sm" type="button" data-act="copy" data-url="${h(link)}">Copy</button>` : ''}<a class="btn secondary sm" href="#/m/done/${h(x.record.record_id)}">More</a></p></li>`;
  }))).join('');
  const toCheck = st.work.pending.map((req) => `<li><a class="card fieldrow" href="#/m/check/${h(req.request_id)}"><span class="avatar" aria-hidden="true">${icon('mentor-check')}</span><span><b>${h(req.kid_nickname)}${idx ? ` · ${h((idx.ladders.find((l) => l.id === req.ladder.id) || { name: req.ladder.id }).name)}` : ''}</b><small>${req.can_do_ids.length} can-dos to check · open until ${h(fmtDate(req.expires_at))}</small></span>${icon('chevron-right')}</a></li>`).join('');
  const names = m.fields.map((id) => (idx && idx.ladders.find((l) => l.id === id) || { name: id.replace(/-/g, ' ') }).name);
  const shareText = `I can check ${names.join(' and ')} in the First Rungs app (free, no account). Open it, add your child, choose ${names.length === 1 ? 'the field' : 'a field'}, tap "Invite a mentor", and send me the link it makes.`;
  view(`<p class="eyebrow">Mentor</p><h1>${h(m.display_name)}</h1>
<div class="invitecard"><p><b>Share with a family</b>A family connects with you by sending you a link from their app. Send them the app, and they can ask you.</p><p class="acts"><button class="btn primary" type="button" data-act="share" data-text="${h(shareText)}" data-url="${h(`${location.origin}/app/`)}">Share with a family</button><button class="btn secondary" type="button" data-act="copy" data-url="${h(`${shareText} ${location.origin}/app/`)}">Copy</button></p></div>
${sendBack ? `<h2 class="subhead">Send back to the parent</h2><ul class="stack">${sendBack}</ul>` : ''}
${toCheck ? `<h2 class="subhead">To check</h2><ul class="stack">${toCheck}</ul>` : ''}
<h2 class="subhead">Your ${m.fields.length === 1 ? 'field' : 'fields'}</h2><ul class="stack">${fields}</ul>
<p><a class="btn secondary sm" href="#/m/fields">Change fields</a></p>
<h2 class="subhead">When a family asks</h2>
<p>A parent asks from their First Rungs app and sends you a link. Open it on this device and it appears here under To check. When you have checked, send the link the app makes back to the parent the same way.</p>
<form data-form="paste-request" class="form"><label for="rq">Paste a parent's link</label><input type="text" id="rq" name="rq" required autocomplete="off" placeholder="https://firstrungs.org/app/#r=…"><p><button class="btn secondary" type="submit">Open</button></p></form>
<p class="hint">You check only ${h(m.fields.length === 1 ? 'your field' : 'your two fields')}, and the skill ladders that count toward ${m.fields.length === 1 ? 'it' : 'them'}. The app keeps a request only until you send the checks back or it expires.</p>`);
}
async function incomingRequest(payload) {
  let req; try { req = P.unpackRequest(payload); } catch { await ensureSide('mentor'); location.hash = '#/m'; return flash('This link could not be read. Ask the parent to send it again.', 'err'); }
  await ensureSide('mentor');
  try { await queueRequest(req); } catch (e) { location.hash = '#/m'; return flash(e.message, 'err'); }
  if (!st.mentor) st.arrived = req.request_id;
  const to = st.mentor ? `#/m/check/${encodeURIComponent(req.request_id)}` : '#/m/setup';
  if (location.hash === to) render(); else location.hash = to;
}
async function queueRequest(req) {
  const bad = await P.checkRequest(req);
  if (bad) throw new Error(bad);
  if (!st.work.pending.some((x) => x.request_id === req.request_id) && !st.work.handbacks.some((x) => x.request.request_id === req.request_id)) { st.work.pending.push(req); await saveWork(); }
}
const handBackLink = async (x) => x.request.return.methods.includes('link') && x.request.return.link ? `${x.request.return.link}#k=${await P.packRecord(x.record)}` : null;
const handBackText = (x) => `Checks for ${x.request.kid_nickname} on ${x.ladderName}. Open this link in the First Rungs app to accept them:`;
async function ensureSide(side) {
  st.settings = st.settings || { sides: [side], side };
  if (!st.settings.sides.includes(side)) st.settings.sides.push(side);
  st.settings.side = side; await saveSettings();
}
async function mentorCheck(rid) {
  const req = st.work.pending.find((x) => x.request_id === rid);
  if (!req) return go('#/m');
  const refuse = async (html) => { st.work.pending = st.work.pending.filter((x) => x !== req); await saveWork(); return view(html); };
  const bad = await P.checkRequest(req);
  if (bad) return refuse(`<h1>Check a learner</h1><div class="notice err"><p>${h(bad)}</p></div><p><a class="btn secondary" href="#/m">Home</a></p>`);
  if (st.family && P.sameKey(req.issuer_app.public_key, st.family.jwk)) return refuse(`<h1>Check a learner</h1><div class="notice warn"><p>This request comes from your own parent side. Checks above rung 30 for your own children come from another adult you trust.</p></div><p><a class="btn secondary" href="#/m">Home</a></p>`);
  let L, e; try { [L, e] = await Promise.all([feedLadder(req.ladder.id), entryOf(req.ladder.id)]); } catch { return view(offlineView()); }
  if (!L) return view(`<div class="notice err"><p>This ladder is no longer published.</p></div>`);
  if (!P.inMentorFields(L, st.mentor.fields)) return refuse(`<h1>Check a learner</h1><div class="notice warn"><p>This request is for ${h(L.ladder.name)}, which is not one of your fields. You check only the fields you have mastered. Tell the parent, so they can ask someone else.</p></div><p><a class="btn secondary" href="#/m/fields">My fields</a></p>`);
  const changed = e && e.content_hash !== req.ladder.content_hash;
  const major = e && e.version.split('.')[0] !== req.ladder.version.split('.')[0];
  const rows = req.can_do_ids.map((cid) => {
    const rung = P.rungOf(L, cid); const cd = rung && rung.can_dos.find((x) => x.id === cid);
    if (!cd) return `<li class="checkrow"><p class="cdtext">${h(cid)}</p><p class="hint">No longer on this ladder.</p></li>`;
    const gated = P.isGated(L, cid), high = gated && P.isHighRisk(L, cid);
    return `<li class="checkrow" data-cd="${h(cid)}"><p class="cdtext"><span class="facet ${h(cd.facet)}">${icon(`facet-${cd.facet}`)}<span class="vh">${FACET[cd.facet]}: </span></span>${h(cd.text)}</p>
${cd.mentor_check ? `<p class="how">${icon('mentor-check')}How to check: ${h(cd.mentor_check)}</p>` : ''}
${gated ? `<p class="gate">${icon('safety-gate')}<span><b>${high ? 'High-risk Safety Gate' : 'Safety Gate'}.</b> ${h(P.gateWhy(L, cid))}</span></p>${high ? `<label class="tick"><input type="checkbox" name="gate-${h(cid)}"> I meet this condition and saw it done safely.</label>` : ''}` : P.noteOf(L, cid) ? `<p class="how">${icon('safety')}<span><b>Safety note.</b> ${h(P.noteOf(L, cid))}</span></p>` : ''}
<div class="seg" role="radiogroup" aria-label="Result"><label><input type="radio" name="r-${h(cid)}" value="yes"> Yes</label><label><input type="radio" name="r-${h(cid)}" value="not-yet"> Not yet</label><label><input type="radio" name="r-${h(cid)}" value="" checked> Did not see it</label></div>
<details class="notebox"><summary>Add a note</summary><label class="vh" for="n-${h(cid)}">Note for the parent</label><textarea id="n-${h(cid)}" name="n-${h(cid)}" maxlength="280" rows="2"></textarea></details></li>`;
  }).join('');
  view(`<p class="eyebrow">Mentor Check</p><h1>${h(req.kid_nickname)} · ${h(L.ladder.name)}</h1>
<p class="hint">Asked by a parent using ${h(req.issuer_app.name)} · open until ${h(fmtDate(req.expires_at))}</p>
${major ? '<div class="notice warn"><p>This ladder has had a major update since the request was made. Ask the parent to send a new request.</p></div>' : changed ? '<div class="notice"><p>The ladder\'s wording has been updated since this request was made. The meaning of each can-do is the same.</p></div>' : ''}
<form data-form="mentor-check" data-rid="${h(req.request_id)}" class="form">${req.can_do_ids.some((cid) => P.isGated(L, cid) && !P.isHighRisk(L, cid)) ? `<label class="tick gateall"><input type="checkbox" name="gate-all"> For each can-do I mark yes that has a standard Safety Gate, I meet its condition and saw it done safely.</label>` : ''}<ul class="checklist">${rows}</ul>
<p class="hint">Notes go to the parent. Leave out the child's name, school and any place.</p>
<p><button class="btn primary" type="submit">Sign and make the link for the parent</button></p></form>`);
}
async function signRecord(form) {
  const req = st.work.pending.find((x) => x.request_id === form.dataset.rid);
  if (!req) return go('#/m');
  const L = await feedLadder(req.ladder.id);
  const results = [];
  for (const cid of req.can_do_ids) {
    const v = (form.querySelector(`[name="r-${CSS.escape(cid)}"]:checked`) || {}).value;
    if (!v) continue;
    const r = { can_do_id: cid, result: v };
    const note = (form.querySelector(`[name="n-${CSS.escape(cid)}"]`) || {}).value;
    if (note && note.trim()) r.note = note.trim().slice(0, 280);
    if (P.isGated(L, cid) && v === 'yes') {
      const box = P.isHighRisk(L, cid) ? form.querySelector(`[name="gate-${CSS.escape(cid)}"]`) : form.querySelector('[name="gate-all"]');
      if (!box || !box.checked) return flash('Confirm the Safety Gate before marking a gated can-do yes.', 'err');
      r.safety_gate = { affirmed: true, statement: P.gateStatement(P.gateWhy(L, cid)) };
    }
    results.push(r);
  }
  if (!results.length) return flash('Mark at least one can-do.', 'err');
  const record = await P.makeRecord({ mentor: st.mentor, request: req, results });
  st.work.pending = st.work.pending.filter((x) => x !== req);
  st.work.handbacks.push({ record, request: req, ladderName: L.ladder.name });
  await saveWork();
  go(`#/m/done/${encodeURIComponent(record.record_id)}`);
}
async function mentorDone(recordId) {
  await pruneWork();
  const hb = st.work.handbacks.find((x) => x.record.record_id === recordId);
  if (!hb) return go('#/m');
  const methods = hb.request.return.methods;
  const link = await handBackLink(hb);
  view(`<p class="eyebrow">Mentor Check</p><h1>Hand back to the parent</h1>
<p class="lede">Your checks for ${h(hb.request.kid_nickname)} on ${h(hb.ladderName)} are signed. Send them back to the parent the way their request reached you.</p>
<div class="handoff"><p class="acts">${link ? `<button class="btn primary" type="button" data-act="share" data-text="${h(handBackText(hb))}" data-url="${h(link)}">Send the link to the parent</button><button class="btn secondary" type="button" data-act="copy" data-url="${h(link)}">Copy</button>` : ''}${methods.includes('file') ? `<button class="btn secondary" type="button" data-act="save-record" data-id="${h(hb.record.record_id)}">Save as a file</button>` : ''}</p>
${link ? `<p class="hint">The link opens on ${h(new URL(hb.request.return.link).host)}, the parent's app, and carries your notes to the parent through the chat or mail service you send it by.</p>` : ''}</div>
<p><button class="btn secondary" type="button" data-act="mentor-finish" data-id="${h(hb.record.record_id)}">The parent has it: forget this request</button> <a class="btn secondary" href="#/m">Home</a></p>
<p class="hint">Until you tell the app the parent has it, this stays on your Home screen so you can send it again. It is forgotten when the request expires, on ${h(fmtDate(hb.request.expires_at))}. The app keeps nothing else about the child.</p>`);
}

// ---------- events ----------
document.addEventListener('click', async (ev) => {
  const t = ev.target.closest('[data-act]'); if (!t) return;
  const act = t.dataset.act;
  const box = t.closest('[data-lid]');
  try {
    if (act === 'start') { st.settings = { sides: [t.dataset.side], side: t.dataset.side }; await saveSettings(); return go(t.dataset.side === 'mentor' ? '#/m/setup' : '#/'); }
    if (act === 'side') { st.settings.side = t.dataset.side; await saveSettings(); return go(t.dataset.side === 'mentor' ? '#/m' : '#/'); }
    if (act === 'pcheck') return parentCheck(box.dataset.lid, box.dataset.ladder, t.dataset.cd, t.dataset.r, !!t.dataset.gated, t);
    if (act === 'gate-ok') { const e = await entryOf(box.dataset.ladder); st.settings.gate_ok = [...new Set([...(st.settings.gate_ok || []), `${box.dataset.ladder}@${e.content_hash}`])]; await saveSettings(); return parentCheck(box.dataset.lid, box.dataset.ladder, t.dataset.cd, 'yes', true, t); }
    if (act === 'gate-cancel') return rerenderKeeping(box.dataset.lid, box.dataset.ladder);
    if (act === 'ask') return ask(box.dataset.lid, box.dataset.ladder, t.dataset.rung);
    if (act === 'share') return share(t.dataset.text, t.dataset.url);
    if (act === 'copy') return copy(t.dataset.url);
    if (act === 'save-request') return download(`first-rungs-request-${st.made.request.kid_nickname}.json`, st.made.request);
    if (act === 'save-record') { const x = st.work.handbacks.find((y) => y.record.record_id === t.dataset.id); return x && download(`first-rungs-checks-${x.request.kid_nickname}.json`, x.record); }
    if (act === 'mentor-finish') { st.work.handbacks = st.work.handbacks.filter((y) => y.record.record_id !== t.dataset.id); await saveWork(); return go('#/m'); }
    if (act === 'open-record') { const rec = await pickFile(); if (rec) return receive(rec); return; }
    if (act === 'paste-record') { const s = prompt('Paste the link the mentor sent:'); if (!s) return; const i = s.indexOf('#k='); if (i < 0) return flash('That link does not carry a check record.', 'err'); try { return receive(await P.unpackRecord(s.slice(i + 3).trim())); } catch (e) { return flash(e.message || 'That link could not be read.', 'err'); } }
    if (act === 'accept') return accept(t.dataset.id);
    if (act === 'reject') { st.inbox = st.inbox.filter((x) => x.record.record_id !== t.dataset.id); await saveInbox(); flash('Removed.'); return go('#/inbox'); }
    if (act === 'revoke') return revoke(t.dataset.x);
    if (act === 'export') { const c = child(t.dataset.lid); return download(`${c.learner.nickname}.firstrungs.json`, await P.exportLearnerRecord(c, await family())); }
    if (act === 'import') return importFile();
    if (act === 'delete-child') { const c = child(t.dataset.lid); if (!confirm(`Delete ${c.learner.nickname} and every check on this device? Save a file first if you want to keep it.`)) return; st.children = st.children.filter((k) => k !== c); await saveChildren(); return render(); }
    if (act === 'wipe') { if (!confirm('Delete everything in the First Rungs app on this device? This cannot be undone.')) return; await S.wipe(); Object.assign(st, { settings: null, family: null, mentor: null, children: [], inbox: [], work: { pending: [], handbacks: [] } }); return go('#/'); }
  } catch (e) { console.error(e); flash(e.message || 'Something went wrong.', 'err'); }
});
document.addEventListener('change', async (ev) => {
  const t = ev.target;
  if (t.dataset.act === 'limit2') {
    const boxes = [...t.form.querySelectorAll('[name="field"]')];
    const n = boxes.filter((b) => b.checked).length;
    for (const b of boxes) b.disabled = !b.checked && n >= 2;
  }
  if (t.dataset.act === 'toggle-side') {
    const s = t.dataset.side;
    st.settings.sides = t.checked ? [...new Set([...st.settings.sides, s])] : st.settings.sides.filter((x) => x !== s);
    if (!st.settings.sides.includes(st.settings.side)) st.settings.side = st.settings.sides[0];
    await saveSettings();
    if (s === 'mentor' && t.checked && !st.mentor) return go('#/m/setup');
    render();
  }
});
document.addEventListener('input', (ev) => {
  const t = ev.target;
  if (t.matches('[data-search-all]')) {
    const q = t.value.trim().toLowerCase(), browse = app.querySelector('[data-browse]'), all = app.querySelector('.searchall');
    browse.hidden = !!q; all.hidden = !q;
    for (const el of all.querySelectorAll('[data-item]')) el.hidden = !!q && !el.dataset.text.includes(q);
    return;
  }
  if (!t.matches('[data-filter]')) return;
  const q = t.value.trim().toLowerCase();
  for (const el of app.querySelectorAll('[data-item]')) el.hidden = !!q && !el.dataset.text.includes(q);
  for (const g of app.querySelectorAll('[data-group]')) g.hidden = ![...g.querySelectorAll('[data-item]')].some((x) => !x.hidden);
});
document.addEventListener('submit', async (ev) => {
  const f = ev.target; if (!f.dataset.form) return;
  ev.preventDefault();
  try {
    if (f.dataset.form === 'add') {
      const nick = f.nick.value.trim().slice(0, 24); if (!nick) return;
      st.children.push({ learner: { learner_id: P.uuid(), nickname: nick }, parent_checks: [], requests: [], mentor_records: [], mentors: [], cards: [], exploring: [] });
      await saveChildren(); await family();
      return go(`#/child/${encodeURIComponent(st.children[st.children.length - 1].learner.learner_id)}/explore`);
    }
    if (f.dataset.form === 'mentor') {
      const fields = [...f.querySelectorAll('[name="field"]:checked')].map((b) => b.value);
      if (fields.length < 1 || fields.length > 2) return flash('Choose one or two fields.', 'err');
      const keys = st.mentor ? { privateKey: st.mentor.privateKey, jwk: st.mentor.jwk } : await P.newKeys();
      st.mentor = { ...keys, display_name: f.dn.value.trim().slice(0, 60), fields, affirmed_at: P.now() };
      await S.set('mentor', st.mentor);
      flash('Saved.');
      const arrived = st.arrived && st.work.pending.find((x) => x.request_id === st.arrived); st.arrived = null;
      return go(arrived ? `#/m/check/${encodeURIComponent(arrived.request_id)}` : '#/m');
    }
    if (f.dataset.form === 'paste-request') {
      const s = f.rq.value; const i = s.indexOf('#r=');
      if (i < 0) return flash('That link does not carry a check request.', 'err');
      let req; try { req = P.unpackRequest(s.slice(i + 3).trim()); } catch { return flash('That link could not be read.', 'err'); }
      try { await queueRequest(req); } catch (e) { return flash(e.message, 'err'); }
      return go(`#/m/check/${encodeURIComponent(req.request_id)}`);
    }
    if (f.dataset.form === 'mentor-check') return signRecord(f);
  } catch (e) { console.error(e); flash(e.message || 'Something went wrong.', 'err'); }
});
window.addEventListener('hashchange', render);

// ---------- start ----------
(async () => {
  if (!globalThis.crypto || !crypto.subtle || !window.indexedDB) { view('<div class="notice err"><p>This browser cannot run the First Rungs app. Try a current version of Safari, Chrome, Edge or Firefox.</p></div>'); return; }
  try { await crypto.subtle.generateKey({ name: 'Ed25519' }, false, ['sign']); } catch { view('<div class="notice err"><p>This browser cannot make the signatures the app needs. Update it to a current version and try again.</p></div>'); return; }
  await load();
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('/app/sw.js', { scope: '/app/' }).catch(() => {});
  render();
})();
