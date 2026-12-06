// Email-verified reviewers (ruled by the founder, 6 Dec 2026): a contribution
// counts toward a person once the owner of the email address given on the form
// clicks the confirm link in the thank-you email. No passwords and no accounts:
// the verified email is the identity. Full design: docs/PEOPLE.md.
//
// Switched off unless PEOPLE_ENABLED=1 and PEOPLE_SECRET is set. While it is off
// the forms behave exactly as before. Files starting with "_" are not Vercel
// functions. Apache-2.0.
//
// Data lives in one private JSON file (api/_people-store.js). Its shape:
//   { version: 1,
//     people: { <person id>: { id, email, name, credit, adult_confirmed_at,
//                              created_at, verified_at, revoked? } },
//     contributions: { <contribution id>: { id, email, person, kind, ladder,
//                              issue, units, name, credit, fp, flagged, status,
//                              created_at, recorded_at, confirmed_at } } }
// status is "pending" until the confirm link is used, then "confirmed". A
// contribution counts in public only once a maintainer also accepts its issue.
import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto';

export const SITE = 'https://firstrungs.org';
export const CONFIRM_DAYS = 30; // how long a confirm link works
export const MANAGE_MINUTES = 60; // how long a manage link works
export const KINDS = ['review', 'change', 'nominate', 'new-ladder', 'credential'];

export const peopleEnabled = () => process.env.PEOPLE_ENABLED === '1' && String(process.env.PEOPLE_SECRET || '').length >= 32;

// One address, one person: trimmed and lower-cased. (No dot or plus folding:
// that would merge addresses some providers treat as different mailboxes.)
export const normEmail = (e) => String(e || '').trim().toLowerCase();
export const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Public, random, never derived from the email (a hash of an address can be guessed back).
export const newId = (prefix) => `${prefix}_${randomBytes(6).toString('base64url').toLowerCase().replace(/[^a-z0-9]/g, '0')}`;

export const emptyState = () => ({ version: 1, people: {}, contributions: {}, revoked_emails: [] });

// Addresses whose credit was revoked, kept only as a keyed hash so deleting and
// starting over does not restore credit.
export const emailKey = (email, secret = process.env.PEOPLE_SECRET) => createHmac('sha256', String(secret || '')).update(`revoked:${normEmail(email)}`).digest('base64url').slice(0, 32);

// ---------- guards against farming credit ----------
// Credit is earned only by contributions a maintainer accepts (see publicExport),
// so these guards only keep the noise down.
export const PER_EMAIL_PER_DAY = 5;   // confirm links one address can get in a day
export const WEEKLY_CAP = 10;         // accepted contributions that count per person per week
export const MAX_UNITS = 200;         // units one contribution can carry
export const PENDING_DAYS = 60;       // unconfirmed contributions are removed after this
export function purgeStale(s, now = Date.now()) {
  for (const [id, c] of Object.entries(s.contributions)) if (c.status === 'pending' && now - Date.parse(c.recorded_at || c.created_at) > PENDING_DAYS * 86400000) delete s.contributions[id];
}
// Throwaway-address services. Their addresses can still send forms; they just get no credit link.
export const DISPOSABLE = new Set(['mailinator.com', 'guerrillamail.com', 'guerrillamail.net', 'sharklasers.com', 'grr.la', '10minutemail.com', 'temp-mail.org', 'tempmail.com', 'tempmail.net', 'tempmailo.com', 'yopmail.com', 'yopmail.net', 'trashmail.com', 'getnada.com', 'nada.email', 'dispostable.com', 'maildrop.cc', 'throwawaymail.com', 'fakeinbox.com', 'mintemail.com', 'mohmal.com', 'emailondeck.com', 'mailnesia.com', 'mytemp.email', 'tempr.email', 'discard.email', 'spamgourmet.com', 'burnermail.io', 'moakt.com', 'tmail.ws']);
export const isDisposable = (email) => {
  const host = normEmail(email).split('@')[1] || '';
  return [...DISPOSABLE].some((d) => host === d || host.endsWith(`.${d}`));
};

// A rough fingerprint of the words someone wrote (MinHash over word triples), so a
// form that repeats one sent from another address can be flagged to maintainers.
// Holds no text; it cannot be turned back into the words.
const FP_SIZE = 32;
export function fingerprint(text) {
  const words = String(text || '').toLowerCase().normalize('NFKC').replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter(Boolean);
  if (words.length < 12) return null; // too short to compare fairly
  const mins = new Array(FP_SIZE).fill(0xffffffff);
  for (let i = 0; i + 2 < words.length; i++) {
    const h = createHash('sha256').update(`${words[i]} ${words[i + 1]} ${words[i + 2]}`).digest();
    const h1 = h.readUInt32BE(0), h2 = h.readUInt32BE(4) | 1;
    for (let k = 0; k < FP_SIZE; k++) {
      const v = (h1 + Math.imul(k, h2)) >>> 0; // double hashing: one independent-enough hash per slot
      if (v < mins[k]) mins[k] = v;
    }
  }
  return mins.map((v) => v.toString(36)).join('.');
}
export function similarity(a, b) {
  if (!a || !b) return 0;
  const x = a.split('.'), y = b.split('.');
  let same = 0;
  for (let k = 0; k < Math.min(x.length, y.length); k++) if (x[k] === y[k]) same++;
  return same / FP_SIZE;
}
export const NEAR_DUPLICATE = 0.6;

// ---------- signed links ----------
// A token is base64url(JSON payload) + "." + HMAC-SHA256 of it with PEOPLE_SECRET.
// Purpose ("c" confirm, "m" manage) is inside the payload, so one kind of link
// can never be used as the other.
const b64 = (s) => Buffer.from(s).toString('base64url');
const mac = (data, secret) => createHmac('sha256', secret).update(data).digest('base64url');

export function signToken(payload, secret = process.env.PEOPLE_SECRET) {
  if (!secret) throw new Error('PEOPLE_SECRET is not set');
  const data = b64(JSON.stringify(payload));
  return `${data}.${mac(data, secret)}`;
}

// Returns the payload, or null if the token is malformed, forged, expired or of another purpose.
export function verifyToken(token, purpose, now = Date.now(), secret = process.env.PEOPLE_SECRET) {
  if (!secret || typeof token !== 'string' || token.length > 2000) return null;
  const [data, sig, extra] = token.split('.');
  if (!data || !sig || extra !== undefined) return null;
  const want = Buffer.from(mac(data, secret));
  const got = Buffer.from(sig);
  if (want.length !== got.length || !timingSafeEqual(want, got)) return null;
  let p;
  try { p = JSON.parse(Buffer.from(data, 'base64url').toString('utf8')); } catch { return null; }
  if (!p || typeof p !== 'object' || p.p !== purpose || !(Number(p.x) > now)) return null;
  return p;
}

export const confirmUrl = (token) => `${SITE}/api/confirm/?t=${encodeURIComponent(token)}`;
export const manageUrl = (token) => `${SITE}/api/manage/?t=${encodeURIComponent(token)}`;

// ---------- the steps ----------

// Called by the forms after the public issue is filed. Records the contribution as
// pending and returns the confirm link for the thank-you email. Never throws: a
// failure here must never fail the contribution itself.
// Called by the forms after the public issue is filed. Records the contribution as
// pending and returns { confirmUrl, flagged }: the confirm link for the thank-you
// email (null when no credit link is given) and whether the words look like a
// repeat of one sent from another address. Never throws: a failure here must never fail
// the contribution itself.
// `sentAt` and `bulk` are for tools/people.mjs migrate only: the original date, and no daily limit.
export async function recordPending(store, { email, name, credit, referredBy = '', kind, ladder, issue, units = 1, text = '', sentAt = null, bulk = false }, now = Date.now(), deadlineMs = 4000) {
  const none = { confirmUrl: null, flagged: false };
  try {
    const addr = normEmail(email);
    if (!peopleEnabled() || !EMAIL.test(addr) || !KINDS.includes(kind)) return none;
    const fp = fingerprint(text);
    let flagged = false;
    let url = null;
    const write = store.update((s) => {
      url = null; flagged = false; // a retried write starts over
      purgeStale(s, now);
      if ((s.revoked_emails || []).includes(emailKey(addr))) return false;
      const all = Object.values(s.contributions);
      // Only another address counts: one person reusing their own experience note is normal.
      flagged = Boolean(fp) && all.some((c) => c.email !== addr && similarity(c.fp, fp) >= NEAR_DUPLICATE);
      if (isDisposable(addr)) return false; // no credit link for throwaway addresses
      const today = all.filter((c) => c.email === addr && now - Date.parse(c.recorded_at || c.created_at) < 86400000);
      if (!bulk && today.length >= PER_EMAIL_PER_DAY) return false;
      const id = newId('c');
      s.contributions[id] = {
        id, email: addr, person: null, kind,
        ladder: typeof ladder === 'string' && ladder ? ladder : null,
        issue: Number.isInteger(issue) ? issue : null,
        units: Math.max(1, Math.min(MAX_UNITS, Math.floor(Number(units) || 1))),
        name: String(name || '').replace(/\s+/g, ' ').trim().slice(0, 120),
        credit: Boolean(credit) && Boolean(String(name || '').trim()),
        ...(String(referredBy || '').trim() ? { referred_by: String(referredBy).replace(/\s+/g, ' ').trim().slice(0, 120) } : {}),
        fp, flagged,
        status: 'pending', created_at: new Date(Date.parse(sentAt) || now).toISOString(), recorded_at: new Date(now).toISOString(), confirmed_at: null,
      };
      url = confirmUrl(signToken({ p: 'c', c: id, x: now + CONFIRM_DAYS * 86400000 }));
    });
    // The form has already filed its issue: never keep the sender waiting long on the store.
    let timer;
    const done = await Promise.race([write.then(() => true), new Promise((ok) => { timer = setTimeout(() => ok(false), deadlineMs); })]).finally(() => clearTimeout(timer));
    if (!done) { console.error('people: store too slow, no confirm link sent'); return none; }
    return { confirmUrl: url, flagged };
  } catch (e) {
    console.error('people: could not record contribution', e.message); // never the address
    return none;
  }
}

// The confirm link was used (and the person said they are 18 or older). Links the
// contribution to the person with that email, creating the person on first use.
// Returns { ok, person, contribution, already } or { ok: false, reason }.
export async function confirmContribution(store, token, { adult } = {}, now = Date.now()) {
  const p = verifyToken(token, 'c', now);
  if (!p) return { ok: false, reason: 'expired' };
  if (adult !== true) return { ok: false, reason: 'adult' };
  let out = { ok: false, reason: 'missing' };
  await store.update((s) => {
    const c = s.contributions[p.c];
    if (!c) { out = { ok: false, reason: 'missing' }; return false; }
    let person = Object.values(s.people).find((x) => x.email === c.email);
    if (c.status === 'confirmed' && person) { out = { ok: true, already: true, person, contribution: c }; return false; }
    const at = new Date(now).toISOString();
    if (!person) {
      person = { id: newId('p'), email: c.email, name: c.name, credit: c.credit, adult_confirmed_at: at, created_at: at, verified_at: at };
      s.people[person.id] = person;
    } else {
      person.adult_confirmed_at = at;
      // The latest form's choice to be named or not wins; the name is kept unless it was blank.
      person.credit = c.credit;
      if (c.name && !person.name) person.name = c.name;
    }
    c.person = person.id;
    c.status = 'confirmed';
    c.confirmed_at = at;
    out = { ok: true, already: false, person, contribution: c };
  });
  return out;
}

// A person asks for their manage link by email. Returns the link if the address
// belongs to a verified person, else null. The caller answers the same way either
// way, so the form never reveals who is a reviewer.
export async function manageLinkFor(store, email, now = Date.now()) {
  const s = await store.read();
  const person = Object.values(s.people).find((x) => x.email === normEmail(email));
  if (!person) return null;
  return manageUrl(signToken({ p: 'm', u: person.id, x: now + MANAGE_MINUTES * 60000 }));
}

export async function personFromManage(store, token, now = Date.now()) {
  const p = verifyToken(token, 'm', now);
  if (!p) return null;
  const s = await store.read();
  const person = s.people[p.u];
  if (!person) return null;
  return { person, contributions: Object.values(s.contributions).filter((c) => c.person === person.id) };
}

// Changes a person can make with a manage link: their shown name, whether they
// are credited by name, or deleting everything held about them.
export async function applyManage(store, token, change, now = Date.now()) {
  const p = verifyToken(token, 'm', now);
  if (!p) return { ok: false, reason: 'expired' };
  let ok = false;
  await store.update((s) => {
    const person = s.people[p.u];
    if (!person) return false;
    ok = true;
    if (change.delete === true) {
      for (const [id, c] of Object.entries(s.contributions)) if (c.person === person.id || c.email === person.email) delete s.contributions[id];
      delete s.people[person.id];
      return;
    }
    if (typeof change.name === 'string') {
      const n = change.name.replace(/\s+/g, ' ').trim().slice(0, 120);
      if (n) person.name = n;
    }
    if (typeof change.credit === 'boolean') person.credit = change.credit;
  });
  return { ok };
}

// ---------- the public export ----------
// What may be published: for each verified person who agreed to be credited by
// name, their public id, name and contributions (kind, ladder, issue, units,
// date). Everyone else's confirmed contributions appear only as totals. Pending
// (unconfirmed) contributions are not counted at all. Never an email address.
// `maintainer_of` is set on a person only by a maintainer (tools/people.mjs
// set-maintainer), never from a name someone typed.
// `issues`: { <issue number>: "accepted" | "revoked" | "open" }, read from the
// public issues (tools/people.mjs export). Only a contribution whose issue a
// maintainer accepted counts: label "accepted", or closed as completed. Label
// "credit-revoked" on the issue, or `revoked: true` on the person, removes credit.
// At most WEEKLY_CAP contributions count per person per week (by date sent).
const weekOf = (iso) => { const d = new Date(iso); const day = (d.getUTCDay() + 6) % 7; d.setUTCDate(d.getUTCDate() - day); return d.toISOString().slice(0, 10); };
export function publicExport(state, { issues = {}, now = Date.now() } = {}) {
  const people = [];
  const anon = { contributions: 0, units: 0, by_ladder: {} };
  const confirmed = Object.values(state.contributions)
    .filter((c) => c.status === 'confirmed' && c.person && state.people[c.person] && !state.people[c.person].revoked && issues[c.issue] === 'accepted')
    .sort((a, b) => a.created_at.localeCompare(b.created_at));
  const byPerson = new Map();
  const perWeek = new Map();
  for (const c of confirmed) {
    const wk = `${c.person} ${weekOf(c.created_at)}`;
    perWeek.set(wk, (perWeek.get(wk) || 0) + 1);
    if (perWeek.get(wk) > WEEKLY_CAP) continue;
    if (!byPerson.has(c.person)) byPerson.set(c.person, []);
    byPerson.get(c.person).push(c);
  }
  for (const [pid, list] of byPerson) {
    const person = state.people[pid];
    if (!person.credit || !person.name) {
      for (const c of list) {
        anon.contributions += 1; anon.units += c.units;
        if (c.ladder) anon.by_ladder[c.ladder] = (anon.by_ladder[c.ladder] || 0) + 1;
      }
      continue;
    }
    const maintainer_of = (Array.isArray(person.maintainer_of) ? person.maintainer_of : []).filter((x) => typeof x === 'string').sort();
    people.push({
      id: pid,
      name: person.name,
      ...(maintainer_of.length ? { maintainer_of } : {}),
      contributions: list
        .map((c) => ({ kind: c.kind, ladder: c.ladder, issue: c.issue, units: c.units, date: String(c.confirmed_at || c.created_at).slice(0, 10) }))
        .sort((a, b) => a.date.localeCompare(b.date) || (a.issue || 0) - (b.issue || 0)),
    });
  }
  people.sort((a, b) => b.contributions.length - a.contributions.length || a.name.localeCompare(b.name));
  return {
    note: 'Form contributions confirmed by email and accepted by a Ladder Maintainer. Names appear only for people who agreed to be credited. Generated by tools/people.mjs export; see docs/PEOPLE.md.',
    generated: new Date(now).toISOString().slice(0, 10),
    people,
    anonymous: anon,
  };
}

// Ranking for a ladder page, or site-wide when ladder is omitted: most
// contributions first, then most units (for a review, can-dos reviewed), then name.
export function rank(exported, ladder) {
  return exported.people
    .map((p) => {
      const list = ladder ? p.contributions.filter((c) => c.ladder === ladder) : p.contributions;
      return { id: p.id, name: p.name, contributions: list.length, units: list.reduce((n, c) => n + c.units, 0) };
    })
    .filter((r) => r.contributions > 0)
    .sort((a, b) => b.contributions - a.contributions || b.units - a.units || a.name.localeCompare(b.name));
}
