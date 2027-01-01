// THE MAINTAINER'S AND THE LEAD MAINTAINER'S SCREENS: suggestions for a field, before and after, with the mentor's reason;
// accept, edit or decline with a reply; the pull request the accepted ones make; and marking a reviewer as verified.
// In previews only for now: production never gets this file (site/build.mjs). Who may accept what is R.canAccept. Apache-2.0.
import * as R from './rules.js';
import { st, save, h, icon, plural, view, go, fail, flash, api, fields, ladderDoc, ladderCards, rungOptions, isPublicKind, select, list, cardBody, safetyBlock, hazardWord, KIND, PEOPLE, levelOf, nameOf, maintainersFor, fieldsOf, verifiedIn } from './core.js';
import { describe, beforeAfter, newProposal, refresh, myCards, ME } from './improve.js';

const LEVEL = { contributor: 'Not verified', reviewer: 'Verified Reviewer', maintainer: 'Ladder Maintainer' };
const who = () => (st.role === 'lead' ? { role: 'lead', id: 'lead' } : { role: 'maintainer', id: 'robin' });
const check = (p) => R.canAccept(p, who(), { maintainers: maintainersFor(p.ladder), proposerLevel: levelOf(p.by_id, p.ladder) });
const reopen = (p) => { p.state = p.passed_for ? 'passed' : 'open'; p.decision = p.passed_by || null; p.told = true; };
const isMine = (p) => { const c = check(p); return c.ok || !['not-yours', 'closed'].includes(c.why); };
const waiting = () => st.proposals.filter((p) => ['open', 'passed'].includes(p.state) && isMine(p));

// ---------- made-up suggestions, so that the lists are not empty the first time ----------
export async function seed() {
  if (st.seeded) return; await fields();
  const find = async (ladder, id) => (await ladderCards(ladder)).find((c) => c.id === id);
  const facts = (c) => ({ kind: c.kind, id: c.id, ladder: c.ladder, ladder_name: c.ladder_name, rung: c.rung, rung_label: c.rung_label, title: c.text || c.name, version: c.version, unset: c.published || undefined, hazard: R.needsVerified(c), gated: c.kind === 'can-do' && c.safety.some((s) => s.tier !== 'note') });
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
const row = (p) => `<li><a class="rowlink" href="#/s/${h(p.pid)}"><span><b>${describe(p)}</b><small>${h(p.ladder_name)} · ${h(p.rung_label.split(':')[0])} · ${KIND[p.kind]}</small><small>${h(p.title)}</small>${R.isHazardous(p) ? `<small class="risk">${p.unset ? 'No hazard level yet' : 'Carries real risk'}</small>` : ''}</span>${icon('chevron-right')}</a></li>`;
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
// One row for each person in each field: the fields they chose, and any field they have suggested a change in.
let names = new Map();
const fieldOf = (ladder) => fieldsOf(ladder).find((f) => names.has(f)) || ladder;
const inField = (id, field) => verifiedIn(id).includes(field);
const chosen = () => ['dana', 'rosa', 'mikael'].flatMap((id) => [...new Set([...(id === ME && st.profile?.fields?.length ? st.profile.fields : [PEOPLE[id].field]), ...st.proposals.filter((p) => p.by_id === id && R.isHazardous(p)).map((p) => fieldOf(p.ladder)), ...(st.verified[id] || [])])].map((field) => ({ id, field })));
const looked = ({ id, field }) => st.looked[`${id}/${field}`];
const toVerify = () => chosen().filter((x) => !inField(x.id, x.field) && !looked(x));
const loadNames = async () => { names = new Map((await fields()).map((f) => [f.id, f.name])); };
export async function leadHome() {
  await seed(); await loadNames(); const ps = waiting(), people = toVerify(), done = chosen().filter((x) => inField(x.id, x.field) || looked(x));
  view(`<p class="eyebrow">Lead Maintainer</p><h1>Waiting for you</h1>
<h2>${people.length ? `${plural(people.length, 'reviewer')} to verify` : 'No reviewers to verify'}</h2><ul class="plist">${people.map(({ id, field }) => `<li><a class="rowlink" href="#/verify/${id}/${h(field)}"><span><b>${h(PEOPLE[id].name)}</b><small>${h(names.get(field))}</small></span>${icon('chevron-right')}</a></li>`).join('')}</ul>
<h2>${ps.length ? plural(ps.length, 'suggestion') : 'No suggestions'}</h2><p class="hint">From fields with no Ladder Maintainer yet, and anything that changes a Safety Gate.</p><ul class="plist">${ps.map(row).join('')}</ul>
${ready().length ? `<h2>Ready to merge</h2><ul class="plist">${readyRows()}</ul>` : ''}
${done.length ? `<h2>Decided</h2><ul class="plist tight">${done.map(({ id, field }) => `<li><b>${h(PEOPLE[id].name)}</b>, ${h(names.get(field))}: ${inField(id, field) ? 'verified' : 'not verified'} <button class="linkbtn" type="button" data-act="unverify" data-id="${id}" data-field="${h(field)}">Undo<span class="vh"> for ${h(PEOPLE[id].name)} in ${h(names.get(field))}</span></button></li>`).join('')}</ul>` : ''}
<p><a href="#/overview">Safety cards still waiting for a sign-off</a></p>`);
}
export async function overview() {
  if (!st.profile) return go('#/');
  const cards = (await myCards()).filter((c) => !c.published), drafts = (await myCards()).length - cards.length, signed = new Set(st.records.filter((r) => r.outcome === 'sign-off' && levelOf(ME, r.ladder) !== 'contributor').map((r) => R.recordKey(r.id, r.version)));
  const open = R.queueOf(cards.filter((c) => R.isWay(c) && R.needsVerified(c)), signed), ok = cards.filter((c) => R.isWay(c) && signed.has(R.recordKey(c.id, c.version)));
  view(`<p class="eyebrow">Lead Maintainer</p><h1>Safety cards</h1><p>Routines in ${h(PEOPLE[ME].name)}'s fields. All of them are samples.</p>${drafts ? `<p class="pnote"><b>${plural(drafts, 'draft way to climb is', 'draft ways to climb are')} not here.</b> The public files hold no hazard level yet, so nobody can sign them off. They are listed only on rungs with no Safety Gate or parent note.</p>` : ''}
<h2>Waiting for a verified Reviewer (${open.length})</h2>${open.length ? list(open.map((c) => `${h(c.name)} (${h(c.ladder_name)}, ${hazardWord(c).toLowerCase()})`)) : '<p>None.</p>'}
<h2>Signed off, waiting for you to ratify (${ok.length})</h2>${ok.length ? list(ok.map((c) => `${h(c.name)} (version ${h(R.shortVersion(c.version))})`)) : '<p>None yet.</p>'}<p><a href="#/">Back</a></p>`);
}

// ---------- one reviewer ----------
export async function verifyView(id, field) {
  await loadNames(); const p = PEOPLE[id], name = names.get(field); if (!p?.field || !name) return go('#/');
  view(`<p class="eyebrow">Verify a reviewer</p><h1>${h(p.name)}</h1><div class="revcard"><dl><dt>Field</dt><dd>${h(name)}</dd><dt>Public record</dt><dd>${h(p.evidence)}</dd><dt>Interests declared</dt><dd>${h(p.interests)}</dd></dl></div>
<p>A verified Reviewer can sign off cards in ${h(name)}, including those with a moderate or high hazard. This does not make them a Ladder Maintainer.</p>
<form class="pform" data-form="verify" data-id="${h(id)}" data-field="${h(field)}"><label class="tick"><input type="checkbox" name="looked"><span>I have looked at the public record, and it shows that this person practices or teaches ${h(name)}.</span></label><p class="perr" id="err" role="alert"></p>
<p class="pacts2"><button class="btn primary wide" type="submit" name="v" value="yes">Mark as verified</button><button class="btn secondary wide" type="submit" name="v" value="no">Not this time</button><a class="btn plainbtn wide" href="#/">Back</a></p></form>`);
}

// ---------- one suggestion ----------
const BLOCK = {
  gate: 'This rewords or removes a Safety Gate. A Ladder Maintainer cannot decide that alone. If you support it, pass it to the Lead Maintainer.',
  'needs-verified': 'This card carries real risk, and the person who suggested the change is not verified. It needs a verified Reviewer or a Ladder Maintainer before it can be accepted.',
  'risky-way': 'A way to climb that may carry a real risk cannot be listed yet: a qualified person has to review it first, and the public list has no place for its safety lines. Leave it waiting, or decline it and say why.',
  own: 'This is your own suggestion. Someone else decides it.', closed: 'This one is decided.', 'not-yours': 'This one is not yours to decide.',
};
const editForm = (p, card, doc) => {
  if (p.verdict === 'remove') return '';
  if (p.verdict === 'move') return `<label for="e-rung">Move it to</label>${select('e-rung', 'to_rung', rungOptions(doc, p.kind).filter(([k]) => k !== p.rung), p.to_rung)}`;
  if (p.verdict === 'add') return (p.add.kind === 'can-do' ? [['text', 'The can-do'], ['mentor_check', 'How a mentor checks it']] : p.add.kind === 'credential' ? [['name', 'The credential'], ['issuer', 'Who issues it'], ['url', 'The link']] : [['name', 'Name'], ['what', 'What the learner does'], p.add.kind === 'routine' ? ['often', 'How often'] : ['steps', 'The steps, one on each line']]).map(([k, l]) => `<label for="e-${k}">${l}</label><textarea id="e-${k}" name="${k}" rows="${k === 'steps' ? 5 : 2}">${h(k === 'steps' ? p.add.steps?.join('\n') : p.add[k])}</textarea>`).join('') + (p.add.kind === 'way' ? `<label for="e-time">How long it takes</label>${select('e-time', 'time', R.WAY_TIMES.map((t) => [t, t]), p.add.time)}` : '');
  const parts = card ? R.partsOf(card).filter((x) => !p.edit || x.part === p.edit.part) : [];
  return parts.length ? `${parts.length > 1 ? `<label for="e-part">Which part?</label>${select('e-part', 'part', parts.map((x) => [x.part, x.label]), parts[0].part)}` : `<input type="hidden" name="part" value="${h(parts[0].part)}">`}<label for="e-after">New wording</label><textarea id="e-after" name="after" rows="4">${h(p.edit?.after ?? parts[0].value)}</textarea>` : '';
};
const needsGate = (p) => p.verdict === 'add' && p.add.kind === 'can-do' && p.add.risk !== 'no';
let shown = null;
export async function suggestion(pid) {
  const p = st.proposals.find((x) => x.pid === pid); if (!p) return go('#/');
  await loadNames();
  const c = check(p), doc = await ladderDoc(p.ladder), card = p.verdict === 'add' ? null : (await ladderCards(p.ladder)).find((x) => x.id === p.id), by = PEOPLE[p.by_id], field = fieldOf(p.ladder);
  const clash = p.id ? st.proposals.find((x) => x !== p && x.state === 'accepted' && x.ladder === p.ladder && x.id === p.id) : null;
  shown = { p, card, doc };
  const pub = isPublicKind(p), was = new Set(R.rungProblems(doc)), breaks = c.ok && pub ? R.rungProblems(R.applyChange(doc, p)).filter((x) => !was.has(x)) : [];
  // A safety line that arrives on a rung takes its activities off.
  const goes = p.verdict === 'add' ? needsGate(p) && p.add.rung : p.verdict === 'move' && p.kind === 'can-do' && card?.safety.length && p.to_rung, off = goes ? (await ladderCards(p.ladder)).filter((x) => x.published && x.helps.some((w) => w.ladder === p.ladder && String(w.rung) === String(goes))).length : 0;
  const noWords = p.verdict === 'change' && !p.edit, left = waiting().filter((x) => x !== p).length;
  view(`<p class="pmeta">${h(p.ladder_name)} · ${h(p.rung_label)}</p><h1>${describe(p)}</h1>${p.verdict === 'change' || p.verdict === 'move' ? `<p><b>${h(p.title)}</b></p>` : ''}${beforeAfter(p)}
<h2>Why</h2><blockquote>${h(p.note)}<br><span class="hint">${h(by?.name)} · ${LEVEL[levelOf(p.by_id, p.ladder)]}${by?.interests && by.interests !== 'None' ? ` · Declared: ${h(by.interests.toLowerCase())}` : ''}</span></blockquote>
${card ? `<details><summary>See the whole card</summary><div class="revcard">${cardBody(card, { heading: 'h2' })}${safetyBlock(card)}</div></details>` : p.verdict === 'add' && p.add.risk !== 'no' ? `<p class="hint">${p.add.risk === 'yes' ? 'The mentor says a learner could be badly hurt doing it.' : 'The mentor is not sure whether a learner could be badly hurt doing it.'} ${needsGate(p) ? 'Write its Safety Gate below.' : ''}</p>` : ''}
${p.verdict === 'remove' && p.kind === 'can-do' ? '<p class="hint">Its ID is retired, so the ladder gets a new major version. Records families hold stay valid.</p>' : p.verdict === 'move' && p.kind === 'can-do' ? '<p class="hint">It gets a new ID on the new rung, so the ladder gets a new major version. Its safety lines move with it, and earlier checks still count.</p>' : ''}
${breaks.length ? `<p class="pnote"><b>One more change is needed with this.</b> ${breaks.map(h).join(' ')}</p>` : ''}
${off ? `<p class="pnote"><b>${plural(off, 'way to climb comes', 'ways to climb come')} off that rung with this.</b> Nothing is listed on a rung with a safety line until a qualified person has reviewed it.</p>` : ''}
${clash && c.ok ? `<p class="pnote"><b>You have already accepted another change to this card:</b> ${describe(clash)}. If both change the same words, the second is left out and comes back to you.</p>` : ''}
${c.ok || ['needs-verified', 'gate', 'risky-way'].includes(c.why) ? `<form class="pform" data-form="decide" data-pid="${h(pid)}">${c.ok ? `${p.verdict === 'remove' ? '' : `<details class="own" id="edit"${noWords ? ' open' : ''}><summary>Edit it first</summary>${editForm(p, card, doc)}</details>`}${noWords ? '<p class="hint">The mentor gave a reason but no new wording. Write it above to accept.</p>' : ''}${needsGate(p) ? `<label for="gate">Its Safety Gate</label><p class="hint" id="h-gate">What must be true before a learner tries it, and which adult is there. Needed to accept.</p><textarea id="gate" name="gate" rows="3" maxlength="600" aria-describedby="h-gate">${h(p.add.gate)}</textarea>` : ''}` : `<p class="pnote">${c.why === 'needs-verified' && p.unset ? 'This card has no hazard level yet, which counts as a risk, and the person who suggested the change is not verified. It needs a verified Reviewer or a Ladder Maintainer before it can be accepted.' : BLOCK[c.why]}${c.why === 'needs-verified' && toVerify().some((x) => x.id === p.by_id && x.field === field) ? ` <a href="#/verify/${h(p.by_id)}/${h(field)}">Look at ${h(by.name)}'s record</a>.` : ''}</p>`}
<label for="reply">Your reply to ${h(by?.name)}</label><p class="hint" id="h-reply">Needed when you decline.</p><textarea id="reply" name="reply" rows="2" maxlength="600" aria-describedby="h-reply"></textarea><p class="perr" id="err" role="alert"></p>
<div class="pacts still">${c.ok ? '<button class="btn primary" type="submit" name="v" value="accept">Accept</button>' : c.why === 'gate' ? '<button class="btn primary" type="submit" name="v" value="support">I support it. Pass it to the Lead</button>' : ''}<button class="btn secondary" type="submit" name="v" value="decline">Decline</button>${st.role === 'maintainer' ? '<button class="btn plainbtn" type="submit" name="v" value="pass">I have an interest in this. Pass it on</button>' : ''}</div></form>`
    : `<p class="pnote">${BLOCK[c.why]}</p>`}<p class="hint">${left ? `${plural(left, 'more suggestion')} after this.` : 'This is the last one.'} <a href="#/">See the list</a></p>`);
}
// The change the decider wrote, as { edit | to_rung | add } plus whether it differs from what was suggested; or { error }.
const WORDS = ['text', 'mentor_check', 'name', 'issuer', 'url', 'what', 'often', 'time', 'steps'], words = (a) => WORDS.map((k) => a[k] || '');
function edited(p, v) {
  if (p.verdict === 'move') { const k = v('to_rung') || p.to_rung; return { to_rung: k, to_label: rungOptions(shown.doc).find(([x]) => x === k)?.[1], edited: k !== p.to_rung }; }
  if (p.verdict === 'add') { const a = { ...p.add }; if (needsGate(p)) { a.gate = v('gate'); if (!a.gate) return { error: 'Write its Safety Gate first.' }; } for (const k of WORDS) if (k in a) a[k] = v(k); const r = R.checkAddition(a, rungOptions(shown.doc, a.kind).map(([k]) => k)); return r.error ? r : { add: r.add, title: r.add.text || r.add.name, edited: JSON.stringify(words(r.add)) !== JSON.stringify(words(p.add)) }; }
  if (p.verdict === 'remove') return { edited: false };
  if (!shown.card) return { error: 'This card has changed since. Decline it and say why.' };
  const r = R.checkEdit(shown.card, { part: v('part'), after: v('after') }); return r.error ? { error: r.error === 'The new wording is the same as the old.' ? 'Write the new wording under "Edit it first".' : r.error } : { edit: r.edit, edited: r.edit.after !== p.edit?.after };
}

// ---------- the pull request the accepted changes make ----------
export async function readyView(ladder) {
  const ps = st.proposals.filter((p) => p.state === 'accepted' && p.ladder === ladder); if (!ps.length) return go('#/');
  const pub = ps.filter(isPublicKind), priv = ps.filter((p) => !pub.includes(p)); let out = null, err = '';
  const forServer = (p) => ({ pid: p.pid, verdict: p.verdict, kind: p.kind, id: p.id, edit: p.edit, to_rung: p.to_rung, add: p.add, note: p.note, hazard: p.hazard, level: levelOf(p.by_id, p.ladder), credit: p.credit, by: p.credit ? nameOf(p.by_id) : '' });
  if (pub.length) try { out = await api({ action: 'prepare', ladder, proposals: pub.map(forServer), base: st.proposals.filter((p) => p.state === 'merged' && p.ladder === ladder && isPublicKind(p)).map(forServer) }); } catch (e) { err = e.message; }
  // Only what the pull request really holds can be merged. The rest goes back to be decided again.
  const inIt = [...(out?.done || []), ...priv.map((p) => p.pid)], left = pub.filter((p) => !out?.done.includes(p.pid)), can = inIt.length && !out?.problems.length;
  const undo = (ps2, label) => `<button class="btn secondary" type="button" data-act="again" data-pids="${h(ps2.map((p) => p.pid).join())}">${label}</button>`;
  const n = (f) => f.path.replace(`ladders/${ladder}/`, '');
  view(`<p class="eyebrow">Ready to merge</p><h1>${h(ps[0].ladder_name)}</h1><p class="lede">${out ? 'This is the pull request these changes make. A person reads it and merges it on GitHub. The app never does.' : ''}</p>
${err ? `<p class="pnote">${h(err)}</p>` : ''}${left.length && err ? `<p>${undo(left, 'Decide these again')}</p>` : ''}${out ? `<h2>${h(out.title)}</h2>${out.problems.length ? `<p class="pnote"><b>The checks will refuse this until it is fixed.</b> ${out.problems.map(h).join(' ')}</p><p>${undo(pub, 'Decide these again')}</p>` : ''}${out.left_out.length ? `<p class="pnote"><b>Left out:</b> ${out.left_out.map((x) => h(`${ps.find((p) => p.pid === x.pid)?.title}. ${x.why}`)).join(' ')}</p><p>${undo(left, 'Decide the left out ones again')}</p>` : ''}
${out.files.map((f) => `<details class="own"><summary>${h(n(f))} (${plural(f.lines.length + f.more, 'line')})</summary><div class="lines" tabindex="0" role="region" aria-label="Changes in ${h(n(f))}">${f.lines.map((l) => ('was' in l ? `<p class="lw"><span class="vh">Removed: </span>${h(l.was)}</p>` : `<p class="ln"><span class="vh">Added: </span>${h(l.now)}</p>`)).join('')}${f.more ? `<p class="hint">and ${plural(f.more, 'more line')}</p>` : ''}</div></details>`).join('')}
<details class="own"><summary>The description</summary><div class="lines" tabindex="0" role="region" aria-label="Pull request description">${h(out.body).replace(/\n/g, '<br>')}</div></details>` : ''}
${priv.length ? `<h2>Not in the pull request</h2><p>The routines here are samples, and First Rungs has no file for routines yet.</p>${list(priv.map((p) => `${describe(p)}: ${h(p.title)}`))}` : ''}
${can ? `<p><button class="btn primary wide" type="button" data-act="merged" data-pids="${h(inIt.join())}">Pretend a person merged it</button></p>` : ''}<p class="hint">In this preview nothing reaches GitHub. The ladder changes in this browser only.</p>`);
}

export const forms = {
  verify(f, v, d, button) {
    const { id, field } = f.dataset, p = PEOPLE[id];
    if (button?.value === 'yes') { if (!d.has('looked')) return fail('Look at the public record first, then tick the box.'); st.verified[id] = [...new Set([...(st.verified[id] || []), field])]; flash(`${p.name} is verified in ${names.get(field)}.`); } else { st.looked[`${id}/${field}`] = true; flash(`${p.name} is not verified. Their suggestions still count as advice.`); }
    save(); return go('#/');
  },
  decide(f, v, d, button) {
    const p = st.proposals.find((x) => x.pid === f.dataset.pid), act = button?.value, me = who(), reply = v('reply'), decision = { by: me.id, by_name: nameOf(me.id), at: new Date().toISOString(), reply };
    const c = check(p); if (['closed', 'not-yours', 'own'].includes(c.why)) return fail(BLOCK[c.why]);
    if (act === 'decline') { if (!reply) { fail('Say why in one sentence, so that the mentor learns from it.'); return f.reply.focus(); } Object.assign(p, { state: 'declined', decision, told: false }); }
    else if (act === 'pass' || act === 'support') {
      if (act === 'support' && c.why !== 'gate') return fail(BLOCK[c.why] || 'You can accept this one yourself.');
      Object.assign(p, { state: 'passed', passed_for: act === 'support' ? 'gate' : 'interest', passed_by: decision, decision, told: false });
    }
    else {
      if (!c.ok) return fail(BLOCK[c.why]);
      const e = edited(p, v); if (e.error) return fail(e.error);
      const { edited: isEdited, ...change } = e, now = { ...p, ...change };
      const again = check(now); if (!again.ok) return fail(BLOCK[again.why]); // an edit can bring in a safety line
      Object.assign(p, change, { state: 'accepted', told: false, decision: { ...decision, edited: isEdited } });
    }
    save(); flash({ decline: 'Declined. The mentor sees your reply.', pass: 'Passed to the Lead Maintainer.', support: 'Passed to the Lead Maintainer.' }[act] || 'Accepted. The mentor sees your reply.');
    const nextOne = waiting()[0]; return go(nextOne ? `#/s/${nextOne.pid}` : '#/');
  },
};
export const clicks = {
  // Taking a verification back also takes back what rested on it and is not merged yet.
  unverify(t) {
    const { id, field } = t.dataset; st.verified[id] = (st.verified[id] || []).filter((f) => f !== field); delete st.looked[`${id}/${field}`];
    const back = st.proposals.filter((p) => p.by_id === id && p.state === 'accepted' && p.decision.by === 'lead' && !R.canAccept({ ...p, state: p.passed_for ? 'passed' : 'open' }, { role: 'lead', id: 'lead' }, { maintainers: maintainersFor(p.ladder), proposerLevel: levelOf(id, p.ladder) }).ok);
    back.forEach(reopen); save(); if (back.length) flash(`${plural(back.length, 'accepted change is', 'accepted changes are')} waiting for you again.`); return leadHome();
  },
  again(t) { const left = t.dataset.pids.split(','); st.proposals.filter((p) => p.state === 'accepted' && left.includes(p.pid)).forEach(reopen); save(); flash('Back on the list to decide.'); return go('#/'); },
  merged(t) { const held = t.dataset.pids.split(','); for (const p of st.proposals) if (p.state === 'accepted' && held.includes(p.pid)) Object.assign(p, { state: 'merged', merged_at: new Date().toISOString(), told: false }); refresh(); save(); flash('Done. The mentor hears about it.'); return go('#/'); },
};
export const changes = { part(t) { if (t.form.dataset.form !== 'decide') return; t.form.after.value = R.partsOf(shown.card).find((x) => x.part === t.value).value; } };
