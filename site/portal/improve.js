// IMPROVE: a mentor reviews the can-dos, ways to climb, credentials and routines of their own field, one card at a time,
// and suggests changes. Every answer is saved in this browser first, then sent. On a preview (DEMO) answers go to a demo
// store in the deployment and never to GitHub. The rules are in ./rules.js, shared with the server. Apache-2.0.
import * as R from './rules.js';
import { codeView, signedIn } from './account.js';
import { DEMO, st, save, app, h, icon, plural, view, go, swap, mark, rewind, fail, flash, api, reload, fields, samples, wayCounts, ladderDoc, ladderCards, rungOptions, select, radios, safetyBlock, cardBody, KIND, levelOf, nameOf, maintainersFor, forget, day } from './core.js';

export const ME = DEMO ? 'dana' : 'me';
const seen = () => new Set(st.records.map((r) => R.recordKey(r.id, r.version)));
// On a preview the level is the made-up person's; live, the server decides and the page shows the lowest until it answers.
const level = (ladder) => (DEMO ? levelOf(ME, ladder) : 'contributor');
export const uid = () => crypto.randomUUID().slice(0, 8);

let cardsP = null, cardsFor = '';
export const refresh = () => { cardsP = null; };
// Every card in the reviewer's own fields, each with its version.
export async function myCards() {
  const want = st.profile.fields.join();
  if (cardsFor !== want || !cardsP) {
    cardsFor = want;
    cardsP = (async () => {
      const own = (await fields()).filter((f) => st.profile.fields.includes(f.id));
      return (await Promise.all([...new Set(own.flatMap((f) => f.ladders))].map(ladderCards))).flat();
    })().catch((e) => { cardsP = null; throw e; });
  }
  return cardsP;
}

// ---------- sending ----------
const opened = Date.now();
let sending = null;
// Sends what is not sent yet, ladder by ladder. The browser's copy stays until the server has answered for it.
export function sendAll() {
  sending ||= (async () => {
    let problem = '';
    const waiting = st.records.filter((r) => !r.sent);
    for (const ladder of new Set(waiting.map((r) => r.ladder))) {
      const all = waiting.filter((r) => r.ladder === ladder);
      for (let i = 0; i < all.length; i += 10) {
        const batch = all.slice(i, i + 10);
        try {
          const j = await api({ action: 'answers', elapsedSeconds: Math.round((Date.now() - opened) / 1000), answers: batch.map(({ kind, ladder: l, id, version, verdict, note, pitch, edit, to_rung }) => ({ kind, ladder: l, id, version, verdict, note, pitch, to_rung, edit: edit && { part: edit.part, after: edit.after } })) }, level(ladder));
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
  else if (x.reason === 'changed') { st.records = st.records.filter((r) => r !== rec); st.proposals = st.proposals.filter((p) => p.pid !== rec.pid); refresh(); reload(); flash('A card changed after you saw it, so it is back in your queue.'); }
}

// ---------- joining (live), and my fields ----------
const RULES = `<ul class="plain"><li>I follow the <a href="/conduct/">Code of Conduct</a>.</li><li>What I write may be used under <a href="/license/">CC BY 4.0</a>.</li><li>I never include anything about a real child: no name, age, school or photo.</li></ul>`;
export function about() {
  const p = st.profile || {};
  const text = (name, label, hint, extra = '') => `<label for="p-${name}">${label}</label><p class="hint" id="h-${name}">${hint}</p><input id="p-${name}" name="${name}" value="${h(p[name])}" aria-describedby="h-${name}" ${extra}>`;
  view(`<p class="eyebrow">Improve</p><h1>About you</h1>${DEMO ? '<p class="pnote"><b>Preview.</b> Filled in with made-up details. They stay in this browser.</p>' : ''}
<form class="pform" data-form="about">
${text('name', 'Your name', 'Shown with your suggestions only if you agree below.', 'maxlength="120" required autocomplete="name"')}
${DEMO ? '' : text('email', 'Your email', 'We send a code and a sign-in link. Never published.', 'type="email" maxlength="200" required autocomplete="email"')}
${text('expertise', 'Your experience in the field', 'Work, training, license or years teaching it.', 'maxlength="1000"')}
${text('evidence', 'A public link that shows your work', 'A license lookup, a certification, a staff page or a portfolio. Kept private. A person looks at it before you are marked as verified.', 'type="url" maxlength="500" placeholder="https://"')}
${text('interests', 'Interests to declare', 'For example, you sell a course or product a ladder names. Leave blank if none.', 'maxlength="500"')}
<label class="tick"><input type="checkbox" name="credit"${p.credit ? ' checked' : ''}><span>Credit me by name for my suggestions.</span></label>
<div class="rulesbox"><b>Three rules</b>${RULES}<label class="tick"><input type="checkbox" name="agree" required${p.agree ? ' checked' : ''}><span>I agree to all three.</span></label></div>
<p><button class="btn primary wide" type="submit">Continue</button></p></form>`);
}
export async function fieldsView() {
  const all = await fields(), counts = await wayCounts(), ways = (f) => f.ladders.reduce((n, l) => n + (counts[l] || 0), 0), withSamples = new Set((await samples()).map((w) => w.ladder)), chosen = new Set(st.profile.fields || []);
  const sorted = [...all].sort((a, b) => chosen.has(b.id) - chosen.has(a.id) || withSamples.has(b.id) - withSamples.has(a.id) || a.name.localeCompare(b.name));
  view(`<p class="eyebrow">Improve</p><h1>Choose one to three fields</h1><p>You see cards only from the fields you choose.</p>
${DEMO ? '<p class="hint">The first four fields also carry sample routines.</p>' : ''}
<form class="pform" data-form="fields"><label for="q">Find a field</label><input id="q" type="search" data-act="filter" autocomplete="off">
<fieldset class="picks"><legend class="vh">Fields</legend>${sorted.map((f) => `<label class="tick pick" data-name="${h(`${f.name} ${f.family}`.toLowerCase())}"><input type="checkbox" name="field" value="${h(f.id)}"${chosen.has(f.id) ? ' checked' : ''}><span><b>${h(f.name)}</b><small>${h(f.family)}${ways(f) ? ` · ${plural(ways(f), 'draft way to climb', 'draft ways to climb')}` : ''}${withSamples.has(f.id) ? ' · sample routines' : ''}</small></span></label>`).join('')}</fieldset>
<p class="stickygo"><button class="btn primary wide" type="submit">Start</button></p></form>`);
  limitPicks();
}
function limitPicks() { const b = [...app.querySelectorAll('[name=field]')]; const n = b.filter((x) => x.checked).length; for (const x of b) x.disabled = !x.checked && n >= R.MAX_FIELDS; }

// ---------- the card ----------
let current = null, kind = '', draft = null;
const KINDS = [['', 'All'], ['can-do', 'Can-dos'], ['way', 'Ways to climb'], ['credential', 'Credentials'], ['routine', 'Routines']];
export async function progress() {
  const cards = await myCards(), done = seen();
  return { done: cards.filter((c) => done.has(R.recordKey(c.id, c.version))).length, all: cards.length };
}
export async function queue() {
  mark('improve');
  const cards = await myCards(), done = seen(), q = R.queueOf(cards.filter((c) => !kind || c.kind === kind), done);
  // What a mentor flagged while checking comes first.
  const flagged = new Set(st.signals.filter((s) => s.say !== 'clear' && !s.used).map((s) => s.id));
  current = (current && q.find((c) => c.id === current.id && c.version === current.version)) || q.find((c) => flagged.has(c.id)) || q[0] || null;
  const own = cards.filter((c) => !kind || c.kind === kind), n = own.length - q.length;
  const top = `<nav class="kinds" aria-label="Kind of card">${KINDS.map(([k, label]) => `<button type="button" data-act="kind" data-kind="${k}" aria-pressed="${k === kind}">${label}</button>`).join('')}</nav>
<div class="pprog"><span id="g-improve">${n} of ${own.length} reviewed</span><progress max="${own.length || 1}" value="${n}" aria-labelledby="g-improve"></progress></div>`;
  const missing = `<p class="missing"><a href="#/improve/add">${icon('contribute')}Something is missing. Add it</a></p>`;
  if (!current) return view(`${top}<h1>${own.length ? 'You have reviewed every card here' : 'Nothing of this kind in your fields yet'}</h1><p>${own.length ? 'Thank you.' : kind === 'way' ? 'Nothing is listed on a rung with a Safety Gate or a parent note until a qualified person has reviewed it.' : ''} <a href="#/fields">Choose another field</a>.</p>${missing}`);
  const advice = !current.published && R.needsVerified(current) && level(current.ladder) === 'contributor' ? '<p class="hint">Only a verified Reviewer or the Ladder Maintainer can approve this card. Your answer is kept as advice.</p>' : '';
  // A credential's link and a safety block are read before anyone answers, so the buttons come after them.
  view(`${top}<article class="revcard"><p class="pmeta">${h(current.ladder_name)} · ${h(current.rung_label)}</p>${cardBody(current)}${safetyBlock(current)}${advice}</article>
<div class="pacts ${current.kind === 'credential' || R.needsVerified(current) || current.safety?.length ? 'still' : ''}"><button class="btn primary" type="button" data-act="right">Looks right</button><button class="btn secondary" type="button" data-act="change">Needs a change</button><button class="btn plainbtn" type="button" data-act="not-mine">Not my area</button></div>${missing}`);
}
const title = (c) => c.text || c.name;

// ---------- Needs a change ----------
const FIXES = (c) => [['change', 'Change the wording', c.kind === 'credential' ? 'The name, the issuer or the note' : ''], ...(c.kind === 'credential' ? [['link', 'Fix the link', 'It is broken or opens the wrong page']] : []), ['move', 'Move it to another rung', 'It is too easy or too hard for this one'], ['remove', 'Remove it', c.kind === 'credential' ? 'It is the wrong credential for this field' : 'It does not belong on this ladder']];
const NO_GATED = '<p class="hint">Rungs with a Safety Gate or a parent note are left out. Nothing is listed there before a review.</p>';
export async function changeView() {
  if (!current) return swap('#/improve');
  draft ||= { fix: '', pitch: '', to_rung: '', note: '', edit: null, why: '' };
  const doc = await ladderDoc(current.ladder);
  view(`<p class="pmeta">${h(current.ladder_name)} · ${h(current.rung_label)}</p><h1>What should change?</h1><blockquote>${h(title(current))}</blockquote>
<form class="pform" data-form="change"><fieldset class="big"><legend class="vh">What should change</legend>${radios('fix', FIXES(current), draft.fix, 'opt')}</fieldset>
<div id="to-rung"${draft.fix === 'move' ? '' : ' hidden'}><label for="tr">Which rung?</label>${select('tr', 'to_rung', rungOptions(doc, current.kind).filter(([v]) => v !== current.rung), draft.to_rung, 'Choose a rung')}${current.kind === 'way' ? NO_GATED : ''}</div>
<label for="note">Why? One sentence is enough</label><p class="hint" id="h-note">Type it, or tap the microphone on your keyboard and speak. Leave out anything about a real child.</p>
<textarea id="note" name="note" rows="3" maxlength="${R.MAX_NOTE}" aria-describedby="h-note" required>${h(draft.note)}</textarea>
<p class="perr" id="err" role="alert"></p><p class="pacts2"><button class="btn primary wide" type="submit">Continue</button><a class="btn secondary wide" href="#/improve">Back to the card</a></p></form>`);
}
const partsFor = () => R.partsOf(current).filter((p) => (draft.fix === 'link' ? p.part === 'url' : draft.fix === 'change' && current.kind === 'credential' ? p.part !== 'url' : true));
const WHY = { off: '', unclear: 'The AI could not turn your sentence into new wording, so write it below if you can.', failed: 'The AI did not answer, so write the new wording below if you can.' };
export function confirmView() {
  if (!current || !draft?.note) return swap('#/improve');
  const parts = partsFor(), e = draft.edit, p = parts.find((x) => x.part === (e?.part || draft.part)) || parts[0];
  view(`<p class="pmeta">${h(current.ladder_name)} · ${h(current.rung_label)}</p><h1>${e ? 'Is this what you meant?' : draft.fix === 'link' ? 'What is the right link?' : 'What should it say?'}</h1>
${WHY[draft.why] ? `<p class="hint">${WHY[draft.why]}</p>` : ''}
<form class="pform" data-form="confirm">
${e || parts.length === 1 ? `<input type="hidden" name="part" value="${h(p.part)}">` : `<label for="pt">Which part?</label>${select('pt', 'part', parts.map((x) => [x.part, x.label]), p.part)}`}
<p class="lab">Now</p><p class="was" id="was">${h(p.value) || 'Nothing yet'}</p>
<label for="after">New wording</label>${e ? '<p class="hint" id="h-after">Written by AI from your sentence. Fix anything it got wrong.</p>' : ''}<textarea id="after" name="after" rows="4" maxlength="${R.MAX_EDIT}"${e ? ' aria-describedby="h-after"' : ''}>${h(e?.after ?? p.value)}</textarea>
<p class="hint" id="gate-hint"${p.safety ? '' : ' hidden'}>This changes a safety line, so the Lead Maintainer also looks at it.</p>
<p class="perr" id="err" role="alert"></p>
<p class="pacts2"><button class="btn primary wide" type="submit">Send the suggestion</button><button class="btn secondary wide" type="button" data-act="no-edit">Send only my reason</button><a class="btn plainbtn wide" href="#/improve/change">Back</a></p></form>`);
}

// ---------- a missing item ----------
let missing = null;
export async function addView() {
  const own = (await fields()).filter((f) => st.profile.fields.includes(f.id)), names = new Map((await myCards()).map((c) => [c.ladder, c.ladder_name]));
  missing ||= { kind: kind || 'can-do', ladder: current?.ladder || own[0].id, rung: current?.rung || '' };
  const m = missing, doc = await ladderDoc(m.ladder), val = (k) => h(m[k]);
  const input = (k, label, extra = '') => `<label for="a-${k}">${label}</label><input id="a-${k}" name="${k}" value="${val(k)}" ${extra}>`, area = (k, label, hint = '') => `<label for="a-${k}">${label}</label>${hint ? `<p class="hint" id="h-${k}">${hint}</p>` : ''}<textarea id="a-${k}" name="${k}" rows="3" required${hint ? ` aria-describedby="h-${k}"` : ''}>${val(k)}</textarea>`;
  const body = { 'can-do': `<fieldset><legend>It is about</legend>${radios('facet', [['head', 'Head: what they know'], ['hands', 'Hands: what they can do'], ['heart', 'Heart: how they carry it']], m.facet || '')}</fieldset>${area('text', 'The can-do', 'Start with "Can". Say something a mentor can see.')}${area('mentor_check', 'How a mentor checks it')}`,
    credential: `${input('name', 'The credential', 'required maxlength="200"')}${input('issuer', 'Who issues it', 'required maxlength="200"')}${input('url', "The issuer's page", 'type="url" required placeholder="https://"')}`,
    way: `${input('name', 'A short name', 'required maxlength="200"')}${area('what', 'What the learner does')}<label for="a-time">How long it takes</label>${select('a-time', 'time', R.WAY_TIMES.map((t) => [t, t.replace(/^./, (c) => c.toUpperCase())]), m.time, 'Choose')}${area('steps', 'The steps', 'One on each line. Leave out places, dates, products and prices.')}`, routine: `${input('name', 'A short name', 'required maxlength="200"')}${area('what', 'What the learner does each time')}${input('often', 'How often', 'required maxlength="200" placeholder="For example, before every ride"')}` }[m.kind];
  view(`<p class="eyebrow">Improve</p><h1>Add what is missing</h1><form class="pform" data-form="add">
<label for="a-kind">What is missing?</label>${select('a-kind', 'kind', Object.entries(KIND), m.kind)}
${names.size > 1 ? `<label for="a-ladder">On which ladder?</label>${select('a-ladder', 'ladder', [...names], m.ladder)}` : `<input type="hidden" name="ladder" value="${h(m.ladder)}">`}
<label for="a-rung">At which rung?</label>${select('a-rung', 'rung', rungOptions(doc, m.kind), m.rung, 'Choose a rung')}${m.kind === 'way' ? NO_GATED : ''}${body}
<fieldset><legend>Could a learner be badly hurt doing it?</legend>${radios('risk', [['no', 'No'], ['yes', 'Yes'], ['unsure', 'I am not sure']], m.risk || '', 'seg')}</fieldset>
${area('note', 'Why is it needed? One sentence is enough')}
<p class="perr" id="err" role="alert"></p><p class="pacts2"><button class="btn primary wide" type="submit">Send the suggestion</button><a class="btn secondary wide" href="#/improve">Cancel</a></p></form>`);
}

// ---------- recording an answer ----------
const facts = (c) => ({ kind: c.kind, id: c.id, ladder: c.ladder, ladder_name: c.ladder_name, rung: c.rung, rung_label: c.rung_label, title: title(c), version: c.version, sample: c.sample || undefined, unset: c.published || undefined, hazard: R.needsVerified(c), gated: c.kind === 'can-do' && c.safety.some((s) => s.tier !== 'note') });
export const newProposal = (o) => ({ pid: uid(), state: 'open', by_id: ME, at: new Date().toISOString(), credit: st.profile?.credit === true, ...o });
async function answer(verdict, extra = {}) {
  const c = current; if (!c) return;
  const mine = level(c.ladder), o = R.outcomeOf(c, mine, verdict), rec = { ...facts(c), verdict, ...o, level: mine, note: '', pitch: null, edit: null, at: new Date().toISOString(), sent: false, ...extra };
  if (o.outcome === 'change') { const p = newProposal({ ...facts(c), verdict, note: rec.note, edit: rec.edit, to_rung: rec.to_rung }); rec.pid = p.pid; st.proposals.push(p); }
  // A card changed by the demo's own pretend merge is not what the server holds, so its answer stays here.
  if (DEMO && st.proposals.some((p) => p.state === 'merged' && p.ladder === c.ladder)) rec.sent = true;
  st.records.push(rec); for (const s of st.signals) if (s.id === c.id) s.used = true;
  current = null; draft = null; save();
  if (o.outcome === 'change') flash(DEMO ? `Sent to ${whoDecides(c.ladder)}.` : 'Saved on this phone. Send it from Suggestions.');
  if (DEMO) sendAll();
  if (location.hash.startsWith('#/improve/')) rewind('improve', '#/improve'); else go('#/improve');
}
export const whoDecides = (ladder) => { const m = maintainersFor(ladder)[ladder]; return m ? nameOf(m) : 'the Lead Maintainer'; };

// ---------- what happened to my suggestions ----------
export const describe = (p) => (p.verdict === 'move' ? `Move to ${h((p.to_label || `Rung ${p.to_rung}`).split(':')[0].toLowerCase())}` : p.verdict === 'remove' ? 'Remove it' : p.verdict === 'add' ? `Add ${{ 'can-do': 'a can-do', way: 'a way to climb', credential: 'a credential', routine: 'a routine' }[p.add.kind]}` : p.edit ? `Change: ${h(p.edit.label.replace(/^(?!Safety Gate)./, (c) => c.toLowerCase()))}` : 'Needs a change');
export const beforeAfter = (p) => (p.edit ? `<div class="pdiff"><p class="lab">Before</p><p class="was">${h(p.edit.before) || 'Nothing yet'}</p><p class="lab">After</p><p>${h(p.edit.after)}</p></div>`
  : p.verdict === 'move' ? `<div class="pdiff"><p class="lab">Before</p><p class="was">${h(p.rung_label)}</p><p class="lab">After</p><p>${h(p.to_label || `Rung ${p.to_rung}`)}</p></div>`
    : p.verdict === 'remove' ? `<div class="pdiff"><p class="lab">Before</p><p class="was">${h(p.title)}</p><p class="lab">After</p><p>Not on the ladder</p></div>`
      : p.verdict === 'add' ? `<div class="pdiff"><p class="lab">Before</p><p class="was">Not on the ladder</p><p class="lab">After</p><p>${h(p.add.text || p.add.name)}</p>${p.add.mentor_check ? `<p class="hint">How a mentor checks it: ${h(p.add.mentor_check)}</p>` : ''}${p.add.issuer ? `<p class="hint">${h(p.add.issuer)} · ${h(p.add.url)}</p>` : ''}${p.add.what ? `<p class="hint">${h(p.add.what)}${p.add.often ? ` ${h(p.add.often)}.` : ''}${p.add.time ? ` It takes ${h(p.add.time)}.` : ''}</p>` : ''}${p.add.steps ? `<ol class="hint">${p.add.steps.map((x) => `<li>${h(x)}</li>`).join('')}</ol>` : ''}</div>` : '');
const STATE = { open: ['Waiting', 'wait'], passed: ['Waiting', 'wait'], accepted: ['Accepted', 'yes'], merged: ['In the ladder', 'yes'], declined: ['Not accepted', 'no'] };
export function stateLine(p) {
  const d = p.decision;
  if (p.state === 'open') return `With ${h(whoDecides(p.ladder))} since ${h(day(p.at))}.`;
  if (p.state === 'passed') return `${h(d.by_name)} passed it to the Lead Maintainer${p.passed_for === 'gate' ? ', because it changes a Safety Gate' : ''}.`;
  if (p.state === 'accepted') return `Accepted by ${h(d.by_name)}${d.edited ? ', with a small edit' : ''}. It goes into the ladder when a person merges it.`;
  if (p.state === 'merged') return `Accepted by ${h(d.by_name)}${d.edited ? ', with a small edit' : ''}. It has been in the ladder since ${h(day(p.merged_at))}.`;
  return `${h(d.by_name)} looked at it and decided against it.`;
}
export const news = () => st.proposals.filter((p) => p.by_id === ME && p.decision && !p.told);
export async function mine() {
  await fields(); // who decides depends on which field a skill ladder counts toward
  const ps = st.proposals.filter((p) => p.by_id === ME).reverse(), rs = [...st.records].reverse().filter((r) => !r.pid), unsent = st.records.filter((r) => !r.sent).length;
  const fresh = new Set(news().map((p) => p.pid)); for (const p of ps) if (p.decision) p.told = true; save();
  view(`<h1>What happened to my suggestions</h1>
${ps.length ? `<ul class="plist">${ps.map((p) => `<li class="revcard"><p class="chips2"><span class="kchip st-${STATE[p.state][1]}">${STATE[p.state][0]}</span>${fresh.has(p.pid) ? '<span class="kchip draft">New</span>' : ''}</p><p class="pmeta">${h(p.ladder_name)} · ${h(p.rung_label)}</p><p><b>${describe(p)}</b></p><p>${h(p.title)}</p>
<p>${stateLine(p)}</p>${p.decision?.reply ? `<blockquote><span class="hint">${h(p.decision.by_name)} replied</span><br>${h(p.decision.reply)}</blockquote>` : ''}<details><summary>What I suggested</summary>${beforeAfter(p)}<p><b>My reason:</b> ${h(p.note)}</p></details>
${p.state === 'open' ? `<p><button class="btn secondary sm" type="button" data-act="take-back" data-pid="${h(p.pid)}">Take it back<span class="vh">: ${h(p.title)}</span></button></p>` : ''}</li>`).join('')}</ul>` : `<p class="lede">You have not suggested a change yet.</p><p><a class="btn primary" href="#/improve">Review a card</a></p>`}
${unsent ? `<p class="pnote">${plural(unsent, 'answer is', 'answers are')} saved in this browser and not sent yet. <button class="btn primary sm" type="button" data-act="send">Send now</button></p>` : ''}
<h2>Cards I answered</h2>${rs.length ? `<ul class="plist tight">${rs.slice(0, 50).map((r) => `<li><b>${r.verdict === 'not-mine' ? 'Not my area' : 'Looks right'}</b> ${h(r.title)}<br><span class="hint">${r.outcome === 'sign-off' ? 'Signed off as a verified Reviewer' : r.outcome === 'advice' ? 'Kept as advice' : 'Skipped'} · version ${h(R.shortVersion(r.version))}</span> <button class="linkbtn" type="button" data-act="undo" data-key="${h(R.recordKey(r.id, r.version))}">Review it again<span class="vh">: ${h(r.title)}</span></button></li>`).join('')}</ul>` : '<p class="hint">None yet.</p>'}`);
}

export function joinView(token) {
  view(`<h1>Open the mentor app</h1><form class="pform" data-form="join" data-token="${h(token)}"><label class="tick"><input type="checkbox" name="adult" required><span>I asked for this link, and I am 18 or older.</span></label><p class="perr" id="err" role="alert"></p><p><button class="btn primary wide" type="submit">Open</button></p></form>`);
}

// ---------- events ----------
export const clicks = {
  right: () => answer('right'), 'not-mine': () => answer('not-mine'),
  change() { const s = st.signals.find((x) => x.id === current?.id && !x.used && x.say !== 'clear'); draft = null; if (s) draft = { fix: s.say === 'unclear' ? 'change' : 'move', to_rung: '', note: { easy: 'Too easy for this rung.', hard: 'Too hard for this rung.', unclear: '' }[s.say], edit: null, why: '' }; return go('#/improve/change'); },
  kind(t) { kind = t.dataset.kind; current = null; return queue(); },
  async 'fix-signal'(t) { if (!st.profile?.fields?.length) return go('#/improve'); kind = ''; current = (await myCards()).find((c) => c.id === t.dataset.id) || null; return current ? clicks.change() : go('#/improve'); },
  'no-edit': () => answer('change', { note: draft.note, pitch: draft.pitch || null }),
  'take-back'(t) { st.proposals = st.proposals.filter((p) => p.pid !== t.dataset.pid); st.records = st.records.filter((r) => r.pid !== t.dataset.pid); save(); flash('Taken back. The card is in your queue again.'); return mine(); },
  undo(t) { st.records = st.records.filter((r) => R.recordKey(r.id, r.version) !== t.dataset.key); save(); flash('It is back in your queue.'); return mine(); },
  async send(t) { t.disabled = true; const problem = await sendAll(); flash(problem ? 'Not sent. Your answers are still saved here.' : 'Sent.'); return mine(); },
};
export const inputs = {
  filter(t) { const q = t.value.trim().toLowerCase(); for (const l of app.querySelectorAll('.pick')) l.hidden = Boolean(q) && !l.dataset.name.includes(q); },
};
const keep = (f) => Object.assign(missing, Object.fromEntries(new FormData(f)));
export const changes = {
  field: limitPicks,
  fix(t) { document.getElementById('to-rung').hidden = t.value !== 'move'; },
  part(t) { if (t.form.dataset.form !== 'confirm') return; const p = partsFor().find((x) => x.part === t.value); draft.part = p.part; document.getElementById('was').textContent = p.value || 'Nothing yet'; t.form.after.value = p.value; document.getElementById('gate-hint').hidden = !p.safety; },
  async kind(t) { keep(t.form); await addView(); document.getElementById('a-kind').focus(); },
  async ladder(t) { keep(t.form); missing.rung = ''; await addView(); document.getElementById('a-ladder').focus(); },
};
export const forms = {
  about(f, v, d) { st.profile = { ...st.profile, name: v('name'), expertise: v('expertise'), evidence: v('evidence'), interests: v('interests'), credit: d.has('credit'), agree: d.has('agree'), fields: st.profile?.fields || [], ...(DEMO ? {} : { email: v('email') }) }; save(); return go('#/fields'); },
  async fields(f, v, d, button) {
    const picked = d.getAll('field').slice(0, R.MAX_FIELDS);
    if (!picked.length) return flash('Choose at least one field.');
    st.profile.fields = picked; current = null; missing = null; save();
    if (DEMO) return go('#/improve');
    button.disabled = true;
    const { email, ...profile } = st.profile;
    try {
      if (st.session) { st.profile = { ...st.profile, ...(await api({ action: 'profile', profile })).profile }; save(); return go('#/improve'); }
      return codeView((await api({ action: 'join', email, profile })).signin);
    } catch (e) { button.disabled = false; return flash(e.message); }
  },
  async join(f, v, d) { try { await signedIn(await api({ action: 'open', token: f.dataset.token, adult: d.has('adult') })); const w = st.check.work.find((x) => x.started && !x.record); return go(w ? `#/check/${encodeURIComponent(w.req.request_id)}/review` : '#/improve'); } catch (e) { return fail(e.message); } },
  async change(f, v, d, button) {
    draft = { ...draft, fix: v('fix'), to_rung: v('to_rung'), note: v('note'), edit: null, why: '' };
    if (!draft.fix) return fail('Choose what should change.');
    if (draft.fix === 'remove') return answer('remove', { note: draft.note });
    if (draft.fix === 'move') {
      if (!draft.to_rung) return fail('Choose the rung it belongs on.');
      const to_label = rungOptions(await ladderDoc(current.ladder)).find(([k]) => k === draft.to_rung)?.[1];
      const p = answer('move', { note: draft.note, to_rung: draft.to_rung }); const last = st.proposals.at(-1); if (last) { last.to_label = to_label; save(); } return p;
    }
    if (draft.fix === 'change') {
      button.disabled = true; button.textContent = 'Reading your sentence';
      try { const j = await api({ action: 'suggest', kind: current.kind, ladder: current.ladder, id: current.id, note: draft.note }, level(current.ladder)); draft.edit = j.edit; draft.why = j.why || ''; } catch { draft.why = 'failed'; }
    }
    return go('#/improve/confirm');
  },
  confirm(f, v) {
    const p = partsFor().find((x) => x.part === v('part')), after = v('after');
    if (after.replace(/\s+/g, ' ') === p.value) return fail(draft.fix === 'link' ? 'Type the right link, or send only your reason.' : 'Change the wording, or send only your reason.');
    const r = R.checkEdit(current, { part: p.part, after }); if (r.error) return fail(r.error);
    return answer('change', { note: draft.note, pitch: draft.pitch || null, edit: r.edit });
  },
  async add(f, v) {
    keep(f); if (!v('risk')) return fail('Say whether a learner could be badly hurt doing it.');
    const doc = await ladderDoc(missing.ladder), r = R.checkAddition(missing, rungOptions(doc, missing.kind).map(([k]) => k)); if (r.error) return fail(r.error);
    try { await api({ action: 'missing', ladder: missing.ladder, add: r.add, note: v('note') }, level(missing.ladder)); } catch (e) { return fail(e.message); }
    st.proposals.push(newProposal({ verdict: 'add', kind: r.add.kind, ladder: missing.ladder, ladder_name: doc.ladder.name, rung: r.add.rung, rung_label: rungOptions(doc).find(([k]) => k === r.add.rung)[1], title: r.add.text || r.add.name, add: r.add, note: v('note'), hazard: r.add.risk !== 'no', gated: false }));
    missing = null; save(); flash(`Sent to ${whoDecides(doc.ladder.id)}.`); return go('#/suggestions');
  },
};
export const reset = () => { current = null; draft = null; missing = null; kind = ''; cardsP = null; forget(); };
