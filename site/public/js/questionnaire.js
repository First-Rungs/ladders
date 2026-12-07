// The parent questionnaire page (/questionnaire/). Everything runs in the browser: answers and child
// numbers, parent adjustments and the teen version's answers are kept in this browser's localStorage and
// are sent nowhere, except that a parent who ticks the research box (parent version only) sends the
// anonymous record from researchRecord() to /api/research.
// Reports are made here with report-pdf.js. Method: docs/QUESTIONNAIRE.md. Apache-2.0.
import { TYPES, AGE_BANDS, TEEN_AGE_BANDS, ITEMS, recommend, whyLine, researchRecord, confidenceLine, cleanAdjust } from './questionnaire-core.js';

const KEY = 'fr-questionnaire';
const SITE = 'https://firstrungs.org';
const SHARE_TEXT = 'AI is taking entry-level jobs. First Rungs shows how young people can be past the first rungs of their chosen field before they start work. Find the field that fits your child.';
const SHARE_URL = `${SITE}/`;
const $ = (sel, el = document) => el.querySelector(sel);
const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// ---------- storage (this device only) ----------
const load = () => { try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.children) return s; } catch {} return { children: {} }; };
const save = (s) => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {} };
let state = load();
const childOf = (n) => (state.children[n] ||= { age: null, answers: {}, families: [], research: true, done: false, unlocked: false, sent: false, form: 'parent', adjust: {} });
const isTeen = (c) => c.form === 'teen';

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

// The teen version shows the same questions in the first person (questionnaire.mjs renders both wordings).
function setForm(teen) {
  form.classList.toggle('teen', teen);
  $(`input[name=form][value="${teen ? 'teen' : 'parent'}"]`, form).checked = true;
  if (teen) { const a = $('input[name=age]:checked', form); if (a && !TEEN_AGE_BANDS.includes(a.value)) a.checked = false; }
}

function fill(n) {
  const c = childOf(n);
  $$('input[type=radio]', form).forEach((i) => { i.checked = false; });
  setForm(isTeen(c));
  $$('input[name=family]', form).forEach((i) => { i.checked = c.families.includes(i.value); });
  if (c.age) { const a = $(`input[name=age][value="${c.age}"]`, form); if (a) a.checked = true; }
  for (const [id, v] of Object.entries(c.answers)) { const r = $(`input[name="${id}"][value="${v}"]`, form); if (r) r.checked = true; }
  $('#q-research').checked = c.research !== false; // on by default (ruled by Jordan, 6 Dec 2026)
}

function readInto(n) {
  const c = childOf(n);
  const who = $('input[name=form]:checked', form);
  c.form = who && who.value === 'teen' ? 'teen' : 'parent';
  if (isTeen(c)) c.research = false;
  const age = $('input[name=age]:checked', form);
  c.age = age ? age.value : null;
  for (const it of ITEMS) { const r = $(`input[name="${it.id}"]:checked`, form); if (r) c.answers[it.id] = Number(r.value); }
  c.families = $$('input[name=family]:checked', form).map((i) => i.value);
  c.research = !isTeen(c) && $('#q-research').checked;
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
  if (e.target.name === 'form') setForm(e.target.value === 'teen');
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
  if (!isTeen(c) && c.research && !c.sent) sendResearch(c);
  await showResults(n);
});

// ---------- research (only when the parent ticked the box) ----------
function sendResearch(c) {
  if (isTeen(c)) return; // the teen version sends nothing
  const body = JSON.stringify(researchRecord({ answers: c.answers, families: c.families, ageBand: c.age }));
  fetch('/api/research', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body, keepalive: true })
    .then((r) => { if (r.ok) { c.sent = true; save(state); } })
    .catch(() => {});
}

// ---------- results ----------
const ageLabel = (k) => (AGE_BANDS.find((a) => a.key === k) || {}).label || '';

async function pickList(n) {
  const c = childOf(n);
  const data = await loadFields();
  const rec = recommend(data.fields, c.answers, c.families, { adjust: c.adjust, ageBand: c.age });
  for (const p of rec.picks) p.why = whyLine(p, c.form);
  return { data, ...rec };
}

function shareLinks() {
  const t = encodeURIComponent(SHARE_TEXT); const u = encodeURIComponent(SHARE_URL); const both = encodeURIComponent(`${SHARE_TEXT} ${SHARE_URL}`);
  return [
    ['Bluesky', `https://bsky.app/intent/compose?text=${both}`],
    ['X', `https://x.com/intent/tweet?text=${t}&url=${u}`],
    ['Facebook', `https://www.facebook.com/sharer/sharer.php?u=${u}`],
    ['Threads', `https://www.threads.net/intent/post?text=${both}`],
  ];
}

// The profile, the confidence level and the ten fields: redrawn when a parent adjustment changes.
function resultsBody(rec, c) {
  const { picks, profile, confidence } = rec;
  const teen = isTeen(c);
  return `<h3>${teen ? 'What you choose to do' : 'What your child chooses to do'}</h3>
<ul class="qbars">${TYPES.map((t) => `<li class="${profile.top.includes(t.key) ? 'top' : ''}"><span>${esc(t.name)}${profile.adjust[t.key] ? `<small> (${profile.adjust[t.key] > 0 ? 'seen more' : 'seen less'})</small>` : ''}<span class="vh">: ${profile.scores[t.key].toFixed(1)} out of 5${profile.top.includes(t.key) ? ', one of the three strongest' : ''}</span></span><i aria-hidden="true" style="--fill:${Math.round(((profile.scores[t.key] - 1) / 4) * 100)}%"></i></li>`).join('')}</ul>
<p class="qconf qconf-${confidence.level}"><b>Confidence:</b> ${esc(confidenceLine(confidence))}</p>
<h3>Ten fields that fit${teen ? '' : ' your child'}</h3>
<ol class="qtop">${picks.map((p) => `<li><a href="/ladders/${esc(p.field.id)}/"><b>${esc(p.field.name)}</b></a> <small>${esc(p.field.family)}</small><p>${esc(p.why)}</p></li>`).join('')}</ol>`;
}

async function showResults(n) {
  const c = childOf(n);
  let rec;
  try { rec = await pickList(n); } catch { results.hidden = false; results.innerHTML = '<p class="notice err">The list of fields could not be loaded. Check your connection and try again.</p>'; return; }
  form.hidden = true;
  results.hidden = false;
  const teen = isTeen(c);
  const adj = cleanAdjust(c.adjust);
  results.innerHTML = `<h2 id="qr-h" tabindex="-1">Top ten fields for Child ${esc(n)}</h2>
<p class="hint">Age ${esc(ageLabel(c.age))}${teen ? ', teen version' : ''}. Saved on this device only.</p>
<div id="qr-body">${resultsBody(rec, c)}</div>
<details class="qadjust"${Object.values(adj).some(Boolean) ? ' open' : ''}><summary>Adjust for what you have seen</summary>
<p class="hint">For a parent or caregiver. If the answers missed an interest you have seen in your child, mark it as seen more or seen less. The list changes at once. The change stays on this device and is never sent.</p>
${TYPES.map((t) => `<fieldset class="qi"><legend>${esc(t.name)}</legend><div class="qscale">${[[-1, 'Seen less'], [0, 'As answered'], [1, 'Seen more']].map(([v, l]) => `<label><input type="radio" name="adj-${t.key}" value="${v}"${adj[t.key] === v ? ' checked' : ''}><span>${l}</span></label>`).join('')}</div></fieldset>`).join('')}
</details>
<p class="hint">${teen ? 'Read each field\'s higher rungs and choose the one to climb, with a parent or mentor beside you.' : 'Read each field\'s higher rungs with your child and choose the one to climb. The aim is for your child to be past the first rungs of that field by the time they start work.'} Track the rungs ${teen ? 'you reach' : 'your child reaches'} in <a href="/apps/">the First Rungs web app</a> (coming soon).</p>
<div class="qreport">
<h3>Your report</h3>
<p><button type="button" class="btn primary" data-pdf="1">Download the one-page report (PDF)</button></p>
${c.unlocked ? `<p><button type="button" class="btn primary" data-pdf="11">Download the eleven-page report (PDF)</button></p>` : `<div class="qunlock"><h3>Get the eleven-page report</h3>
<p>The one-page report plus a page for each field: its first rungs, the easiest credentials to start with, where to meet people in the field, and the careers it leads to, with how hard each is to get into, pay and outlook. Free when you share First Rungs with other parents.</p>
<p><b>1. Share First Rungs in a public post</b></p>
<p class="qshare">${shareLinks().map(([name, href]) => `<a class="btn secondary" href="${esc(href)}" target="_blank" rel="noopener" data-share>${esc(name)}</a>`).join('')}</p>
<p class="hint">On Facebook, set the post to Public and type firstrungs.org in it, so the check can find the link.</p>
<form class="qshared" data-check novalidate><p><label for="q-post"><b>2. Paste the link to your post</b></label><br><input type="url" id="q-post" class="f" inputmode="url" autocomplete="off" placeholder="https://bsky.app/profile/…/post/…" required aria-describedby="q-post-err q-post-hint"></p>
<p class="qerr" id="q-post-err" role="alert" aria-live="assertive"></p>
<p><button type="submit" class="btn primary">Check my post</button></p>
<p class="hint" id="q-post-hint">First Rungs looks up the public post once to check that it links to firstrungs.org. The link is not stored. <a href="/privacy/#sharing">More</a></p></form>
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
  else if (b.hasAttribute('data-edit')) { results.hidden = true; form.hidden = false; fill(n); show(0); }
  else if (b.hasAttribute('data-another')) {
    const used = Object.keys(state.children).map(Number);
    let m = 1; while (used.includes(m) && m < 9) m++;
    $('#q-child').value = String(m); results.hidden = true; form.hidden = false; fill(String(m)); show(0); renderSaved();
  }
});
results.addEventListener('change', async (e) => {
  const m = /^adj-([RIASEC])$/.exec(e.target.name || '');
  if (!m) return;
  const n = results.dataset.child; const c = childOf(n);
  c.adjust = { ...cleanAdjust(c.adjust), [m[1]]: Number(e.target.value) };
  save(state);
  try { $('#qr-body', results).innerHTML = resultsBody(await pickList(n), c); } catch {}
});
results.addEventListener('submit', async (e) => {
  const f = e.target.closest('form[data-check]');
  if (!f) return;
  e.preventDefault();
  const n = results.dataset.child; const c = childOf(n);
  const input = $('#q-post', f); const rerr = $('#q-post-err', f); const btn = $('button', f); const url = input.value.trim();
  const label = btn.textContent;
  const fail = (msg) => { rerr.textContent = msg; input.setAttribute('aria-invalid', 'true'); btn.disabled = false; btn.textContent = label; input.focus(); };
  rerr.textContent = ''; input.removeAttribute('aria-invalid');
  if (!url) return fail('Paste the link to your post first.');
  btn.disabled = true; btn.textContent = 'Checking…';
  try {
    const r = await fetch('/api/share-check', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ url }) });
    const d = await r.json().catch(() => ({}));
    if (d.ok) { c.unlocked = true; save(state); await showResults(n); const b = $('[data-pdf="11"]', results); if (b) b.focus(); return; }
    fail(d.error || 'We could not check the post just now. Please try again in a minute.');
  } catch { fail('We could not check the post just now. Please try again in a minute.'); }
});

// ---------- PDF ----------
const script = (src) => new Promise((ok, no) => { if (document.querySelector(`script[src="${src}"]`)) return ok(); const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
const bytes = (url) => fetch(url).then((r) => { if (!r.ok) throw new Error(url); return r.arrayBuffer(); });
async function download(n, full, button, rerr) {
  const label = button.textContent; button.disabled = true; button.textContent = 'Making the PDF…'; rerr.textContent = '';
  try {
    const c = childOf(n);
    if (full && !c.unlocked) throw new Error('locked');
    const [{ data, picks, profile, confidence }, , , regular, bold, mod] = await Promise.all([
      pickList(n), script('/js/vendor/pdf-lib.min.js'), script('/js/vendor/fontkit.umd.min.js'),
      bytes('/fonts/atkinson-hyperlegible-next-latin-400-normal.ttf'), bytes('/fonts/atkinson-hyperlegible-next-latin-700-normal.ttf'), import('./report-pdf.js'),
    ]);
    const monthYear = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    const pdf = await mod.makeReport({ PDFLib: window.PDFLib, fontkit: window.fontkit, fonts: { regular, bold }, colors: data.meta.colors, child: { number: n, ageLabel: ageLabel(c.age), teen: isTeen(c) }, profile, picks, confidence: confidenceLine(confidence), types: TYPES, full, monthYear });
    const url = URL.createObjectURL(new Blob([pdf], { type: 'application/pdf' }));
    const a = document.createElement('a'); a.href = url; a.download = `first-rungs-child-${n}-${full ? 'eleven-page' : 'one-page'}-report.pdf`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  } catch {
    rerr.textContent = 'The PDF could not be made. Check your connection and try again.';
  } finally { button.disabled = false; button.textContent = label; }
}

// ---------- children saved on this device ----------
function renderSaved() {
  const list = Object.entries(state.children).filter(([, c]) => c.age || Object.keys(c.answers).length);
  if (!list.length) { saved.hidden = true; saved.innerHTML = ''; return; }
  saved.hidden = false;
  saved.innerHTML = `<h2>Saved on this device</h2><ul>${list.map(([n, c]) => `<li><b>Child ${esc(n)}</b>${c.age ? `, age ${esc(ageLabel(c.age))}` : ''}: ${c.done ? `<button type="button" class="linkbtn" data-open="${esc(n)}">see the top ten</button>` : 'in progress'} · <button type="button" class="linkbtn" data-forget="${esc(n)}">forget this child</button></li>`).join('')}</ul><p class="hint">Only in this browser. Nothing here is sent to First Rungs.</p>`;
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
  const first = Object.keys(state.children).find((k) => !state.children[k].done) || '1';
  $('#q-child').value = first;
  fill(first);
  show(0, false);
  renderSaved();
  loadFields().catch(() => {});
})();
