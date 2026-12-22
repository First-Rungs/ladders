// The review portal's rules (docs/PORTAL.md), in one place: what a card is, which version of it a reviewer saw,
// the order of the queue, who may sign off what, and when a sign-off stops counting. Pure functions with no
// network and no storage. The page (site/portal/portal.js) and the server (api/portal.js) both use this file,
// so the screen can never promise what the server refuses. The server's answer is the one that counts. Apache-2.0.

export const VERDICTS = ['right', 'change', 'remove', 'not-mine'];
export const PITCHES = ['easy', 'right', 'hard']; // api/review.js: pitched too low, about right, pitched too high
export const LEVELS = ['contributor', 'reviewer', 'maintainer'];
export const MAX_FIELDS = 3;
export const MAX_NOTE = 1000;
export const MAX_EDIT = 4000;

// ---------- cards ----------
const WAY_TYPES = { Project: 1, Practice: 1, Outing: 1, Service: 1, Job: 1, 'Sign-off': 1 };
const rungLabel = (size, r) => (size === 'skill' ? `Rung ${r.order}` : `Rung ${r.rung}`) + (r.title ? `: ${r.title}` : '');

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

// One way to climb, from the private drafts' format (or the marked samples in site/portal/samples.json).
export function wayCard(way, ladder, rungs) {
  const r = rungs.find((x) => String(ladder.size === 'skill' ? x.slug : x.rung) === String(way.rung));
  return {
    kind: 'way', id: way.id, ladder: ladder.id, ladder_name: ladder.name,
    rung: String(way.rung), rung_label: r ? rungLabel(ladder.size, r) : `Rung ${way.rung}`, depth: r ? depthOf(ladder, r, rungs.length) : 0,
    can_do_ids: [...(way.can_do_ids || [])], builds: (r?.can_dos || []).filter((c) => (way.can_do_ids || []).includes(c.id)).map((c) => c.text),
    name: way.name, type: way.shape, what: way.whatItIs,
    steps: (way.targets || []).flatMap((t) => (t.tasks || []).map((x) => x.name)),
    safety_review: way.safety_review === true, safety: way.safety || null, sample: way.sample === true,
  };
}

// ---------- the version a reviewer saw ----------
// Only what a reviewer judges is hashed: a change to any of it makes a new version, and a new version needs a new sign-off.
const VERSIONED = { 'can-do': ['kind', 'id', 'rung', 'facet', 'text', 'mentor_check', 'safety'], way: ['kind', 'id', 'rung', 'can_do_ids', 'builds', 'name', 'type', 'what', 'steps', 'safety_review', 'safety'] };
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
export const hazardOf = (card) => (card.kind === 'way' ? card.safety?.hazard || 'unknown' : null);
// True where only a verified Reviewer or a Ladder Maintainer can approve. Anything unclear counts as a hazard.
export function needsVerified(card) {
  if (card.kind === 'can-do') return card.safety.some((s) => s.tier !== 'note');
  return card.safety_review || !['none', 'low'].includes(hazardOf(card));
}
// What a safety block still lacks for its hazard. A way to climb with an incomplete block cannot be signed off.
export function missingSafety(card) {
  if (card.kind !== 'way') return [];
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
// Cards still to review, best first: ways to climb with a safety flag (high hazard first), then the rest by rung,
// lowest first. The lowest rungs stand in for "the rungs families climb most": First Rungs holds no record of who
// climbs what. `cards` carry their `version`; `seen` holds the recordKey of every answer, so no version is asked twice.
export function queueOf(cards, seen, fieldLadders = null) {
  const rank = (c) => (c.kind === 'way' && needsVerified(c) ? 0 : 1);
  return cards
    .filter((c) => (!fieldLadders || fieldLadders.has(c.ladder)) && !seen.has(recordKey(c.id, c.version)))
    .sort((a, b) => rank(a) - rank(b)
      || (rank(a) === 0 ? (HAZARD_ORDER[hazardOf(a)] ?? 3) - (HAZARD_ORDER[hazardOf(b)] ?? 3) : 0)
      || a.depth - b.depth || a.ladder.localeCompare(b.ladder) || (a.kind === b.kind ? 0 : a.kind === 'can-do' ? -1 : 1) || a.id.localeCompare(b.id, 'en', { numeric: true }));
}

// ---------- edits: before → after ----------
// The parts of a card an edit may change, each as plain text.
export function partsOf(card) {
  if (card.kind === 'can-do') return [
    { part: 'text', label: 'The can-do', value: card.text }, { part: 'mentor_check', label: 'How a mentor checks it', value: card.mentor_check },
    ...card.safety.map((s, i) => ({ part: `safety.${i}`, label: s.tier === 'note' ? 'Safety note' : 'Safety Gate', value: s.why, safety: true })),
  ];
  const s = card.safety || {};
  return [
    { part: 'name', label: 'Name', value: card.name }, { part: 'what', label: 'What it is', value: card.what },
    ...card.steps.map((x, i) => ({ part: `steps.${i}`, label: `Step ${i + 1}`, value: x })),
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
  return { edit: { part: p.part, label: p.label, before: p.value, after, ...(p.safety ? { touches_safety: true } : {}) } };
}

export const isWayType = (t) => Object.hasOwn(WAY_TYPES, t);
