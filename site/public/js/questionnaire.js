// The parent questionnaire page (/questionnaire/). Everything runs in the browser: answers and child
// numbers are kept in this browser's localStorage and are sent nowhere, except that a parent who
// ticks the research box sends the anonymous record from researchRecord() to /api/research.
// Reports are made here with report-pdf.js. Method: docs/QUESTIONNAIRE.md. Apache-2.0.
import { TYPES, AGE_BANDS, ITEMS, recommend, whyLine, researchRecord } from './questionnaire-core.js';

const KEY = 'fr-questionnaire';
const SITE = 'https://firstrungs.org';
const SHARE_TEXT = 'First Rungs: open ladders from 0 to 100 in every field, so parents and caregivers can see what mastery takes. Find your child\'s top ten fields to explore.';
const SHARE_URL = `${SITE}/questionnaire/`;
const $ = (sel, el = document) => el.querySelector(sel);
const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// ---------- storage (this device only) ----------
const load = () => { try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.children) return s; } catch {} return { children: {} }; };
const save = (s) => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {} };
let state = load();
const childOf = (n) => (state.children[n] ||= { age: null, answers: {}, families: [], research: true, done: false, unlocked: false, sent: false });

const form = $('#qz');
const results = $('#qresults');
const saved = $('#qsaved');
const panes = $$('.qpane', form);
const err = $('.qerr', form);
let step = 0;

let fieldsPromise = null;
const loadFields = () => (fieldsPromise ||= fetch('/questionnaire/fields.json').then((r) => { if (!r.ok) throw new Error('fields'); return r.json(); }));

// ---------- the form ----------
function current() { return String($('#q-child').value); }

function fill(n) {
  const c = childOf(n);
  $$('input[type=radio]', form).forEach((i) => { i.checked = false; });
  $$('input[name=family]', form).forEach((i) => { i.checked = c.families.includes(i.value); });
  if (c.age) { const a = $(`input[name=age][value="${c.age}"]`, form); if (a) a.checked = true; }
  for (const [id, v] of Object.entries(c.answers)) { const r = $(`input[name="${id}"][value="${v}"]`, form); if (r) r.checked = true; }
  $('#q-research').checked = c.research !== false; // on by default (ruled by Jordan, 6 Dec 2026)
}

function readInto(n) {
  const c = childOf(n);
  const age = $('input[name=age]:checked', form);
  c.age = age ? age.value : null;
  for (const it of ITEMS) { const r = $(`input[name="${it.id}"]:checked`, form); if (r) c.answers[it.id] = Number(r.value); }
  c.families = $$('input[name=family]:checked', form).map((i) => i.value);
  c.research = $('#q-research').checked;
  save(state);
}

function show(n, focus = true) {
  step = n;
  panes.forEach((p, i) => { p.hidden = i !== n; });
  $('[data-back]', form).hidden = n === 0;
  $('[data-next]', form).hidden = n === panes.length - 1;
  $('[data-finish]', form).hidden = n !== panes.length - 1;
  err.textContent = '';
  // Focus follows the step, step 1 included: the Back button hides there, so focus would otherwise be lost.
  const h = $('h2', panes[n]); if (h && focus) { h.setAttribute('tabindex', '-1'); h.focus(); }
}

function missingOnStep(n) {
  const pane = panes[n];
  if (n === 0) return $('input[name=age]:checked', form) ? [] : ['age'];
  return $$('fieldset.qi', pane).filter((fs) => !$('input:checked', fs)).map((fs) => fs);
}

function next() {
  readInto(current());
  const miss = missingOnStep(step);
  if (miss.length) {
    err.textContent = step === 0 ? 'Choose an age band to go on.' : `Answer each question to go on. "Not sure" is fine. ${miss.length === 1 ? 'One question is' : `${miss.length} questions are`} still open.`;
    const first = miss[0] === 'age' ? $('input[name=age]', form) : $('input', miss[0]);
    if (first) first.focus();
    return;
  }
  show(Math.min(step + 1, panes.length - 1));
}

form.addEventListener('change', (e) => {
  if (e.target.id === 'q-child') { fill(current()); renderSaved(); return; }
  readInto(current());
});
$('[data-next]', form).addEventListener('click', next);
$('[data-back]', form).addEventListener('click', () => { readInto(current()); show(Math.max(0, step - 1)); });
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  readInto(current());
  for (let i = 0; i < panes.length - 1; i++) if (missingOnStep(i).length) { show(i); next(); return; }
  const n = current(); const c = childOf(n);
  c.done = true;
  save(state);
  if (c.research && !c.sent) sendResearch(c);
  await showResults(n);
});

// ---------- research (only when the parent ticked the box) ----------
function sendResearch(c) {
  const body = JSON.stringify(researchRecord({ answers: c.answers, families: c.families, ageBand: c.age }));
  fetch('/api/research', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body, keepalive: true })
    .then((r) => { if (r.ok) { c.sent = true; save(state); } })
    .catch(() => {});
}

// ---------- results ----------
const ageLabel = (k) => (AGE_BANDS.find((a) => a.key === k) || {}).label || '';
let payEnabled = null;
const checkPay = () => (payEnabled !== null ? Promise.resolve(payEnabled) : fetch('/api/checkout').then((r) => (r.ok ? r.json() : { enabled: false })).then((d) => (payEnabled = Boolean(d.enabled))).catch(() => (payEnabled = false)));

async function pickList(n) {
  const c = childOf(n);
  const data = await loadFields();
  const rec = recommend(data.fields, c.answers, c.families);
  for (const p of rec.picks) p.why = whyLine(p);
  return { data, ...rec };
}

function shareLinks() {
  const t = encodeURIComponent(SHARE_TEXT); const u = encodeURIComponent(SHARE_URL);
  return [
    ['Bluesky', `https://bsky.app/intent/compose?text=${encodeURIComponent(`${SHARE_TEXT} ${SHARE_URL}`)}`],
    ['X', `https://x.com/intent/tweet?text=${t}&url=${u}`],
    ['Facebook', `https://www.facebook.com/sharer/sharer.php?u=${u}`],
    ['LinkedIn', `https://www.linkedin.com/sharing/share-offsite/?url=${u}`],
  ];
}

async function showResults(n) {
  const c = childOf(n);
  let rec;
  try { rec = await pickList(n); } catch { results.hidden = false; results.innerHTML = '<p class="notice err">The list of fields could not be loaded. Check your connection and try again.</p>'; return; }
  const { picks, profile } = rec;
  form.hidden = true;
  results.hidden = false;
  const enabled = await checkPay();
  results.innerHTML = `<h2 id="qr-h" tabindex="-1">Top ten fields for Child ${esc(n)}</h2>
<p class="hint">Age ${esc(ageLabel(c.age))}. Saved on this device only.</p>
<h3>What your child chooses to do</h3>
<ul class="qbars">${TYPES.map((t) => `<li class="${profile.top.includes(t.key) ? 'top' : ''}"><span>${esc(t.name)}<span class="vh">: ${profile.scores[t.key].toFixed(1)} out of 5${profile.top.includes(t.key) ? ', one of the three strongest' : ''}</span></span><i aria-hidden="true" style="--fill:${Math.round(((profile.scores[t.key] - 1) / 4) * 100)}%"></i></li>`).join('')}</ul>
<h3>Ten fields worth trying first</h3>
<ol class="qtop">${picks.map((p) => `<li><a href="/ladders/${esc(p.field.id)}/"><b>${esc(p.field.name)}</b></a> <small>${esc(p.field.family)}</small><p>${esc(p.why)}</p></li>`).join('')}</ol>
<p class="hint">Try the first rungs, 0 to 30, of several of these fields with your child. Keep what lights them up and let the rest go.</p>
<div class="qreport">
<h3>Your report</h3>
<p><button type="button" class="btn primary" data-pdf="1">Download the one-page report (PDF)</button></p>
${c.unlocked ? `<p><button type="button" class="btn primary" data-pdf="11">Download the eleven-page report (PDF)</button></p>` : `<div class="qunlock"><h3>Get the eleven-page report</h3>
<p>The one-page report plus a page for each field: what it is, the first rungs to try, and six careers it leads to. Pay $1, or share First Rungs with other parents.</p>
${enabled ? `<p><button type="button" class="btn primary" data-pay>Pay $1</button></p>` : ''}
<p><b>Share First Rungs</b></p>
<p class="qshare">${shareLinks().map(([name, href]) => `<a class="btn secondary" href="${esc(href)}" target="_blank" rel="noopener" data-share>${esc(name)}</a>`).join('')}${navigator.share ? '<button type="button" class="btn secondary" data-native>More ways to share</button>' : ''}<button type="button" class="btn secondary" data-copy>Copy link</button></p>
<div class="qshared" hidden><p>Thank you. First Rungs cannot see your post, so it takes your word for it.</p><p><button type="button" class="btn primary" data-unlock>I shared it: get the eleven-page report</button></p></div>
</div>`}
<p class="qerr" role="alert" aria-live="assertive"></p>
</div>
<p class="qnav"><button type="button" class="btn secondary" data-edit>Change answers</button><button type="button" class="btn secondary" data-another>Start another child</button></p>`;
  $('#qr-h').focus();
  results.dataset.child = n;
  renderSaved();
}

results.addEventListener('click', async (e) => {
  const b = e.target.closest('button, a');
  if (!b) return;
  const n = results.dataset.child; const c = childOf(n);
  const rerr = $('.qerr', results);
  if (b.dataset.pdf) { e.preventDefault(); await download(n, b.dataset.pdf === '11', b, rerr); }
  else if (b.hasAttribute('data-share')) { revealShared(); }
  else if (b.hasAttribute('data-native')) { try { await navigator.share({ title: 'First Rungs', text: SHARE_TEXT, url: SHARE_URL }); revealShared(); } catch {} }
  else if (b.hasAttribute('data-copy')) { try { await navigator.clipboard.writeText(SHARE_URL); b.textContent = 'Link copied'; revealShared(); } catch { rerr.textContent = `Copy this link: ${SHARE_URL}`; } }
  else if (b.hasAttribute('data-unlock')) { c.unlocked = true; save(state); await showResults(n); }
  else if (b.hasAttribute('data-pay')) { await pay(n, b, rerr); }
  else if (b.hasAttribute('data-edit')) { results.hidden = true; form.hidden = false; fill(n); show(0); }
  else if (b.hasAttribute('data-another')) {
    const used = Object.keys(state.children).map(Number);
    let m = 1; while (used.includes(m) && m < 9) m++;
    $('#q-child').value = String(m); results.hidden = true; form.hidden = false; fill(String(m)); show(0); renderSaved();
  }
});
const revealShared = () => { const s = $('.qshared', results); if (s) s.hidden = false; };

// ---------- PDF ----------
const script = (src) => new Promise((ok, no) => { if (document.querySelector(`script[src="${src}"]`)) return ok(); const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
const bytes = (url) => fetch(url).then((r) => { if (!r.ok) throw new Error(url); return r.arrayBuffer(); });
async function download(n, full, button, rerr) {
  const label = button.textContent; button.disabled = true; button.textContent = 'Making the PDF…'; rerr.textContent = '';
  try {
    const c = childOf(n);
    if (full && !c.unlocked) throw new Error('locked');
    const [{ data, picks, profile }, , , regular, bold, mod] = await Promise.all([
      pickList(n), script('/js/vendor/pdf-lib.min.js'), script('/js/vendor/fontkit.umd.min.js'),
      bytes('/fonts/atkinson-hyperlegible-next-latin-400-normal.ttf'), bytes('/fonts/atkinson-hyperlegible-next-latin-700-normal.ttf'), import('./report-pdf.js'),
    ]);
    const monthYear = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    const pdf = await mod.makeReport({ PDFLib: window.PDFLib, fontkit: window.fontkit, fonts: { regular, bold }, colors: data.meta.colors, child: { number: n, ageLabel: ageLabel(c.age) }, profile, picks, types: TYPES, full, monthYear });
    const url = URL.createObjectURL(new Blob([pdf], { type: 'application/pdf' }));
    const a = document.createElement('a'); a.href = url; a.download = `first-rungs-child-${n}-${full ? 'eleven-page' : 'one-page'}-report.pdf`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  } catch {
    rerr.textContent = 'The PDF could not be made. Check your connection and try again.';
  } finally { button.disabled = false; button.textContent = label; }
}

// ---------- paying $1 (Stripe Checkout, through /api/checkout) ----------
async function pay(n, button, rerr) {
  button.disabled = true; rerr.textContent = '';
  try {
    state.pending = n; save(state); // which child to unlock on return; the number never leaves this device
    const r = await fetch('/api/checkout', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' });
    const d = await r.json();
    if (!r.ok || !d.url || !/^https:\/\/checkout\.stripe\.com\//.test(d.url)) throw new Error('checkout');
    location.assign(d.url);
  } catch {
    button.disabled = false;
    rerr.textContent = 'Payment could not start. Please try again, or share First Rungs instead.';
  }
}
// The session id is kept on this device until Stripe's answer arrives, so a check that fails
// (network, a slow Stripe) is tried again on the next visit instead of losing a paid unlock.
let payNote = '';
async function returnFromPayment() {
  const q = new URLSearchParams(location.search);
  if (q.has('paid') || q.has('cancelled')) history.replaceState(null, '', location.pathname);
  if (q.get('paid')) state.paidSession = q.get('paid');
  else if (q.has('cancelled')) delete state.paidSession;
  else if (!state.paidSession) return null;
  const n = state.pending; const sid = state.paidSession;
  const clear = () => { delete state.pending; delete state.paidSession; save(state); };
  if (!n || !state.children[n]) { clear(); return null; }
  if (!sid) { clear(); return n; }
  save(state);
  try {
    const r = await fetch(`/api/checkout?session_id=${encodeURIComponent(sid)}`);
    if (r.status === 502 || r.status >= 504) throw new Error('check'); // Stripe or the network: try again later
    const d = await r.json();
    if (d.paid) state.children[n].unlocked = true;
    clear();
  } catch {
    payNote = 'The payment could not be checked just now. Reload this page in a minute to try again.';
  }
  return n;
}

// ---------- children saved on this device ----------
function renderSaved() {
  const list = Object.entries(state.children).filter(([, c]) => c.age || Object.keys(c.answers).length);
  if (!list.length) { saved.hidden = true; saved.innerHTML = ''; return; }
  saved.hidden = false;
  saved.innerHTML = `<h2 class="h-sm">Saved on this device</h2><ul>${list.map(([n, c]) => `<li><b>Child ${esc(n)}</b>${c.age ? `, age ${esc(ageLabel(c.age))}` : ''}: ${c.done ? `<button type="button" class="linkbtn" data-open="${esc(n)}">see the top ten</button>` : 'in progress'} · <button type="button" class="linkbtn" data-forget="${esc(n)}">forget this child</button></li>`).join('')}</ul><p class="hint">Only in this browser. Nothing here is sent to First Rungs.</p>`;
}
saved.addEventListener('click', async (e) => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.open) { $('#q-child').value = b.dataset.open; fill(b.dataset.open); await showResults(b.dataset.open); }
  if (b.dataset.forget) {
    delete state.children[b.dataset.forget]; save(state);
    if (current() === b.dataset.forget) { fill(current()); form.hidden = false; results.hidden = true; show(0); }
    renderSaved();
  }
});

// ---------- start ----------
(async () => {
  form.hidden = false;
  const back = await returnFromPayment();
  const first = back || Object.keys(state.children).find((k) => !state.children[k].done) || '1';
  $('#q-child').value = first;
  fill(first);
  show(0, false);
  renderSaved();
  if (back && state.children[back].done) { $('#q-child').value = back; await showResults(back); }
  if (payNote) { const e = $('.qerr', results.hidden ? form : results); if (e) e.textContent = payNote; }
  loadFields().catch(() => {});
})();
