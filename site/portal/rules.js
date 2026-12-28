// The review portal's rules (docs/PORTAL.md), in one place: what a card is, which version of it a reviewer saw,
// the order of the queue, who may sign off what, and when a sign-off stops counting. Pure functions with no
// network and no storage. The page (site/portal/portal.js) and the server (api/portal.js) both use this file,
// so the screen can never promise what the server refuses. The server's answer is the one that counts. Apache-2.0.

export const VERDICTS = ['right', 'change', 'remove', 'move', 'not-mine']; // a missing item is a separate thing: checkAddition()
export const KINDS = ['can-do', 'way', 'credential', 'routine'];
export const PITCHES = ['easy', 'right', 'hard']; // api/review.js: pitched too low, about right, pitched too high
export const LEVELS = ['contributor', 'reviewer', 'maintainer'];
export const MAX_FIELDS = 3;
export const MAX_NOTE = 1000;
export const MAX_EDIT = 4000;

// ---------- cards ----------
const WAY_TYPES = { Project: 1, Practice: 1, Outing: 1, Service: 1, Job: 1, 'Sign-off': 1 };
// A rung is keyed by its number on a field ladder and by its slug on a skill ladder; credentials name a skill rung by its order.
export const rungKey = (ladder, r) => String(ladder.size === 'skill' ? r.slug : r.rung);
export const rungNumber = (ladder, r) => Number(ladder.size === 'skill' ? r.order : r.rung);
export const rungLabel = (size, r) => (size === 'skill' ? `Rung ${r.order}` : `Rung ${r.rung}`) + (r.title ? `: ${r.title}` : '');

// How far up its field a rung sits, 0 to 100. A skill ladder's rungs are spread up to the field rung it counts toward.
export function depthOf(ladder, rung, rungCount) {
  if (ladder.size !== 'skill') return Number(rung.rung) || 0;
  const top = Number((ladder.counts_toward || [])[0]?.rung) || 50;
  return Math.round((top * Number(rung.order || 1)) / Math.max(1, rungCount));
}

// The can-dos of one published ladder. `ladder` is its header and `rungs` its rungs, from the public feed or from
// ladders/ on disk: both give the same cards (tests/portal.test.mjs).
export function canDoCards(ladder, rungs) {
  return rungs.flatMap((r) => (r.can_dos || []).map((c) => ({
    kind: 'can-do', id: c.id, ladder: ladder.id, ladder_name: ladder.name,
    rung: String(ladder.size === 'skill' ? r.slug : r.rung), rung_label: rungLabel(ladder.size, r), rung_title: r.title || '',
    depth: depthOf(ladder, r, rungs.length),
    facet: c.facet, text: String(c.text || '').trim(), mentor_check: String(c.mentor_check || '').trim(),
    safety: (r.safety || []).filter((s) => s.can_do === c.id).map((s) => ({ tier: s.tier || 'gate', why: String(s.why || '').trim() })),
  })));
}

// The credentials a ladder maps to its rungs (credential_crosswalk). A credential that a Safety Gate on its rung asks for
// counts as safety: changing it changes the gate.
const slugOf = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export function credentialCards(ladder, rungs) {
  const used = new Map();
  return (ladder.credential_crosswalk || []).map((c) => {
    const base = `credential-${ladder.id}-${slugOf(c.credential)}`, n = (used.get(base) || 0) + 1; used.set(base, n);
    const r = rungs.find((x) => String(rungNumber(ladder, x)) === String(c.rung));
    return {
      kind: 'credential', id: n > 1 ? `${base}-${n}` : base, ladder: ladder.id, ladder_name: ladder.name,
      rung: r ? rungKey(ladder, r) : String(c.rung), rung_label: r ? rungLabel(ladder.size, r) : `Rung ${c.rung}`, depth: r ? depthOf(ladder, r, rungs.length) : Number(c.rung) || 0,
      name: String(c.credential).trim(), issuer: String(c.issuer || '').trim(), url: c.url || '', note: String(c.note || '').trim(),
      gate: /Safety Gate/i.test(c.note || '') || (r?.safety || []).some((s) => s.tier !== 'note' && String(s.why).includes(c.credential)),
    };
  });
}

// ---------- the published ways to climb (ways-to-climb/<ladder>.json, docs/WAYS-TO-CLIMB.md) ----------
export const WAY_TIMES = ['a weekend', 'a week or two', 'a few weeks', 'a season', 'ongoing'];
const NOT_IN_WAYS = /https?:|www\.|\$\d/i; // tools/ways-to-climb.mjs refuses these
// Nothing is listed on a rung that carries a Safety Gate or a parent note until a qualified person has reviewed it.
export const holdsWays = (r) => !(r.safety || []).length;
// What an activity still helps with once the rungs of `ladder` that carry a safety line are taken off it, this ladder's own rungs first.
export const openHelps = (helps, ladder, rungs) => helps.filter((h) => h.ladder !== ladder.id || !rungs.some((r) => rungKey(ladder, r) === String(h.rung) && !holdsWays(r))).sort((a, b) => (b.ladder === ladder.id) - (a.ladder === ladder.id));
// The rungs an item of this kind may sit on, as rung keys.
export const rungsFor = (kind, ladder, rungs) => rungs.filter((r) => kind !== 'way' || holdsWays(r)).map((r) => rungKey(ladder, r));
// One activity as a card, on the ladder whose file holds it and at its first rung, so nobody is asked about it twice.
// `names` gives the other ladders' rungs it also helps with, for the page only. The files hold no hazard level yet, so it is unset.
export function publishedCard(way, ladder, rungs, names = {}) {
  const at = (h) => (h.ladder === ladder.id ? rungs.find((r) => rungKey(ladder, r) === String(h.rung)) : null), r = at(way.helps[0]);
  const built = way.helps.flatMap((h) => (at(h)?.can_dos || []).filter((c) => h.can_dos.includes(c.id)));
  return {
    kind: 'way', published: true, id: way.id, ladder: ladder.id, ladder_name: ladder.name,
    rung: String(way.helps[0].rung), rung_label: r ? rungLabel(ladder.size, r) : `Rung ${way.helps[0].rung}`, depth: r ? depthOf(ladder, r, rungs.length) : 0,
    helps: way.helps, builds: built.map((c) => c.text), also: way.helps.slice(1).map((h) => (at(h) ? rungLabel(ladder.size, at(h)) : names[`${h.ladder}@${h.rung}`])).filter(Boolean),
    name: way.name, what: way.summary, time: way.time, steps: way.steps, safety_review: false, safety: null, sample: false,
  };
}

// Named, not numbered: the numbers belong to the drafts, and an ID is never used twice.
export const wayId = (ladderId, name) => `fr-${ladderId}-${String(name).normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'new'}`;
// A suggested activity in the public files' own format.
export const newWay = (id, ladder, add) => ({ id, name: add.name, summary: add.what, time: add.time, steps: [{ name: 'What to do', do: add.steps }], helps: [{ ladder: ladder.id, rung: ladder.size === 'skill' ? add.rung : Number(add.rung), can_dos: [] }] });

// One way to climb in the private drafts' format, which the marked sample routines in site/portal/samples.json use too.
// A routine is a Practice with a `repeat`: how often, for how long, and what the learner should see change (docs/PORTAL.md).
export function wayCard(way, ladder, rungs) {
  const r = rungs.find((x) => String(ladder.size === 'skill' ? x.slug : x.rung) === String(way.rung));
  return {
    kind: way.repeat ? 'routine' : 'way', id: way.id, ladder: ladder.id, ladder_name: ladder.name,
    rung: String(way.rung), rung_label: r ? rungLabel(ladder.size, r) : `Rung ${way.rung}`, depth: r ? depthOf(ladder, r, rungs.length) : 0,
    can_do_ids: [...(way.can_do_ids || [])], builds: (r?.can_dos || []).filter((c) => (way.can_do_ids || []).includes(c.id)).map((c) => c.text),
    name: way.name, type: way.shape, what: way.whatItIs,
    steps: (way.targets || []).flatMap((t) => (t.tasks || []).map((x) => x.name)),
    safety_review: way.safety_review === true, safety: way.safety || null, sample: way.sample === true,
    ...(way.repeat ? { repeat: { often: way.repeat.often || '', length: way.repeat.length || '', until: way.repeat.until || '' } } : {}),
  };
}

// ---------- the version a reviewer saw ----------
// Only what a reviewer judges is hashed: a change to any of it makes a new version, and a new version needs a new sign-off.
const VERSIONED = { 'can-do': ['kind', 'id', 'rung', 'facet', 'text', 'mentor_check', 'safety'], way: ['kind', 'id', 'rung', 'can_do_ids', 'builds', 'name', 'type', 'what', 'steps', 'safety_review', 'safety', 'time', 'helps'] };
VERSIONED.routine = [...VERSIONED.way, 'repeat'];
VERSIONED.credential = ['kind', 'id', 'rung', 'name', 'issuer', 'url', 'note'];
const stable = (v) => (Array.isArray(v) ? `[${v.map(stable).join(',')}]`
  : v && typeof v === 'object' ? `{${Object.keys(v).sort().map((k) => `${JSON.stringify(k)}:${stable(v[k])}`).join(',')}}`
    : JSON.stringify(v ?? null));
export async function versionOf(card) {
  const text = stable(Object.fromEntries(VERSIONED[card.kind].map((k) => [k, card[k]])));
  const digest = await globalThis.crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
export const shortVersion = (v) => String(v).slice(0, 12);

// ---------- safety ----------
export const isWay = (card) => card.kind === 'way' || card.kind === 'routine';
export const hazardOf = (card) => (isWay(card) ? card.safety?.hazard || 'unknown' : null);
// True where only a verified Reviewer or a Ladder Maintainer can approve. Anything unclear counts as a hazard.
export function needsVerified(card) {
  if (card.kind === 'can-do') return card.safety.some((s) => s.tier !== 'note');
  if (card.kind === 'credential') return card.gate;
  return card.safety_review || !['none', 'low'].includes(hazardOf(card));
}
// What a safety block still lacks for its hazard. A way to climb with an incomplete block cannot be signed off.
export function missingSafety(card) {
  if (!isWay(card)) return [];
  const s = card.safety || {};
  if (!['none', 'low', 'moderate', 'high'].includes(s.hazard)) return ['hazard'];
  if (s.hazard === 'none') return [];
  const has = {
    min_age: Number.isFinite(s.min_age), adult: Boolean(s.adult), 'stop signs': Boolean(s.conditions?.stop_if?.length), emergency: Boolean(s.emergency?.call), sources: Boolean(s.sources?.length),
    ...(s.hazard === 'low' ? {} : { prerequisites: Array.isArray(s.prerequisites), gear: Array.isArray(s.gear), conditions: Boolean(s.conditions?.ok), legal: Boolean(s.legal) }),
  };
  return Object.keys(has).filter((k) => !has[k]);
}

// ---------- who may sign off ----------
// What one answer amounts to. Only a verified Reviewer or a Ladder Maintainer signs off; a Contributor's
// "Looks right" is kept as advice and approves nothing.
export function outcomeOf(card, level, verdict) {
  if (!VERDICTS.includes(verdict)) throw new Error('unknown verdict');
  if (verdict === 'not-mine') return { outcome: 'skipped' };
  if (verdict !== 'right') return { outcome: 'change' };
  if (level !== 'reviewer' && level !== 'maintainer') return { outcome: 'advice', reason: needsVerified(card) ? 'needs-verified' : 'contributor' };
  if (missingSafety(card).length) return { outcome: 'advice', reason: 'safety-incomplete' };
  return { outcome: 'sign-off' };
}

// Draft → Under review → Expert reviewed, for one card at its current version. A sign-off counts only for the version
// it was given on, and not while a verified person's change to that version is open. A ladder's own status is never
// moved by this: that takes two Ladder Maintainers (CONTRIBUTING.md).
export function statusOf(version, records) {
  const real = records.filter((r) => r.outcome !== 'skipped');
  const now = real.filter((r) => r.version === version);
  const verified = (r) => r.level === 'reviewer' || r.level === 'maintainer';
  if (now.some((r) => r.outcome === 'sign-off' && verified(r)) && !now.some((r) => r.outcome === 'change' && verified(r))) return 'Expert reviewed';
  return real.length ? 'Under review' : 'Draft';
}

// ---------- the queue ----------
const HAZARD_ORDER = { high: 0, unknown: 1, moderate: 2 };
export const recordKey = (id, version) => `${id}@${version}`;
// Cards still to review, best first: a flagged safety block (high hazard first), then the rest by rung,
// lowest first. The lowest rungs stand in for "the rungs families climb most": First Rungs holds no record of who
// climbs what. `cards` carry their `version`; `seen` holds the recordKey of every answer, so no version is asked twice.
export function queueOf(cards, seen, fieldLadders = null) {
  const rank = (c) => (isWay(c) && !c.published && needsVerified(c) ? 0 : 1);
  return cards
    .filter((c) => (!fieldLadders || fieldLadders.has(c.ladder)) && !seen.has(recordKey(c.id, c.version)))
    .sort((a, b) => rank(a) - rank(b)
      || (rank(a) === 0 ? (HAZARD_ORDER[hazardOf(a)] ?? 3) - (HAZARD_ORDER[hazardOf(b)] ?? 3) : 0)
      || a.depth - b.depth || a.ladder.localeCompare(b.ladder) || (a.kind === b.kind ? 0 : a.kind === 'can-do' ? -1 : 1) || a.id.localeCompare(b.id, 'en', { numeric: true }));
}

const isHttps = (u) => /^https:\/\/[^\s]+$/.test(u);

// ---------- edits: before → after ----------
// The parts of a card an edit may change, each as plain text.
export function partsOf(card) {
  if (card.kind === 'can-do') return [
    { part: 'text', label: 'The can-do', value: card.text }, { part: 'mentor_check', label: 'How a mentor checks it', value: card.mentor_check },
    ...card.safety.map((s, i) => ({ part: `safety.${i}`, label: s.tier === 'note' ? 'Safety note' : 'Safety Gate', value: s.why, safety: true })),
  ];
  if (card.kind === 'credential') return [
    { part: 'name', label: 'The credential', value: card.name, safety: card.gate }, { part: 'issuer', label: 'Who issues it', value: card.issuer, safety: card.gate },
    { part: 'url', label: 'The link', value: card.url }, { part: 'note', label: 'The note', value: card.note, safety: card.gate },
  ].map((p) => (p.safety ? p : { part: p.part, label: p.label, value: p.value }));
  const s = card.safety || {};
  return [
    { part: 'name', label: 'Name', value: card.name }, { part: 'what', label: 'What it is', value: card.what },
    ...(card.repeat ? [{ part: 'repeat.often', label: 'How often', value: card.repeat.often }, { part: 'repeat.length', label: 'How long each time', value: card.repeat.length }, { part: 'repeat.until', label: 'Until', value: card.repeat.until }] : []),
    ...(card.published ? [{ part: 'time', label: 'How long it takes', value: card.time }] : []),
    ...card.steps.flatMap((x, i) => (card.published ? [{ part: `steps.${i}.name`, label: `Step ${i + 1}`, value: x.name }, ...x.do.map((t, j) => ({ part: `steps.${i}.do.${j}`, label: `Step ${i + 1}, task ${j + 1}`, value: t }))] : [{ part: `steps.${i}`, label: `Step ${i + 1}`, value: x }])),
    ...(s.conditions?.ok ? [{ part: 'safety.ok', label: 'Conditions', value: s.conditions.ok, safety: true }] : []),
    ...(s.conditions?.stop_if || []).map((x, i) => ({ part: `safety.stop_if.${i}`, label: 'Stop if', value: x, safety: true })),
    ...(s.gear || []).map((g, i) => ({ part: `safety.gear.${i}`, label: `Gear: ${g.item}`, value: g.fit, safety: true })),
    ...(s.legal ? [{ part: 'safety.legal', label: 'The law', value: s.legal, safety: true }] : []),
  ];
}
// Checks an edit against the card itself and returns { edit } or { error }. "before" always comes from the card, never
// from the sender. An edit to a safety part is marked: removing or weakening a gate needs the steering group.
export function checkEdit(card, raw) {
  const p = partsOf(card).find((x) => x.part === raw?.part);
  if (!p) return { error: 'That part of the card does not exist.' };
  const after = String(raw.after ?? '').replace(/\s+/g, ' ').trim();
  if (!after) return { error: 'The new wording is empty.' };
  if (after.length > MAX_EDIT) return { error: 'The new wording is too long.' };
  if (after === p.value) return { error: 'The new wording is the same as the old.' };
  if (card.kind === 'can-do' && p.part === 'text' && !after.startsWith('Can ')) return { error: 'A can-do starts with "Can".' };
  if (p.part === 'url' && !isHttps(after)) return { error: 'The link starts with https://' };
  if (card.published && p.part === 'time' && !WAY_TIMES.includes(after)) return { error: `Use one of these: ${WAY_TIMES.join(', ')}.` };
  if (card.published && NOT_IN_WAYS.test(after)) return { error: 'A way to climb holds no links or prices.' };
  return { edit: { part: p.part, label: p.label, before: p.value, after, ...(p.safety ? { touches_safety: true } : {}) } };
}

export const isWayType = (t) => Object.hasOwn(WAY_TYPES, t);

// ---------- a missing item ----------
export const FACETS = ['head', 'hands', 'heart'];
const oneLine = (v, max) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, max);
// Checks a suggested addition and returns { add } or { error }. `rungs` are the rung keys it may use (rungsFor). Whether it carries
// real risk is asked, never guessed: anything but a plain "no" counts as a hazard.
export function checkAddition(raw, rungs) {
  const a = { kind: raw?.kind, rung: String(raw?.rung ?? ''), risk: raw?.risk === 'no' ? 'no' : raw?.risk === 'yes' ? 'yes' : 'unsure' };
  if (!KINDS.includes(a.kind)) return { error: 'Choose what is missing.' };
  if (!rungs.map(String).includes(a.rung)) return { error: a.kind === 'way' && a.rung ? 'Choose another rung. This one has a safety line, so nothing is listed there before a review.' : 'Choose a rung.' };
  if (a.kind === 'can-do') {
    Object.assign(a, { facet: raw.facet, text: oneLine(raw.text, 600), mentor_check: oneLine(raw.mentor_check, 600) });
    if (!FACETS.includes(a.facet)) return { error: 'Choose Head, Hands or Heart.' };
    if (!a.text.startsWith('Can ')) return { error: 'A can-do starts with "Can".' };
    if (!a.mentor_check) return { error: 'Say how a mentor checks it.' };
    if (raw.gate) a.gate = oneLine(raw.gate, 600);
  } else if (a.kind === 'credential') {
    Object.assign(a, { name: oneLine(raw.name, 200), issuer: oneLine(raw.issuer, 200), url: oneLine(raw.url, 500) });
    if (!a.name || !a.issuer) return { error: 'Name the credential and who issues it.' };
    if (!isHttps(a.url)) return { error: 'The link starts with https://' };
  } else {
    Object.assign(a, { name: oneLine(raw.name, 200), what: oneLine(raw.what, 1000) }, a.kind === 'routine' ? { often: oneLine(raw.often, 200) } : {});
    if (!a.name || !a.what) return { error: 'Give it a name and say what the learner does.' };
    if (a.kind === 'routine' && !a.often) return { error: 'Say how often.' };
    if (a.kind === 'way') {
      a.time = raw.time; a.steps = (Array.isArray(raw.steps) ? raw.steps : String(raw.steps ?? '').split('\n')).map((x) => oneLine(x, 300)).filter(Boolean).slice(0, 12);
      if (!WAY_TIMES.includes(a.time)) return { error: 'Choose how long it takes.' };
      if (!a.steps.length) return { error: 'Say what to do, one step on each line.' };
      if (NOT_IN_WAYS.test([a.name, a.what, ...a.steps].join('\n'))) return { error: 'A way to climb holds no links or prices.' };
    }
  }
  return { add: a };
}

// ---------- proposals: who decides, and what they may accept ----------
// A proposal is { verdict: change | remove | move | add, card facts, edit | to_rung | add, note, by, level, state }.
export const STATES = ['open', 'passed', 'accepted', 'merged', 'declined'];
// A field with a Ladder Maintainer decides its own. Every other field goes to the Lead Maintainer.
export const deciderOf = (ladderId, maintainers) => (maintainers[ladderId] ? 'maintainer' : 'lead');
// True where a wrong change could hurt someone: a moderate, high or unclear hazard, or any safety line.
export const isHazardous = (p) => Boolean(p.hazard || p.edit?.touches_safety || (p.verdict === 'add' && p.add?.risk !== 'no'));
// A Safety Gate would be reworded or removed. A move keeps its gate with it. A Ladder Maintainer cannot decide this alone.
export const touchesGate = (p) => Boolean(p.edit?.touches_safety || (p.verdict === 'remove' && p.gated));
// The public files have no place for an activity's own safety lines, so a new one that may carry a risk cannot go in yet.
export const riskyWay = (p) => p.verdict === 'add' && p.add?.kind === 'way' && p.add.risk !== 'no';
// `who` is { role: 'maintainer' | 'lead', id }.
// Returns { ok: true } or { ok: false, why: 'closed' | 'own' | 'not-yours' | 'gate' | 'needs-verified' | 'risky-way' }.
export function canAccept(p, who, { maintainers = {}, proposerLevel = 'contributor' } = {}) {
  if (p.state !== 'open' && p.state !== 'passed') return { ok: false, why: 'closed' };
  if (p.by_id && p.by_id === who.id) return { ok: false, why: 'own' };
  if (who.role === 'maintainer') {
    if (maintainers[p.ladder] !== who.id || p.state === 'passed') return { ok: false, why: 'not-yours' };
    return riskyWay(p) ? { ok: false, why: 'risky-way' } : touchesGate(p) ? { ok: false, why: 'gate' } : { ok: true };
  }
  if (who.role !== 'lead' || (deciderOf(p.ladder, maintainers) === 'maintainer' && p.state !== 'passed')) return { ok: false, why: 'not-yours' };
  if (riskyWay(p)) return { ok: false, why: 'risky-way' };
  // The Lead Maintainer is not an expert in every field: a hazard needs someone verified in it, or the field's own maintainer, who supports it.
  // Passing on a Safety Gate says that the maintainer supports it; passing on for a declared interest says nothing about the change.
  const verified = ['reviewer', 'maintainer'].includes(proposerLevel) || (p.state === 'passed' && p.passed_for === 'gate');
  return isHazardous(p) && !verified ? { ok: false, why: 'needs-verified' } : { ok: true };
}

// ---------- what an accepted change does to a ladder ----------
// Returns a copy of a ladder document ({ ladder, rungs }) with one change in it. The preview uses it to show the ladder
// after a merge; the pull request itself is prepared from the files (api/_portal-change.js). A moved can-do takes its
// safety lines along and gets a new ID on its new rung, because IDs are permanent and name their rung.
export function nextId(ladder, rung, facet, taken) {
  const part = ladder.size === 'skill' ? String(rung.order) : String(rung.rung).padStart(2, '0');
  const base = `${ladder.id}-${part}-${facet}-`;
  const n = Math.max(0, ...[...taken].filter((id) => id.startsWith(base)).map((id) => Number(id.slice(base.length)) || 0));
  return `${base}${n + 1}`;
}
export function applyChange(doc, p) {
  const d = structuredClone(doc), { ladder, rungs } = d;
  // What earlier changes to this copy did, so that a later one still finds a can-do that moved or a credential that was renamed.
  d.moved ||= {}; d.creds ||= credentialCards(ladder, rungs).map((c) => c.id);
  if (d.moved[p.id]) p = { ...p, id: d.moved[p.id] };
  const kind = p.verdict === 'add' ? p.add.kind : p.kind, at = (k) => rungs.find((r) => rungKey(ladder, r) === String(k));
  const taken = new Set(rungs.flatMap((r) => (r.can_dos || []).map((c) => c.id)));
  if (kind === 'can-do') {
    if (p.verdict === 'add') { const r = at(p.add.rung); if (r) r.can_dos.push({ id: nextId(ladder, r, p.add.facet, taken), facet: p.add.facet, text: p.add.text, mentor_check: p.add.mentor_check }); if (r && p.add.gate) r.safety = [...(r.safety || []), { can_do: r.can_dos.at(-1).id, tier: 'gate', why: p.add.gate }]; return d; }
    const r = rungs.find((x) => (x.can_dos || []).some((c) => c.id === p.id)); if (!r) return d;
    const c = r.can_dos.find((x) => x.id === p.id), own = (r.safety || []).filter((s) => s.can_do === p.id);
    if (p.verdict === 'change' && p.edit) { const m = /^safety\.(\d+)$/.exec(p.edit.part); if (m) { if (own[m[1]]) own[m[1]].why = p.edit.after; } else c[p.edit.part] = p.edit.after; }
    if (p.verdict === 'remove' || p.verdict === 'move') {
      const to = p.verdict === 'move' ? at(p.to_rung) : null; if (p.verdict === 'move' && !to) return d;
      r.can_dos = r.can_dos.filter((x) => x !== c); r.safety = (r.safety || []).filter((s) => s.can_do !== p.id);
      if (to) { const id = nextId(ladder, to, c.facet, taken); d.moved[p.id] = id; to.can_dos.push({ ...c, id }); to.safety = [...(to.safety || []), ...own.map((s) => ({ ...s, can_do: id }))]; }
    }
  }
  if (kind === 'credential') {
    ladder.credential_crosswalk ||= [];
    if (p.verdict === 'add') { ladder.credential_crosswalk.push({ credential: p.add.name, issuer: p.add.issuer, rung: rungNumber(ladder, at(p.add.rung)), url: p.add.url, note: '' }); d.creds.push(null); return d; }
    const known = d.creds.indexOf(p.id), i = known >= 0 ? known : credentialCards(ladder, rungs).findIndex((c) => c.id === p.id); if (i < 0) return d;
    if (p.verdict === 'remove') d.creds.splice(i, 1);
    if (p.verdict === 'remove') ladder.credential_crosswalk.splice(i, 1);
    if (p.verdict === 'move') ladder.credential_crosswalk[i].rung = rungNumber(ladder, at(p.to_rung));
    if (p.verdict === 'change' && p.edit) ladder.credential_crosswalk[i][p.edit.part === 'name' ? 'credential' : p.edit.part] = p.edit.after;
  }
  return d;
}
// A rung holds 3 to 6 can-dos, with at least one each for Head, Hands and Heart (tools/check.mjs, check 3).
export function rungProblems(doc) {
  return doc.rungs.filter((r) => (r.can_dos || []).length).flatMap((r) => {
    const n = r.can_dos.length, name = rungLabel(doc.ladder.size, r).split(':')[0], out = [];
    if (n < 3 || n > 6) out.push(`${name} would hold ${n} can-dos. A rung holds 3 to 6.`);
    for (const [f, w] of [['head', 'Head'], ['hands', 'Hands'], ['heart', 'Heart']]) if (!r.can_dos.some((c) => c.facet === f)) out.push(`${name} would have no ${w} can-do.`);
    return out;
  });
}

// The first rung of an activity becomes `rung`. Its can-dos were on the old rung, so it helps with the new one as a whole.
export const movedHelps = (helps, rung) => [{ ladder: helps[0].ladder, rung, can_dos: [] }, ...helps.slice(1).filter((h) => h.ladder !== helps[0].ladder || String(h.rung) !== String(rung))];
// `part` is steps.<n>.name or steps.<n>.do.<m>.
export function setStep(steps, part, value) { const [, i, key, j] = part.split('.'); if (key === 'name') steps[i].name = value; else steps[i].do[j] = value; }
// The same for a way to climb or a routine, as a card. Returns the changed card, or null when it is gone.
export function applyToWay(card, p, rungs, ladder) {
  if (p.verdict === 'remove') return null;
  const c = structuredClone(card);
  if (p.verdict === 'move') { const r = rungs.find((x) => rungKey(ladder, x) === String(p.to_rung)); return r ? { ...c, ...(c.published ? { helps: movedHelps(c.helps, ladder.size === 'skill' ? r.slug : r.rung), builds: [] } : {}), rung: rungKey(ladder, r), rung_label: rungLabel(ladder.size, r), depth: depthOf(ladder, r, rungs.length) } : c; }
  if (!p.edit) return c;
  const [a, b, n] = p.edit.part.split('.'), v = p.edit.after, s = c.safety;
  if (a === 'name' || a === 'what' || a === 'time') c[a] = v;
  else if (a === 'steps' && c.published) setStep(c.steps, p.edit.part, v);
  else if (a === 'steps') c.steps[b] = v;
  else if (a === 'repeat') c.repeat[b] = v;
  else if (b === 'ok') s.conditions.ok = v; else if (b === 'stop_if') s.conditions.stop_if[n] = v; else if (b === 'gear') s.gear[n].fit = v; else if (b === 'legal') s.legal = v;
  return c;
}
