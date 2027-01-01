// The thank-you email for website reviewers who give their email address
// (api/review.js and api/submit.js). One short message, sent once the
// contribution is filed, with a link to its public issue and to the maintainer
// orientation video. Files starting with "_" are not Vercel functions.
//
// Sending: the Resend email API (https://resend.com/docs/api-reference/emails/send-email).
// Env: RESEND_API_KEY and THANKS_FROM (for example "First Rungs <thanks@firstrungs.org>",
// on a domain verified in Resend); THANKS_REPLY_TO is optional. With either of the
// first two missing, nothing is sent and the forms work exactly as before.
//
// Abuse: anyone can type someone else's address into a form, so the message
// carries no text the sender wrote (no name, no ladder name, no quoted words):
// only fixed wording and the link to the issue the site itself opened. The
// forms' rate limits (api/_guard.js) bound how many can go out, and one address
// gets at most one thank-you a day from each function instance.
// A failed send is logged and never fails the contribution. Apache-2.0.
import { createHash, randomBytes } from 'node:crypto';

export const SITE = 'https://firstrungs.org';
export const VIDEO_PAGE = `${SITE}/contribute/maintain/`;
export const VIDEO_THUMB = `${SITE}/email/maintainer-video.jpg`;
// Inline colors for email clients, which ignore the site's CSS. Each equals its
// brand/tokens.json value (tests/thanks.test.mjs checks): white, ink 900, ink 600, green 600, ink 150.
export const COLORS = { white: '#FFFFFF', ink: '#14181F', muted: '#5B6370', green: '#0B7A53', rule: '#E4E7EB' };

// What the person sent, in the words of the thank-you line. Keys are api/_forms.js kinds, plus "review".
export const WHAT = {
  review: 'reviewing a ladder',
  change: 'suggesting a change to a ladder',
  nominate: 'nominating an expert',
  'new-ladder': 'proposing a new ladder',
  credential: 'mapping a credential to a ladder',
  adopt: 'telling us how your organization uses or supports First Rungs',
  app: 'submitting your app for review',
  youtube: 'offering to be featured on the First Rungs YouTube channel',
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// Only an issue the site opened on GitHub is ever linked.
const ISSUE = /^https:\/\/github\.com\/First-Rungs\/ladders\/issues\/\d+$/;

// Only a confirm link this site signed is ever included (api/_people.js).
const CONFIRM = /^https:\/\/firstrungs\.org\/api\/confirm\/\?t=[A-Za-z0-9_.%-]+$/;

export function buildThanks(kind, issueUrl, confirmUrl = '') {
  const what = WHAT[kind];
  if (!what) throw new Error(`no thank-you wording for "${kind}"`);
  const url = ISSUE.test(String(issueUrl || '')) ? issueUrl : '';
  const subject = 'Thank you for your contribution to First Rungs';
  const follow = url ? ` You can follow it at ${url} (no account is needed to read it).` : '';
  const confirm = CONFIRM.test(String(confirmUrl || '')) ? confirmUrl : '';
  const confirmText = confirm ? `
Count it toward your name
So that this contribution is credited to you, confirm that you sent it. The link works for 30 days. You must be 18 or older to be credited.
${confirm}
` : '';

  const text = `Hello,

Thank you for ${what}. It is now with the First Rungs team, who review every contribution in the open.${follow}

Every rung is checked by people who know the field. Your time helps young people get past the first rungs of your field before their first job.
${confirmText}
Become a Ladder Maintainer
If you practise your field at master level, you can help look after its ladders. Ladder Maintainers approve changes, keep Safety Gates in place and welcome new reviewers. A two-minute video explains the role and the path:
${VIDEO_PAGE}

First Rungs
Automation is taking out the first career rungs. Explore fields with your child and be their first career mentor before finding the right expert to assist them toward mastery.
${SITE}

You received this one message because you gave your email address on a form at firstrungs.org. It does not add you to a mailing list. Your address is seen only by Ladder Maintainers, who use it only for a follow-up question about your contribution. If you did not send this form, you can ignore this message.
`;

  const p = (inner, extra = '') => `<p style="font-family:'Atkinson Hyperlegible Next','Atkinson Hyperlegible',Arial,Helvetica,sans-serif;margin:0 0 16px;font-size:16px;line-height:1.5;color:${COLORS.ink};${extra}">${inner}</p>`;
  const a = (href, label) => `<a href="${esc(href)}" style="color:${COLORS.green};text-decoration:underline">${label}</a>`;
  const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${esc(subject)}</title></head>
<body style="margin:0;padding:0;background:${COLORS.white}">
<div style="display:none;max-height:0;overflow:hidden">Thank you for ${esc(what)}. A two-minute video explains how expert reviewers become maintainers.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${COLORS.white}"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="560" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:560px;font-family:'Atkinson Hyperlegible Next','Atkinson Hyperlegible',Arial,Helvetica,sans-serif">
<tr><td style="padding:0 0 24px;font-size:18px;font-weight:700;color:${COLORS.ink}">first rungs</td></tr>
<tr><td>
${p('Hello,')}
${p(`Thank you for ${esc(what)}. It is now with the First Rungs team, who review every contribution in the open.${url ? ` You can ${a(url, 'follow it on GitHub')} (no account is needed to read it).` : ''}`)}
${p('Every rung is checked by people who know the field. Your time helps young people get past the first rungs of your field before their first job.')}
${confirm ? `<h2 style="font-family:'Atkinson Hyperlegible Next','Atkinson Hyperlegible',Arial,Helvetica,sans-serif;margin:32px 0 8px;font-size:20px;line-height:1.3;color:${COLORS.ink}">Count it toward your name</h2>
${p('So that this contribution is credited to you, confirm that you sent it. The link works for 30 days. You must be 18 or older to be credited.')}
${p(a(confirm, 'Confirm that I sent it'))}` : ''}
<h2 style="font-family:'Atkinson Hyperlegible Next','Atkinson Hyperlegible',Arial,Helvetica,sans-serif;margin:32px 0 8px;font-size:20px;line-height:1.3;color:${COLORS.ink}">Become a Ladder Maintainer</h2>
${p("If you practise your field at master level, you can help look after its ladders. Ladder Maintainers approve changes, keep Safety Gates in place and welcome new reviewers. This two-minute video explains the role and the path.")}
<a href="${esc(VIDEO_PAGE)}" style="display:block;text-decoration:none"><img src="${esc(VIDEO_THUMB)}" width="560" height="315" alt="Play the video: Become a Ladder Maintainer, a two-minute orientation" style="display:block;width:100%;max-width:560px;height:auto;border:1px solid ${COLORS.rule};border-radius:8px"></a>
${p(a(VIDEO_PAGE, 'Watch the video: Become a Ladder Maintainer'), 'margin-top:12px')}
</td></tr>
<tr><td style="padding:24px 0 0;border-top:1px solid ${COLORS.rule}">
${p(`<b>First Rungs</b><br>Automation is taking out the first career rungs. Explore fields with your child and be their first career mentor before finding the right expert to assist them toward mastery.<br>${a(SITE, 'firstrungs.org')}`, `font-size:14px;color:${COLORS.muted}`)}
${p('You received this one message because you gave your email address on a form at firstrungs.org. It does not add you to a mailing list. Your address is seen only by Ladder Maintainers, who use it only for a follow-up question about your contribution. If you did not send this form, you can ignore this message.', `font-size:13px;color:${COLORS.muted}`)}
</td></tr></table></td></tr></table></body></html>`;
  return { subject, text, html };
}

// ---------- once a day per address, per instance ----------
const DAY = 24 * 60 * 60 * 1000;
const SALT = randomBytes(16);
const sent = new Map(); // hashed address → time sent
const key = (email) => createHash('sha256').update(SALT).update(email.toLowerCase()).digest('base64url').slice(0, 22);
export const _resetThanks = () => sent.clear(); // tests only

// Sends the thank-you. Resolves to true if sent, false otherwise; never throws.
export async function sendThanks({ email, kind, issueUrl, issueNumber, confirmUrl = '' }, now = Date.now()) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.THANKS_FROM;
  if (!apiKey || !from || !email) return false;
  try {
    for (const [k, t] of sent) if (now - t > DAY) sent.delete(k);
    const k = key(email);
    // A message carrying a confirm link always goes: api/_people.js already limits those per address per day.
    if (sent.has(k) && !confirmUrl) return false;
    sent.set(k, now);
    const { subject, text, html } = buildThanks(kind, issueUrl, confirmUrl);
    const body = { from, to: [email], subject, text, html, tags: [{ name: 'kind', value: String(kind).replace(/[^A-Za-z0-9_-]/g, '_') }] };
    if (process.env.THANKS_REPLY_TO) body.reply_to = process.env.THANKS_REPLY_TO;
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'User-Agent': 'firstrungs.org',
        ...(issueNumber ? { 'Idempotency-Key': `thanks-${issueNumber}` } : {}),
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(3000),
    });
    if (!r.ok) {
      // Only the status and Resend's error name: its message could repeat the address.
      let name = '';
      try { name = String((await r.json()).name || '').replace(/[^a-z_]/gi, '').slice(0, 60); } catch {}
      throw new Error(`Resend ${r.status} ${name}`.trim());
    }
    return true;
  } catch (e) {
    console.error('thank-you email failed', e.message); // the address itself is never logged
    return false;
  }
}

// The manage link (api/manage.js): a short message with a link that lets a
// reviewer change how they are credited, or delete what is held about them.
// Sent only to an address that has already confirmed a contribution. Never throws.
const MANAGE = /^https:\/\/firstrungs\.org\/api\/manage\/\?t=[A-Za-z0-9_.%-]+$/;
export async function sendManageLink({ email, url }) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.THANKS_FROM;
  if (!apiKey || !from || !email || !MANAGE.test(String(url || ''))) return false;
  const subject = 'Your First Rungs reviewer link';
  const text = `Hello,

Use this link to change the name you are credited under, choose not to be named, or delete everything First Rungs holds about you. It works for one hour.
${url}

If you did not ask for this link, you can ignore this message. Nothing changes unless the link is used.

First Rungs
${SITE}
`;
  const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="color-scheme" content="light"><title>${esc(subject)}</title></head><body style="margin:0;padding:32px 16px;background:${COLORS.white};font-family:'Atkinson Hyperlegible Next','Atkinson Hyperlegible',Arial,Helvetica,sans-serif;color:${COLORS.ink};font-size:16px;line-height:1.5">
<p style="margin:0 0 16px">Hello,</p>
<p style="margin:0 0 16px">Use this link to change the name you are credited under, choose not to be named, or delete everything First Rungs holds about you. It works for one hour.</p>
<p style="margin:0 0 16px"><a href="${esc(url)}" style="color:${COLORS.green};text-decoration:underline">Manage how I am credited</a></p>
<p style="margin:0 0 16px;font-size:13px;color:${COLORS.muted}">If you did not ask for this link, you can ignore this message. Nothing changes unless the link is used.</p>
</body></html>`;
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json', 'User-Agent': 'firstrungs.org' },
      body: JSON.stringify({ from, to: [email], subject, text, html, tags: [{ name: 'kind', value: 'manage' }] }),
      signal: AbortSignal.timeout(3000),
    });
    if (!r.ok) throw new Error(`Resend ${r.status}`);
    return true;
  } catch (e) {
    console.error('manage email failed', e.message); // the address itself is never logged
    return false;
  }
}

// The mentor app's sign-in link and code (api/portal.js, live mode only): fixed wording and the link this site signed. Never throws.
const PORTAL = /^https:\/\/firstrungs\.org\/portal\/#join=[A-Za-z0-9_.-]+$/;
export async function sendPortalLink({ email, url, code }) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.THANKS_FROM;
  if (!apiKey || !from || !email || !PORTAL.test(String(url || '')) || !/^\d{6}$/.test(String(code || ''))) return false;
  const text = `Hello,

Your code for the First Rungs mentor app is ${code}. Type it on the page that asked for it. It works for 15 minutes.

Or use this link, which works for seven days. You must be 18 or older.
${url}

If you did not ask for this, you can ignore this message. Never give the code to anyone: First Rungs will not ask you for it.

First Rungs
${SITE}
`;
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json', 'User-Agent': 'firstrungs.org' },
      body: JSON.stringify({ from, to: [email], subject: 'Your First Rungs code', text, tags: [{ name: 'kind', value: 'portal' }] }),
      signal: AbortSignal.timeout(3000),
    });
    if (!r.ok) throw new Error(`Resend ${r.status}`);
    return true;
  } catch (e) {
    console.error('portal email failed', e.message); // the address itself is never logged
    return false;
  }
}
