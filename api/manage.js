// Vercel function: a contributor manages how they are credited (docs/PEOPLE.md).
// No account and no password: they ask for a link by email, and the link works
// for one hour. With it they can change their shown name, choose not to be named,
// or delete everything held about them.
//   GET  /api/manage            → a box to ask for the link
//   POST /api/manage email=…    → emails the link if that address has confirmed
//                                 a contribution; the answer is the same either way
//   GET  /api/manage?t=…        → their contributions and the choices
//   POST /api/manage t=… action=save|delete
// Off unless PEOPLE_ENABLED=1 (api/_people.js). Apache-2.0.
import { peopleEnabled, manageLinkFor, personFromManage, applyManage, normEmail, EMAIL } from './_people.js';
import { defaultStore } from './_people-store.js';
import { sendManageLink } from './_thanks.js';
import { createHash, randomBytes } from 'node:crypto';
import { visitorWait, waitText } from './_guard.js';
import { sendPage, bodyOf, queryOf, str, esc, KIND_WORDS } from './_people-pages.js';

const ASK = `<p>Enter the email address you gave on a First Rungs form. If it has confirmed contributions, we will email you a link that works for one hour.</p>
<form method="post" action="/api/manage/"><label for="e">Your email</label><input id="e" type="email" name="email" required maxlength="200"><button type="submit">Email me a link</button></form>`;
const EXPIRED = `<p>This link has expired or is not valid.</p>${ASK}`;
const STATUS = { pending: 'Not confirmed', confirmed: 'Confirmed' };

// At most 3 manage emails per address per day (per instance), so no one can fill a
// contributor's inbox. Only a salted hash of the address is kept, in memory.
const SALT = randomBytes(16);
const asked = new Map();
function addressAllowed(email, now = Date.now()) {
  for (const [k, t] of asked) if (!t.some((x) => now - x < 86400000)) asked.delete(k);
  const k = createHash('sha256').update(SALT).update(email).digest('base64url');
  const t = (asked.get(k) || []).filter((x) => now - x < 86400000);
  if (t.length >= 3) return false;
  asked.set(k, [...t, now]);
  return true;
}
// Every answer to "email me a link" takes the same time, whether or not the address is known.
export const ANSWER_MS = 1500;

export default async function handler(req, res) {
  if (!peopleEnabled()) return sendPage(res, 404, 'Not switched on yet', '<p>Managing contributor details is not switched on yet.</p>');
  const store = defaultStore();

  if (req.method === 'GET') {
    const t = str(queryOf(req).t);
    if (!t) return sendPage(res, 200, 'Manage how you are credited', ASK);
    let found;
    try { found = await personFromManage(store, t); } catch (e) { console.error('manage read failed', e.message); return sendPage(res, 503, 'Please try again', '<p>Please try again in a minute.</p>'); }
    if (!found) return sendPage(res, 400, 'Link not valid', EXPIRED);
    const { person, contributions } = found;
    const rows = contributions.map((c) => `<tr><td>${esc(KIND_WORDS[c.kind] || c.kind)}</td><td>${c.ladder ? esc(c.ladder) : ''}</td><td>${c.issue ? `<a href="https://github.com/First-Rungs/ladders/issues/${Number(c.issue)}">${Number(c.issue)}</a>` : ''}</td><td>${esc(STATUS[c.status] || c.status)}</td></tr>`).join('');
    return sendPage(res, 200, 'Manage how you are credited', `<p>Contributions confirmed from your address. Each counts toward your name once a maintainer accepts it.</p>
<table><tr><th>What</th><th>Ladder</th><th>Issue</th><th>Status</th></tr>${rows}</table>
<form method="post" action="/api/manage/"><input type="hidden" name="t" value="${esc(t)}"><input type="hidden" name="action" value="save">
<label for="n">Name to credit</label><input id="n" type="text" name="name" maxlength="120" value="${esc(person.name)}">
<label><input type="checkbox" name="credit" value="yes"${person.credit ? ' checked' : ''}> Credit me by name</label>
<button type="submit">Save</button></form>
<h2>Delete my details</h2><p>Removes your email address, name and the record of your contributions from First Rungs' contributor records. The public issues you sent stay, as published. To have one taken down, reply to it or suggest a change.</p>
<form method="post" action="/api/manage/"><input type="hidden" name="t" value="${esc(t)}"><input type="hidden" name="action" value="delete">
<label><input type="checkbox" name="sure" value="yes" required> Yes, delete my details</label><button type="submit">Delete</button></form>`);
  }
  if (req.method !== 'POST') return sendPage(res, 405, 'Not allowed', ASK);

  const wait = visitorWait(req, Date.now(), 'manage:');
  if (wait) {
    if (typeof res.setHeader === 'function') res.setHeader('Retry-After', String(wait));
    return sendPage(res, 429, 'Too many tries', `<p>Please try again in ${esc(waitText(wait))}.</p>`);
  }
  const d = bodyOf(req);
  const t = str(d.t);
  try {
    if (!t) {
      const started = Date.now();
      const email = normEmail(str(d.email).slice(0, 200));
      try {
        if (EMAIL.test(email) && addressAllowed(email)) {
          const url = await manageLinkFor(store, email);
          if (url) await sendManageLink({ email, url });
        }
      } catch (e) { console.error('manage link failed', e.message); }
      await new Promise((ok) => setTimeout(ok, Math.max(0, ANSWER_MS - (Date.now() - started))));
      return sendPage(res, 200, 'Check your email', '<p>If that address has confirmed contributions, a link is on its way. It works for one hour.</p>');
    }
    if (d.action === 'delete') {
      if (d.sure !== 'yes') return sendPage(res, 400, 'Nothing deleted', '<p>Tick the box to confirm, then press Delete.</p>');
      const r = await applyManage(store, t, { delete: true });
      if (!r.ok) return sendPage(res, 400, 'Link not valid', EXPIRED);
      return sendPage(res, 200, 'Deleted', '<p>Your details are deleted from First Rungs\' contributor records. The public pages update at the next refresh.</p>');
    }
    const r = await applyManage(store, t, { name: str(d.name), credit: d.credit === 'yes' });
    if (!r.ok) return sendPage(res, 400, 'Link not valid', EXPIRED);
    return sendPage(res, 200, 'Saved', `<p>Saved. The public pages update at the next refresh. <a href="/api/manage/?t=${esc(encodeURIComponent(t))}">Back</a></p>`);
  } catch (e) {
    console.error('manage failed', e.message);
    return sendPage(res, 503, 'Please try again', '<p>This could not be saved just now. Please try again in a minute.</p>');
  }
}
