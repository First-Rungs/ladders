// The thank-you email for website contributors who give their email address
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
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// Only an issue the site opened on GitHub is ever linked.
const ISSUE = /^https:\/\/github\.com\/First-Rungs\/ladders\/issues\/\d+$/;

export function buildThanks(kind, issueUrl) {
  const what = WHAT[kind];
  if (!what) throw new Error(`no thank-you wording for "${kind}"`);
  const url = ISSUE.test(String(issueUrl || '')) ? issueUrl : '';
  const subject = 'Thank you for your contribution to First Rungs';
  const follow = url ? ` You can follow it at ${url} (no account is needed to read it).` : '';

  const text = `Hello,

Thank you for ${what}. It is now with the First Rungs team, who review every contribution in the open.${follow}

Every rung is checked by people who know the field. Your time helps young people see what mastery takes.

Become a maintainer
If you practise your field at master level, you can help look after its ladders. Maintainers approve changes, keep Safety Gates in place and welcome new contributors. A two-minute video explains the role and the path:
${VIDEO_PAGE}

First Rungs
Climb the first rungs early. Explore every field, master one.
${SITE}

You received this one message because you gave your email address on a form at firstrungs.org. It does not add you to a mailing list. Your address is seen only by maintainers, who use it only for a follow-up question about your contribution. If you did not send this form, you can ignore this message.
`;

  const p = (inner, extra = '') => `<p style="font-family:'Atkinson Hyperlegible Next','Atkinson Hyperlegible',Arial,Helvetica,sans-serif;margin:0 0 16px;font-size:16px;line-height:1.5;color:${COLORS.ink};${extra}">${inner}</p>`;
  const a = (href, label) => `<a href="${esc(href)}" style="color:${COLORS.green};text-decoration:underline">${label}</a>`;
  const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${esc(subject)}</title></head>
<body style="margin:0;padding:0;background:${COLORS.white}">
<div style="display:none;max-height:0;overflow:hidden">Thank you for ${esc(what)}. A two-minute video explains how contributors become maintainers.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${COLORS.white}"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="560" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:560px;font-family:'Atkinson Hyperlegible Next','Atkinson Hyperlegible',Arial,Helvetica,sans-serif">
<tr><td style="padding:0 0 24px;font-size:18px;font-weight:700;color:${COLORS.ink}">first rungs</td></tr>
<tr><td>
${p('Hello,')}
${p(`Thank you for ${esc(what)}. It is now with the First Rungs team, who review every contribution in the open.${url ? ` You can ${a(url, 'follow it on GitHub')} (no account is needed to read it).` : ''}`)}
${p('Every rung is checked by people who know the field. Your time helps young people see what mastery takes.')}
<h2 style="font-family:'Atkinson Hyperlegible Next','Atkinson Hyperlegible',Arial,Helvetica,sans-serif;margin:32px 0 8px;font-size:20px;line-height:1.3;color:${COLORS.ink}">Become a maintainer</h2>
${p("If you practise your field at master level, you can help look after its ladders. Maintainers approve changes, keep Safety Gates in place and welcome new contributors. This two-minute video explains the role and the path.")}
<a href="${esc(VIDEO_PAGE)}" style="display:block;text-decoration:none"><img src="${esc(VIDEO_THUMB)}" width="560" height="315" alt="Play the video: Become a maintainer, a two-minute orientation" style="display:block;width:100%;max-width:560px;height:auto;border:1px solid ${COLORS.rule};border-radius:8px"></a>
${p(a(VIDEO_PAGE, 'Watch the video: Become a maintainer'), 'margin-top:12px')}
</td></tr>
<tr><td style="padding:24px 0 0;border-top:1px solid ${COLORS.rule}">
${p(`<b>First Rungs</b><br>Climb the first rungs early. Explore every field, master one.<br>${a(SITE, 'firstrungs.org')}`, `font-size:14px;color:${COLORS.muted}`)}
${p('You received this one message because you gave your email address on a form at firstrungs.org. It does not add you to a mailing list. Your address is seen only by maintainers, who use it only for a follow-up question about your contribution. If you did not send this form, you can ignore this message.', `font-size:13px;color:${COLORS.muted}`)}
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
export async function sendThanks({ email, kind, issueUrl, issueNumber }, now = Date.now()) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.THANKS_FROM;
  if (!apiKey || !from || !email) return false;
  try {
    for (const [k, t] of sent) if (now - t > DAY) sent.delete(k);
    const k = key(email);
    if (sent.has(k)) return false;
    sent.set(k, now);
    const { subject, text, html } = buildThanks(kind, issueUrl);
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
