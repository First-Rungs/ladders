// The review portal (docs/PORTAL.md): an expert reviews their own field on a phone, one card at a time.
// Every answer is saved in this browser first, then sent. On a preview (DEMO) answers go to a demo store in the
// deployment and never to GitHub. The rules are in ./rules.js, shared with the server. No analytics, no
// third-party code; the only requests are to this site. Apache-2.0.
import * as R from './rules.js';

const DEMO = /*@DEMO*/true;
const ICONS = /*@ICONS*/{};
const app = document.getElementById('portal');
const nav = document.getElementById('tabs');
const KEY = 'fr-portal-v1';

const h = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const icon = (n) => ICONS[n] || '';
const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
const FACET = { head: ['Head', 'what they know'], hands: ['Hands', 'what they can do'], heart: ['Heart', 'how they carry it'] };
const HAZARD = { none: 'No hazard', low: 'Low hazard', moderate: 'Moderate hazard', high: 'High hazard', unknown: 'Hazard not set' };
const ADULT = { present: 'Beside the learner the whole time', nearby: 'Within earshot, able to step in', trained: 'A qualified instructor runs it', none: 'Not needed' };
const VERDICT = { right: 'Looks right', change: 'Needs a change', remove: 'Remove it', 'not-mine': 'Not my area' };
const PITCH = [['easy', 'Pitched too low'], ['right', 'About right'], ['hard', 'Pitched too high']];

// ---------- what this browser keeps ----------
const blank = () => ({ session: null, profile: null, records: [] });
let st = blank();
try { st = { ...blank(), ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { /* nothing saved, or saving is blocked */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch { flash('This browser is not saving your answers. Private browsing can cause this.'); } };
const seen = () => new Set(st.records.map((r) => R.recordKey(r.id, r.version)));

function flash(msg) { const el = document.getElementById('flash'); el.textContent = msg; el.hidden = false; clearTimeout(flash.t); flash.t = setTimeout(() => { el.hidden = true; }, 5000); }
const view = (html) => { app.innerHTML = html; const t = app.querySelector('h1'); if (t) { t.tabIndex = -1; t.focus({ preventScroll: true }); } window.scrollTo(0, 0); };
const go = (hash) => { if (location.hash === hash) render(); else location.hash = hash; };

// ---------- loading: the public feed, the field list, and the marked samples on a preview ----------
const cache = new Map();
const getJson = (url) => { if (!cache.has(url)) cache.set(url, fetch(url, { credentials: 'same-origin' }).then((r) => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); }).catch((e) => { cache.delete(url); throw e; })); return cache.get(url); };
const fields = () => getJson('/portal/fields.json');
const samples = () => (DEMO ? getJson('/portal/samples.json').then((x) => x.ways) : Promise.resolve([]));
async function ladderCards(id) {
  const [doc, ways] = await Promise.all([getJson(`/feed/v1/ladders/${encodeURIComponent(id)}.json`), samples()]);
  return [...R.canDoCards(doc.ladder, doc.rungs), ...ways.filter((w) => w.ladder === id).map((w) => R.wayCard(w, doc.ladder, doc.rungs))];
}
let cardsP = null, cardsFor = '';
// Every card in the reviewer's own fields, each with its version.
async function myCards() {
  const want = st.profile.fields.join();
  if (cardsFor !== want || !cardsP) {
    cardsFor = want;
    cardsP = (async () => {
      const list = (await fields()).filter((f) => st.profile.fields.includes(f.id));
      const byLadder = await Promise.all([...new Set(list.flatMap((f) => f.ladders))].map(ladderCards));
      return Promise.all(byLadder.flat().map(async (c) => ({ ...c, version: await R.versionOf(c) })));
    })().catch((e) => { cardsP = null; throw e; });
  }
  return cardsP;
}
const api = async (body) => {
  const r = await fetch('/api/portal/', { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...body, ...(DEMO ? { demo: { level: level() } } : { session: st.session }) }) });
  const j = await r.json(); // a page instead of JSON means the function is not there: treated as offline by callers
  if (r.status === 401 && !DEMO) { st.session = null; save(); } // signed out, but unsent answers stay
  if (!j.ok) throw Object.assign(new Error(j.error || 'Not sent.'), { results: j.results });
  return j;
};
const level = () => (R.LEVELS.includes(st.profile?.level) ? st.profile.level : 'contributor');

// ---------- sending ----------
const opened = Date.now();
let sending = null;
// Sends what is not sent yet, ladder by ladder. The browser's copy stays until the server has answered for it.
function sendAll() {
  sending ||= (async () => {
    let problem = '';
    const waiting = st.records.filter((r) => !r.sent);
    for (const ladder of new Set(waiting.map((r) => r.ladder))) {
      const all = waiting.filter((r) => r.ladder === ladder);
      for (let i = 0; i < all.length; i += 10) {
        const batch = all.slice(i, i + 10);
        try {
          const j = await api({ action: 'answers', elapsedSeconds: Math.round((Date.now() - opened) / 1000), answers: batch.map(({ kind, ladder: l, id, version, verdict, note, pitch, edit }) => ({ kind, ladder: l, id, version, verdict, note, pitch, edit: edit && { part: edit.part, after: edit.after } })) });
          j.results.forEach((x, k) => settle(batch[k], x));
        } catch (e) { (e.results || []).forEach((x, k) => settle(batch[k], x)); problem = e.message; }
      }
    }
    save();
    return problem;
  })().finally(() => { sending = null; });
  return sending;
}
function settle(rec, x) {
  if (x.ok) { rec.sent = true; rec.outcome = x.outcome; rec.reason = x.why; }
  else if (x.reason === 'changed') { st.records = st.records.filter((r) => r !== rec); cardsP = null; cache.clear(); flash('A card changed after you saw it, so it is back in your queue.'); }
}

// ---------- screens ----------
const OFFLINE = '<h1>The cards could not be loaded</h1><p>Check the connection, then try again. Your answers are saved in this browser.</p><p><button class="btn primary" type="button" data-act="retry">Try again</button></p>';
const DEMO_NOTE = '<p class="pnote"><b>Preview.</b> Nothing you do here is published, emailed or sent to GitHub.</p>';

function chrome(at) {
  nav.hidden = !st.profile?.fields?.length;
  nav.innerHTML = [['#/', 'Review', 'can-dos'], ['#/mine', 'My reviews', 'evidence'], ['#/fields', 'My fields', 'ladder-field'], ...(DEMO ? [['#/lead', 'Lead', 'mentor-check']] : [])]
    .map(([href, label, ic]) => `<a href="${href}"${at === href ? ' aria-current="page"' : ''}>${icon(ic)}<span>${label}</span></a>`).join('');
}

function welcome() {
  view(`<p class="eyebrow">Review portal</p><h1>Review your field, one card at a time</h1>
<p class="lede">Each card holds one can-do or one way to climb. Say whether it looks right. Most take about 30 seconds, and you can stop after any card.</p>
${DEMO ? `${DEMO_NOTE}<p><button class="btn primary wide" type="button" data-act="demo">Demo sign-in</button></p><p class="hint">This skips the email link that the finished portal uses.</p>`
    : '<p><a class="btn primary wide" href="#/about">Start</a></p><p class="hint">No account and no password. We email you a link.</p>'}`);
}

const RULES = `<ul class="plain"><li>I follow the <a href="/conduct/">Code of Conduct</a>.</li><li>What I write may be used under <a href="/license/">CC BY 4.0</a>.</li><li>I never include anything about a real child: no name, age, school or photo.</li></ul>`;
function about() {
  const p = st.profile || {};
  const text = (name, label, hint, extra = '') => `<label for="p-${name}">${label}</label><p class="hint" id="h-${name}">${hint}</p><input id="p-${name}" name="${name}" value="${h(p[name])}" aria-describedby="h-${name}" ${extra}>`;
  view(`<p class="eyebrow">Step 1 of 2</p><h1>About you</h1>${DEMO ? '<p class="pnote"><b>Preview.</b> Filled in with made-up details. Change them or continue. They stay in this browser.</p>' : ''}
<form class="pform" data-form="about">
${text('name', 'Your name', 'Shown with your reviews only if you agree below.', 'maxlength="120" required autocomplete="name"')}
${DEMO ? '' : text('email', 'Your email', 'We send one sign-in link. Never published.', 'type="email" maxlength="200" required autocomplete="email"')}
${text('expertise', 'Your experience in the field', 'Work, training, license or years teaching it. Shown with your reviews only if you agree to be credited below.', 'maxlength="1000"')}
${text('evidence', 'A public link that shows your work', 'A license lookup, a certification, a staff page or a portfolio. Kept private. It is how a Contributor becomes a verified Reviewer.', 'type="url" maxlength="500" placeholder="https://"')}
${text('interests', 'Interests to declare', 'For example, you sell a course or product a ladder names. Leave blank if none.', 'maxlength="500"')}
${DEMO ? `<fieldset><legend>Try the preview as</legend>
<label class="tick"><input type="radio" name="level" value="reviewer"${p.level !== 'contributor' ? ' checked' : ''}><span><b>Reviewer</b>, credential verified. "Looks right" is a sign-off.</span></label>
<label class="tick"><input type="radio" name="level" value="contributor"${p.level === 'contributor' ? ' checked' : ''}><span><b>Contributor</b>, not verified. "Looks right" is advice.</span></label></fieldset>` : ''}
<label class="tick"><input type="checkbox" name="credit"${p.credit ? ' checked' : ''}><span>Credit me by name for my reviews.</span></label>
<div class="rulesbox"><b>Three rules</b>${RULES}<label class="tick"><input type="checkbox" name="agree" required${p.agree ? ' checked' : ''}><span>I agree to all three.</span></label></div>
<p><button class="btn primary wide" type="submit">Continue</button></p></form>`);
}

async function fieldsView() {
  const list = await fields(), ways = await samples();
  const withSamples = new Set(ways.map((w) => w.ladder));
  const chosen = new Set(st.profile.fields || []);
  const sorted = [...list].sort((a, b) => chosen.has(b.id) - chosen.has(a.id) || withSamples.has(b.id) - withSamples.has(a.id) || a.name.localeCompare(b.name));
  view(`<p class="eyebrow">${st.profile.fields?.length ? 'My fields' : 'Step 2 of 2'}</p><h1>Choose one to three fields</h1><p>You see cards only from the fields you choose.</p>
${DEMO ? '<p class="hint">The first four fields also carry sample ways to climb, so you can see both kinds of card.</p>' : ''}
<form class="pform" data-form="fields"><label for="q">Find a field</label><input id="q" type="search" data-act="filter" autocomplete="off">
<fieldset class="picks"><legend class="vh">Fields</legend>${sorted.map((f) => `<label class="tick pick" data-name="${h(`${f.name} ${f.family}`.toLowerCase())}"><input type="checkbox" name="field" value="${h(f.id)}"${chosen.has(f.id) ? ' checked' : ''}><span><b>${h(f.name)}</b><small>${h(f.family)}${withSamples.has(f.id) ? ' · with sample ways to climb' : ''}</small></span></label>`).join('')}</fieldset>
<p class="stickygo"><button class="btn primary wide" type="submit">Start reviewing</button></p></form>`);
  limitPicks();
}
function limitPicks() { const b = [...app.querySelectorAll('[name=field]')]; const n = b.filter((x) => x.checked).length; for (const x of b) x.disabled = !x.checked && n >= R.MAX_FIELDS; }

// ---------- the card ----------
const list = (items) => `<ul class="plain">${items.map((x) => `<li>${x}</li>`).join('')}</ul>`;
const link = (url, text) => (/^https:\/\//.test(url || '') ? `<a href="${h(url)}" target="_blank" rel="noopener noreferrer">${h(text)}</a>` : h(text));
function safetyBlock(card) {
  if (card.kind === 'can-do') return card.safety.map((s) => `<div class="psafe"><b>${s.tier === 'note' ? 'Safety note' : 'Safety Gate'}</b><p>${h(s.why.replace(/^Safety Gate[.:]?\s*/, ''))}</p></div>`).join('');
  const s = card.safety || {}, hz = R.hazardOf(card);
  if (hz === 'none' && !card.safety_review) return '<p class="hint">No hazard named.</p>';
  const rows = [
    ['Youngest age', Number.isFinite(s.min_age) ? h(s.min_age) : ''], ['Adult', h(ADULT[s.adult] || s.adult)],
    ['First', s.prerequisites?.length ? list(s.prerequisites.map((p) => `${h(p.what)} (${link(p.url, p.standard)})`)) : ''],
    ['Gear', s.gear?.length ? list(s.gear.map((g) => `${h(g.item)}: ${h(g.fit)}`)) : ''], ['Conditions', h(s.conditions?.ok)],
    ['Stop if', s.conditions?.stop_if?.length ? list(s.conditions.stop_if.map(h)) : ''],
    ['Emergency', s.emergency ? [s.emergency.call, s.emergency.carry, s.emergency.nearest_help].filter(Boolean).map(h).join('. ') : ''], ['The law', h(s.legal)],
    ['Sources', s.sources?.length ? list(s.sources.map((x) => `${link(x.url, x.name)}, read ${h(x.read)}`)) : ''],
  ].filter(([, v]) => v);
  const gaps = R.missingSafety(card);
  return `<div class="psafe"><b>Safety: ${HAZARD[hz] || HAZARD.unknown}</b><dl>${rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>${gaps.length ? `<p><b>Missing:</b> ${h(gaps.join(', '))}. It cannot be signed off until this is filled in.</p>` : ''}</div>`;
}
function cardHtml(card) {
  const head = `<p class="pmeta">${h(card.ladder_name)} · ${h(card.rung_label)}</p>`;
  const body = card.kind === 'can-do'
    ? `<p class="chips2"><span class="kchip">${h((FACET[card.facet] || [card.facet])[0])}: ${h((FACET[card.facet] || ['', ''])[1])}</span></p><h1>${h(card.text)}</h1><h2>How a mentor checks it</h2><p>${h(card.mentor_check) || 'Not written yet.'}</p>`
    : `<p class="chips2">${card.sample ? '<span class="kchip draft">Sample, not real</span>' : ''}<span class="kchip">Way to climb: ${h(card.type)}</span></p><h1>${h(card.name)}</h1><p>${h(card.what)}</p><h2>Steps</h2><ol>${card.steps.map((x) => `<li>${h(x)}</li>`).join('')}</ol>${card.builds.length ? `<h2>Builds</h2>${list(card.builds.map(h))}` : ''}`;
  const who = R.needsVerified(card) && level() === 'contributor' ? '<p class="hint">Only a verified Reviewer can approve this card. Your answer is kept as advice.</p>' : '';
  return `<article class="revcard">${head}${body}${safetyBlock(card)}${who}</article>`;
}
let current = null;
async function queue() {
  const cards = await myCards(), done = seen(), q = R.queueOf(cards, done);
  const fs = (await fields()).filter((f) => st.profile.fields.includes(f.id));
  const progress = fs.map((f) => { const own = cards.filter((c) => f.ladders.includes(c.ladder)), n = own.filter((c) => done.has(R.recordKey(c.id, c.version))).length; return `<div class="pprog"><span id="g-${h(f.id)}">${h(f.name)}: ${n} of ${own.length}</span><progress max="${own.length || 1}" value="${n}" aria-labelledby="g-${h(f.id)}"></progress></div>`; }).join('');
  current = q[0] || null;
  if (!current) return view(`${progress}<h1>You have reviewed every card in your fields</h1><p>Thank you. <a href="#/mine">See your reviews</a> or <a href="#/fields">choose another field</a>.</p>`);
  view(`${progress}${cardHtml(current)}
<div class="pacts"><button class="btn primary" type="button" data-act="right">Looks right</button><button class="btn secondary" type="button" data-act="change">Needs a change</button><button class="btn secondary" type="button" data-act="not-mine">Not my area</button></div>`);
}

// ---------- Needs a change ----------
let draft = null;
const radios = (name, options, value) => options.map(([v, label]) => `<label class="tick seg"><input type="radio" name="${name}" value="${v}"${v === value ? ' checked' : ''}><span>${label}</span></label>`).join('');
function changeView() {
  if (!current) return go('#/');
  draft ||= { verdict: 'change', pitch: '', note: '', edit: null, why: '' };
  view(`<p class="pmeta">${h(current.ladder_name)} · ${h(current.rung_label)}</p><h1>What needs to change?</h1><blockquote>${h(current.text || current.name)}</blockquote>
<form class="pform" data-form="change"><fieldset><legend>Your advice</legend>${radios('verdict', [['change', 'Change it'], ['remove', 'Remove it']], draft.verdict)}</fieldset>
<fieldset><legend>For this rung, it is</legend>${radios('pitch', PITCH, draft.pitch)}</fieldset>
<label for="note">Say it in one sentence</label><p class="hint" id="h-note">Type it, or tap the microphone on your keyboard and speak. Leave out anything about a real child.</p>
<textarea id="note" name="note" rows="3" maxlength="${R.MAX_NOTE}" aria-describedby="h-note" required>${h(draft.note)}</textarea>
<p class="pacts2"><button class="btn primary" type="submit">Continue</button><a class="btn secondary" href="#/">Back to the card</a></p></form>`);
}
function diffHtml(e) { return `<div class="pdiff"><h2>${h(e.label)}</h2><p><b>Before</b></p><p class="was">${h(e.before)}</p>`; }
const WHY = {
  off: 'No AI is connected on this deployment, so your sentence will be filed exactly as you wrote it.',
  unclear: 'The AI could not turn that into new wording for one part of the card. Your sentence will be filed exactly as you wrote it.',
  failed: 'The AI did not answer. Your sentence will be filed exactly as you wrote it.',
};
function confirmView() {
  if (!current || !draft) return go('#/');
  const parts = R.partsOf(current), e = draft.edit;
  view(`<p class="pmeta">${h(current.ladder_name)} · ${h(current.rung_label)}</p><h1>${e ? 'Is this what you meant?' : 'Ready to file'}</h1>
<p>Your sentence:</p><blockquote>${h(draft.note)}</blockquote>
${e || draft.verdict === 'remove' ? '' : `<p class="pnote">${WHY[draft.why] || WHY.failed}</p>`}
<form class="pform" data-form="confirm">
${e ? `${diffHtml(e)}<label for="after">After</label><p class="hint" id="h-after">Written by AI from your sentence. Fix anything it got wrong.</p><textarea id="after" name="after" rows="4" maxlength="${R.MAX_EDIT}" aria-describedby="h-after">${h(e.after)}</textarea></div>
${e.touches_safety ? '<p class="hint">This changes a safety line. Removing or weakening a Safety Gate needs the steering group.</p>' : ''}`
    : draft.verdict === 'remove' ? '' : `<details class="own"><summary>Write the new wording yourself (optional)</summary><fieldset><legend>Which part?</legend>${radios('part', parts.map((p) => [p.part, h(p.label)]), '')}</fieldset><div id="own-edit"></div></details>`}
<p class="perr" id="err" role="alert"></p>
<p class="pacts2"><button class="btn primary" type="submit">File it</button>${e ? '<button class="btn secondary" type="button" data-act="no-edit">File only my sentence</button>' : ''}<a class="btn secondary" href="#/change">Back</a></p></form>`);
}

// ---------- recording an answer ----------
async function answer(verdict, extra = {}) {
  const c = current; if (!c) return;
  const o = R.outcomeOf(c, level(), verdict);
  st.records.push({ id: c.id, kind: c.kind, ladder: c.ladder, ladder_name: c.ladder_name, rung_label: c.rung_label, title: c.text || c.name, sample: c.sample || undefined, version: c.version, verdict, ...o, level: level(), note: '', pitch: null, edit: null, at: new Date().toISOString(), sent: false, ...extra });
  current = null; draft = null; save();
  if (DEMO) sendAll();
  go('#/');
}

// ---------- my reviews ----------
const OUTCOME = {
  'sign-off': 'Signed off', change: 'Change filed', skipped: 'Skipped',
  advice: { 'needs-verified': 'Kept as advice: only a verified Reviewer can approve it', contributor: 'Kept as advice', 'safety-incomplete': 'Kept as advice: its safety lines are not complete' },
};
const outcomeText = (r) => (r.outcome === 'advice' ? OUTCOME.advice[r.reason] || OUTCOME.advice.contributor : OUTCOME[r.outcome]);
function mine() {
  const rs = [...st.records].reverse(), unsent = rs.filter((r) => !r.sent).length;
  view(`<h1>My reviews</h1><p>${plural(rs.length, 'answer')}. ${plural(rs.filter((r) => r.outcome === 'sign-off').length, 'sign-off')}, ${plural(rs.filter((r) => r.outcome === 'change').length, 'change')}.</p>
${unsent ? `<p class="pnote">${plural(unsent, 'answer is', 'answers are')} saved in this browser and not sent yet. <button class="btn primary sm" type="button" data-act="send">Send now</button></p>` : ''}
${rs.length ? `<ul class="plist">${rs.map((r) => `<li class="revcard"><p class="pmeta">${h(r.ladder_name)} · ${h(r.rung_label)}${r.sample ? ' · Sample' : ''}</p><p><b>${h(r.title)}</b></p>
<p>${VERDICT[r.verdict]}. ${h(outcomeText(r))}.</p>${r.note ? `<blockquote>${h(r.note)}</blockquote>` : ''}${r.edit ? `<p><b>${h(r.edit.label)}, before:</b> ${h(r.edit.before)}</p><p><b>After:</b> ${h(r.edit.after)}</p>` : ''}
<p class="hint">Card status for you: ${R.statusOf(r.version, [r])} · version ${h(R.shortVersion(r.version))} · ${h(new Date(r.at).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' }))} · ${r.sent ? (DEMO ? 'in the demo store' : 'sent') : 'saved in this browser'}</p>
${!r.sent || DEMO ? `<p><button class="btn secondary sm" type="button" data-act="undo" data-key="${h(R.recordKey(r.id, r.version))}">Review it again<span class="vh">: ${h(r.title)}</span></button></p>` : ''}</li>`).join('')}</ul>` : '<p>Nothing yet. <a href="#/">Review your first card</a>.</p>'}
<h2>On this phone</h2><p class="hint">Your answers are kept in this browser. Clearing them here does not withdraw anything already sent.</p><p><button class="btn secondary sm" type="button" data-act="reset">Sign out and clear this browser</button></p>`);
}

// ---------- the Lead Maintainer's list: read-only, preview only ----------
const WAITING = [
  { name: 'Sample: R. Alvarez', field: 'Welding', evidence: 'Certified Welding Inspector, public directory entry', interests: 'None', days: 1 },
  { name: 'Sample: K. Osei', field: 'Alpine Skiing', evidence: 'Level 3 instructor, public member lookup', interests: 'Works for a ski school a ladder names', days: 3 },
  { name: 'Sample: M. Lindqvist', field: 'Baking and Pastry', evidence: 'No link given', interests: 'Sells an online course', days: 6 },
];
async function lead() {
  const cards = await myCards(), fs = (await fields()).filter((f) => st.profile.fields.includes(f.id));
  const signed = new Set(st.records.filter((r) => r.outcome === 'sign-off').map((r) => R.recordKey(r.id, r.version)));
  const open = R.queueOf(cards.filter((c) => c.kind === 'way' && R.needsVerified(c)), signed);
  const ready = cards.filter((c) => c.kind === 'way' && signed.has(R.recordKey(c.id, c.version)));
  view(`<p class="eyebrow">Lead Maintainer</p><h1>Waiting for you</h1><p class="pnote"><b>Preview, read-only.</b> The people below are made up. Approve and decline are not built yet. The counts come from your own answers in this browser.</p>
<h2>Reviewers to verify</h2><ul class="plist">${WAITING.map((w) => `<li class="revcard"><p><b>${h(w.name)}</b></p><dl><dt>Field</dt><dd>${h(w.field)}</dd><dt>Evidence</dt><dd>${h(w.evidence)}</dd><dt>Interests declared</dt><dd>${h(w.interests)}</dd><dt>Waiting</dt><dd>${plural(w.days, 'day')}</dd></dl></li>`).join('')}</ul>
<h2>Your fields so far</h2><ul class="plain">${fs.map((f) => { const n = st.records.filter((r) => f.ladders.includes(r.ladder)); return `<li>${h(f.name)}: ${plural(n.filter((r) => r.outcome === 'sign-off').length, 'sign-off')}, ${plural(n.filter((r) => r.outcome === 'change').length, 'change')}, ${n.filter((r) => r.outcome === 'advice').length} advice</li>`; }).join('')}</ul>
<h2>Safety-flagged, waiting for a Reviewer (${open.length})</h2>${open.length ? list(open.map((c) => `${h(c.name)} (${h(c.ladder_name)}, ${(HAZARD[R.hazardOf(c)] || HAZARD.unknown).toLowerCase()})`)) : '<p>None in your fields.</p>'}
<h2>Signed off, waiting for you to ratify (${ready.length})</h2>${ready.length ? list(ready.map((c) => `${h(c.name)} (version ${h(R.shortVersion(c.version))})`)) : '<p>None yet. Sign off a sample way to climb to see it here.</p>'}`);
}

function joinView(token) {
  view(`<h1>Open the review portal</h1><form class="pform" data-form="join" data-token="${h(token)}"><label class="tick"><input type="checkbox" name="adult" required><span>I asked for this link, and I am 18 or older.</span></label><p class="perr" id="err" role="alert"></p><p><button class="btn primary wide" type="submit">Open</button></p></form>`);
}

// ---------- router ----------
async function render() {
  const hash = location.hash || '#/';
  if (!DEMO && hash.startsWith('#join=')) { history.replaceState(null, '', location.pathname); nav.hidden = true; return joinView(hash.slice(6)); }
  const at = hash.split('?')[0];
  chrome(at === '#/change' || at === '#/confirm' ? '#/' : at);
  try {
    if (at === '#/about' && (st.profile || !DEMO)) return about();
    if (!st.profile || (!DEMO && !st.session)) return welcome();
    if (!st.profile.agree) return about();
    if (at === '#/fields' || !st.profile.fields?.length) return await fieldsView();
    if (at === '#/change') return changeView();
    if (at === '#/confirm') return confirmView();
    if (at === '#/mine') return mine();
    if (at === '#/lead' && DEMO) return await lead();
    return await queue();
  } catch (e) { console.error(e); view(OFFLINE); }
}

// ---------- events ----------
app.addEventListener('click', async (ev) => {
  const t = ev.target.closest('[data-act]'); if (!t) return;
  const act = t.dataset.act;
  if (act === 'demo') { st.profile = { name: 'Demo Reviewer', expertise: 'Twenty years working and teaching in the field', evidence: 'https://example.org/public-record', interests: '', credit: true, level: 'reviewer', agree: false, fields: [] }; save(); return go('#/about'); }
  if (act === 'retry') { cardsP = null; return render(); }
  if (act === 'right' || act === 'not-mine') return answer(act);
  if (act === 'change') { draft = null; return go('#/change'); }
  if (act === 'no-edit') return answer(draft.verdict, { note: draft.note, pitch: draft.pitch || null });
  if (act === 'undo') { st.records = st.records.filter((r) => R.recordKey(r.id, r.version) !== t.dataset.key); save(); flash('It is back in your queue.'); return mine(); }
  if (act === 'send') { t.disabled = true; const problem = await sendAll(); flash(problem ? 'Not sent. Your answers are still saved here.' : 'Sent.'); return mine(); }
  if (act === 'reset') { st = blank(); cardsP = null; try { localStorage.removeItem(KEY); } catch { /* nothing to clear */ } return go('#/'); }
});
app.addEventListener('input', (ev) => {
  if (ev.target.dataset.act === 'filter') { const q = ev.target.value.trim().toLowerCase(); for (const l of app.querySelectorAll('.pick')) l.hidden = Boolean(q) && !l.dataset.name.includes(q); }
  if (ev.target.name === 'verdict' && ev.target.form.dataset.form === 'change') ev.target.form.note.required = ev.target.value !== 'remove';
});
app.addEventListener('change', (ev) => {
  if (ev.target.name === 'field') limitPicks();
  if (ev.target.name === 'part') {
    const p = R.partsOf(current).find((x) => x.part === ev.target.value);
    document.getElementById('own-edit').innerHTML = `${diffHtml({ label: p.label, before: p.value })}<label for="after">After</label><textarea id="after" name="after" rows="4" maxlength="${R.MAX_EDIT}">${h(p.value)}</textarea></div>`;
  }
});
app.addEventListener('submit', async (ev) => {
  ev.preventDefault();
  const f = ev.target, d = new FormData(f), v = (k) => String(d.get(k) || '').trim();
  const err = (m) => { const e = document.getElementById('err'); if (e) e.textContent = m; };
  const button = f.querySelector('[type=submit]');
  if (f.dataset.form === 'about') {
    st.profile = { ...st.profile, name: v('name'), expertise: v('expertise'), evidence: v('evidence'), interests: v('interests'), credit: d.has('credit'), agree: d.has('agree'), level: DEMO ? v('level') : 'contributor', fields: st.profile?.fields || [], ...(DEMO ? {} : { email: v('email') }) };
    save(); return go('#/fields');
  }
  if (f.dataset.form === 'fields') {
    const picked = d.getAll('field').slice(0, R.MAX_FIELDS);
    if (!picked.length) return flash('Choose at least one field.');
    st.profile.fields = picked; save();
    if (DEMO || st.session) return go('#/');
    button.disabled = true;
    const { email, ...profile } = st.profile;
    try { await api({ action: 'join', email, profile }); return view('<h1>Check your email</h1><p>A sign-in link is on its way. It works for seven days.</p>'); } catch (e) { button.disabled = false; return flash(e.message); }
  }
  if (f.dataset.form === 'join') { try { const j = await api({ action: 'open', token: f.dataset.token, adult: d.has('adult') }); st.session = j.session; st.profile = { ...st.profile, ...j.profile, agree: true }; save(); return go('#/'); } catch (e) { return err(e.message); } }
  if (f.dataset.form === 'change') {
    draft = { verdict: v('verdict') || 'change', pitch: v('pitch'), note: v('note'), edit: null, why: '' };
    if (draft.verdict !== 'remove') {
      button.disabled = true; button.textContent = 'Reading your sentence';
      try { const j = await api({ action: 'suggest', kind: current.kind, ladder: current.ladder, id: current.id, note: draft.note }); draft.edit = j.edit; draft.why = j.why || ''; } catch { draft.why = 'failed'; }
    }
    return go('#/confirm');
  }
  if (f.dataset.form === 'confirm') {
    let edit = null;
    const part = draft.edit?.part || v('part');
    if (part) { const r = R.checkEdit(current, { part, after: v('after') }); if (r.error) return err(r.error); edit = r.edit; }
    return answer(draft.verdict, { note: draft.note, pitch: draft.pitch || null, edit });
  }
});
addEventListener('hashchange', render);
render();
