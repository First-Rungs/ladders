// "How credit works": one plain statement of who is credited and how, shown on
// /contribute/ (#credit), /contribute/maintain/ and linked from every form; and
// the forms paragraph of /privacy/. Ruled by the founder, 6 Dec 2026: credit goes
// to the person who sends the form, tied to their verified email.
//
// The email-confirm step is described only once it is switched on
// (PEOPLE_ENABLED=1 at build time, the same flag as api/_people.js), so the site
// never describes a step that does not exist yet. Apache-2.0.
export const peopleOn = () => process.env.PEOPLE_ENABLED === '1';

export function creditItems(on = peopleOn()) {
  return [
    'Credit goes to the person who sends a form: a review, a suggested change, a nomination, a new ladder or a credential mapping. No account and no GitHub login are needed.',
    on
      ? 'Your email address is how your contributions are counted together. After you send a form, we email you a link; confirm it to show the contribution is yours. Use the same address each time.'
      : 'Give your email address on each form, and use the same one each time, so that your contributions can be counted together.',
    'A contribution counts once a maintainer accepts it. Sending many forms earns nothing by itself, and a maintainer can withdraw credit given for copied, automated or misleading work.',
    'Your email address is never published. Only your name, and any role or profile details you approve, are shown. You may choose not to be named; your contribution still counts in the totals.',
    'Contributors are ranked by accepted contributions on each ladder page, and across the site on the <a href="/contributors/">contributors page</a>. A review counts the can-dos it covers.',
    'Experience, credentials and qualifications you describe are self-reported. Maintainers may ask about them before relying on them.',
    'Contributors must be 18 or older.',
    'Maintainers are named on their ladders. They review and merge changes on GitHub; merging someone else\'s change is not credited as contributing it.',
    'Text drafted with AI tools is credited to First Rungs, not to any person.',
  ];
}

export const creditSection = (on = peopleOn()) => `<h2 id="credit">How credit works</h2>
<ul class="credit">${creditItems(on).map((t) => `<li>${t}</li>`).join('')}</ul>`;

// One line under every form's privacy note.
export const CREDIT_LINE = 'Contributors must be 18 or older. <a href="/contribute/#credit">How credit works</a>.';

export const privacyForms = (on = peopleOn()) => `<h2 id="forms">Forms</h2><p>If you send a review or suggestion, what you write is published for the team to act on; your email, if you give one, is seen only by maintainers. If you give an email, the site may send you a thank-you message through its email service, Resend, and adds you to no mailing list.${on ? ' That message carries a link to confirm the contribution is yours. To count your contributions, First Rungs keeps your email address, the name you gave, whether you agreed to be credited, and which contributions you sent, in a private repository only maintainers can open. To check for copied text it also keeps a short fingerprint of what you wrote, which cannot be turned back into your words. A contribution you do not confirm within 60 days is removed from these records. You can change how you are credited, or delete these details, at any time from <a href="/api/manage/">your contributor link</a>.' : ''} Forms are for adults, 18 or older.</p>`;
