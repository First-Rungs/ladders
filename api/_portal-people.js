// Signing in to the review portal by email link (docs/PORTAL.md, docs/PEOPLE.md): no accounts, no passwords.
// The profile a reviewer gives waits in the private people store until the link in the email is used by someone who
// says they are 18 or older; then it joins the person with that address, and a session link token is issued.
// Verified standing is never set here: only a person looking at the evidence sets `portal.verified_fields`.
// Used only in live mode (api/_portal.js). Files starting with "_" are not Vercel functions. Apache-2.0.
import { SITE, EMAIL, normEmail, newId, emailKey, isDisposable, signToken, verifyToken, PER_EMAIL_PER_DAY } from './_people.js';
import { isKnownLadder } from './_guard.js';
import { MAX_FIELDS } from '../site/portal/rules.js';

export const JOIN_DAYS = 7;     // how long a sign-in link works
export const SESSION_DAYS = 90; // how long a phone stays signed in
const DAY = 86400000;
const line = (s, max) => (typeof s === 'string' ? s : '').replace(/\s+/g, ' ').trim().slice(0, max);

// Returns { profile } or { error }.
export function checkProfile(d) {
  const p = {
    name: line(d?.name, 120), expertise: line(d?.expertise, 1000), evidence: line(d?.evidence, 500), interests: line(d?.interests, 500), credit: d?.credit === true,
    fields: [...new Set(Array.isArray(d?.fields) ? d.fields : [])].filter(isKnownLadder).slice(0, MAX_FIELDS),
  };
  if (!p.name) return { error: 'Please add your name.' };
  if (!p.fields.length) return { error: 'Please choose one to three fields.' };
  if (p.evidence && !/^https:\/\/[^\s]+$/.test(p.evidence)) return { error: 'The link to your work should start with https://' };
  if (d?.agree !== true) return { error: 'Please read and accept the three rules.' };
  return { profile: p };
}

// Records the profile as waiting and returns the link to email, or null when no link is given. The caller answers the same either way.
export async function startJoin(store, email, profile, now = Date.now()) {
  const addr = normEmail(email);
  if (!EMAIL.test(addr) || isDisposable(addr)) return null;
  let url = null;
  await store.update((s) => {
    url = null;
    s.portal_waiting ||= {};
    for (const [id, w] of Object.entries(s.portal_waiting)) if (now - Date.parse(w.at) > JOIN_DAYS * DAY) delete s.portal_waiting[id];
    if ((s.revoked_emails || []).includes(emailKey(addr))) return false;
    if (Object.values(s.portal_waiting).filter((w) => w.email === addr && now - Date.parse(w.at) < DAY).length >= PER_EMAIL_PER_DAY) return false;
    const id = newId('j');
    s.portal_waiting[id] = { email: addr, profile, at: new Date(now).toISOString() };
    // In the fragment, so the token never reaches a server log; the page asks for a press, so a mail scanner cannot use it.
    url = `${SITE}/portal/#join=${signToken({ p: 'j', j: id, x: now + JOIN_DAYS * DAY })}`;
  });
  return url;
}

// The link was used. Returns { session, profile } or { error }: the phone that opens the link may not be the one that asked for it.
export async function finishJoin(store, token, { adult } = {}, now = Date.now()) {
  const t = verifyToken(token, 'j', now);
  if (!t) return { error: 'This link has expired or is not valid. Ask for a new one.' };
  if (adult !== true) return { error: 'The portal is for people who are 18 or older.' };
  let person = null;
  await store.update((s) => {
    const w = s.portal_waiting?.[t.j];
    if (!w) return false;
    const at = new Date(now).toISOString();
    person = Object.values(s.people).find((x) => x.email === w.email);
    if (person?.revoked) { person = null; return false; }
    // Someone already here is only signed in: a link anyone could have asked for never rewrites their record.
    if (person?.portal) { delete s.portal_waiting[t.j]; return true; }
    const known = Boolean(person);
    if (!known) { const id = newId('p'); person = s.people[id] = { id, email: w.email, name: w.profile.name, created_at: at }; }
    const { name, credit, ...rest } = w.profile;
    Object.assign(person, known ? {} : { name, credit }, { adult_confirmed_at: at, verified_at: at });
    person.portal = { ...rest, agreed_at: at, verified_fields: [] }; // a new profile never grants standing
    delete s.portal_waiting[t.j];
  });
  return person ? { session: signToken({ p: 's', u: person.id, x: now + SESSION_DAYS * DAY }), profile: { name: person.name, fields: person.portal.fields } } : { error: 'This link has already been used. Ask for a new one.' };
}

export async function personOf(store, session, now = Date.now()) {
  const t = verifyToken(session, 's', now);
  if (!t) return null;
  const person = (await store.read()).people[t.u];
  return person && !person.revoked ? person : null;
}
