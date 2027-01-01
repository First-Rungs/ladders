// CHECK: a mentor answers a parent's request (docs/MENTOR-CHECKS.md). One can-do at a time, "Yes" or "Not yet", then a
// signed result that goes back to the family's own app. First Rungs receives none of it: the request arrives in the
// link's fragment, the key and the answers stay in this browser, and the result leaves as a link to the family's app.
// Signing needs a mentor account, and First Rungs keeps a receipt that says nothing about the learner (account.js).
// Protocol code is shared with the First Rungs app (site/app/protocol.js). Apache-2.0.
import * as P from './protocol.js';
import { get, set, del } from './store.js';
import * as R from './rules.js';
import { account, keepReceipt, receiptNote } from './account.js';
import { DEMO, st, save, h, icon, view, go, swap, mark, rewind, fail, flash, share, plural, facetChip, gateBox, ladderDoc, entryOf, day } from './core.js';

// ---------- the mentor's own key: made on this phone, never leaves it ----------
const memory = {};
export async function keyFor(slot) {
  if (memory[slot]) return memory[slot];
  let k = null; try { k = await get(slot); } catch { /* no storage: the key lasts until the page closes */ }
  if (!k) { k = await P.newKeys(); try { await set(slot, k); } catch { /* as above */ } }
  return (memory[slot] = k);
}
export async function forgetKeys() { for (const s of ['portal-mentor', 'portal-family']) { delete memory[s]; try { await del(s); } catch { /* nothing kept */ } } }

const work = (id) => st.check.work.find((w) => w.req.request_id === id);
const at = (id, rest = '') => `#/check/${encodeURIComponent(id)}${rest}`;
// A request is forgotten when it expires, whatever happened to it.
export function prune() { const n = st.check.work.length; st.check.work = st.check.work.filter((w) => Date.parse(w.req.expires_at) > Date.now()); if (st.check.work.length !== n) save(); }
const canDo = (doc, id) => { const rung = P.rungOf(doc, id); return rung ? { rung, ...rung.can_dos.find((c) => c.id === id) } : null; };
const aboveParent = (doc, req) => req.can_do_ids.some((id) => { const r = P.rungOf(doc, id); return r && !P.parentMayCheckRung(doc, r); });

// ---------- a parent's link ----------
export async function openRequest(payload) {
  let req; try { req = P.unpackRequest(payload); } catch { return refused('This link could not be read. Ask the parent to send it again.'); }
  let bad; try { bad = await P.checkRequest(req); } catch { bad = 'This link could not be read. Ask the parent to send it again.'; }
  if (bad) return refused(bad);
  if (DEMO) st.role = 'mentor';
  if (!work(req.request_id)) st.check.work.push({ req, answers: {}, record: null });
  save(); go(at(req.request_id));
}
const refused = (msg) => { history.replaceState(history.state, '', '#/check'); view(`<h1>This link cannot be used</h1><p>${h(msg)}</p><p><a class="btn secondary" href="#/check">Back</a></p>`); };

export async function checkHome() {
  prune();
  const rows = await Promise.all(st.check.work.map(async (w) => {
    const e = await entryOf(w.req.ladder.id).catch(() => null), n = Object.keys(w.answers).length;
    const [to, say] = w.record ? ['/done', 'Signed. Not sent yet'] : ['', n ? `${n} of ${w.req.can_do_ids.length} answered` : `${plural(w.req.can_do_ids.length, 'can-do')} to check`];
    return `<li><a class="rowlink" href="${h(at(w.req.request_id, w.sent && w.record ? '/done' : to))}"><span><b>${h(w.req.kid_nickname)}, ${h(e?.name || w.req.ladder.id)}</b><small>${w.sent ? 'Sent. Forget it when it has arrived' : say} · open until ${h(day(w.req.expires_at))}</small></span>${icon('chevron-right')}</a></li>`;
  }));
  view(`<h1>Check</h1>${rows.length ? `<ul class="plist">${rows.join('')}</ul>` : '<p class="lede">No checks are waiting. When a parent asks you, they send you a link. Open it on this phone and it appears here.</p>'}
${DEMO ? '<p><button class="btn primary wide" type="button" data-act="sample-request">Open a sample request</button></p><p class="hint">A made-up parent asks you to check a made-up learner called Juniper. To see the parent\'s side, <button class="linkbtn" type="button" data-act="role" data-role="family">open the sample family app</button>.</p>' : ''}
<details class="own"><summary>Paste a link instead</summary><form class="pform" data-form="paste"><label for="rq">The parent's link</label><input id="rq" name="rq" type="url" required autocomplete="off"><p class="perr" id="err" role="alert"></p><p><button class="btn secondary" type="submit">Open it</button></p></form></details>
<h2>How it works</h2><ul class="plain"><li>The parent chooses you, and chooses what you see.</li><li>Your answers go to the family's own app. First Rungs keeps nothing about the learner.</li><li>You sign with your mentor account. You make one when you sign your first check.</li><li>When a check has arrived, one tap makes this phone forget it.</li></ul>`);
}

// ---------- one check ----------
async function load(id) {
  const w = work(id); if (!w) return null;
  const doc = await ladderDoc(w.req.ladder.id), entry = await entryOf(w.req.ladder.id);
  const ids = w.req.can_do_ids.filter((c) => canDo(doc, c));
  return { w, req: w.req, doc, entry, ids };
}
export async function checkStart(id) {
  const c = await load(id); if (!c) return go('#/check');
  const { w, req, doc, entry, ids } = c;
  if (w.record) return swap(at(id, '/done'));
  if (entry.version.split('.')[0] !== req.ladder.version.split('.')[0] || !ids.length) return view(`<h1>Ask for a new link</h1><p>The ${h(doc.ladder.name)} ladder has had a major update since the parent made this request.</p><p><button class="btn secondary" type="button" data-act="check-forget" data-id="${h(id)}">Forget this request</button></p>`);
  mark('check');
  const lost = req.can_do_ids.length - ids.length, news = [lost ? `${plural(lost, 'can-do is', 'can-dos are')} no longer on the ladder, so you will not see ${lost === 1 ? 'it' : 'them'}.` : '', entry.content_hash !== req.ladder.content_hash ? 'The ladder has had a small update since the parent asked. You see the newest wording.' : ''].filter(Boolean);
  const above = aboveParent(doc, req), rungs = [...new Set(ids.map((x) => R.rungLabel(doc.ladder.size, P.rungOf(doc, x))))];
  view(`<p class="eyebrow">Check</p><h1>${h(req.kid_nickname)} is ready for a check</h1>
<p class="lede">A parent asked you to check ${plural(ids.length, 'can-do')} in ${h(doc.ladder.name)}. It takes about ${plural(Math.max(1, Math.round(ids.length / 2)), 'minute')}.</p>
<p class="pmeta">${rungs.map(h).join('<br>')}<br>Sent from ${h(req.issuer_app.name)} · open until ${h(day(req.expires_at))}</p>
${news.length ? `<p class="pnote">${news.join(' ')}</p>` : ''}<form class="pform" data-form="check-start" data-id="${h(id)}"><label for="dn">Your name, as the family knows you</label><input id="dn" name="dn" maxlength="60" required autocomplete="name" value="${h(st.check.name)}">
<label class="tick"><input type="checkbox" name="ok" required${w.started ? ' checked' : ''}><span>I am 18 or older, and I know this field well enough to judge these can-dos.</span></label>
${above ? `<label class="tick"><input type="checkbox" name="other" required${w.started ? ' checked' : ''}><span>I am not ${h(req.kid_nickname)}'s parent or caregiver. Above rung 30, another adult checks.</span></label>` : ''}
<p><button class="btn primary wide" type="submit">${w.started ? 'Continue' : 'Start'}</button></p></form>`);
}
export async function checkCard(id, n) {
  const c = await load(id); if (!c) return go('#/check');
  const { w, req, doc, ids } = c, i = Math.min(Math.max(0, Number(n) || 0), ids.length - 1), cid = ids[i], cd = canDo(doc, cid), a = w.answers[cid] || {};
  if (!w.started || w.record) return swap(at(id));
  const gated = P.isGated(doc, cid), note = P.noteOf(doc, cid);
  // With a Safety Gate the buttons come after it, so that it is read before anyone answers.
  view(`<div class="pprog"><span id="g-check">${i + 1} of ${ids.length} for ${h(req.kid_nickname)}</span><progress max="${ids.length}" value="${i + 1}" aria-labelledby="g-check"></progress></div>
<form data-form="check-card" data-id="${h(id)}" data-n="${i}"><article class="revcard"><p class="pmeta">${h(doc.ladder.name)} · ${h(R.rungLabel(doc.ladder.size, cd.rung))}</p><p class="chips2">${facetChip(cd.facet)}</p><h1>${h(cd.text)}</h1>
<h2>How to check it</h2><p>${h(cd.mentor_check)}</p>
${gated ? gateBox(P.gateWhy(doc, cid), 'gate', '<label class="tick"><input type="checkbox" name="gate"><span>I meet this condition, and it was followed when I checked.</span></label>') : note ? gateBox(note, 'note') : ''}
<details class="own"${a.note ? ' open' : ''}><summary>Add a note for the parent (optional)</summary><label class="vh" for="nt">Note for the parent</label><textarea id="nt" name="note" rows="2" maxlength="280" aria-describedby="nt-h">${h(a.note)}</textarea><p class="hint" id="nt-h">Leave out the learner's full name, school and any place.</p></details></article>
<p class="perr" id="err" role="alert"></p>
<div class="pacts ${gated ? 'still' : ''}"><button class="btn primary" type="submit" name="r" value="yes">Yes</button><button class="btn secondary" type="submit" name="r" value="not-yet">Not yet</button><button class="btn plainbtn" type="submit" name="r" value="">I did not see this one</button></div></form>`);
}
const SAY = { clear: 'Yes, clear and right', easy: 'Too easy for this rung', hard: 'Too hard for this rung', unclear: 'Not clear' };
// Straight after each answer: one tap that feeds Improve. It holds the can-do and nothing about the learner.
export async function checkAsk(id, n) {
  const c = await load(id); if (!c) return go('#/check');
  const { w, doc, ids } = c, i = Number(n), cd = canDo(doc, ids[i]); if (!w.started || !cd) return swap(at(id));
  view(`<p class="saved">${icon('mentor-check')}Marked: ${w.answers[ids[i]]?.result === 'yes' ? 'Yes' : 'Not yet'}</p><h1>Was this can-do clear and at the right level?</h1><blockquote>${h(cd.text)}</blockquote>
<div class="stackbtns">${Object.entries(SAY).map(([v, t]) => `<button class="btn ${v === 'clear' ? 'primary' : 'secondary'}" type="button" data-act="say" data-id="${h(id)}" data-n="${i}" data-say="${v}">${t}</button>`).join('')}
<button class="btn plainbtn" type="button" data-act="say-off" data-id="${h(id)}" data-n="${i}">Do not ask again on this check</button></div><p class="hint">This helps improve the ladder. It says nothing about the learner.</p>`);
}
const next = (id, i, ids) => go(i + 1 < ids.length ? at(id, `/${i + 1}`) : at(id, '/review'));
export async function checkReview(id) {
  const c = await load(id); if (!c) return go('#/check');
  const { w, req, doc, ids } = c; if (w.record) return swap(at(id, '/done')); if (!w.started) return swap(at(id));
  const n = ids.filter((x) => w.answers[x]).length;
  view(`<p class="eyebrow">Check</p><h1>Ready to sign</h1><p>Your answers for ${h(req.kid_nickname)}. Tap one to change it.</p>
<ul class="plist">${ids.map((x, i) => { const a = w.answers[x]; return `<li><a class="rowlink" href="${h(at(id, `/${i}`))}"><span><b class="ans ${a?.result || 'none'}">${a ? (a.result === 'yes' ? 'Yes' : 'Not yet') : 'Not seen'}</b><small>${h(canDo(doc, x).text)}</small>${a?.note ? `<small>Note: ${h(a.note)}</small>` : ''}</span>${icon('chevron-right')}</a></li>`; }).join('')}</ul>
<p class="perr" id="err" role="alert"></p>
<p><button class="btn primary wide" type="button" data-act="sign" data-id="${h(id)}"${n ? '' : ' disabled'}>${account() ? `Sign ${plural(n, 'answer')}` : 'Continue to sign'}</button></p>${account() ? `<p>Signing as <b>${h(st.check.name)}</b> with your mentor account.</p>` : ''}<p class="hint">Signing seals your answers so that nobody can change them on the way. Notes go to the parent.</p>`);
}
const backLink = async (w) => (w.req.return.methods.includes('link') && w.req.return.link ? `${w.req.return.link}#k=${await P.packRecord(w.record)}` : null);
export async function checkDone(id) {
  const w = work(id); if (!w?.record) return go('#/check');
  const doc = await ladderDoc(w.req.ladder.id), back = await backLink(w), host = back ? new URL(back).host : '', own = back && new URL(back).origin === location.origin;
  const flagged = st.signals.filter((s) => s.ladder === w.req.ladder.id && s.say !== 'clear' && !s.used && w.req.can_do_ids.includes(s.id));
  view(`<p class="eyebrow">Check</p><h1>${w.sent ? 'Did it arrive?' : 'Signed. Send it back'}</h1>
<p class="lede">${w.sent ? `The family's app shows it to the parent, who accepts it.` : `${back ? `One tap opens ${h(w.req.issuer_app.name)} with your signed answers for ${h(w.req.kid_nickname)}.` : `Save your signed answers as a file, then send the file to the parent who asked.`}`}</p>
${back ? `<p><a class="btn ${w.sent ? 'secondary' : 'primary'} wide" href="${h(back)}" data-act="sent" data-id="${h(id)}"${own ? '' : ' target="_blank" rel="noopener"'}>${w.sent ? 'Send it again' : "Send it to the family's app"}</a></p>` : ''}
${w.sent ? `<p><button class="btn primary wide" type="button" data-act="check-forget" data-id="${h(id)}">It arrived. Forget it on this phone</button></p>` : ''}
<p class="acts2">${back ? `<button class="btn secondary sm" type="button" data-act="share-back" data-id="${h(id)}">Share the link instead</button>` : ''}${w.req.return.methods.includes('file') || !back ? `<button class="btn secondary sm" type="button" data-act="file-back" data-id="${h(id)}">Save as a file</button>` : ''}</p>
${back && !own ? `<p class="hint">It opens ${h(host)}.</p>` : ''}
${receiptNote(w)}
${flagged.length ? `<h2>You flagged ${plural(flagged.length, 'can-do')}</h2><p>Suggest a fix while it is fresh.</p><ul class="plist">${flagged.map((s) => `<li><button class="rowlink" type="button" data-act="fix-signal" data-id="${h(s.id)}" data-ladder="${h(s.ladder)}" data-say="${h(s.say)}"><span><b>${SAY[s.say]}</b><small>${h(canDo(doc, s.id)?.text)}</small></span>${icon('chevron-right')}</button></li>`).join('')}</ul>` : ''}`);
}

// ---------- events ----------
export const forms = {
  async paste(f, v) { const m = /#r=([A-Za-z0-9_-]+)/.exec(v('rq')); if (!m) return fail('That is not a check link. It should contain "#r=".'); return openRequest(m[1]); },
  'check-start'(f, v) { const w = work(f.dataset.id); if (!w) return; st.check.name = v('dn').slice(0, 60); w.started = true; save(); const i = w.req.can_do_ids.findIndex((x) => !(x in w.answers)); return go(at(f.dataset.id, `/${Math.max(0, i)}`)); },
  async 'check-card'(f, v, d, button) {
    const c = await load(f.dataset.id), i = Number(f.dataset.n), id = c.ids[i], result = button?.value || '';
    if (!result) { delete c.w.answers[id]; save(); return next(f.dataset.id, i, c.ids); }
    const gated = P.isGated(c.doc, id);
    if (gated && !d.has('gate')) { fail('Confirm the Safety Gate first. If you cannot, tap "I did not see this one".'); return f.querySelector('[name=gate]').focus(); }
    c.w.answers[id] = { result, note: v('note').slice(0, 280), at: P.now(), ...(gated ? { gate: `I meet this Safety Gate's condition, and it was followed when I checked: ${P.gateWhy(c.doc, id)}`.slice(0, 280) } : {}) };
    save();
    return c.w.quiet || st.signals.some((s) => s.id === id) ? next(f.dataset.id, i, c.ids) : go(at(f.dataset.id, `/${i}/clear`));
  },
};
export const clicks = {
  async say(t) { const c = await load(t.dataset.id), i = Number(t.dataset.n), id = c.ids[i]; st.signals = st.signals.filter((x) => x.id !== id || x.req !== t.dataset.id); st.signals.push({ id, req: t.dataset.id, ladder: c.req.ladder.id, say: t.dataset.say, at: P.now() }); save(); return next(t.dataset.id, i, c.ids); },
  async 'say-off'(t) { const c = await load(t.dataset.id); c.w.quiet = true; save(); return next(t.dataset.id, Number(t.dataset.n), c.ids); },
  async sign(t) {
    if (!account()) return go(at(t.dataset.id, '/sign-in'));
    const c = await load(t.dataset.id), { w, req, doc } = c, results = [];
    for (const id of c.ids) { const a = w.answers[id]; if (!a) continue; if (P.isGated(doc, id) && !a.gate) return fail('A can-do here has a Safety Gate that is not confirmed. Tap it to confirm.'); results.push({ can_do_id: id, result: a.result, note: a.note, checked_at: a.at, ...(a.gate ? { safety_gate: { affirmed: true, statement: a.gate } } : {}) }); }
    const bad = await P.checkRequest(req); if (bad) return fail(bad);
    try { w.record = await P.makeRecord({ mentor: { ...(await keyFor('portal-mentor')), display_name: st.check.name }, request: req, results }); } catch { return fail('This browser cannot sign. Update the phone, or open the link in its newest browser.'); }
    await keepReceipt(w); save(); return rewind('check', at(t.dataset.id, '/done'));
  },
  sent(t) { const w = work(t.dataset.id); w.sent = true; save(); return 'default'; },
  async 'share-back'(t) { const w = work(t.dataset.id); await share(`Checks for ${w.req.kid_nickname}. Open this link in ${w.req.issuer_app.name}:`, await backLink(w)); w.sent = true; save(); return checkDone(t.dataset.id); },
  'file-back'(t) { const w = work(t.dataset.id), a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(w.record, null, 2)], { type: 'application/json' })); a.download = 'mentor-check.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); w.sent = true; save(); return checkDone(t.dataset.id); },
  'check-forget'(t) { st.check.work = st.check.work.filter((w) => w.req.request_id !== t.dataset.id); save(); flash('Forgotten on this phone.'); return go('#/'); },
};
