// Mentor Checks quickstart (protocol first-rungs-mentor-check/0.1), as shown on
// https://firstrungs.org/developers/mentor-checks/. The page shows the regions marked below,
// and tests/mentor-check-quickstart.test.mjs runs them against docs/examples/.
// Plain JavaScript with Web Crypto: runs in current browsers and in Node 20 or newer. Apache-2.0.

// #region helpers
// Canonical JSON (spec section 6): object keys sorted, no whitespace.
// For these documents (strings only, no numbers) this matches RFC 8785.
export const canon = (v) => Array.isArray(v) ? `[${v.map(canon).join(',')}]`
  : v && typeof v === 'object'
    ? `{${Object.keys(v).sort().map((k) => `${JSON.stringify(k)}:${canon(v[k])}`).join(',')}}`
    : JSON.stringify(v);

const utf8 = (s) => new TextEncoder().encode(s);
export const b64url = (bytes) => btoa(String.fromCharCode(...bytes))
  .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
export const unb64url = (s) => Uint8Array.from(
  atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
export const iso = (d) => d.toISOString().replace(/\.\d{3}Z$/, 'Z');
export async function sha256(text) {
  const d = new Uint8Array(await crypto.subtle.digest('SHA-256', utf8(text)));
  return `sha256:${[...d].map((b) => b.toString(16).padStart(2, '0')).join('')}`;
}
// #endregion helpers

// #region feed
// 1. Read the public feed and pick can-do IDs.
const FEED = 'https://firstrungs.org/feed/v1/index.json';

export async function loadLadder(id, get = (url) => fetch(url).then((r) => r.json())) {
  const index = await get(FEED);
  const entry = index.ladders.find((l) => l.id === id);
  const doc = await get(entry.json_url);
  return { ref: { id, version: entry.version, content_hash: entry.content_hash }, doc };
}

// The can-dos on one rung (each has id, facet, text and mentor_check).
export const canDosOn = (doc, key) => doc.rungs.find((r) => r.key === key).can_dos;

// Can-dos that carry a Safety Gate (tier "gate", or no tier). Parent notes (tier "note") are not gated.
export const gatedIds = (doc) => new Set(doc.rungs.flatMap((r) => (r.safety || []).filter((s) => (s.tier || 'gate') === 'gate').map((s) => s.can_do)));
// #endregion feed

// #region request
// 2. Build and sign a check request, then put it in a link fragment.
export async function newKeys() {
  // Keep the private key on the device (a CryptoKey can be stored in IndexedDB).
  return crypto.subtle.generateKey({ name: 'Ed25519' }, false, ['sign', 'verify']);
}

export async function publicJwk(publicKey) {
  const { kty, crv, x } = await crypto.subtle.exportKey('jwk', publicKey);
  return { kty, crv, x };
}

export async function sign(doc, privateKey) {
  const { proof, ...body } = doc;
  const sig = await crypto.subtle.sign('Ed25519', privateKey, utf8(canon(body)));
  return { ...body, proof: { alg: 'Ed25519', created: body.created_at, signature: b64url(new Uint8Array(sig)) } };
}

export async function buildRequest({ app, keys, ladder, canDoIds, nickname, returnBase, days = 14 }) {
  const id = crypto.randomUUID();
  const now = new Date();
  return sign({
    protocol: 'first-rungs-mentor-check/0.1',
    type: 'mentor-check-request',
    request_id: id,
    issuer_app: { id: app.id, name: app.name, public_key: await publicJwk(keys.publicKey) },
    ladder, // { id, version, content_hash } from the feed
    can_do_ids: canDoIds,
    kid_nickname: nickname, // chosen by the parent; never a full name
    created_at: iso(now),
    expires_at: iso(new Date(now.getTime() + days * 864e5)), // 14 by default, 30 at most
    return: { methods: ['https', 'qr'], url: `${returnBase}/${id}` },
  }, keys.privateKey);
}

// The whole request rides in the fragment, which browsers never send to a server.
export const requestLink = (mentorApp, request) => `${mentorApp}#r=${b64url(utf8(JSON.stringify(request)))}`;
export const readLink = (link) => JSON.parse(new TextDecoder().decode(unb64url(new URL(link).hash.slice(3))));
// #endregion request

// #region receive
// 3. Receive a check record: POSTed to your return URL (Fetch API style handler),
//    or scanned from a QR code or imported from a file (both hold the record's JSON).
export async function onReturn(httpRequest, app) {
  const record = await httpRequest.json();
  const outcome = await verifyRecord(record, app.checkContext(iso(new Date())));
  await app.holdForParent(record, outcome); // stored only after the parent confirms
  return new Response(null, { status: outcome.ok ? 202 : 422 });
}

export const readScanned = (text) => JSON.parse(text);
// #endregion receive

// #region verify
// 4. Verify: signature, request binding, expiry, ladder, Safety Gates.
export async function verifySignature(doc, jwk) {
  const { proof, ...body } = doc;
  const key = await crypto.subtle.importKey('jwk', jwk, { name: 'Ed25519' }, false, ['verify']);
  return crypto.subtle.verify('Ed25519', key, unb64url(proof.signature), utf8(canon(body)));
}

// issued: Map of sha256(canon(request)) → request you sent. answered, revoked: Sets.
// gated: gated can-do IDs in the record's ladder version and in the current feed, together.
export async function verifyRecord(record, { issued, answered, revoked, gated, receivedAt }) {
  const no = (reason) => ({ ok: false, reason });
  if (!(await verifySignature(record, record.mentor.public_key))) return no('signature does not verify');
  const req = issued.get(record.request_hash);
  if (!req || req.request_id !== record.request_id) return no('not a request you sent');
  if (answered.has(req.request_id)) return no('request already answered');
  if (revoked.has(record.mentor.public_key.x)) return no('mentor was revoked');
  if (record.issuer_app_id !== req.issuer_app.id || record.kid_nickname !== req.kid_nickname
    || canon(record.ladder) !== canon(req.ladder)) return no('does not match the request');
  if (record.results.some((r) => !req.can_do_ids.includes(r.can_do_id))) return no('has a can-do you did not ask for');
  const t = Date.parse;
  if (t(record.created_at) < t(req.created_at) || t(record.created_at) > t(req.expires_at)
    || t(receivedAt) > t(req.expires_at)) return no('outside the request window');
  const skipped = record.results.find((r) => gated.has(r.can_do_id) && r.safety_gate?.affirmed !== true);
  if (skipped) return no(`no Safety Gate affirmation for ${skipped.can_do_id}`);
  return { ok: true };
}
// #endregion verify

// #region versions
// 5. Store it, and keep credit right when the ladder changes.
//    Patch and minor: IDs are unchanged. Major: move credit with rescale_map.
export function creditedIds(record, current) {
  const yes = record.results.filter((r) => r.result === 'yes').map((r) => r.can_do_id);
  const major = (v) => v.split('.')[0];
  if (major(record.ladder.version) === major(current.ladder.version)) return yes;
  // One major version behind. For more, chain the rescale_maps you kept.
  const map = current.rescale_map || [];
  return yes.flatMap((id) => map.filter((row) => row.old_id === id).map((row) => row.new_id))
    .filter((id) => id !== 'retired'); // retired: keep the record, stop showing the credit
}
// #endregion versions
