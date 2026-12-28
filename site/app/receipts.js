// Receipts for signed Mentor Checks (docs/MENTOR-CHECKS.md section 19, Draft v0.2). First Rungs keeps three things about
// a check: which mentor account signed it, on what day, and a fingerprint. The check itself stays in the family's app.
// These are the rules for the ledger, as functions over plain data, so that a server can use the same file. Nothing here
// talks to a network, and no server uses it yet: the only ledger is the made-up one in a preview. Apache-2.0.
import * as P from './protocol.js';

export const TYPE = 'mentor-check-receipt-claim', PER_DAY = 100;
export const emptyLedger = () => ({ accounts: {}, receipts: {} });

// The fingerprint covers the record's card form (section 6), so it is the same with and without notes, and a Climb Card can
// be looked up too. A record holds two random IDs, so nobody can guess a fingerprint from a nickname, a ladder and a date.
export const fingerprintOf = (record) => P.sha(P.cardForm(record));
export const shortCode = (fingerprint) => fingerprint.slice(7, 19).match(/.{4}/g).join(' ');

// What leaves the mentor's phone: the fingerprint, signed with the key that signed the check. Nothing else.
export async function makeClaim(record, mentor) {
  return { ...(await P.sign({ type: TYPE, fingerprint: await fingerprintOf(record) }, mentor.privateKey)), public_key: mentor.jwk };
}
const claimShape = (c) => !!c && Object.keys(c).sort().join() === 'fingerprint,proof,public_key,type' && c.type === TYPE && /^sha256:[0-9a-f]{64}$/.test(c.fingerprint) && P.validJwk(c.public_key);

export function openAccount(ledger, { id, name, email, adult }, today) {
  if (!adult) return { ok: false, why: 'adult' };
  const a = (ledger.accounts[id] ||= { name, email, since: today, keys: [] });
  return { ok: true, account: a };
}
// A new phone makes a new key. Signing in on it adds the key to the same account.
export function addKey(ledger, id, jwk) { const a = ledger.accounts[id]; if (a && !a.keys.includes(jwk.x)) a.keys.push(jwk.x); return !!a; }

// `today` is the ledger's own day, never the phone's, so that a check cannot be dated back.
export async function addReceipt(ledger, id, claim, today) {
  const no = (why) => ({ ok: false, why }), a = ledger.accounts[id];
  if (!a) return no('no-account');
  if (!claimShape(claim)) return no('shape');
  if (!a.keys.includes(claim.public_key.x)) return no('key');
  const { public_key, ...signed } = claim;
  if (!(await P.verifySig(signed, public_key))) return no('signature');
  const was = ledger.receipts[claim.fingerprint];
  if (was) return was.mentor === id ? { ok: true, receipt: was } : no('taken');
  if (receiptsOf(ledger, id).filter((r) => r.on === today).length >= PER_DAY) return no('too-many');
  return { ok: true, receipt: (ledger.receipts[claim.fingerprint] = { mentor: id, on: today }) };
}
export const receiptsOf = (ledger, id) => Object.entries(ledger.receipts).filter(([, r]) => r.mentor === id).map(([fingerprint, r]) => ({ fingerprint, ...r })).reverse();

// What a family's app hears back when it asks about a check it holds.
export function lookUp(ledger, fingerprint) {
  const r = ledger.receipts[fingerprint]; if (!r) return { state: 'none' };
  return { state: r.withdrawn_on ? 'withdrawn' : 'signed', on: r.on, mentor: ledger.accounts[r.mentor]?.name || null, ...(r.withdrawn_on ? { withdrawn_on: r.withdrawn_on } : {}) };
}
// The receipt stays, marked, so that the history is still true.
export function withdraw(ledger, id, fingerprint, today) { const r = ledger.receipts[fingerprint]; if (!r || r.mentor !== id) return false; r.withdrawn_on ||= today; return true; }
// Closing an account removes the person. Their receipts keep the day and the fingerprint, and point to nobody.
export function closeAccount(ledger, id) { for (const r of Object.values(ledger.receipts)) if (r.mentor === id) r.mentor = null; delete ledger.accounts[id]; }
