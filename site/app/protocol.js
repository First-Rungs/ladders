// First Rungs protocol code for the First Rungs app: canonical JSON, Ed25519 signing with Web Crypto,
// link payloads, the parent ceiling, parent checks, Mentor Check requests and records, and learner records.
// docs/LEARNER-RECORD.md and docs/MENTOR-CHECKS.md (Draft v0.1). No dependencies; runs in browsers and in
// Node 20+ (globalThis.crypto). Other apps may read or copy it. Apache-2.0.

const subtle = () => globalThis.crypto.subtle;
const enc = new TextEncoder();

export const APP = { id: 'org.firstrungs.app', name: 'First Rungs' };
export const PARENT_CEILING = 30;
export const P = {
  check: 'first-rungs-parent-check/0.1',
  mentor: 'first-rungs-mentor-check/0.1',
  learner: 'first-rungs-learner-record/0.1',
};
const DAY = 86400000;

// ---------- canonical JSON, hashing, encoding ----------
export const canon = (v) => Array.isArray(v) ? '[' + v.map(canon).join(',') + ']'
  : v && typeof v === 'object' ? '{' + Object.keys(v).sort().map((k) => JSON.stringify(k) + ':' + canon(v[k])).join(',') + '}'
  : JSON.stringify(v);
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
export async function sha(doc) { return 'sha256:' + hex(await subtle().digest('SHA-256', enc.encode(canon(doc)))); }
export const uuid = () => globalThis.crypto.randomUUID();
export const now = () => new Date().toISOString().replace(/\.\d{3}Z$/, 'Z');
export const plusDays = (iso, d) => new Date(Date.parse(iso) + d * DAY).toISOString().replace(/\.\d{3}Z$/, 'Z');

export function b64u(bytes) {
  let bin = ''; const u = new Uint8Array(bytes);
  for (let i = 0; i < u.length; i += 0x8000) bin += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000));
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
export function unb64u(s) {
  const b = atob(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4));
  const u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
  return u;
}
async function pipe(bytes, stream) {
  const out = new Response(new Blob([bytes]).stream().pipeThrough(stream));
  return new Uint8Array(await out.arrayBuffer());
}
const MAX_B64 = 64 * 1024, MAX_RAW = 256 * 1024;
// Records come back as #k=<deflate-raw, base64url> (MENTOR-CHECKS.md section 4, step 5); requests go as #r=<base64url>.
export async function packRecord(doc) { return b64u(await pipe(enc.encode(JSON.stringify(doc)), new CompressionStream('deflate-raw'))); }
export async function unpackRecord(s) {
  if (s.length > MAX_B64) throw new Error('This link is too large to be a check record.');
  // Read with a byte counter and stop past the limit, so a small link cannot expand into a huge one.
  const reader = new Blob([unb64u(s)]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader();
  const chunks = []; let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > MAX_RAW) { await reader.cancel(); throw new Error('This link is too large to be a check record.'); }
    chunks.push(value);
  }
  const raw = new Uint8Array(size); let at = 0; for (const c of chunks) { raw.set(c, at); at += c.length; }
  return JSON.parse(new TextDecoder().decode(raw));
}
export const packRequest = (doc) => b64u(enc.encode(JSON.stringify(doc)));
export function unpackRequest(s) {
  if (s.length > MAX_B64) throw new Error('This link is too large to be a check request.');
  return JSON.parse(new TextDecoder().decode(unb64u(s)));
}

// ---------- shape checks (untrusted links and files are checked before anything else touches them) ----------
const str = (v, min = 1, max = 200) => typeof v === 'string' && v.length >= min && v.length <= max;
const date = (v) => str(v, 1, 40) && !Number.isNaN(Date.parse(v));
export const validJwk = (k) => !!k && typeof k === 'object' && k.kty === 'OKP' && k.crv === 'Ed25519' && str(k.x, 1, 100);
const validLadderRef = (l) => !!l && typeof l === 'object' && str(l.id, 1, 100) && str(l.version, 1, 40) && str(l.content_hash, 1, 100);
const validProof = (p) => !!p && typeof p === 'object' && p.alg === 'Ed25519' && str(p.signature, 1, 200);
export function validRecord(r) {
  if (!r || typeof r !== 'object' || r.protocol !== P.mentor || r.type !== 'mentor-check-record') return false;
  if (![r.record_id, r.request_id, r.request_hash, r.issuer_app_id].every((v) => str(v)) || !date(r.created_at)) return false;
  if (!str(r.kid_nickname, 1, 24) || !r.mentor || !str(r.mentor.display_name, 1, 60) || !validJwk(r.mentor.public_key)) return false;
  if (!validLadderRef(r.ladder) || !validProof(r.proof) || (r.card_proof !== undefined && !validProof(r.card_proof))) return false;
  if (!Array.isArray(r.results) || r.results.length < 1 || r.results.length > 30) return false;
  const ids = new Set();
  for (const x of r.results) {
    if (!x || !str(x.can_do_id, 1, 120) || ids.has(x.can_do_id) || !['yes', 'not-yet'].includes(x.result) || !date(x.checked_at)) return false;
    if (x.note !== undefined && !str(x.note, 0, 280)) return false;
    if (x.safety_gate !== undefined && !(x.safety_gate && x.safety_gate.affirmed === true && str(x.safety_gate.statement, 1, 280))) return false;
    ids.add(x.can_do_id);
  }
  return true;
}
export function validRequest(r) {
  if (!r || typeof r !== 'object' || r.protocol !== P.mentor || r.type !== 'mentor-check-request') return false;
  if (!str(r.request_id) || !date(r.created_at) || !date(r.expires_at) || !str(r.kid_nickname, 1, 24) || !validLadderRef(r.ladder) || !validProof(r.proof)) return false;
  if (Date.parse(r.expires_at) - Date.parse(r.created_at) > 30 * DAY || Date.parse(r.expires_at) < Date.parse(r.created_at)) return false;
  if (!r.issuer_app || !str(r.issuer_app.id) || !str(r.issuer_app.name, 1, 60) || !validJwk(r.issuer_app.public_key)) return false;
  if (!Array.isArray(r.can_do_ids) || r.can_do_ids.length < 1 || r.can_do_ids.length > 30 || !r.can_do_ids.every((c) => str(c, 1, 120))) return false;
  if (!r.return || !Array.isArray(r.return.methods) || !r.return.methods.every((m) => ['https', 'qr', 'file', 'link'].includes(m))) return false;
  if (r.return.link !== undefined && !safeReturnLink(r.return.link)) return false;
  return true;
}
// A return link must be https (or a local test server), with no query string or fragment.
export function safeReturnLink(link) {
  try { const u = new URL(link); return (u.protocol === 'https:' || (u.protocol === 'http:' && u.hostname === 'localhost')) && !u.search && !u.hash && !link.includes('#') && !link.includes('?'); } catch { return false; }
}

// ---------- keys and signatures ----------
export async function newKeys() {
  const kp = await subtle().generateKey({ name: 'Ed25519' }, false, ['sign', 'verify']);
  const { kty, crv, x } = await subtle().exportKey('jwk', kp.publicKey);
  return { privateKey: kp.privateKey, jwk: { kty, crv, x } };
}
export async function sign(body, privateKey, created = now()) {
  const sig = await subtle().sign({ name: 'Ed25519' }, privateKey, enc.encode(canon(body)));
  return { ...body, proof: { alg: 'Ed25519', created, signature: b64u(sig) } };
}
export async function verifySig(doc, jwk, field = 'proof') {
  try {
    const { proof, card_proof, ...rest } = doc;
    const body = field === 'proof' ? (card_proof ? { ...rest, card_proof } : rest) : cardForm(doc);
    const p = field === 'proof' ? proof : card_proof;
    if (!p || p.alg !== 'Ed25519' || !jwk || jwk.kty !== 'OKP' || jwk.crv !== 'Ed25519') return false;
    const key = await subtle().importKey('jwk', { kty: 'OKP', crv: 'Ed25519', x: jwk.x }, { name: 'Ed25519' }, false, ['verify']);
    return await subtle().verify({ name: 'Ed25519' }, key, unb64u(p.signature), enc.encode(canon(body)));
  } catch { return false; }
}
export const cardForm = ({ proof, card_proof, ...b }) => ({ ...b, results: b.results.map(({ note, ...r }) => r) });
export async function fingerprint(jwk) { return (await sha({ crv: jwk.crv, kty: jwk.kty, x: jwk.x })).slice(7, 19).match(/.{4}/g).join(' '); }
export const sameKey = (a, b) => !!a && !!b && a.x === b.x;

// ---------- ladders: the parent ceiling and Safety Gates ----------
// ladder: the feed's ladder JSON ({ ladder, rungs }). Returns the rung a can-do sits on, or null.
export function rungOf(ladder, canDoId) { return ladder.rungs.find((r) => (r.can_dos || []).some((c) => c.id === canDoId)) || null; }
// LEARNER-RECORD.md section 3: field rungs up to 30; skill ladders whose counts_toward rungs are all 30 or lower.
export function parentMayCheckRung(ladder, rung) {
  const h = ladder.ladder;
  if (h.kind === 'reference' || !(rung.can_dos || []).length) return false;
  if (h.size === 'field') return Number(rung.rung) <= PARENT_CEILING;
  return (h.counts_toward || []).every((ref) => typeof ref.rung === 'number' && ref.rung <= PARENT_CEILING);
}
// A safety entry with tier: note is a parent note, not a gate. A missing tier counts as a gate.
const gateEntry = (ladder, canDoId) => { for (const r of ladder.rungs) for (const s of r.safety || []) if (s.can_do === canDoId && s.tier !== 'note') return s; return null; };
export const isGated = (ladder, canDoId) => !!gateEntry(ladder, canDoId);
export const noteOf = (ladder, canDoId) => { for (const r of ladder.rungs) for (const s of r.safety || []) if (s.can_do === canDoId && s.tier === 'note') return s.why; return null; };
export const gateWhy = (ladder, canDoId) => { const s = gateEntry(ladder, canDoId); return s ? s.why : null; };
// A high-risk gate (tier: gate, or a why that opens "Safety Gate.") is confirmed on every check; an untagged gate once per ladder (FAMILY-APP.md section 4).
export const isHighRisk = (ladder, canDoId) => { const s = gateEntry(ladder, canDoId); return !!s && (s.tier === 'gate' || /^Safety Gate\b/.test(s.why || '')); };
export const gateStatement = (why) => `I meet this Safety Gate's condition and saw it done safely: ${why}`.slice(0, 280);
export const ladderRef = (entry) => ({ id: entry.id, version: entry.version, content_hash: entry.content_hash });
// A mentor may check a ladder that is one of their fields, or a skill ladder counting toward one (FAMILY-APP.md section 5).
export const inMentorFields = (ladder, fields) => fields.includes(ladder.ladder.id) || (ladder.ladder.counts_toward || []).some((r) => fields.includes(r.ladder));

// ---------- parent checks ----------
export async function makeParentCheck({ family, learner, ladderEntry, ladder, results }) {
  for (const r of results) {
    const rung = rungOf(ladder, r.can_do_id);
    if (!rung || !parentMayCheckRung(ladder, rung)) throw new Error('A mentor checks this can-do.');
    if (isGated(ladder, r.can_do_id) && !(r.safety_gate && r.safety_gate.affirmed)) throw new Error('Affirm the Safety Gate first.');
  }
  const t = now();
  return sign({
    protocol: P.check, type: 'parent-check', check_id: uuid(), learner_id: learner.learner_id, nickname: learner.nickname,
    issuer_app: { ...APP, public_key: family.jwk }, ladder: ladderRef(ladderEntry),
    results: results.map((r) => ({ can_do_id: r.can_do_id, result: r.result, checked_at: t, ...(r.safety_gate ? { safety_gate: r.safety_gate } : {}) })),
    evidence_level: 'parent-attested', created_at: t,
  }, family.privateKey, t);
}
// LEARNER-RECORD.md section 5. ladder: the feed's current ladder (used for the ceiling and gates).
export async function verifyParentCheck(pc, learnerId, ladder) {
  const problems = [];
  if (!pc || typeof pc !== 'object' || pc.protocol !== P.check || pc.type !== 'parent-check' || !str(pc.check_id) || !pc.issuer_app || !validJwk(pc.issuer_app.public_key) || !validLadderRef(pc.ladder) || !validProof(pc.proof)
    || !Array.isArray(pc.results) || pc.results.length < 1 || pc.results.length > 30 || !pc.results.every((r) => r && str(r.can_do_id, 1, 120) && ['yes', 'not-yet'].includes(r.result))) return ['not a valid parent check'];
  if (!ladder) return ['its ladder could not be loaded to check the parent ceiling and Safety Gates'];
  if (pc.ladder.id !== ladder.ladder.id) problems.push('checked against another ladder');
  if (!(await verifySig(pc, pc.issuer_app && pc.issuer_app.public_key))) problems.push('signature does not verify');
  if (pc.learner_id !== learnerId) problems.push('made for another child');
  for (const r of pc.results) {
    const rung = rungOf(ladder, r.can_do_id);
    if (!rung) problems.push(`${r.can_do_id} is no longer on this ladder`);
    else if (!parentMayCheckRung(ladder, rung)) problems.push(`${r.can_do_id} needs a mentor`);
    if (isGated(ladder, r.can_do_id) && !(r.safety_gate && r.safety_gate.affirmed)) problems.push(`${r.can_do_id} has no affirmed Safety Gate`);
  }
  return problems;
}

// ---------- Mentor Check requests and records ----------
export async function makeRequest({ family, learner, ladderEntry, canDoIds, link, app = APP }) {
  const t = now();
  return sign({
    protocol: P.mentor, type: 'mentor-check-request', request_id: uuid(),
    issuer_app: { ...app, public_key: family.jwk }, ladder: ladderRef(ladderEntry), can_do_ids: canDoIds, kid_nickname: learner.nickname,
    created_at: t, expires_at: plusDays(t, 14), return: { methods: ['qr', 'link', 'file'], link },
  }, family.privateKey, t);
}
// Mentor side: checks a request before showing it (MENTOR-CHECKS.md section 4, step 3).
export async function checkRequest(req, at = now()) {
  if (!validRequest(req)) return 'This is not a valid First Rungs check request. Ask the parent for a new link.';
  if (!(await verifySig(req, req.issuer_app && req.issuer_app.public_key))) return 'This request has been changed since it was signed. Ask the parent for a new link.';
  if (Date.parse(at) > Date.parse(req.expires_at)) return 'This request has expired. Ask the parent for a new link.';
  if (Date.parse(req.created_at) - Date.parse(at) > 5 * 60000) return 'This request is dated in the future. Check the date on this device.';
  return null;
}
export async function makeRecord({ mentor, request, results }) {
  const t = now();
  const body = {
    protocol: P.mentor, type: 'mentor-check-record', record_id: uuid(), request_id: request.request_id, request_hash: await sha(request),
    issuer_app_id: request.issuer_app.id, ladder: request.ladder, kid_nickname: request.kid_nickname,
    mentor: { display_name: mentor.display_name, public_key: mentor.jwk },
    results: results.map((r) => ({ can_do_id: r.can_do_id, result: r.result, ...(r.note ? { note: r.note } : {}), checked_at: r.checked_at || t, ...(r.safety_gate ? { safety_gate: r.safety_gate } : {}) })),
    evidence_level: 'mentor-attested', created_at: t,
  };
  if (body.results.some((r) => r.note)) body.card_proof = (await sign(cardForm(body), mentor.privateKey, t)).proof;
  return sign(body, mentor.privateKey, t);
}
// Parent side, MENTOR-CHECKS.md section 6. requests: [{status, request}] the family issued.
// Returns { ok, request, problems }. received: when the parent app got it (the mentor's clock is not trusted alone).
export async function verifyRecord(rec, requests, { ladder, revokedKeys = [], received = now(), imported = false } = {}) {
  const problems = [];
  if (!validRecord(rec)) return { ok: false, problems: ['This is not a valid First Rungs check record.'] };
  if (!(await verifySig(rec, rec.mentor.public_key))) problems.push('The mentor\'s signature does not verify.');
  if (rec.card_proof && !(await verifySig(rec, rec.mentor.public_key, 'card_proof'))) problems.push('Its card signature does not verify.');
  const entry = requests.find((e) => e.request.request_id === rec.request_id);
  const req = entry && entry.request;
  if (!req) return { ok: false, problems: [...problems, 'This record answers a request this app did not send, or one that was deleted.'] };
  if (rec.request_hash !== (await sha(req))) problems.push('It does not match the request that was sent.');
  if (!imported && entry.status !== 'open') problems.push(entry.status === 'answered' ? 'This request has already been answered.' : `This request was ${entry.status}.`);
  if (rec.issuer_app_id !== req.issuer_app.id || canon(rec.ladder) !== canon(req.ladder) || rec.kid_nickname !== req.kid_nickname) problems.push('Its ladder or nickname does not match the request.');
  if (rec.results.some((r) => !req.can_do_ids.includes(r.can_do_id))) problems.push('It checks can-dos that were not asked for.');
  const c = Date.parse(rec.created_at);
  if (!(c >= Date.parse(req.created_at) && c <= Date.parse(req.expires_at))) problems.push('It was signed outside the request\'s dates.');
  if (!imported && Date.parse(received) > Date.parse(req.expires_at)) problems.push('It arrived after the request expired.');
  if (revokedKeys.some((k) => sameKey(k, rec.mentor.public_key))) problems.push('It is signed by a mentor you revoked.');
  if (!ladder) problems.push('The ladder could not be loaded to check its Safety Gates. Connect once and open this record again.');
  else for (const r of rec.results) if (isGated(ladder, r.can_do_id) && !(r.safety_gate && r.safety_gate.affirmed)) problems.push(`A gated can-do (${r.can_do_id}) has no affirmed Safety Gate.`);
  return { ok: problems.length === 0, request: req, problems };
}

// ---------- progress (LEARNER-RECORD.md section 5) ----------
// child: { learner, parent_checks, mentor_records }. Returns per can-do state and the rung reached.
export function progress(child, ladder) {
  const id = ladder.ladder.id, state = {};
  const at = (cid) => (state[cid] = state[cid] || { parent: null, mentors: [] });
  for (const pc of child.parent_checks) if (pc.ladder.id === id) for (const r of pc.results) {
    const s = at(r.can_do_id);
    if (r.result === 'yes') s.parent = 'yes'; else if (!s.parent) s.parent = 'not-yet';
  }
  for (const rec of child.mentor_records) if (rec.ladder.id === id) for (const r of rec.results) {
    const s = at(r.can_do_id);
    if (r.result === 'yes' && !s.mentors.includes(rec.mentor.display_name)) s.mentors.push(rec.mentor.display_name);
    if (r.result === 'not-yet') s.mentorNotYet = true;
  }
  let reached = null, checked = 0, total = 0;
  for (const rung of ladder.rungs) {
    const cds = rung.can_dos || []; if (!cds.length) continue;
    const parentOk = parentMayCheckRung(ladder, rung);
    let all = true;
    for (const c of cds) {
      total++;
      const s = state[c.id] || {};
      const ok = (s.mentors && s.mentors.length) || (parentOk && s.parent === 'yes');
      if (ok) checked++; else all = false;
    }
    if (all) reached = rung;
  }
  return { state, reached, checked, total };
}

// ---------- learner records (LEARNER-RECORD.md section 6) ----------
export async function exportLearnerRecord(child, family) {
  return sign({
    protocol: P.learner, type: 'learner-record', learner: { learner_id: child.learner.learner_id, nickname: child.learner.nickname },
    holder: { ...APP, public_key: family.jwk },
    parent_checks: child.parent_checks, requests: child.requests, mentor_records: child.mentor_records,
    mentors: child.mentors, cards: child.cards || [], exported_at: now(),
  }, family.privateKey);
}
// Verifies a learner record file and everything in it. Keeps what verifies; reports the rest.
// ladders: { [id]: the feed's ladder JSON } for every ladder the file names; items whose ladder is missing are left out.
export async function readLearnerRecord(doc, { ladders = {} } = {}) {
  if (!doc || doc.protocol !== P.learner || doc.type !== 'learner-record' || !doc.learner || !str(doc.learner.learner_id, 1, 100) || !str(doc.learner.nickname, 1, 24)) throw new Error('This is not a First Rungs learner record.');
  const problems = [];
  if (!doc.holder || !(await verifySig(doc, doc.holder.public_key))) problems.push('The file has been changed since it was exported.');
  const lid = doc.learner.learner_id;
  const parent_checks = [];
  for (const pc of Array.isArray(doc.parent_checks) ? doc.parent_checks : []) {
    const p = await verifyParentCheck(pc, lid, pc && pc.ladder && ladders[pc.ladder.id]);
    if (p.length) problems.push(`A parent check was left out: ${p.join(', ')}.`); else parent_checks.push(pc);
  }
  const requests = [];
  for (const e of Array.isArray(doc.requests) ? doc.requests : []) {
    if (e && ['open', 'answered', 'withdrawn', 'expired'].includes(e.status) && validRequest(e.request) && await verifySig(e.request, e.request.issuer_app.public_key)) requests.push({ status: e.status, request: e.request });
    else problems.push('A request was left out: it is not valid or its signature does not verify.');
  }
  const mentor_records = [], answered = new Set();
  for (const rec of Array.isArray(doc.mentor_records) ? doc.mentor_records : []) {
    const who = rec && rec.mentor && typeof rec.mentor.display_name === 'string' ? rec.mentor.display_name : 'a mentor';
    if (rec && answered.has(rec.request_id)) { problems.push(`A second record from ${who} for the same request was left out.`); continue; }
    const v = await verifyRecord(rec, requests, { imported: true, ladder: rec && rec.ladder && ladders[rec.ladder.id] });
    if (v.ok) { mentor_records.push(rec); answered.add(rec.request_id); } else problems.push(`A record from ${who} was left out: ${v.problems.join(' ')}`);
  }
  const mentors = (Array.isArray(doc.mentors) ? doc.mentors : []).filter((m) => m && str(m.display_name, 1, 60) && validJwk(m.public_key) && ['trusted', 'revoked'].includes(m.status) && date(m.first_seen_at))
    .map((m) => ({ display_name: m.display_name, public_key: { kty: 'OKP', crv: 'Ed25519', x: m.public_key.x }, status: m.status, first_seen_at: m.first_seen_at }));
  const cards = (Array.isArray(doc.cards) ? doc.cards : []).filter((c) => c && str(c.card_id) && date(c.created_at) && date(c.expires_at)).map((c) => ({ card_id: c.card_id, created_at: c.created_at, expires_at: c.expires_at }));
  return { child: { learner: { learner_id: lid, nickname: doc.learner.nickname }, parent_checks, requests, mentor_records, mentors, cards }, problems };
}
// The ladder IDs a learner record file names, so an app can load them before reading it.
export const ladderIdsIn = (doc) => [...new Set([...(doc.parent_checks || []), ...(doc.mentor_records || [])].map((d) => d && d.ladder && d.ladder.id).filter((id) => str(id, 1, 100)))];
// Union by ID; revocation wins (LEARNER-RECORD.md section 6). Both must be the same learner.
export function mergeLearner(a, b) {
  if (a.learner.learner_id !== b.learner.learner_id) throw new Error('These are different children.');
  const by = (xs, ys, k) => { const m = new Map(xs.map((x) => [k(x), x])); for (const y of ys) if (!m.has(k(y))) m.set(k(y), y); return [...m.values()]; };
  const mentors = new Map();
  for (const m of [...a.mentors, ...b.mentors]) {
    const prev = mentors.get(m.public_key.x);
    mentors.set(m.public_key.x, prev ? { ...prev, status: prev.status === 'revoked' || m.status === 'revoked' ? 'revoked' : 'trusted', first_seen_at: prev.first_seen_at < m.first_seen_at ? prev.first_seen_at : m.first_seen_at } : m);
  }
  const reqs = new Map(a.requests.map((e) => [e.request.request_id, e]));
  for (const e of b.requests) { const p = reqs.get(e.request.request_id); if (!p || (p.status === 'open' && e.status !== 'open')) reqs.set(e.request.request_id, e); }
  return {
    ...a,
    parent_checks: by(a.parent_checks, b.parent_checks, (x) => x.check_id),
    requests: [...reqs.values()],
    mentor_records: by(a.mentor_records, b.mentor_records, (x) => x.request_id), // one record per request: the first kept
    mentors: [...mentors.values()],
    cards: by(a.cards || [], b.cards || [], (x) => x.card_id),
  };
}
