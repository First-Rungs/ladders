// First Rungs client: read the ladder feed and keep learner records in your own app.
// One file, no dependencies, plain ES modules. Runs in current browsers, Node 18 or newer and Deno.
// Signing uses Ed25519 in Web Crypto (current browsers, Deno, Node 18.4 or newer).
//
// Specs it follows (Draft v0.1 where marked):
//   Ladder feed       https://github.com/First-Rungs/ladders/blob/main/docs/FEED.md
//   Learner records   https://github.com/First-Rungs/ladders/blob/main/docs/LEARNER-RECORD.md (Draft v0.1)
//   Mentor Checks     https://github.com/First-Rungs/ladders/blob/main/docs/MENTOR-CHECKS.md (Draft v0.1)
//
// Copy this file into your app, or import it from https://firstrungs.org/clients/first-rungs.mjs.
// Code: Apache-2.0. The ladders it reads: CC BY 4.0, credit "Ladders from First Rungs, firstrungs.org, CC BY 4.0".

/** @typedef {{ base?: string, fetch?: typeof fetch }} FeedOptions  base: the site to read (default https://firstrungs.org); fetch: your own fetch, for tests or caching. */
/** @typedef {{ id: string, name: string, size: 'field'|'skill', kind: string, status: 'draft'|'under-review'|'expert-reviewed', version: string, family?: string, breadth?: number, can_do_count: number, icon_url: string, page_url: string, json_url: string, content_hash: string }} IndexEntry */
/** @typedef {{ feed_version: number, generated_at: string, docs: string, license: string, ladders: IndexEntry[] }} FeedIndex */
/** @typedef {{ id: string, facet: 'head'|'hands'|'heart', text: string, mentor_check?: string }} FeedCanDo */
/** @typedef {{ can_do: string, why: string, tier?: 'gate'|'note' }} SafetyEntry */
/** @typedef {{ key: string, title?: string, rung?: number, slug?: string, order?: number, can_dos: FeedCanDo[], safety?: SafetyEntry[], page_url?: string, [k: string]: any }} FeedRung */
/** @typedef {{ old_id: string, new_id: string, wording: string }} RescaleRow */
/** @typedef {{ feed_version: number, ladder: { id: string, name: string, size: 'field'|'skill', kind: string, status: string, version: string, counts_toward?: { ladder: string, rung: number }[], [k: string]: any }, rungs: FeedRung[], rescale_map: RescaleRow[]|null, changelog: string, icon_url: string, page_url: string, content_hash: string }} Ladder  A feed ladder file, plus content_hash, which this client works out from the bytes it fetched (it equals the index's). */
/** @typedef {{ id: string, version: string, content_hash: string }} LadderRef */
/** @typedef {{ kty: 'OKP', crv: 'Ed25519', x: string }} PublicJwk */
/** @typedef {{ id: string, name: string, keys: { privateKey: CryptoKey, jwk: PublicJwk } }} App  Your app: a reverse-domain id (for example org.example.family-app), a display name, and its signing keys from newAppKeys(). */
/** @typedef {{ get(key: string): any, set(key: string, value: any): any, delete?(key: string): any }} Store  Any key-value store; methods may return promises. */

export const SITE = 'https://firstrungs.org';
/** The credit line every app that shows ladders displays (CC BY 4.0). */
export const CREDIT = 'Ladders from First Rungs, firstrungs.org, CC BY 4.0';
/** The parent ceiling: parents check can-dos up to rung 30 (LEARNER-RECORD.md section 3). */
export const PARENT_CEILING = 30;
export const PROTOCOL = {
  parentCheck: 'first-rungs-parent-check/0.1',
  learnerRecord: 'first-rungs-learner-record/0.1',
  mentorCheck: 'first-rungs-mentor-check/0.1',
};
/** The words to show for each ladder status. A reader that displays a ladder MUST show its status or link to its page_url (FEED.md). */
export const STATUS_LABEL = { draft: 'Draft', 'under-review': 'Under review', 'expert-reviewed': 'Expert reviewed' };

// Web Crypto: global in browsers, Deno and Node 19+; Node 18 has it on node:crypto.
const webcrypto = globalThis.crypto?.subtle ? globalThis.crypto : (await import('node:crypto')).webcrypto;
const enc = new TextEncoder();

// ---------- small helpers ----------

/** Canonical JSON (MENTOR-CHECKS.md section 6): keys sorted, no whitespace. Matches RFC 8785 for these documents. */
export const canon = (v) => Array.isArray(v) ? `[${v.map(canon).join(',')}]`
  : v && typeof v === 'object'
    ? `{${Object.keys(v).sort().map((k) => `${JSON.stringify(k)}:${canon(v[k])}`).join(',')}}`
    : JSON.stringify(v);

const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
/** sha256 of a string's UTF-8 bytes, as "sha256:<hex>". */
export async function sha256(text) { return `sha256:${hex(await webcrypto.subtle.digest('SHA-256', enc.encode(text)))}`; }
/** A timestamp in the form the schemas use (no milliseconds). */
export const iso = (d = new Date()) => d.toISOString().replace(/\.\d{3}Z$/, 'Z');

function b64url(bytes) {
  let bin = ''; const u = new Uint8Array(bytes);
  for (let i = 0; i < u.length; i += 0x8000) bin += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000));
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function unb64url(s) {
  const b = atob(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4));
  return Uint8Array.from(b, (c) => c.charCodeAt(0));
}
const major = (v) => Number(String(v).split('.')[0]);
const fail = (code, message) => Object.assign(new Error(message), { code });

// ---------- the feed (FEED.md) ----------

async function getText(url, f) {
  const res = await f(url);
  if (!res.ok) throw fail('FETCH', `${url}: HTTP ${res.status}`);
  return res.text();
}

/**
 * Fetch the feed index: every published ladder with its version, status and content_hash.
 * @param {FeedOptions} [opts]
 * @returns {Promise<FeedIndex>}
 */
export async function fetchIndex({ base = SITE, fetch: f = globalThis.fetch } = {}) {
  return JSON.parse(await getText(`${base}/feed/v1/index.json`, f));
}

/**
 * Fetch one whole ladder. Adds content_hash, the sha256 of the bytes served, which equals the index's.
 * @param {string} id
 * @param {FeedOptions} [opts]
 * @returns {Promise<Ladder>}
 */
export async function getLadder(id, { base = SITE, fetch: f = globalThis.fetch } = {}) {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) throw fail('BAD_ID', `Not a ladder id: ${id}`);
  const text = await getText(`${base}/feed/v1/ladders/${id}.json`, f);
  return { ...JSON.parse(text), content_hash: await sha256(text) };
}

/** The kind of change between two versions: 'major', 'minor', 'patch', or 'content' (same version, new hash). */
export function changeKind(from, to) {
  const [a, b] = [from, to].map((v) => String(v).split('.').map(Number));
  return a[0] !== b[0] ? 'major' : a[1] !== b[1] ? 'minor' : a[2] !== b[2] ? 'patch' : 'content';
}

const STATE = 'first-rungs/state';
const ladderKey = (id) => `first-rungs/ladder/${id}`;

/**
 * Bring your stored copy of the ladders up to date (FEED.md, "How to sync"). Compares each ladder's content_hash
 * with the one stored, fetches only ladders that are new or changed, and marks ladders gone from the index as
 * withdrawn (their stored copy is kept, so earned credit stays on record). Run it at least once a day.
 * @param {Store} store  Where ladders live: keys "first-rungs/state" and "first-rungs/ladder/<id>".
 * @param {FeedOptions & { ids?: string[] }} [opts]  ids: sync only these ladders.
 * @returns {Promise<{ added: { id: string, version: string, ladder: Ladder }[], changed: { id: string, from: string, to: string, change: string, ladder: Ladder }[], withdrawn: { id: string, version: string }[], unchanged: string[], errors: { id: string, reason: string }[], index: FeedIndex }>}
 */
export async function syncLadders(store, { ids, ...opts } = {}) {
  const index = await fetchIndex(opts);
  const state = { ...((await store.get(STATE)) || {}) };
  const want = ids ? new Set(ids) : null;
  const result = { added: [], changed: [], withdrawn: [], unchanged: [], errors: [], index };
  const listed = new Set(index.ladders.map((e) => e.id));
  for (const entry of index.ladders) {
    if (want && !want.has(entry.id)) continue;
    const prev = state[entry.id];
    if (prev && !prev.withdrawn && prev.content_hash === entry.content_hash) { result.unchanged.push(entry.id); continue; }
    let ladder;
    try { ladder = await getLadder(entry.id, opts); } catch (e) { result.errors.push({ id: entry.id, reason: e.message }); continue; }
    // The index and the file can differ for a few minutes after a release (both are cached). Try again next sync.
    if (ladder.content_hash !== entry.content_hash) { result.errors.push({ id: entry.id, reason: 'content_hash does not match the index yet; sync again later' }); continue; }
    await store.set(ladderKey(entry.id), ladder);
    state[entry.id] = { version: entry.version, content_hash: entry.content_hash };
    if (!prev) result.added.push({ id: entry.id, version: entry.version, ladder });
    else result.changed.push({ id: entry.id, from: prev.version, to: entry.version, change: changeKind(prev.version, entry.version), ladder });
  }
  for (const [id, s] of Object.entries(state)) {
    if (listed.has(id) || s.withdrawn || (want && !want.has(id))) continue;
    state[id] = { ...s, withdrawn: true }; // hide it; keep its copy and any credit
    result.withdrawn.push({ id, version: s.version });
  }
  await store.set(STATE, state);
  return result;
}

/** A store kept in memory (a Map). Good for tests and scripts; use your own for anything that must last. */
export function memoryStore(map = new Map()) {
  return { get: (k) => map.get(k), set: (k, v) => { map.set(k, v); }, delete: (k) => { map.delete(k); }, map };
}

/** Read a ladder that syncLadders stored. */
export const storedLadder = (store, id) => store.get(ladderKey(id));

/** The { id, version, content_hash } that checks and requests pin. */
export const ladderRef = (ladder) => ({ id: ladder.ladder.id, version: ladder.ladder.version, content_hash: ladder.content_hash });

/** Rungs in climbing order: by rung number on a field ladder, by order on a skill ladder. */
export const rungsInOrder = (ladder) => [...ladder.rungs].sort((a, b) =>
  (ladder.ladder.size === 'field' ? Number(a.rung) - Number(b.rung) : Number(a.order) - Number(b.order)));

// ---------- the parent ceiling and Safety Gates (LEARNER-RECORD.md section 3, MENTOR-CHECKS.md section 8) ----------

/** Whether a parent may check the can-dos on this rung: field rungs 30 or lower; skill ladders whose counts_toward rungs are all 30 or lower, or that count toward nothing. */
export function parentMayCheck(ladder, rung) {
  const h = ladder.ladder;
  if (h.kind === 'reference' || !(rung.can_dos || []).length) return false;
  if (h.size === 'field') return Number(rung.rung) <= PARENT_CEILING;
  return (h.counts_toward || []).every((t) => Number(t.rung) <= PARENT_CEILING);
}

/** The Safety Gate on a can-do, or null. tier "note" is a parent note, not a gate; a missing tier is a gate. */
export function safetyGate(ladder, canDoId) {
  for (const r of ladder.rungs) for (const s of r.safety || []) {
    if (s.can_do === canDoId && s.tier !== 'note') return { why: s.why, tier: s.tier || 'gate', high_risk: s.tier === 'gate' || /^Safety Gate\b/.test(s.why || '') };
  }
  return null;
}

/** The parent note on a can-do (tier "note"), or null. Show it with the can-do. */
export function parentNote(ladder, canDoId) {
  for (const r of ladder.rungs) for (const s of r.safety || []) if (s.can_do === canDoId && s.tier === 'note') return s.why;
  return null;
}

/**
 * Every can-do on a ladder, in climbing order, flat.
 * @param {Ladder} ladder
 * @returns {{ id: string, rung: string, rung_title: string, facet: string, text: string, mentor_check: string, gated: boolean, gate_why: string|null, note: string|null, parent_may_check: boolean }[]}
 */
export function canDos(ladder) {
  return rungsInOrder(ladder).flatMap((r) => (r.can_dos || []).map((c) => {
    const gate = safetyGate(ladder, c.id);
    return {
      id: c.id, rung: String(r.key), rung_title: r.title || '', facet: c.facet, text: c.text, mentor_check: c.mentor_check || '',
      gated: !!gate, gate_why: gate ? gate.why : null, note: parentNote(ladder, c.id), parent_may_check: parentMayCheck(ladder, r),
    };
  }));
}

const rungOf = (ladder, canDoId) => ladder.rungs.find((r) => (r.can_dos || []).some((c) => c.id === canDoId)) || null;

// ---------- keys and signatures (MENTOR-CHECKS.md section 6) ----------

/**
 * Make your app's Ed25519 signing keys. Keep the private key on the device: in a browser, store the CryptoKey
 * in IndexedDB. Pass extractable: true only if you must export it to store it elsewhere (for example Node).
 * @returns {Promise<{ privateKey: CryptoKey, publicKey: CryptoKey, jwk: PublicJwk }>}
 */
export async function newAppKeys({ extractable = false } = {}) {
  const kp = await webcrypto.subtle.generateKey({ name: 'Ed25519' }, extractable, ['sign', 'verify']);
  const { kty, crv, x } = await webcrypto.subtle.exportKey('jwk', kp.publicKey);
  return { privateKey: kp.privateKey, publicKey: kp.publicKey, jwk: { kty, crv, x } };
}

async function sign(body, privateKey, created) {
  const sig = await webcrypto.subtle.sign({ name: 'Ed25519' }, privateKey, enc.encode(canon(body)));
  return { ...body, proof: { alg: 'Ed25519', created, signature: b64url(sig) } };
}

/** Check a signed document's proof with a public key (JWK). Resolves false on any problem. */
export async function verifySignature(doc, jwk) {
  try {
    const { proof, ...body } = doc;
    if (!proof || proof.alg !== 'Ed25519' || jwk?.kty !== 'OKP' || jwk?.crv !== 'Ed25519') return false;
    const key = await webcrypto.subtle.importKey('jwk', { kty: 'OKP', crv: 'Ed25519', x: jwk.x }, { name: 'Ed25519' }, false, ['verify']);
    return await webcrypto.subtle.verify({ name: 'Ed25519' }, key, unb64url(proof.signature), enc.encode(canon(body)));
  } catch { return false; }
}

const appRef = (app) => ({ id: app.id, name: app.name, public_key: app.keys.jwk });

// ---------- learner records (LEARNER-RECORD.md section 6) ----------

/**
 * Start a learner record for one child. The learner_id is random; the nickname is the only other thing it holds.
 * Never put a name, age, birthdate, photo, school, location or contact details in it.
 * The record is unsigned until exportRecord() signs it; validate(record, { draft: true }) checks it meanwhile.
 * @param {{ nickname: string }} opts  1 to 24 characters, chosen by the parent.
 */
export function newLearnerRecord({ nickname }) {
  const nick = String(nickname ?? '').trim();
  if (nick.length < 1 || nick.length > 24) throw fail('NICKNAME', 'A nickname is 1 to 24 characters.');
  return {
    protocol: PROTOCOL.learnerRecord, type: 'learner-record',
    learner: { learner_id: webcrypto.randomUUID(), nickname: nick },
    parent_checks: [], requests: [], mentor_records: [], mentors: [], cards: [],
  };
}

/**
 * Add a parent check: the parent says the learner can do one can-do (or "not-yet"). Signed with your app's key.
 * Refuses can-dos above the parent ceiling (they need a Mentor Check) and gated can-dos without an affirmed
 * Safety Gate. Returns a new record; the one passed in is not changed.
 * @param {object} record  A learner record.
 * @param {Ladder} ladder  The current feed ladder, from getLadder() or syncLadders().
 * @param {string} canDoId
 * @param {{ app: App, result?: 'yes'|'not-yet', safetyGate?: { affirmed: true, statement: string }, at?: Date }} opts
 */
export async function addParentCheck(record, ladder, canDoId, { app, result = 'yes', safetyGate: gate, at = new Date() } = {}) {
  if (!app?.keys?.privateKey) throw fail('APP', 'Pass { app: { id, name, keys } }; keys come from newAppKeys().');
  if (!['yes', 'not-yet'].includes(result)) throw fail('RESULT', 'result is "yes" or "not-yet".');
  if (!ladder?.content_hash) throw fail('LADDER', 'Pass the ladder from getLadder() or syncLadders(), which carries content_hash.');
  const rung = rungOf(ladder, canDoId);
  if (!rung) throw fail('NOT_ON_LADDER', `${canDoId} is not on ${ladder.ladder.id} ${ladder.ladder.version}.`);
  if (!parentMayCheck(ladder, rung)) throw fail('ABOVE_CEILING', `${canDoId} is above the parent ceiling (rung ${PARENT_CEILING}). Ask a mentor for a Mentor Check.`);
  const gated = safetyGate(ladder, canDoId);
  if (gated && !(gate && gate.affirmed === true && typeof gate.statement === 'string' && gate.statement.length >= 1 && gate.statement.length <= 280)) {
    throw fail('SAFETY_GATE', `${canDoId} has a Safety Gate. Show the parent its why and pass safetyGate: { affirmed: true, statement } once they affirm it.`);
  }
  const t = iso(at);
  const check = await sign({
    protocol: PROTOCOL.parentCheck, type: 'parent-check', check_id: webcrypto.randomUUID(),
    learner_id: record.learner.learner_id, nickname: record.learner.nickname, issuer_app: appRef(app), ladder: ladderRef(ladder),
    results: [{ can_do_id: canDoId, result, checked_at: t, ...(gated ? { safety_gate: { affirmed: true, statement: gate.statement } } : {}) }],
    evidence_level: 'parent-attested', created_at: t,
  }, app.keys.privateKey, t);
  return { ...record, parent_checks: [...record.parent_checks, check] };
}

/** The affirmation text a parent or mentor sees for a gate, at most 280 characters. Any clear wording will do. */
export const gateStatement = (why) => `I meet this Safety Gate's condition and saw it done safely: ${why}`.slice(0, 280);

/**
 * Verify one parent check (LEARNER-RECORD.md section 5): signature, learner, can-dos on the ladder and at or below
 * the ceiling, and Safety Gates. Pass the ladder version the check names when you have it, and the current one:
 * a can-do above the ceiling, or gated, in either counts as such.
 * @returns {Promise<string[]>} problems; empty when the check verifies.
 */
export async function verifyParentCheck(check, record, current, pinned = null) {
  const problems = [];
  if (!(await verifySignature(check, check?.issuer_app?.public_key))) problems.push('signature does not verify');
  if (check.learner_id !== record.learner.learner_id) problems.push('made for another learner');
  const ladders = [current, pinned].filter((l) => l && l.ladder.id === check.ladder.id);
  if (!ladders.length) return [...problems, `no copy of ladder ${check.ladder.id} to check against`];
  for (const r of check.results) {
    for (const l of ladders) {
      const rung = rungOf(l, r.can_do_id);
      if (!rung) problems.push(`${r.can_do_id} is not on ${l.ladder.id} ${l.ladder.version}`);
      else if (!parentMayCheck(l, rung)) problems.push(`${r.can_do_id} is above the parent ceiling in ${l.ladder.version}`);
      if (safetyGate(l, r.can_do_id) && r.safety_gate?.affirmed !== true) problems.push(`${r.can_do_id} has no affirmed Safety Gate`);
    }
  }
  return [...new Set(problems)];
}

/**
 * Work out what a learner's checks credit on the current ladder (MENTOR-CHECKS.md section 7, LEARNER-RECORD.md
 * section 8). Same major version: IDs carry over. Later major version: "yes" credit moves through rescale_map;
 * an old ID split in two credits both; "retired" stays on file but is not shown; "not-yet" is not migrated.
 * The parent ceiling is applied again on the new rungs. Signed documents are never edited: store the result
 * alongside the record. Count only checks you have verified.
 * @param {object} record
 * @param {Ladder} ladder  The current ladder.
 * @param {{ maps?: Record<number, RescaleRow[]> }} [opts]  rescale_maps you kept from earlier major versions, by
 *   the major version that shipped each one, to chain a record more than one major version behind.
 */
export function migrateRecord(record, ladder, { maps = {} } = {}) {
  const id = ladder.ladder.id, cur = major(ladder.ladder.version);
  const chain = { ...maps, [cur]: ladder.rescale_map || maps[cur] };
  const out = { ladder: ladderRef(ladder), parent_checked: new Set(), mentor_checked: new Set(), parent_above_ceiling: new Set(), retired: new Set(), unmapped: new Set() };
  const carry = (canDoId, fromMajor) => {
    let ids = [canDoId];
    for (let m = fromMajor + 1; m <= cur; m++) {
      const map = chain[m];
      if (!map) { out.unmapped.add(canDoId); return []; }
      ids = ids.flatMap((x) => map.filter((row) => row.old_id === x).map((row) => row.new_id));
    }
    if (ids.includes('retired')) out.retired.add(canDoId);
    return ids.filter((x) => x !== 'retired');
  };
  const onLadder = new Map(ladder.rungs.flatMap((r) => (r.can_dos || []).map((c) => [c.id, r])));
  for (const pc of record.parent_checks || []) {
    if (pc.ladder.id !== id) continue;
    for (const r of pc.results) if (r.result === 'yes') for (const nid of carry(r.can_do_id, major(pc.ladder.version))) {
      const rung = onLadder.get(nid);
      if (!rung) continue;
      (parentMayCheck(ladder, rung) ? out.parent_checked : out.parent_above_ceiling).add(nid);
    }
  }
  for (const rec of record.mentor_records || []) {
    if (rec.ladder.id !== id) continue;
    for (const r of rec.results) if (r.result === 'yes') for (const nid of carry(r.can_do_id, major(rec.ladder.version))) if (onLadder.has(nid)) out.mentor_checked.add(nid);
  }
  return Object.fromEntries(Object.entries(out).map(([k, v]) => [k, v instanceof Set ? [...v] : v]));
}

/**
 * A learner's progress on one ladder (LEARNER-RECORD.md section 5). A rung a parent may check is reached when
 * every can-do on it is checked by a parent or a mentor; any other rung only when every can-do is mentor-checked.
 * rung_reached is the highest reached rung. Show parent checks and mentor checks apart.
 */
export function progress(record, ladder, opts) {
  const m = migrateRecord(record, ladder, opts);
  const parent = new Set(m.parent_checked), mentor = new Set(m.mentor_checked);
  let reached = null, checked = 0, total = 0;
  const rungs = rungsInOrder(ladder).filter((r) => (r.can_dos || []).length).map((r) => {
    const byParent = parentMayCheck(ladder, r);
    const ok = (c) => mentor.has(c.id) || (byParent && parent.has(c.id));
    const done = r.can_dos.filter(ok).length;
    total += r.can_dos.length; checked += done;
    if (done === r.can_dos.length) reached = String(r.key);
    return { key: String(r.key), title: r.title || '', checked: done, total: r.can_dos.length, reached: done === r.can_dos.length, parent_may_check: byParent };
  });
  return { ladder: m.ladder, status: STATUS_LABEL[ladder.ladder.status] || ladder.ladder.status, rung_reached: reached, can_dos_checked: checked, can_dos_total: total, parent_checked: m.parent_checked.length, mentor_checked: m.mentor_checked.length, rungs };
}

/**
 * Sign a learner record for export (LEARNER-RECORD.md section 6): sets holder and exported_at, and signs the whole
 * file with your app's key. Save it as JSON with the extension .firstrungs.json (see recordFileName).
 * @param {object} record
 * @param {App} app
 */
export async function exportRecord(record, app, at = new Date()) {
  const { proof, exported_at, holder, ...rest } = record;
  const t = iso(at);
  return sign({ ...rest, holder: appRef(app), exported_at: t }, app.keys.privateKey, t);
}

/** A file name for an exported record. It uses part of the random learner_id, never the nickname. */
export const recordFileName = (record) => `learner-${record.learner.learner_id.slice(0, 8)}.firstrungs.json`;

/** Check an exported record's own signature (made by its holder). Then verify every check inside on its own. */
export const verifyExport = (record) => verifySignature(record, record?.holder?.public_key);

// ---------- "Count me in" (opt-in) ----------

/** The kinds of use countMeIn accepts. */
export const ADOPT_TYPES = ['family-system', 'program', 'public-app', 'other'];

/**
 * Opt in to the public count of systems built on First Rungs ("Used by N families, schools and apps").
 * Call it only when a person chooses to be counted. This library never calls it by itself, and nothing else in
 * it sends anything anywhere. It sends only the type of use, and for a public app an optional name and URL
 * (reviewed by First Rungs leadership before any listing on /apps/, never listed automatically). No email,
 * no learner data. Counts are kept as daily totals; repeat calls from one place on one day count once.
 * @param {{ type: 'family-system'|'program'|'public-app'|'other', name?: string, url?: string } & FeedOptions} opts
 * @returns {Promise<{ ok: boolean, counted?: boolean, review?: boolean, error?: string }>}
 */
export async function countMeIn({ type, name, url, base = SITE, fetch: f = globalThis.fetch } = {}) {
  if (!ADOPT_TYPES.includes(type)) throw fail('TYPE', `type is one of: ${ADOPT_TYPES.join(', ')}.`);
  if ((name || url) && type !== 'public-app') throw fail('NAME', 'A name and URL are only for a public app.');
  const body = { type, ...(name ? { name } : {}), ...(url ? { url } : {}) };
  // text/plain keeps this a simple cross-origin request (no preflight); the server reads it as JSON.
  const res = await f(`${base}/api/adopt/`, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(body) });
  let j = {};
  try { j = await res.json(); } catch { /* an empty or non-JSON answer */ }
  return { ok: res.ok && j.ok !== false, ...j, ...(res.ok ? {} : { status: res.status }) };
}

// ---------- validation (schema/learner-record.schema.json) ----------

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const DATE_TIME = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[+-]\d{2}:\d{2})$/i;
const CAN_DO = /^[a-z0-9]+(-[a-z0-9]+)*-(head|hands|heart)-[1-9][0-9]*$/;
const LADDER_ID = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const SEMVER = /^(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)$/;
const APP_ID = /^[a-z0-9]+(\.[a-z0-9-]+)+$/;

/**
 * Check a learner record against schema/learner-record.schema.json with a small built-in checker: required
 * fields, exact values, formats, lengths and no extra fields. Requests and mentor records inside are checked
 * only for their protocol and type; for those, and for a complete check, run any JSON Schema 2020-12 validator
 * with the schemas in the repository's schema/ folder. Signatures are not checked here: see verifyExport and
 * verifyParentCheck.
 * @param {object} record
 * @param {{ draft?: boolean }} [opts]  draft: true accepts a record not yet exported (no holder, exported_at or proof).
 * @returns {{ ok: boolean, errors: string[] }}
 */
export function validate(record, { draft = false } = {}) {
  const errors = [];
  const err = (p, m) => errors.push(`${p}: ${m}`);
  const isObj = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
  const str = (p, v, min = 1, max = Infinity, re) => {
    if (typeof v !== 'string') return err(p, 'must be a string');
    if (v.length < min || v.length > max) err(p, `must be ${min} to ${max} characters`);
    if (re && !re.test(v)) err(p, 'has the wrong format');
  };
  const obj = (p, v, required, allowed = required) => {
    if (!isObj(v)) { err(p, 'must be an object'); return false; }
    for (const k of required) if (!(k in v)) err(p, `is missing ${k}`);
    for (const k of Object.keys(v)) if (!allowed.includes(k)) err(p, `has an unknown field ${k}`);
    return true;
  };
  const eq = (p, v, want) => { if (v !== want) err(p, `must be ${JSON.stringify(want)}`); };
  const list = (p, v, each, min = 0, max = Infinity) => {
    if (!Array.isArray(v)) return err(p, 'must be a list');
    if (v.length < min || v.length > max) err(p, `must hold ${min} to ${max} items`);
    v.forEach((x, i) => each(`${p}[${i}]`, x));
  };
  const jwk = (p, v) => { if (obj(p, v, ['kty', 'crv', 'x'])) { eq(`${p}.kty`, v.kty, 'OKP'); eq(`${p}.crv`, v.crv, 'Ed25519'); str(`${p}.x`, v.x, 43, 43, /^[A-Za-z0-9_-]{43}$/); } };
  const app = (p, v) => { if (obj(p, v, ['id', 'name', 'public_key'])) { str(`${p}.id`, v.id, 1, Infinity, APP_ID); str(`${p}.name`, v.name, 1, 60); jwk(`${p}.public_key`, v.public_key); } };
  const proof = (p, v) => { if (obj(p, v, ['alg', 'created', 'signature'])) { eq(`${p}.alg`, v.alg, 'Ed25519'); str(`${p}.created`, v.created, 1, Infinity, DATE_TIME); str(`${p}.signature`, v.signature, 86, 86, /^[A-Za-z0-9_-]{86}$/); } };
  const ladderRefOk = (p, v) => { if (obj(p, v, ['id', 'version', 'content_hash'])) { str(`${p}.id`, v.id, 1, Infinity, LADDER_ID); str(`${p}.version`, v.version, 1, Infinity, SEMVER); str(`${p}.content_hash`, v.content_hash, 1, Infinity, /^sha256:[0-9a-f]{64}$/); } };
  const parentCheck = (p, v) => {
    if (!obj(p, v, ['protocol', 'type', 'check_id', 'learner_id', 'nickname', 'issuer_app', 'ladder', 'results', 'evidence_level', 'created_at', 'proof'])) return;
    eq(`${p}.protocol`, v.protocol, PROTOCOL.parentCheck); eq(`${p}.type`, v.type, 'parent-check');
    str(`${p}.check_id`, v.check_id, 1, Infinity, UUID); str(`${p}.learner_id`, v.learner_id, 1, Infinity, UUID); str(`${p}.nickname`, v.nickname, 1, 24);
    app(`${p}.issuer_app`, v.issuer_app); ladderRefOk(`${p}.ladder`, v.ladder);
    list(`${p}.results`, v.results, (q, r) => {
      if (!obj(q, r, ['can_do_id', 'result', 'checked_at'], ['can_do_id', 'result', 'checked_at', 'safety_gate'])) return;
      str(`${q}.can_do_id`, r.can_do_id, 1, Infinity, CAN_DO);
      if (!['yes', 'not-yet'].includes(r.result)) err(`${q}.result`, 'must be "yes" or "not-yet"');
      str(`${q}.checked_at`, r.checked_at, 1, Infinity, DATE_TIME);
      if ('safety_gate' in r && obj(`${q}.safety_gate`, r.safety_gate, ['affirmed', 'statement'])) { eq(`${q}.safety_gate.affirmed`, r.safety_gate.affirmed, true); str(`${q}.safety_gate.statement`, r.safety_gate.statement, 1, 280); }
    }, 1, 30);
    eq(`${p}.evidence_level`, v.evidence_level, 'parent-attested');
    str(`${p}.created_at`, v.created_at, 1, Infinity, DATE_TIME); proof(`${p}.proof`, v.proof);
  };

  const top = ['protocol', 'type', 'learner', 'holder', 'parent_checks', 'requests', 'mentor_records', 'mentors', 'cards', 'exported_at', 'proof'];
  const signedOnly = ['holder', 'exported_at', 'proof'];
  if (!obj('record', record, draft ? top.filter((k) => !signedOnly.includes(k)) : top, top)) return { ok: false, errors };
  eq('protocol', record.protocol, PROTOCOL.learnerRecord); eq('type', record.type, 'learner-record');
  if (obj('learner', record.learner, ['learner_id', 'nickname'])) { str('learner.learner_id', record.learner.learner_id, 1, Infinity, UUID); str('learner.nickname', record.learner.nickname, 1, 24); }
  if ('holder' in record) app('holder', record.holder);
  list('parent_checks', record.parent_checks, parentCheck);
  list('requests', record.requests, (p, v) => {
    if (!obj(p, v, ['status', 'request'])) return;
    if (!['open', 'answered', 'withdrawn', 'expired'].includes(v.status)) err(`${p}.status`, 'must be open, answered, withdrawn or expired');
    if (isObj(v.request)) { eq(`${p}.request.protocol`, v.request.protocol, PROTOCOL.mentorCheck); eq(`${p}.request.type`, v.request.type, 'mentor-check-request'); } else err(`${p}.request`, 'must be an object');
  });
  list('mentor_records', record.mentor_records, (p, v) => {
    if (!isObj(v)) return err(p, 'must be an object');
    eq(`${p}.protocol`, v.protocol, PROTOCOL.mentorCheck); eq(`${p}.type`, v.type, 'mentor-check-record');
  });
  list('mentors', record.mentors, (p, v) => {
    if (!obj(p, v, ['display_name', 'public_key', 'status', 'first_seen_at'])) return;
    str(`${p}.display_name`, v.display_name, 1, 60); jwk(`${p}.public_key`, v.public_key);
    if (!['trusted', 'revoked'].includes(v.status)) err(`${p}.status`, 'must be trusted or revoked');
    str(`${p}.first_seen_at`, v.first_seen_at, 1, Infinity, DATE_TIME);
  });
  list('cards', record.cards, (p, v) => {
    if (!obj(p, v, ['card_id', 'created_at', 'expires_at'])) return;
    str(`${p}.card_id`, v.card_id, 1, Infinity, UUID); str(`${p}.created_at`, v.created_at, 1, Infinity, DATE_TIME); str(`${p}.expires_at`, v.expires_at, 1, Infinity, DATE_TIME);
  });
  if ('exported_at' in record) str('exported_at', record.exported_at, 1, Infinity, DATE_TIME);
  if ('proof' in record) proof('proof', record.proof);
  return { ok: errors.length === 0, errors };
}
