// The mentor app (docs/PORTAL.md): what every screen shares. What this browser keeps, how a screen is drawn, and how
// the ladders are loaded. No analytics, no third-party code; the only requests are to this site. Apache-2.0.
import * as R from './rules.js';

export const DEMO = /*@DEMO*/true;
const ICONS = /*@ICONS*/{};
export const app = document.getElementById('portal');
const KEY = 'fr-mentor-v1';

// ---------- small helpers ----------
export const h = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const icon = (n) => ICONS[n] || '';
export const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
export const dayYear = (iso) => new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
export const day = (iso) => new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
export const list = (items) => `<ul class="plain">${items.map((x) => `<li>${x}</li>`).join('')}</ul>`;
export const link = (url, text) => (/^https:\/\//.test(url || '') ? `<a href="${h(url)}" target="_blank" rel="noopener noreferrer">${h(text)}<span class="vh"> (opens a new tab)</span></a>` : h(text));
export const radios = (name, options, value, cls = '') => options.map(([v, label, hint]) => `<label class="tick ${cls}"><input type="radio" name="${name}" value="${h(v)}"${v === value ? ' checked' : ''}><span>${label}${hint ? `<small>${hint}</small>` : ''}</span></label>`).join('');
export const select = (id, name, options, value, first = '') => `<span class="select-box"><select class="f" id="${id}" name="${name}">${first ? `<option value="">${h(first)}</option>` : ''}${options.map(([v, label]) => `<option value="${h(v)}"${String(v) === String(value) ? ' selected' : ''}>${h(label)}</option>`).join('')}</select></span>`;
export const FACET = { head: ['Head', 'what they know'], hands: ['Hands', 'what they can do'], heart: ['Heart', 'how they carry it'] };
export const facetChip = (f) => `<span class="kchip">${icon(`facet-${f}`)}${h((FACET[f] || [f])[0])}: ${h((FACET[f] || ['', ''])[1])}</span>`;
export const KIND = { 'can-do': 'Can-do', way: 'Way to climb', credential: 'Credential', routine: 'Routine' };

// ---------- what this browser keeps ----------
// Families have no role in First Rungs: they use an app that has built it in. On a preview, this value means that the
// sample family app (family.js) is open instead of the mentor app.
export const OUTSIDE = 'family';
const blank = () => ({ role: '', session: null, profile: null, records: [], proposals: [], verified: {}, looked: {}, signals: [], check: { name: '', work: [] }, family: null, ledger: null, claims: [] });
export let st = blank();
try { st = { ...blank(), ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { /* nothing saved, or saving is blocked */ }
if (st.role === 'parent') st.role = OUTSIDE; // saved by an earlier preview
export const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch { flash('This browser is not saving your answers. Private browsing can cause this.'); } };
export function forget() { st = blank(); try { localStorage.removeItem(KEY); } catch { /* nothing to clear */ } }

// ---------- drawing ----------
export function flash(msg) { flash.at = Date.now(); const el = document.getElementById('flash'); el.textContent = msg; el.hidden = false; clearTimeout(flash.t); flash.t = setTimeout(() => { el.hidden = true; }, 5000); }
// A message belongs to the screen that follows it. The next move takes it away.
export const quiet = () => { if (Date.now() - (flash.at || 0) > 400) document.getElementById('flash').hidden = true; };
export const view = (html) => { app.innerHTML = html; const t = app.querySelector('h1'); if (t) { t.tabIndex = -1; t.focus({ preventScroll: true }); } window.scrollTo(0, 0); };
export const go = (hash) => { if (location.hash === hash) dispatchEvent(new HashChangeEvent('hashchange')); else location.hash = hash; };
// Moving without leaving a step behind, so that the phone's Back button never lands on a screen that sends you forward again.
// Each history entry carries its place in line (number()); mark() remembers one, and rewind() goes back to it.
let place = history.state?.fr ?? 0, swapping = false; const marks = {};
export const number = () => { const known = history.state?.fr; place = known ?? (swapping ? place : place + 1); swapping = false; if (known === undefined) history.replaceState({ fr: place }, ''); };
export const swap = (hash) => { if (location.hash === hash) return dispatchEvent(new HashChangeEvent('hashchange')); swapping = true; return location.replace(hash); };
export const mark = (name) => { marks[name] = place; };
export const rewind = (name, hash) => { const back = place - (marks[name] ?? place); delete marks[name]; if (back > 0) history.go(-back); else swap(hash); };
export const fail = (msg) => { const e = document.getElementById('err'); if (e) { e.textContent = msg; e.scrollIntoView({ block: 'center' }); } else flash(msg); };
export const OFFLINE = '<h1>The cards could not be loaded</h1><p>Check the connection, then try again. Your answers are saved in this browser.</p><p><button class="btn primary" type="button" data-act="retry">Try again</button></p>';
// Shares a link with the phone's own share sheet, or copies it.
export async function share(text, url) {
  try { if (navigator.share) { await navigator.share({ text, url }); return; } } catch (e) { if (e.name === 'AbortError') return; }
  await copy(url);
}
export async function copy(url) { try { await navigator.clipboard.writeText(url); flash('Link copied.'); } catch { flash('This browser could not copy the link.'); } }

// ---------- the made-up people of the preview ----------
// None of them is real. A field with a Ladder Maintainer here decides its own suggestions; every other field goes to the Lead.
export const PEOPLE = {
  dana: { name: 'Dana Reyes', field: 'skiing-field', field_name: 'Alpine Skiing', evidence: 'Level 2 instructor, in a public member lookup', interests: 'None' },
  rosa: { name: 'Rosa Alvarez', field: 'welding', field_name: 'Welding', evidence: 'Certified inspector, in a public directory', interests: 'None' },
  mikael: { name: 'Mikael Lind', field: 'baking-and-pastry', field_name: 'Baking and Pastry', evidence: 'No link given', interests: 'Sells an online course' },
  sam: { name: 'Sam Okafor', field: 'skiing-field', field_name: 'Alpine Skiing', evidence: 'Level 3 instructor, in a public member lookup', interests: 'None', verified: ['skiing-field'] },
  robin: { name: 'Robin Vale', maintains: ['skiing-field'] },
  lead: { name: 'The Lead Maintainer' },
};
export const MAINTAINERS = DEMO ? Object.fromEntries(Object.entries(PEOPLE).flatMap(([id, p]) => (p.maintains || []).map((l) => [l, id]))) : {};
export const ROLES = { mentor: 'Mentor', maintainer: 'Maintainer', lead: 'Lead' };
export const nameOf = (id) => PEOPLE[id]?.name || 'A reviewer';
export const verifiedIn = (id) => [...(PEOPLE[id]?.verified || []), ...(st.verified[id] || [])];
// The level of one person on one ladder. A field also covers the skill ladders that count toward it.
let fieldList = [];
export const fieldsOf = (ladder) => [ladder, ...fieldList.filter((f) => f.ladders.includes(ladder)).map((f) => f.id)];
export const levelOf = (id, ladder) => (fieldsOf(ladder).some((f) => MAINTAINERS[f] === id) ? 'maintainer' : fieldsOf(ladder).some((f) => verifiedIn(id).includes(f)) ? 'reviewer' : 'contributor');
export const maintainersFor = (ladder) => { const f = fieldsOf(ladder).find((x) => MAINTAINERS[x]); return f ? { [ladder]: MAINTAINERS[f] } : {}; };

// ---------- loading: the public feed, the field list, the public ways to climb, and the marked sample routines on a preview ----------
const cache = new Map();
export const getJson = (url) => { if (!cache.has(url)) cache.set(url, fetch(url, { credentials: 'same-origin' }).then((r) => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); }).catch((e) => { cache.delete(url); throw e; })); return cache.get(url); };
export const reload = () => cache.clear();
export const fields = async () => (fieldList = await getJson('/portal/fields.json'));
export const samples = () => (DEMO ? getJson('/portal/samples.json').then((x) => x.routines) : Promise.resolve([]));
// How many published ways to climb each ladder's file holds, and one ladder's own.
export const wayCounts = () => getJson('/portal/ways/index.json');
const publishedWays = async (id) => ((await wayCounts())[id] ? getJson(`/portal/ways/${encodeURIComponent(id)}.json`) : { ways: [], names: {} });
export const entryOf = async (id) => (await getJson('/feed/v1/index.json')).ladders.find((l) => l.id === id);
const merged = (id) => st.proposals.filter((p) => p.state === 'merged' && p.ladder === id);
const inFeed = (p) => ['can-do', 'credential'].includes(p.verdict === 'add' ? p.add.kind : p.kind);
// What a pull request can carry: everything but a routine, which has no public file yet.
export const isPublicKind = (p) => p.kind !== 'routine' && !p.sample;
// One ladder from the public feed. On a preview, changes that were merged in the demo show in it, in this browser only.
export async function ladderDoc(id) {
  const doc = await getJson(`/feed/v1/ladders/${encodeURIComponent(id)}.json`);
  return merged(id).filter(inFeed).reduce((d, p) => R.applyChange(d, p), doc);
}
export const publicDoc = (id) => getJson(`/feed/v1/ladders/${encodeURIComponent(id)}.json`);
// The rungs to choose from. Nothing is listed on a rung with a safety line, so a way to climb has fewer.
export const rungOptions = (doc, kind = '') => { const may = new Set(R.rungsFor(kind, doc.ladder, doc.rungs)); return doc.rungs.map((r) => [R.rungKey(doc.ladder, r), R.rungLabel(doc.ladder.size, r)]).filter(([k]) => may.has(k)); };
// Every card of one ladder, each with its version.
export async function ladderCards(id) {
  const [doc, { ways, names }, routines] = await Promise.all([ladderDoc(id), publishedWays(id), samples()]);
  let wayCards = [...ways.map((w) => R.publishedCard(w, doc.ladder, doc.rungs, names)), ...routines.filter((w) => w.ladder === id).map((w) => R.wayCard(w, doc.ladder, doc.rungs))];
  for (const p of merged(id).filter((x) => !inFeed(x))) {
    if (p.verdict === 'add' && p.add.kind === 'way') { if (p.add.steps) wayCards.push(R.publishedCard(R.newWay(R.wayId(id, p.add.name), doc.ladder, p.add), doc.ladder, doc.rungs)); continue; }
    if (p.verdict === 'add') wayCards.push(R.wayCard({ id: `sample-added-${p.pid}`, sample: true, ladder: id, rung: p.add.rung, name: p.add.name, shape: 'Practice', whatItIs: p.add.what, repeat: { often: p.add.often } }, doc.ladder, doc.rungs));
    else wayCards = wayCards.map((c) => (c.id === p.id ? R.applyToWay(c, p, doc.rungs, doc.ladder) : c)).filter(Boolean);
  }
  // A rung that gained a safety line in the demo's pretend merge loses its activities, as the pull request says.
  wayCards = wayCards.flatMap((c) => { if (!c.published) return [c]; const helps = R.openHelps(c.helps, doc.ladder, doc.rungs); return helps.length === c.helps.length ? [c] : helps[0]?.ladder === id ? [R.publishedCard({ ...c, summary: c.what, helps }, doc.ladder, doc.rungs, names)] : []; });
  const cards = [...R.canDoCards(doc.ladder, doc.rungs), ...R.credentialCards(doc.ladder, doc.rungs), ...wayCards];
  return Promise.all(cards.map(async (c) => ({ ...c, version: await R.versionOf(c) })));
}

// ---------- the server ----------
export async function api(body, level = 'contributor') {
  const r = await fetch('/api/portal/', { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...body, ...(DEMO ? { demo: { level } } : { session: st.session }) }) });
  const j = await r.json(); // a page instead of JSON means the function is not there: treated as offline by callers
  if (r.status === 401 && !DEMO) { st.session = null; save(); } // signed out, but unsent answers stay
  if (!j.ok) throw Object.assign(new Error(j.error || 'Not sent.'), { results: j.results, why: j.why, status: r.status });
  return j;
}

// ---------- parts of a card that more than one screen shows ----------
const HAZARD = { none: 'No hazard', low: 'Low hazard', moderate: 'Moderate hazard', high: 'High hazard', unknown: 'Hazard not set' };
const ADULT = { present: 'Beside the learner the whole time', nearby: 'Within earshot, able to step in', trained: 'A qualified instructor runs it', none: 'Not needed' };
export const hazardWord = (card) => HAZARD[R.hazardOf(card)] || HAZARD.unknown;
const gateText = (why) => h(String(why).replace(/^Safety Gate(?: \(ratified[^)]*\))?[.:]?\s*/, '').replace(/^./, (c) => c.toUpperCase()));
export const gateBox = (why, tier, extra = '') => `<div class="psafe"><b>${icon(tier === 'note' ? 'safety' : 'safety-gate')}${tier === 'note' ? 'Safety note' : 'Safety Gate'}</b><p>${gateText(why)}</p>${extra}</div>`;
export function safetyBlock(card) {
  if (card.kind === 'can-do') return card.safety.map((s) => gateBox(s.why, s.tier)).join('');
  if (card.kind === 'credential') return card.gate ? '<div class="psafe"><b>Part of a Safety Gate</b><p>A Safety Gate on this rung asks for this credential. Only a verified Reviewer or the Ladder Maintainer can approve it.</p></div>' : '';
  if (card.published) return `<div class="psafe"><b>${icon('safety')}Draft, and not reviewed</b><p>Written and checked with AI. No expert has reviewed it. A parent or caregiver decides what suits the learner and supervises.</p><p>It has no hazard level yet, so nobody can sign it off. "Looks right" is kept as advice. If any step could hurt a learner, tap "Needs a change" and say so.</p></div>`;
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
  return `<div class="psafe"><b>${icon('safety-gate')}Safety: ${hazardWord(card)}</b><dl>${rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>${gaps.length ? `<p><b>Missing:</b> ${h(gaps.join(', '))}. It cannot be signed off until this is filled in.</p>` : ''}</div>`;
}
const chips = (items) => `<p class="chips2">${items.filter(Boolean).join('')}</p>`;
export function cardBody(card, { heading = 'h1' } = {}) {
  const H = heading, sample = card.sample ? '<span class="kchip draft">Sample, not real</span>' : '';
  if (card.kind === 'can-do') return `${chips([facetChip(card.facet)])}<${H}>${h(card.text)}</${H}><h2>How a mentor checks it</h2><p>${h(card.mentor_check) || 'Not written yet.'}</p>`;
  if (card.kind === 'credential') return `${chips(['<span class="kchip">Credential</span>'])}<${H}>${h(card.name)}</${H}><p>Issued by ${h(card.issuer)}.</p>
<h2>Three things to check</h2><ol><li>Is this the right credential for the field?</li><li>Does it belong at ${h(card.rung_label.split(':')[0].toLowerCase())}?</li><li>Does its link open the right page?</li></ol>
${card.url ? `<p><a class="btn secondary" href="${h(card.url)}" target="_blank" rel="noopener noreferrer">Open the link${icon('external-link')}<span class="vh"> (new tab)</span></a></p>` : '<p><b>No link yet.</b></p>'}${card.note ? `<details><summary>The ladder's note</summary><p>${h(card.note)}</p></details>` : ''}`;
  if (card.published) return `${chips(['<span class="kchip draft">Draft</span>', '<span class="kchip">Way to climb</span>', `<span class="kchip">${h(card.time.replace(/^./, (c) => c.toUpperCase()))}</span>`])}<${H}>${h(card.name)}</${H}><p>${h(card.what)}</p>
<h2>Steps</h2><ol class="steps">${card.steps.map((s) => `<li><b>${h(s.name)}</b>${s.who ? ` <span class="hint">${{ family: 'With the family', parent: 'For the parent' }[s.who]}</span>` : ''}${list(s.do.map(h))}</li>`).join('')}</ol>
<h2>Practices</h2>${card.builds.length ? list(card.builds.map(h)) : '<p>The rung as a whole.</p>'}${card.also.length ? `<p class="hint">Also listed on ${h(card.also.join('; '))}.</p>` : ''}`;
  const rep = card.repeat;
  return `${chips([sample, '<span class="kchip">Routine</span>'])}<${H}>${h(card.name)}</${H}><p>${h(card.what)}</p>
${rep ? `<dl class="repeat"><dt>How often</dt><dd>${h(rep.often)}</dd>${rep.length ? `<dt>How long</dt><dd>${h(rep.length)}</dd>` : ''}${rep.until ? `<dt>Until</dt><dd>${h(rep.until)}</dd>` : ''}</dl>` : ''}
${card.steps.length ? `<h2>Steps</h2><ol>${card.steps.map((x) => `<li>${h(x)}</li>`).join('')}</ol>` : ''}${card.builds.length ? `<h2>Builds</h2>${list(card.builds.map(h))}` : ''}`;
}
