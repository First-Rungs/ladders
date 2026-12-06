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
import { visitorWait, tooMany, waitText } from './_guard.js';
import { sendPage, bodyOf, queryOf, str, esc, KIND_WORDS } from './_people-pages.js';

const ASK = `<p>Enter the email address you gave on a First Rungs form. If it has confirmed contributions, we will email you a link that works for one hour.</p>
<form method="post" action="/api/manage/"><label for="e">Your email</label><input id="e" type="email" name="email" required maxlength="200"><button type="submit">Email me a link</button></form>`;
const EXPIRED = `<p>This link has expired or is not valid.</p>${ASK}`;
const STATUS = { pending: 'Not confirmed', confirmed: 'Confirmed' };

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
  if (wait) return tooMany(res, wait, `Too many tries. Please try again in ${waitText(wait)}.`);
  const d = bodyOf(req);
  const t = str(d.t);
  try {
    if (!t) {
      const email = normEmail(str(d.email).slice(0, 200));
      if (EMAIL.test(email)) {
        const url = await manageLinkFor(store, email);
        if (url) await sendManageLink({ email, url });
      }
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
