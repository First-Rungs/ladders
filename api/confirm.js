// Vercel function: the confirm link in the thank-you email (docs/PEOPLE.md).
// GET shows a page with one button, so an email scanner that opens links does not
// confirm anything by itself; POST confirms. Confirming ties the contribution to
// the person with that email, who also states they are 18 or older. The
// contribution counts toward their name once a maintainer accepts it.
// Off unless PEOPLE_ENABLED=1 (api/_people.js). Apache-2.0.
import { peopleEnabled, verifyToken, confirmContribution, signToken, manageUrl, MANAGE_MINUTES } from './_people.js';
import { defaultStore } from './_people-store.js';
import { visitorWait, waitText } from './_guard.js';
import { sendPage, bodyOf, queryOf, str, esc, KIND_WORDS } from './_people-pages.js';

const EXPIRED = '<p>This link has expired or is not valid. Links work for 30 days. Your contribution was still received; if you send another form, the new email will carry a fresh link.</p>';

export default async function handler(req, res) {
  if (!peopleEnabled()) return sendPage(res, 404, 'Not switched on yet', '<p>Confirming contributions is not switched on yet. Your contribution was still received.</p>');
  if (req.method === 'GET') {
    const t = str(queryOf(req).t);
    if (!verifyToken(t, 'c')) return sendPage(res, 400, 'Link not valid', EXPIRED);
    return sendPage(res, 200, 'Confirm your contribution', `<p>Confirm that you sent this contribution, so that it counts toward your name. It counts once a Ladder Maintainer accepts it.</p>
<form method="post" action="/api/confirm/"><input type="hidden" name="t" value="${esc(t)}">
<label><input type="checkbox" name="adult" value="yes" required> I sent this contribution, and I am 18 or older.</label>
<button type="submit">Confirm</button></form>
<p class="hint">Your email address is never published. Only your name, if you agreed to be credited, is shown.</p>`);
  }
  if (req.method !== 'POST') return sendPage(res, 405, 'Not allowed', '<p>Use the link in your email.</p>');

  const wait = visitorWait(req, Date.now(), 'confirm:');
  if (wait) {
    if (typeof res.setHeader === 'function') res.setHeader('Retry-After', String(wait));
    return sendPage(res, 429, 'Too many tries', `<p>Please try again in ${esc(waitText(wait))}.</p>`);
  }
  const d = bodyOf(req);
  const t = str(d.t);
  let r;
  try {
    r = await confirmContribution(defaultStore(), t, { adult: d.adult === 'yes' });
  } catch (e) {
    console.error('confirm failed', e.message);
    return sendPage(res, 503, 'Please try again', '<p>This could not be saved just now. Please use the link again in a minute.</p>');
  }
  if (!r.ok && r.reason === 'adult') return sendPage(res, 400, 'Not confirmed', '<p>Contributions can be credited only to people who are 18 or older. Nothing was changed.</p>');
  if (!r.ok) return sendPage(res, 400, 'Link not valid', EXPIRED);
  // A fresh manage link only the first time, so a confirm link is not a lasting key to the person's details.
  const manage = r.already ? '/api/manage/' : manageUrl(signToken({ p: 'm', u: r.person.id, x: Date.now() + MANAGE_MINUTES * 60000 }));
  const what = KIND_WORDS[r.contribution.kind] || 'Contribution';
  const credited = r.person.credit && r.person.name
    ? `It will be credited to <b>${esc(r.person.name)}</b> once a Ladder Maintainer accepts it.`
    : 'You chose not to be named, so it will count only in the totals.';
  return sendPage(res, 200, r.already ? 'Already confirmed' : 'Thank you', `<p>${esc(what)}${r.contribution.issue ? ` (issue ${r.contribution.issue})` : ''} is confirmed as yours. ${credited}</p>
<p><a href="${esc(manage)}">Change how you are credited, or delete your details</a>${r.already ? '' : ' (this link works for one hour)'}.</p>`);
}
