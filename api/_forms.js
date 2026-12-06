// Shared definitions of the website contribution forms, used by both
// site/build.mjs (to draw the forms) and api/submit.js (to check them and
// file the GitHub issues). Files starting with "_" are not Vercel functions.
// Apache-2.0.
//
// Field options:
//   type: text | textarea | ladder (a select of published ladders) | select
//   required, max (characters), hint, placeholder, options (for select)
//   private: true  → goes only to the private intake repo, never the public issue
// Form options:
//   page: a full site path when the form sits inside its own page (built there,
//         not at /contribute/<path>/); see site/build.mjs
//   public label   → the heading used in the public issue

export const COMMON = {
  name: { label: 'Your name', type: 'text', max: 120, hint: 'Leave blank to stay anonymous.' },
  email: { label: 'Your email', type: 'email', max: 200, private: true, recommended: true, hint: 'Never published. Only so we can thank you and ask a follow-up question.' },
};

export const FORMS = {
  change: {
    path: 'suggest',
    title: 'Suggest a change',
    lede: 'Report anything wrong, unclear, unsafe or out of date on a rung, and suggest better wording where you can.',
    issueTitle: (d) => `[Change] ${d.ladderName} rung ${d.rung}`,
    labels: ['suggest-a-change'],
    fields: {
      ladder: { label: 'Ladder', type: 'ladder', required: true },
      rung: { label: 'Rung', type: 'text', required: true, max: 120, hint: 'The rung number or name (for example 40, or "Green Runs"), or a can-do ID if you know it.' },
      whats_wrong: { label: "What's wrong", type: 'textarea', required: true, max: 4000, hint: 'What is unclear, wrong, missing, unsafe or out of date?' },
      proposed: { label: 'Proposed wording', type: 'textarea', max: 4000, hint: 'Can-dos start with "Can". No ages, points or percentages.' },
      expertise: { label: 'Your experience in this field', type: 'textarea', required: true, max: 3000, hint: 'Work, training, credentials, years teaching or doing it. Plain words are fine. Published with your suggestion.' },
    },
  },
  nominate: {
    path: 'nominate',
    title: 'Nominate an expert',
    lede: "Nominate someone who should review or help maintain a ladder. You may nominate yourself. Ladder Maintainers make the invitation; no one is added without being asked.",
    issueTitle: (d) => `[Nomination] An expert for ${d.ladderName}`,
    labels: ['nomination'],
    fields: {
      ladder: { label: 'Ladder', type: 'ladder', required: true },
      expert_name: { label: "Expert's name", type: 'text', required: true, max: 160, private: true, hint: 'Kept private: only Ladder Maintainers see it.' },
      why: { label: 'Why they are a leading expert in this field', type: 'textarea', required: true, max: 3000, hint: 'Their work, credentials, years of experience. This part is published, without their name.' },
      how_to_reach: { label: 'How to reach them', type: 'text', required: true, max: 300, private: true, hint: 'A public professional page, or a contact route they have agreed to. Kept private.' },
      relationship: { label: 'How you know them', type: 'text', max: 200, private: true, hint: 'Kept private.' },
    },
  },
  'new-ladder': {
    path: 'new-ladder',
    title: 'Propose a new ladder',
    lede: 'Propose a field or skill that has no ladder yet: what it is, why it matters, and who could help write it.',
    issueTitle: (d) => `[New ladder] ${d.field}`,
    labels: ['new-ladder'],
    fields: {
      field: { label: 'Field or skill', type: 'text', required: true, max: 120, hint: 'For example "Welding" or "Knife skills".' },
      size: { label: 'Size', type: 'select', required: true, options: ['Field ladder (a working life, 0 to 100)', 'Skill ladder (short, 3 to 5 named rungs)', 'Not sure'] },
      whats_missing: { label: 'Why it needs a ladder', type: 'textarea', required: true, max: 4000, hint: 'What would mastery look like at the top? Where does a first job start in this field, and which entry tasks are AI or robots taking over?' },
      proposed: { label: 'First ideas', type: 'textarea', max: 4000, hint: 'Scope, rungs, or the leading standards and programs in this field.' },
      expertise: { label: 'Your experience in this field', type: 'textarea', required: true, max: 3000, hint: 'Plain words are fine. Published with your proposal.' },
    },
  },
  credential: {
    path: 'credential',
    title: 'Map a credential',
    lede: 'Map a program, badge, certificate or license to the rung that earning it matches, so families and programs can line them up.',
    issueTitle: (d) => `[Credential] ${d.credential} → ${d.ladderName} rung ${d.rung}`,
    labels: ['credential-mapping'],
    fields: {
      ladder: { label: 'Ladder', type: 'ladder', required: true },
      rung: { label: 'Rung', type: 'text', required: true, max: 120, hint: 'The rung number or name it matches.' },
      credential: { label: 'Credential and who issues it', type: 'text', required: true, max: 200, hint: 'For example "Wilderness First Aid, issued by …".' },
      credential_url: { label: "Link to the issuer's page", type: 'url', max: 500, },
      why: { label: 'Why this rung', type: 'textarea', required: true, max: 4000, hint: 'What does earning it show a person can do?' },
      expertise: { label: 'Your connection to this credential', type: 'textarea', required: true, max: 3000, hint: 'For example "I run this program". Published with your mapping.' },
    },
  },
  youtube: {
    path: 'youtube',
    title: 'Offer to appear on the First Rungs YouTube channel',
    lede: 'First Rungs plans a YouTube channel of short videos in which practitioners explain what it takes to reach master level in their field. The channel is not open yet. Tell us you would like to take part. Nothing is recorded or published without your agreement, and no date is promised yet.',
    issueTitle: (d) => `[YouTube feature] ${d.ladderName}`,
    labels: ['youtube-feature'],
    fields: {
      ladder: { label: 'Your field', type: 'ladder', required: true, hint: 'The ladder closest to the field you practice.' },
      work: { label: 'Your work in this field', type: 'textarea', required: true, max: 3000, hint: 'Work, training, credentials, years doing or teaching it. Plain words are fine. Published with your note.' },
      topic: { label: 'What you could explain or show on camera', type: 'textarea', required: true, max: 3000, hint: 'For example what separates a beginner from a master, or a task the field\'s first jobs no longer teach.' },
      profile_url: { label: 'A public professional page', type: 'url', max: 500, private: true, hint: 'Such as a LinkedIn profile or your firm\'s page, starting with https://. Kept private.' },
    },
  },
  adopt: {
    path: 'adopt',
    page: 'adopt',
    title: 'Tell us you use or back First Rungs',
    lede: 'Using the ladders, the feed or Mentor Checks, or want to support the work? Tell us how, and whether we may list you as an adopter or backer.',
    issueTitle: (d) => `[Adopter] ${d.organization}`,
    labels: ['adopter'],
    fields: {
      organization: { label: 'Organization', type: 'text', required: true, max: 160, hint: 'As you would want it shown.' },
      org_type: { label: 'What it is', type: 'select', required: true, options: ['School or college', 'Apprenticeship or training program', 'Club or youth program', 'App or product', 'Library or community group', 'Other'] },
      org_url: { label: 'Website', type: 'url', required: true, max: 500, hint: 'Its public website, starting with https://' },
      role: { label: 'How you take part', type: 'select', required: true, options: ['We use First Rungs (adopter)', 'We want to support First Rungs (backer)', 'Both'] },
      how: { label: 'How you use or support First Rungs', type: 'textarea', required: true, max: 3000, hint: 'Which ladders, the feed, Mentor Checks, credential mappings, or support in kind. Plain words are fine. Published with your note.' },
      listing: { label: 'May we list you on firstrungs.org?', type: 'select', required: true, options: ['Yes, list our name and link', 'Not yet'], hint: 'A listing is credit only. We confirm the exact wording with you before anything is published.' },
    },
  },
  app: {
    path: 'app',
    page: 'apps/submit',
    title: 'Submit your app for review',
    lede: 'Built an app on the ladder feed, learner records or Mentor Checks? Submit it, and First Rungs leadership reviews it against the criteria above before it is listed.',
    issueTitle: (d) => `[App] ${d.app_name}`,
    labels: ['app-review'],
    fields: {
      app_name: { label: 'App name', type: 'text', required: true, max: 120 },
      maker: { label: 'Who makes it', type: 'text', required: true, max: 160 },
      app_url: { label: 'Its public page', type: 'url', required: true, max: 500, hint: 'Starting with https://' },
      platforms: { label: 'Where it runs', type: 'text', required: true, max: 200, hint: 'For example iPhone, Android, web.' },
      uses: { label: 'Which parts of First Rungs it uses', type: 'textarea', required: true, max: 2000, hint: 'The ladder feed, learner records, Mentor Checks, Climb Cards. Say which versions.' },
      data: { label: 'Where it keeps family data', type: 'textarea', required: true, max: 3000, hint: 'On the device, in your own cloud, or both; what is kept about children; how a family exports or deletes it.' },
      privacy_url: { label: 'Privacy policy', type: 'url', required: true, max: 500 },
      messaging: { label: 'Can mentors or other adults contact a child through the app?', type: 'select', required: true, options: ['No', 'Yes'] },
    },
  },
};
