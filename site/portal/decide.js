// THE MAINTAINER'S AND THE LEAD MAINTAINER'S SCREENS: suggestions for a field, before and after, with the mentor's reason;
// accept, edit or decline with a reply; the pull request the accepted ones make; and marking a reviewer as verified.
// In previews only for now: production never gets this file (site/build.mjs). Who may accept what is R.canAccept. Apache-2.0.
import * as R from './rules.js';
import { st, save, h, icon, plural, view, go, fail, flash, api, fields, ladderDoc, ladderCards, rungOptions, select, list, cardBody, safetyBlock, hazardWord, KIND, PEOPLE, levelOf, nameOf, maintainersFor, verifiedIn } from './core.js';
import { describe, beforeAfter, newProposal, refresh, myCards, ME } from './improve.js';

const LEVEL = { contributor: 'Not verified', reviewer: 'Verified Reviewer', maintainer: 'Ladder Maintainer' };
const who = () => (st.role === 'lead' ? { role: 'lead', id: 'lead' } : { role: 'maintainer', id: 'robin' });
const check = (p) => R.canAccept(p, who(), { maintainers: maintainersFor(p.ladder), proposerLevel: levelOf(p.by_id, p.ladder) });
const isMine = (p) => { const c = check(p); return c.ok || !['not-yours', 'closed'].includes(c.why); };
const waiting = () => st.proposals.filter((p) => ['open', 'passed'].includes(p.state) && isMine(p));

// ---------- made-up suggestions, so that the lists are not empty the first time ----------
export async function seed() {
  if (st.seeded) return; await fields();
  const find = async (ladder, id) => (await ladderCards(ladder)).find((c) => c.id === id);
  const facts = (c) => ({ kind: c.kind, id: c.id, ladder: c.ladder, ladder_name: c.ladder_name, rung: c.rung, rung_label: c.rung_label, title: c.text || c.name, version: c.version, hazard: R.needsVerified(c), gated: c.kind === 'can-do' && c.safety.some((s) => s.tier !== 'note') });
  const make = async (by_id, ladder, id, verdict, o) => { const c = await find(ladder, id); if (!c) return null; const { part, after, ...rest } = o; const e = part ? R.checkEdit(c, { part, after }) : {}; return newProposal({ ...facts(c), by_id, verdict, credit: false, made_up: true, edit: e.edit || null, ...rest }); };
  const add = (by_id, ladder, ladder_name, rung, rung_label, a, note) => newProposal({ by_id, verdict: 'add', kind: a.kind, ladder, ladder_name, rung, rung_label, title: a.text || a.name, add: { rung, ...a }, note, hazard: a.risk !== 'no', gated: false, credit: false, made_up: true });
  const all = await Promise.all([
    make('sam', 'skiing-field', 'skiing-field-30-head-1', 'change', { part: 'mentor_check', after: 'On the lift, ask them to name three signs on the hill and say what each one means for the next run.', note: 'Asking on the lift works better than a quiz at the base.' }),
    make('sam', 'skiing-field', 'skiing-field-40-hands-1', 'change', { part: 'safety.0', after: 'Trees, powder and steep runs are skied with an instructor or a trained adult beside the learner until that adult confirms them. Helmet on. Nobody skis alone.', note: 'The gate should say who confirms it.' }),
    make('rosa', 'welding', 'welding-10-hands-2', 'change', { part: 'mentor_check', after: 'Watch them clamp the work, mark it and drill it, and look at the edge they filed.', note: 'Clamping the work is the part that goes wrong.' }),
    make('mikael', 'baking-and-pastry', 'credential-baking-and-pastry-4-h-cooking-101', 'move', { to_rung: '15', note: 'It includes using an oven.' }),
    add('mikael', 'baking-and-pastry', 'Baking and Pastry', '20', 'Rung 20', { kind: 'can-do', facet: 'heart', risk: 'no', text: 'Can keep a short baking log and say what changed between two bakes.', mentor_check: 'Read two entries of the log together.' }, 'Keeping notes is how bakers improve.'),
  ]);
  const doc = await ladderDoc('baking-and-pastry').catch(() => null);
  for (const p of all.filter(Boolean)) { if (p.verdict === 'move' && doc) p.to_label = rungOptions(doc).find(([k]) => k === p.to_rung)?.[1]; if (p.verdict === 'add' && doc) p.rung_label = rungOptions(doc).find(([k]) => k === p.rung)?.[1] || p.rung_label; st.proposals.push(p); }
  st.seeded = true; save();
}

// ---------- lists ----------
const row = (p) => `<li><a class="rowlink" href="#/s/${h(p.pid)}"><span><b>${describe(p)}</b><small>${h(p.ladder_name)} · ${h(p.rung_label.split(':')[0])} · ${KIND[p.kind]}</small><small>${h(p.title)}</small>${R.isHazardous(p) ? '<small class="risk">Carries real risk</small>' : ''}</span>${icon('chevron-right')}</a></li>`;
const ready = () => [...new Set(st.proposals.filter((p) => p.state === 'accepted').map((p) => p.ladder))];
const readyRows = () => ready().map((l) => { const ps = st.proposals.filter((p) => p.state === 'accepted' && p.ladder === l); return `<li><a class="rowlink" href="#/ready/${h(l)}"><span><b>${h(ps[0].ladder_name)}</b><small>${plural(ps.length, 'accepted change')}, waiting for a person to merge</small></span>${icon('chevron-right')}</a></li>`; }).join('');
export async function maintainerHome() {
  await seed(); const ps = waiting(), sig = st.signals;
  view(`<p class="eyebrow">${h(PEOPLE.robin.name)} · Alpine Skiing</p><h1>${ps.length ? `${plural(ps.length, 'suggestion')} for you` : 'Nothing is waiting'}</h1>
${ps.length ? `<p><a class="btn primary wide" href="#/s/${h(ps[0].pid)}">Start with the first</a></p><ul class="plist">${ps.map(row).join('')}</ul>` : '<p class="lede">New suggestions for your field appear here.</p>'}
${ready().length ? `<h2>Ready to merge</h2><ul class="plist">${readyRows()}</ul>` : ''}
${sig.length ? `<h2>What mentors said while checking</h2><ul class="plain">${await signalLines(sig)}</ul>` : ''}`);
}
async function signalLines(sig) {
  const WORD = { clear: 'clear and right', easy: 'too easy', hard: 'too hard', unclear: 'not clear' }, by = Map.groupBy ? Map.groupBy(sig, (s) => s.id) : sig.reduce((m, s) => m.set(s.id, [...(m.get(s.id) || []), s]), new Map());
  const out = []; for (const [id, ss] of by) { const c = (await ladderCards(ss[0].ladder)).find((x) => x.id === id); out.push(`<li>${h(c?.text || id)} <b>${[...new Set(ss.map((s) => s.say))].map((w) => `${ss.filter((s) => s.say === w).length} said ${WORD[w]}`).join(', ')}</b></li>`); }
  return out.join('');
}
const toVerify = () => ['dana', 'rosa', 'mikael'].filter((id) => !verifiedIn(id).includes(PEOPLE[id].field) && !st.looked[id]);
export async function leadHome() {
  await seed(); const ps = waiting(), people = toVerify(), done = ['dana', 'rosa', 'mikael'].filter((id) => !people.includes(id));
  view(`<p class="eyebrow">Lead Maintainer</p><h1>Waiting for you</h1>
<h2>${people.length ? `${plural(people.length, 'reviewer')} to verify` : 'No reviewers to verify'}</h2><ul class="plist">${people.map((id) => `<li><a class="rowlink" href="#/verify/${id}"><span><b>${h(PEOPLE[id].name)}</b><small>${h(PEOPLE[id].field_name)}</small></span>${icon('chevron-right')}</a></li>`).join('')}</ul>
<h2>${ps.length ? plural(ps.length, 'suggestion') : 'No suggestions'}</h2><p class="hint">From fields with no Ladder Maintainer yet, and anything that changes a Safety Gate.</p><ul class="plist">${ps.map(row).join('')}</ul>
${ready().length ? `<h2>Ready to merge</h2><ul class="plist">${readyRows()}</ul>` : ''}
${done.length ? `<h2>Decided</h2><ul class="plist tight">${done.map((id) => `<li><b>${h(PEOPLE[id].name)}</b>, ${h(PEOPLE[id].field_name)}: ${verifiedIn(id).length ? 'verified' : 'not verified'} <button class="linkbtn" type="button" data-act="unverify" data-id="${id}">Undo<span class="vh"> for ${h(PEOPLE[id].name)}</span></button></li>`).join('')}</ul>` : ''}
<p><a href="#/overview">Safety cards still waiting for a sign-off</a></p>`);
}
export async function overview() {
  if (!st.profile) return go('#/');
  const cards = await myCards(), signed = new Set(st.records.filter((r) => r.outcome === 'sign-off').map((r) => R.recordKey(r.id, r.version)));
  const open = R.queueOf(cards.filter((c) => R.isWay(c) && R.needsVerified(c)), signed), ok = cards.filter((c) => R.isWay(c) && signed.has(R.recordKey(c.id, c.version)));
  view(`<p class="eyebrow">Lead Maintainer</p><h1>Safety cards</h1><p>Ways to climb and routines in ${h(PEOPLE[ME].name)}'s fields. All of them are samples.</p>
<h2>Waiting for a verified Reviewer (${open.length})</h2>${open.length ? list(open.map((c) => `${h(c.name)} (${h(c.ladder_name)}, ${hazardWord(c).toLowerCase()})`)) : '<p>None.</p>'}
<h2>Signed off, waiting for you to ratify (${ok.length})</h2>${ok.length ? list(ok.map((c) => `${h(c.name)} (version ${h(R.shortVersion(c.version))})`)) : '<p>None yet.</p>'}<p><a href="#/">Back</a></p>`);
}

// ---------- one reviewer ----------
export function verifyView(id) {
  const p = PEOPLE[id]; if (!p?.field) return go('#/');
  view(`<p class="eyebrow">Verify a reviewer</p><h1>${h(p.name)}</h1><div class="revcard"><dl><dt>Field</dt><dd>${h(p.field_name)}</dd><dt>Public record</dt><dd>${h(p.evidence)}</dd><dt>Interests declared</dt><dd>${h(p.interests)}</dd></dl></div>
<p>A verified Reviewer can sign off cards in ${h(p.field_name)}, including those with a moderate or high hazard. This does not make them a Ladder Maintainer.</p>
<form class="pform" data-form="verify" data-id="${h(id)}"><label class="tick"><input type="checkbox" name="looked"><span>I have looked at the public record, and it shows that this person practices or teaches ${h(p.field_name)}.</span></label><p class="perr" id="err" role="alert"></p>
<p class="pacts2"><button class="btn primary wide" type="submit" name="v" value="yes">Mark as verified</button><button class="btn secondary wide" type="submit" name="v" value="no">Not this time</button><a class="btn plainbtn wide" href="#/">Back</a></p></form>`);
}

// ---------- one suggestion ----------
const BLOCK = {
  gate: 'This rewords or removes a Safety Gate. A Ladder Maintainer cannot decide that alone, so pass it to the Lead Maintainer.',
  'needs-verified': 'This card carries real risk, and the person who suggested the change is not verified. It needs a verified Reviewer or a Ladder Maintainer before it can be accepted.',
  own: 'This is your own suggestion. Someone else decides it.', closed: 'This one is decided.', 'not-yours': 'This one is not yours to decide.',
};
const editForm = (p, card, doc) => {
  if (p.verdict === 'remove') return '';
  if (p.verdict === 'move') return `<label for="e-rung">Move it to</label>${select('e-rung', 'to_rung', rungOptions(doc).filter(([k]) => k !== p.rung), p.to_rung)}`;
  if (p.verdict === 'add') return (p.add.kind === 'can-do' ? [['text', 'The can-do'], ['mentor_check', 'How a mentor checks it']] : p.add.kind === 'credential' ? [['name', 'The credential'], ['issuer', 'Who issues it'], ['url', 'The link']] : [['name', 'Name'], ['what', 'What the learner does'], ...(p.add.kind === 'routine' ? [['often', 'How often']] : [])]).map(([k, l]) => `<label for="e-${k}">${l}</label><textarea id="e-${k}" name="${k}" rows="2">${h(p.add[k])}</textarea>`).join('');
  const parts = card ? R.partsOf(card).filter((x) => !p.edit || x.part === p.edit.part) : [];
  return parts.length ? `${parts.length > 1 ? `<label for="e-part">Which part?</label>${select('e-part', 'part', parts.map((x) => [x.part, x.label]), parts[0].part)}` : `<input type="hidden" name="part" value="${h(parts[0].part)}">`}<label for="e-after">New wording</label><textarea id="e-after" name="after" rows="4">${h(p.edit?.after ?? parts[0].value)}</textarea>` : '';
};
let shown = null;
export async function suggestion(pid) {
  const p = st.proposals.find((x) => x.pid === pid); if (!p) return go('#/');
  await fields();
  const c = check(p), doc = await ladderDoc(p.ladder), card = p.verdict === 'add' ? null : (await ladderCards(p.ladder)).find((x) => x.id === p.id), by = PEOPLE[p.by_id];
  shown = { p, card, doc };
  const pub = ['can-do', 'credential'].includes(p.kind), was = new Set(R.rungProblems(doc)), breaks = c.ok && pub ? R.rungProblems(R.applyChange(doc, p)).filter((x) => !was.has(x)) : [];
  const noWords = p.verdict === 'change' && !p.edit, left = waiting().filter((x) => x !== p).length;
  view(`<p class="pmeta">${h(p.ladder_name)} · ${h(p.rung_label)}</p><h1>${describe(p)}</h1>${p.verdict === 'change' || p.verdict === 'move' ? `<p><b>${h(p.title)}</b></p>` : ''}${beforeAfter(p)}
<h2>Why</h2><blockquote>${h(p.note)}<br><span class="hint">${h(by?.name)} · ${LEVEL[levelOf(p.by_id, p.ladder)]}${by?.interests && by.interests !== 'None' ? ` · Declared: ${h(by.interests.toLowerCase())}` : ''}</span></blockquote>
${card ? `<details><summary>See the whole card</summary><div class="revcard">${cardBody(card, { heading: 'h2' })}${safetyBlock(card)}</div></details>` : p.verdict === 'add' && p.add.risk !== 'no' ? `<p class="hint">${p.add.risk === 'yes' ? 'The mentor says a learner could be badly hurt doing it.' : 'The mentor is not sure whether a learner could be badly hurt doing it.'} Add a Safety Gate before it is merged.</p>` : ''}
${p.verdict === 'remove' && pub && p.kind === 'can-do' ? '<p class="hint">Its ID is retired, so the ladder gets a new major version. Records families hold stay valid.</p>' : p.verdict === 'move' && p.kind === 'can-do' ? '<p class="hint">It gets a new ID on the new rung, so the ladder gets a new major version. Its safety lines move with it, and earlier checks still count.</p>' : ''}
${breaks.length ? `<p class="pnote"><b>One more change is needed with this.</b> ${breaks.map(h).join(' ')}</p>` : ''}
${c.ok || c.why === 'needs-verified' || c.why === 'gate' ? `<form class="pform" data-form="decide" data-pid="${h(pid)}">${c.ok ? `${p.verdict === 'remove' ? '' : `<details class="own" id="edit"${noWords ? ' open' : ''}><summary>Edit it first</summary>${editForm(p, card, doc)}</details>`}${noWords ? '<p class="hint">The mentor gave a reason but no new wording. Write it above to accept.</p>' : ''}` : `<p class="pnote">${BLOCK[c.why]}${c.why === 'needs-verified' && toVerify().includes(p.by_id) ? ` <a href="#/verify/${h(p.by_id)}">Look at ${h(by.name)}'s record</a>.` : ''}</p>`}
<label for="reply">Your reply to ${h(by?.name)}</label><p class="hint" id="h-reply">Needed when you decline.</p><textarea id="reply" name="reply" rows="2" maxlength="600" aria-describedby="h-reply"></textarea><p class="perr" id="err" role="alert"></p>
<div class="pacts still">${c.ok ? '<button class="btn primary" type="submit" name="v" value="accept">Accept</button>' : c.why === 'gate' ? '<button class="btn primary" type="submit" name="v" value="pass">Pass to the Lead Maintainer</button>' : ''}<button class="btn secondary" type="submit" name="v" value="decline">Decline</button>${c.ok && st.role === 'maintainer' ? '<button class="btn plainbtn" type="submit" name="v" value="pass">I have an interest in this. Pass it on</button>' : ''}</div></form>`
    : `<p class="pnote">${BLOCK[c.why]}</p>`}<p class="hint">${left ? `${plural(left, 'more suggestion')} after this.` : 'This is the last one.'} <a href="#/">See the list</a></p>`);
}
// The change the decider wrote, as { edit | to_rung | add } plus whether it differs from what was suggested; or { error }.
function edited(p, v) {
  if (p.verdict === 'move') { const k = v('to_rung') || p.to_rung; return { to_rung: k, to_label: rungOptions(shown.doc).find(([x]) => x === k)?.[1], edited: k !== p.to_rung }; }
  if (p.verdict === 'add') { const a = { ...p.add }; for (const k of ['text', 'mentor_check', 'name', 'issuer', 'url', 'what', 'often']) if (k in a) a[k] = v(k); const r = R.checkAddition(a, rungOptions(shown.doc).map(([k]) => k)); return r.error ? r : { add: r.add, title: r.add.text || r.add.name, edited: JSON.stringify(Object.keys(r.add).map((k) => r.add[k])) !== JSON.stringify(Object.keys(r.add).map((k) => p.add[k])) }; }
  if (p.verdict === 'remove') return { edited: false };
  if (!shown.card) return { error: 'This card has changed since. Decline it and say why.' };
  const r = R.checkEdit(shown.card, { part: v('part'), after: v('after') }); return r.error ? { error: r.error === 'The new wording is the same as the old.' ? 'Write the new wording under "Edit it first".' : r.error } : { edit: r.edit, edited: r.edit.after !== p.edit?.after };
}

// ---------- the pull request the accepted changes make ----------
export async function readyView(ladder) {
  const ps = st.proposals.filter((p) => p.state === 'accepted' && p.ladder === ladder); if (!ps.length) return go('#/');
  const pub = ps.filter((p) => ['can-do', 'credential'].includes(p.kind)), priv = ps.filter((p) => !pub.includes(p)); let out = null, err = '';
  if (pub.length) try { out = await api({ action: 'prepare', ladder, proposals: pub.map((p) => ({ pid: p.pid, verdict: p.verdict, kind: p.kind, id: p.id, edit: p.edit, to_rung: p.to_rung, add: p.add, note: p.note, level: levelOf(p.by_id, p.ladder), credit: p.credit, by: p.credit ? nameOf(p.by_id) : '' })) }); } catch (e) { err = e.message; }
  const n = (f) => f.path.replace(`ladders/${ladder}/`, '');
  view(`<p class="eyebrow">Ready to merge</p><h1>${h(ps[0].ladder_name)}</h1><p class="lede">${out ? 'This is the pull request these changes make. A person reads it and merges it on GitHub. The app never does.' : ''}</p>
${err ? `<p class="pnote">${h(err)}</p>` : ''}${out ? `<h2>${h(out.title)}</h2>${out.problems.length ? `<p class="pnote"><b>The checks will refuse this until it is fixed.</b> ${out.problems.map(h).join(' ')}</p>` : ''}${out.left_out.length ? `<p class="pnote"><b>Left out:</b> ${out.left_out.map((x) => h(`${ps.find((p) => p.pid === x.pid)?.title}. ${x.why}`)).join(' ')}</p>` : ''}
${out.files.map((f) => `<details class="own"><summary>${h(n(f))} (${plural(f.lines.length + f.more, 'line')})</summary><div class="lines" tabindex="0" role="region" aria-label="Changes in ${h(n(f))}">${f.lines.map((l) => ('was' in l ? `<p class="lw"><span class="vh">Removed: </span>${h(l.was)}</p>` : `<p class="ln"><span class="vh">Added: </span>${h(l.now)}</p>`)).join('')}${f.more ? `<p class="hint">and ${plural(f.more, 'more line')}</p>` : ''}</div></details>`).join('')}
<details class="own"><summary>The description</summary><div class="lines" tabindex="0" role="region" aria-label="Pull request description">${h(out.body).replace(/\n/g, '<br>')}</div></details>` : ''}
${priv.length ? `<h2>In the private drafts</h2><p>Ways to climb and routines are not published yet, so these go to the private drafts instead.</p>${list(priv.map((p) => `${describe(p)}: ${h(p.title)}`))}` : ''}
<p><button class="btn primary wide" type="button" data-act="merged" data-ladder="${h(ladder)}">Pretend a person merged it</button></p><p class="hint">In this preview nothing reaches GitHub. The ladder changes in this browser only.</p>`);
}

export const forms = {
  verify(f, v, d, button) {
    const id = f.dataset.id, p = PEOPLE[id];
    if (button?.value === 'yes') { if (!d.has('looked')) return fail('Look at the public record first, then tick the box.'); st.verified[id] = [p.field]; flash(`${p.name} is verified in ${p.field_name}.`); } else { st.looked[id] = true; flash(`${p.name} is not verified. Their suggestions still count as advice.`); }
    save(); return go('#/');
  },
  decide(f, v, d, button) {
    const p = st.proposals.find((x) => x.pid === f.dataset.pid), act = button?.value, me = who(), reply = v('reply'), decision = { by: me.id, by_name: nameOf(me.id), at: new Date().toISOString(), reply };
    const c = check(p); if (['closed', 'not-yours', 'own'].includes(c.why)) return fail(BLOCK[c.why]);
    if (act === 'decline') { if (!reply) { fail('Say why in one sentence, so that the mentor learns from it.'); return f.reply.focus(); } Object.assign(p, { state: 'declined', decision, told: false }); }
    else if (act === 'pass') Object.assign(p, { state: 'passed', decision, told: false });
    else {
      if (!c.ok) return fail(BLOCK[c.why]);
      const e = edited(p, v); if (e.error) return fail(e.error);
      const { edited: isEdited, ...change } = e, now = { ...p, ...change };
      const again = check(now); if (!again.ok) return fail(BLOCK[again.why]); // an edit can bring in a safety line
      Object.assign(p, change, { state: 'accepted', told: false, decision: { ...decision, edited: isEdited } });
    }
    save(); flash({ decline: 'Declined. The mentor sees your reply.', pass: 'Passed to the Lead Maintainer.' }[act] || 'Accepted. The mentor sees your reply.');
    const nextOne = waiting()[0]; return go(nextOne ? `#/s/${nextOne.pid}` : '#/');
  },
};
export const clicks = {
  unverify(t) { delete st.verified[t.dataset.id]; delete st.looked[t.dataset.id]; save(); return leadHome(); },
  merged(t) { for (const p of st.proposals) if (p.state === 'accepted' && p.ladder === t.dataset.ladder) Object.assign(p, { state: 'merged', merged_at: new Date().toISOString(), told: false }); refresh(); save(); flash('Done. The mentor hears about it.'); return go('#/'); },
};
export const changes = { part(t) { if (t.form.dataset.form !== 'decide') return; t.form.after.value = R.partsOf(shown.card).find((x) => x.part === t.value).value; } };
