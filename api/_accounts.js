// Accounts for the adults who work on First Rungs, and receipts for the checks that mentors sign (docs/PORTAL.md, "Accounts
// and receipts"; docs/MENTOR-CHECKS.md section 19). Sign-in is by email, with a link and a six-digit code, and no password.
// Signing in never grants standing: only setVerified() does, called by the Lead Maintainer or by tools/people.mjs after a
// person has looked at the evidence. An account holds nothing about a learner or about what a check said.
// Used only in live mode (api/_portal.js), which is switched off. Files starting with "_" are not Vercel functions. Apache-2.0.
import { createHmac, randomInt } from 'node:crypto';
import { SITE, EMAIL, normEmail, newId, emailKey, isDisposable, signToken, verifyToken, PER_EMAIL_PER_DAY } from './_people.js';
import { isKnownLadder } from './_guard.js';
import { MAX_FIELDS } from '../site/portal/rules.js';
import { checkClaim, isFingerprint, PER_DAY } from '../site/app/receipts.js';

export const JOIN_DAYS = 7;     // how long a sign-in link works (the database holds the same limit, and the code's)
export const SESSION_DAYS = 90; // how long a phone stays signed in
// What happens to a mentor's receipts when they close their account: true keeps the day and the fingerprint without a
// name, false deletes them. A recommendation, not a ruling yet. The preview's own ledger follows KEEP_RECEIPTS in receipts.js.
export { KEEP_RECEIPTS } from '../site/app/receipts.js';
import { KEEP_RECEIPTS } from '../site/app/receipts.js';

const DAY = 86400000;
const line = (s, max) => (typeof s === 'string' ? s : '').replace(/\s+/g, ' ').trim().slice(0, max);
const codeHash = (id, code) => createHmac('sha256', String(process.env.PEOPLE_SECRET)).update(`code:${id}:${code}`).digest('base64url');

// Returns { profile } or { error }. A mentor who only signs checks gives a name; the rest comes with their first suggestion.
export function checkProfile(d, { signing = false } = {}) {
  const p = {
    name: line(d?.name, 120), expertise: line(d?.expertise, 1000), evidence: line(d?.evidence, 500), interests: line(d?.interests, 500), credit: d?.credit === true,
    fields: [...new Set(Array.isArray(d?.fields) ? d.fields : [])].filter(isKnownLadder).slice(0, MAX_FIELDS),
  };
  if (!p.name) return { error: 'Please add your name.' };
  if (signing) return { profile: { name: p.name } };
  if (!p.fields.length) return { error: 'Please choose one to three fields.' };
  if (p.evidence && !/^https:\/\/[^\s]+$/.test(p.evidence)) return { error: 'The link to your work should start with https://' };
  if (d?.agree !== true) return { error: 'Please read and accept the three rules.' };
  return { profile: { ...p, agreed: true } };
}

// Returns { id, mail }: the id goes back to the page whatever happened, and mail is what to send, or null to send nothing.
export async function startSignIn(db, email, profile, now = Date.now()) {
  const addr = normEmail(email), id = newId('j'), none = { id, mail: null };
  if (!EMAIL.test(addr) || isDisposable(addr)) return none;
  const code = String(randomInt(1000000)).padStart(6, '0');
  const ok = await db.call('signin_start', { p_id: id, p_email: addr, p_email_key: emailKey(addr), p_profile: profile, p_code_hash: codeHash(id, code), p_per_day: PER_EMAIL_PER_DAY });
  // In the fragment, so the token never reaches a server log; the page asks for a press, so a mail scanner cannot use it.
  return ok ? { id, mail: { email: addr, code, url: `${SITE}/portal/#join=${signToken({ p: 'j', j: id, x: now + JOIN_DAYS * DAY })}` } } : none;
}

const publicProfile = (p) => ({ name: p.name, email: p.email, credit: p.credit, fields: p.portal.fields, expertise: p.portal.expertise, evidence: p.portal.evidence, interests: p.portal.interests, agree: Boolean(p.portal.agreed_on) });
// `how` is { token } from the link, or { signin, code } typed on the page that asked. Returns { session, profile } or { error }.
export async function finishSignIn(db, how, { adult } = {}, now = Date.now()) {
  const byLink = typeof how.token === 'string', t = byLink ? verifyToken(how.token, 'j', now) : null, code = String(how.code || '').replace(/\s/g, '');
  if (byLink && !t) return { error: 'This link has expired or is not valid. Ask for a new one.' };
  if (!byLink && (!/^\d{6}$/.test(code) || !/^j_\w{1,20}$/.test(String(how.signin)))) return { error: 'The code has six digits. Check the email and try again.' };
  if (adult !== true) return { error: 'An account is for people who are 18 or older.' };
  const id = byLink ? t.j : how.signin;
  const { person, error } = await db.call('signin_finish', { p_id: id, p_code_hash: byLink ? null : codeHash(id, code), p_new_person: newId('p') });
  if (error === 'code') return { error: 'That is not the code in the email. Check it and try again.' };
  if (!person) return { error: byLink ? 'This link has already been used. Ask for a new one.' : 'This code no longer works. Ask for a new email.' };
  return { session: signToken({ p: 's', u: person.id, x: now + SESSION_DAYS * DAY }), profile: publicProfile(person) };
}

export async function personOf(db, session, now = Date.now()) {
  const t = verifyToken(session, 's', now);
  const person = t ? await db.call('person_get', { p_id: t.u }) : null;
  return person && !person.revoked ? person : null;
}
export async function saveProfile(db, person, profile) { const p = await db.call('profile_save', { p_id: person.id, p_profile: profile }); return p ? publicProfile(p) : null; }

// ---------- receipts ----------
export async function addReceipt(db, person, claim) {
  const why = await checkClaim(claim); if (why) return { error: why };
  return db.call('receipt_add', { p_id: person.id, p_key: claim.public_key.x, p_fingerprint: claim.fingerprint, p_per_day: PER_DAY });
}
export const accountOf = async (db, person) => ({ account: { name: person.name, email: person.email, since: person.since }, receipts: await db.call('receipts_of', { p_id: person.id }) });
export const withdraw = (db, person, fingerprint) => (isFingerprint(fingerprint) ? db.call('receipt_withdraw', { p_id: person.id, p_fingerprint: fingerprint }) : false);
export const closeAccount = (db, person, keep = KEEP_RECEIPTS) => db.call('account_close', { p_id: person.id, p_keep_receipts: keep, p_email_key: emailKey(person.email) });
export const lookUp = (db, fingerprint) => db.call('receipt_look', { p_fingerprint: fingerprint });

// ---------- verified standing ----------
// `lead` is set by hand in the database, never by a form.
export const isLead = (person) => person?.lead === true && !person.revoked;
// People who chose a field and are not verified in it yet, oldest first. Never their email address.
export const waitingToVerify = (db) => db.call('people_waiting');
// Marks one person verified in one field, or not. `looked` says that whoever decided has opened the public record.
// Every decision is kept with who made it and when. Nobody verifies themselves. `by` is null for the maintainers' own tool.
const REFUSED = { self: 'Nobody can verify themselves.', 'no-person': 'No such person.', field: 'That person did not choose this field.' };
export async function setVerified(db, { id, field, verified, looked, by }) {
  if (!isKnownLadder(field)) return { error: 'No such field.' };
  if (verified && looked !== true) return { error: 'Look at the public record first.' };
  const out = await db.call('person_verify', { p_id: id, p_field: field, p_verified: verified, p_by: by });
  return out === 'ok' ? { ok: true } : { error: REFUSED[out] || 'That could not be saved.' };
}
