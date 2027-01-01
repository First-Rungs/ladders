// A STAND-IN for a family's own app, in previews only: production never gets this file (site/build.mjs). It lets one
// person try a whole check on one phone with a made-up learner. A family has no role in First Rungs, so while this is open
// portal.js replaces the First Rungs header with a banner that says whose app it stands in for. It does what docs/MENTOR-CHECKS.md asks of a parent app:
// makes and signs the request, verifies the result, and stores it only when the parent accepts. Apache-2.0.
import * as P from './protocol.js';
import * as R from './rules.js';
import { keyFor } from './check.js';
import { ask } from './account.js';
import { OUTSIDE, st, save, h, icon, view, go, flash, share, copy, plural, dayYear, facetChip, gateBox, ladderDoc, entryOf, select, rungOptions, day } from './core.js';

const LADDER = 'skiing-field', APP = { id: 'org.example.family-app', name: 'Sample Family App' };
const fam = () => (st.family ||= { learner: { learner_id: P.uuid(), nickname: 'Juniper' }, rung: '40', requests: [], parent_checks: [], mentor_records: [], mentors: [], inbox: [] });
const returnLink = () => `${location.origin}/portal/`;
const requestLink = (req) => `${location.origin}/portal/#r=${P.packRequest(req)}`;
// The app asks First Rungs about each check it holds, with the fingerprint alone. A withdrawn check stops counting.
const heard = async (records) => Promise.all(records.map(async (rec) => ({ rec, told: await ask(rec) })));
const SAY = { signed: (t) => `Confirmed by First Rungs: ${t.mentor ? `the account of ${h(t.mentor)}` : 'a mentor account that is now closed'} signed this check on ${h(dayYear(t.on))}.`, withdrawn: (t) => `The mentor withdrew this check on ${h(dayYear(t.withdrawn_on))}.`, none: () => 'First Rungs has no receipt for this check.' };
const openTo = (doc) => fam().requests.filter((e) => e.status === 'open' && e.request.ladder.id === doc.ladder.id);

export async function parentHome() {
  const f = fam(), doc = await ladderDoc(LADDER), held = await heard(f.mentor_records), prog = P.progress({ ...f, mentor_records: held.filter((x) => x.told.state !== 'withdrawn').map((x) => x.rec) }, doc), r = doc.rungs.find((x) => R.rungKey(doc.ladder, x) === f.rung) || doc.rungs[0];
  const own = P.parentMayCheckRung(doc, r), open = openTo(doc);
  view(`<h1>${h(f.learner.nickname)}'s climb</h1>
${f.inbox.length ? `<ul class="plist">${f.inbox.map((rec) => `<li><a class="rowlink new" href="#/family/result/${h(rec.record_id)}"><span><b>A check came back from ${h(rec.mentor.display_name)}</b><small>Look at it, then accept it</small></span>${icon('chevron-right')}</a></li>`).join('')}</ul>` : ''}
<label for="fr" class="lab">${h(doc.ladder.name)}</label>${select('fr', 'family-rung', rungOptions(doc), f.rung)}
<p class="hint">${own ? 'You may check rungs up to 30 yourself, or ask a mentor.' : 'Above rung 30, an adult other than the parent checks.'}</p>
<ul class="plist">${r.can_dos.map((c) => { const s = prog.state[c.id] || {}, by = s.mentors?.length ? `Yes, checked by ${s.mentors.join(', ')}` : s.parent === 'yes' ? 'Yes, checked by you' : s.mentorNotYet ? 'Not yet' : 'Not checked'; const why = P.gateWhy(doc, c.id);
    return `<li class="revcard"><p class="chips2">${facetChip(c.facet)}</p><p>${h(c.text)}</p><p class="ans ${/^Yes/.test(by) ? 'yes' : 'none'}"><b>${h(by)}</b></p>${own && !/^Yes/.test(by) ? `${why ? gateBox(why, 'gate', `<label class="tick"><input type="checkbox" id="pg-${h(c.id)}"><span>I meet this condition and saw it done safely.</span></label>`) : ''}<p><button class="btn secondary sm" type="button" data-act="parent-yes" data-id="${h(c.id)}">I saw this<span class="vh">: ${h(c.text)}</span></button></p>` : ''}</li>`; }).join('')}</ul>
<p><button class="btn primary wide" type="button" data-act="invite">Ask a mentor to check this rung</button></p>
${open.length ? `<h2>Waiting on a mentor</h2><ul class="plist">${open.map((e) => `<li class="revcard"><p><b>${plural(e.request.can_do_ids.length, 'can-do')}, ${h(R.rungLabel(doc.ladder.size, P.rungOf(doc, e.request.can_do_ids[0]) || r).split(':')[0].toLowerCase())}</b><br><span class="hint">Open until ${h(day(e.request.expires_at))}</span></p><p class="acts2"><a class="btn secondary sm" href="#/family/ask/${h(e.request.request_id)}">Show the link</a><button class="btn secondary sm" type="button" data-act="withdraw" data-id="${h(e.request.request_id)}">Withdraw</button></p></li>`).join('')}</ul>` : ''}
${held.length ? `<h2>Checks in this record</h2><ul class="plist">${held.map(({ rec, told }) => `<li class="revcard"><p><b>${h(rec.mentor.display_name)}, ${plural(rec.results.length, 'can-do')}</b></p><p>${SAY[told.state](told)}</p></li>`).join('')}</ul>` : ''}
${f.mentors.length ? `<h2>Mentors you chose</h2><ul class="plist">${f.mentors.map((m) => `<li class="revcard"><p><b>${h(m.display_name)}</b>${m.status === 'revoked' ? ' · removed' : ''}</p>${m.status === 'revoked' ? '<p class="hint">Nothing more from this mentor is accepted.</p>' : `<p><button class="btn secondary sm" type="button" data-act="revoke" data-x="${h(m.public_key.x)}">Remove this mentor</button></p>`}</li>`).join('')}</ul>` : ''}`);
}
export async function makeRequest() {
  const f = fam(), doc = await ladderDoc(LADDER), r = doc.rungs.find((x) => R.rungKey(doc.ladder, x) === f.rung) || doc.rungs[0], prog = P.progress(f, doc);
  const ids = r.can_dos.map((c) => c.id).filter((id) => !prog.state[id]?.mentors?.length);
  if (!ids.length) { flash('A mentor has already said yes to every can-do on this rung.'); return null; }
  const request = await P.makeRequest({ family: await keyFor('portal-family'), learner: f.learner, ladderEntry: await entryOf(LADDER), canDoIds: ids, link: returnLink(), app: APP });
  f.requests.push({ status: 'open', request }); save();
  return request;
}
export function askView(id) {
  const e = fam().requests.find((x) => x.request.request_id === id); if (!e) return go('#/');
  const url = requestLink(e.request);
  view(`<h1>Send this link to a mentor</h1><p class="lede">You choose who checks. Send it to an adult you trust who knows the field, the way you usually reach them.</p>
<p><a class="btn primary wide" href="${h(url)}">Open it as the mentor</a></p>
<p class="acts2"><button class="btn secondary sm" type="button" data-act="share-req" data-id="${h(id)}">Share the link</button><button class="btn secondary sm" type="button" data-act="copy-req" data-id="${h(id)}">Copy the link</button></p>
<h2>What the mentor sees</h2><ul class="plain"><li>The nickname ${h(e.request.kid_nickname)}</li><li>The ${plural(e.request.can_do_ids.length, 'can-do')} on this rung</li><li>Nothing else</li></ul><p><a href="#/">Back to ${h(e.request.kid_nickname)}'s climb</a></p>`);
}

// ---------- a result comes back ----------
export async function receive(payload) {
  st.role = OUTSIDE;
  let rec; try { rec = await P.unpackRecord(payload); if (!P.validRecord(rec)) throw new Error('shape'); } catch { history.replaceState(history.state, '', '#/'); return view(`<h1>This result could not be read</h1><p>Ask the mentor to send it again.</p><p><a class="btn secondary" href="#/">Back</a></p>`); }
  const f = fam();
  if (!f.inbox.some((x) => x.record_id === rec.record_id) && !f.mentor_records.some((x) => x.record_id === rec.record_id)) f.inbox.push(rec);
  save(); go(`#/family/result/${rec.record_id}`);
}
async function verify(rec, doc) {
  const v = await P.verifyRecord(rec, fam().requests, { ladder: doc, revokedKeys: fam().mentors.filter((m) => m.status === 'revoked').map((m) => m.public_key) });
  return (await ask(rec)).state === 'withdrawn' ? { ...v, ok: false, problems: [...v.problems, 'The mentor withdrew this check.'] } : v;
}
export async function resultView(id) {
  const f = fam(), rec = f.inbox.find((x) => x.record_id === id);
  if (!rec) return view(`<h1>Already in ${h(f.learner.nickname)}'s record</h1><p><a class="btn primary" href="#/">See the climb</a></p>`);
  const doc = await ladderDoc(rec.ladder.id), v = await verify(rec, doc), told = await ask(rec), known = f.mentors.some((m) => P.sameKey(m.public_key, rec.mentor.public_key));
  const text = (cid) => P.rungOf(doc, cid)?.can_dos.find((c) => c.id === cid)?.text || cid, gates = rec.results.filter((r) => r.safety_gate).length;
  view(`<p class="eyebrow">For the parent</p><h1>${h(rec.mentor.display_name)} checked ${h(rec.kid_nickname)}</h1>
${v.ok ? `<ul class="ticks"><li>${icon('mentor-check')}The signature is valid</li><li>${icon('mentor-check')}It answers the request you sent</li>${gates ? `<li>${icon('mentor-check')}${gates === 1 ? 'The Safety Gate was' : `${gates} Safety Gates were`} confirmed</li>` : ''}${told.state === 'signed' ? `<li>${icon('mentor-check')}Confirmed by First Rungs</li>` : ''}</ul><p class="hint">${SAY[told.state](told)}${told.state === 'signed' ? ' First Rungs has not checked the mentor\'s skill or background.' : ''}</p>${known ? '' : `<p class="hint">This is the first check from ${h(rec.mentor.display_name)}. Accept it only if this is the adult you asked.</p>`}`
    : `<div class="pnote"><p><b>This cannot be accepted.</b></p>${v.problems.map((x) => `<p>${h(x)}</p>`).join('')}</div>`}
<ul class="plist">${rec.results.map((r) => `<li class="revcard"><p class="ans ${r.result}"><b>${r.result === 'yes' ? 'Yes' : 'Not yet'}</b></p><p>${h(text(r.can_do_id))}</p>${r.note ? `<blockquote>${h(r.note)}</blockquote>` : ''}</li>`).join('')}</ul>
<div class="stackbtns">${v.ok ? `<button class="btn primary" type="button" data-act="accept-result" data-id="${h(id)}">Accept</button>` : ''}<button class="btn secondary" type="button" data-act="reject-result" data-id="${h(id)}">${v.ok ? 'Do not accept' : 'Delete it'}</button></div>`);
}

export const clicks = {
  async invite() { const r = await makeRequest(); if (r) go(`#/family/ask/${r.request_id}`); },
  async 'sample-request'() { const f = fam(), was = f.requests.find((e) => e.status === 'open' && !st.check.work.some((w) => w.req.request_id === e.request.request_id)); const r = was?.request || await makeRequest(); if (r) location.hash = `#r=${P.packRequest(r)}`; },
  'share-req'(t) { return share('Can you check this for us?', requestLink(fam().requests.find((e) => e.request.request_id === t.dataset.id).request)); },
  'copy-req'(t) { return copy(requestLink(fam().requests.find((e) => e.request.request_id === t.dataset.id).request)); },
  withdraw(t) { fam().requests.find((e) => e.request.request_id === t.dataset.id).status = 'withdrawn'; save(); flash('Withdrawn. An answer to that link is no longer accepted.'); return parentHome(); },
  async 'parent-yes'(t) {
    const doc = await ladderDoc(LADDER), id = t.dataset.id, why = P.gateWhy(doc, id);
    if (why && !document.getElementById(`pg-${id}`)?.checked) { flash('Confirm the Safety Gate first.'); return document.getElementById(`pg-${id}`)?.focus(); }
    fam().parent_checks.push(await P.makeParentCheck({ family: await keyFor('portal-family'), learner: fam().learner, ladderEntry: await entryOf(LADDER), ladder: doc, results: [{ can_do_id: id, result: 'yes', ...(why ? { safety_gate: { affirmed: true, statement: P.gateStatement(why) } } : {}) }] }));
    save(); return parentHome();
  },
  async 'accept-result'(t) {
    const f = fam(), rec = f.inbox.find((x) => x.record_id === t.dataset.id), v = await verify(rec, await ladderDoc(rec.ladder.id));
    if (!v.ok) return resultView(rec.record_id);
    f.mentor_records.push(rec); f.requests.find((e) => e.request.request_id === rec.request_id).status = 'answered'; f.inbox = f.inbox.filter((x) => x !== rec);
    if (!f.mentors.some((m) => P.sameKey(m.public_key, rec.mentor.public_key))) f.mentors.push({ display_name: rec.mentor.display_name, public_key: rec.mentor.public_key, status: 'trusted', first_seen_at: P.now() });
    save(); flash('Accepted. It is in the family\'s record.'); return go('#/');
  },
  'reject-result'(t) { const f = fam(); f.inbox = f.inbox.filter((x) => x.record_id !== t.dataset.id); save(); return go('#/'); },
  revoke(t) { for (const m of fam().mentors) if (m.public_key.x === t.dataset.x) m.status = 'revoked'; save(); flash('Removed. Nothing more from this mentor is accepted.'); return parentHome(); },
};
export const changes = { 'family-rung'(el) { fam().rung = el.value; save(); return parentHome(); } };
