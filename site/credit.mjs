// "How credit works": one plain statement of who is credited and how, shown on
// /contribute/ (#credit), /contribute/maintain/ and linked from every form; and
// the forms paragraph of /privacy/. Ruled by the founder, 6 Dec 2026: credit goes
// to the person who sends the form, tied to their verified email.
//
// The email-confirm step, and ranking by accepted contributions, are described
// only once they are switched on (PEOPLE_ENABLED=1 and PEOPLE_SECRET at build
// time, the same test as api/_people.js), so the site never describes a step
// that does not exist yet. Apache-2.0.
export const peopleOn = () => process.env.PEOPLE_ENABLED === '1' && String(process.env.PEOPLE_SECRET || '').length >= 32;

export function creditItems(on = peopleOn()) {
  return [
    'Credit goes to the person who sends a form: a review, a suggested change, a nomination, a new ladder or a credential mapping. No account and no GitHub login are needed.',
    on
      ? 'Your email address is how your contributions are counted together. After you send a form, we email you a link; confirm it to show the contribution is yours. Use the same address each time.'
      : 'Give your email address on each form, and use the same one each time, so that your contributions can be counted together.',
    on
      ? 'A contribution counts once a Ladder Maintainer accepts it. Sending many forms earns nothing by itself, and a Ladder Maintainer can withdraw credit given for copied, automated or misleading work.'
      : 'Ladder Maintainers credit people by name for work they accept. Sending many forms earns nothing by itself, and a Ladder Maintainer can withdraw credit given for copied, automated or misleading work.',
    'Your email address is never published. Only your name, and any role or profile details you approve, are shown. You may choose not to be named; your contribution still counts in the totals.',
    on
      ? 'Reviewers are ranked by accepted contributions on each ladder page, and across the site on the <a href="/reviewers/">reviewers page</a>. Ties go to more can-dos reviewed.'
      : 'Reviewers are listed on the ladders they helped with, and across the site on the <a href="/reviewers/">reviewers page</a>.',
    'Experience, credentials and qualifications you describe are self-reported. Ladder Maintainers may ask about them before relying on them.',
    'Anyone sending a form must be 18 or older.',
    'Ladder Maintainers are named on their ladders. They review and merge changes on GitHub; merging someone else\'s change is not credited as contributing it.',
    'Text drafted with AI tools is credited to First Rungs, not to any person.',
  ];
}

export const creditSection = (on = peopleOn()) => `<h2 id="credit">How credit works</h2>
<ul class="credit">${creditItems(on).map((t) => `<li>${t}</li>`).join('')}</ul>`;

// One line under every form's privacy note.
export const CREDIT_LINE = 'Anyone sending a form must be 18 or older. <a href="/contribute/#credit">How credit works</a>.';

export const privacyForms = (on = peopleOn()) => `<h2 id="forms">Forms</h2><p>If you send a review or suggestion, what you write is published for the team to act on; your email, if you give one, is seen only by Ladder Maintainers. If you give an email, the site may send you a thank-you message through its email service, Resend, and adds you to no mailing list.${on ? ' That message carries a link to confirm the contribution is yours. To count your contributions, First Rungs keeps your email address, the name you gave, whether you agreed to be credited, and which contributions you sent, in a private repository only Ladder Maintainers can open. To check for copied text it also keeps a short fingerprint of what you wrote, which cannot be turned back into your words. A contribution you do not confirm within 60 days is removed from these records. Once you have confirmed, you can change how you are credited, or delete these details, at any time from <a href="/api/manage/">your reviewer link</a>.' : ''} Forms are for adults, 18 or older.</p>`;

// For /contribute/maintain/. True with the switch off or on.
export const MAINTAIN_CREDIT = '<h2>Ladder Maintainers and credit</h2><p>Ladder Maintainers work on GitHub, where they review, accept and merge changes. They credit reviewers for the work they accept; merging a change does not credit the Ladder Maintainer who merged it. Ladder Maintainers can withdraw credit given for copied, automated or misleading work. Read <a href="/contribute/#credit">how credit works</a>.</p>';
