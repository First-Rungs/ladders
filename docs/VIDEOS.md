# Orientation videos: scripts and storyboards

Status: Draft. Three short narrated videos: one that welcomes new visitors, and two for experts who might review and look after the ladders. How they are rendered, and where they are shown, is in [tools/video/README.md](../tools/video/README.md). The narration below is generated from `video/visitor.json`, `video/reviewer.json` and `video/maintainer.json`; keep the three in step. Words the voice would misread are respelled for it in each script's `pronounce` list ("can-dos" is spoken as "can-do's").

The narration of these three orientation videos is a synthesized voice. None of them uses the founder's face or voice, or speaks in the founder's name.

## Interview videos with children and teens (plan, Draft — pending legal review)

Status: Draft — pending legal review, as of 6 Dec 2026. Not live: no child is filmed, and no sign-up is accepted, until a lawyer licensed in Utah has reviewed the release and the sign-up form. This replaces the earlier rule of no minors on camera. Ruled by Jordan Clive, 6 Dec 2026 (10:41 AM).

**Held from production (Jordan's ruling 1A, 6 Dec 2026).** The sign-up is drafted pending legal review, not published. The sign-up page (`/videos/join/`) and the per-page sign-up are built only when `VIDEO_SIGNUP_OPEN=1` is set at build time. With the switch unset, as in production today, neither is built: nothing links to them, they are not in the sitemap, and `/videos/join/` returns 404. The drafts stay in the repo as documents only: this plan, the [parent release](video/parent-release-draft.md) and the [on-set safety checklist](video/on-set-safety.md). `npm test` (tests/video-signup.test.mjs) checks that a build without the switch contains no `/videos/join/`.

Each episode for the First Rungs YouTube channel is an interview with one expert in one field. Jordan Clive leads the interview, in his own face and voice. Two children or teens, from neighboring age bands, ask the expert their own questions. Parents and legal guardians sign their children up; children never sign themselves up.

| Track | Age bands of the two young people | What the episode covers |
|---|---|---|
| Fields | 8 to 10 and 11 to 12 | What a field is like from the inside, and what its first rungs look like. |
| General careers | 11 to 12 and 13 to 14 | What a career is like day to day, how people enter it, and what to start on now. |
| Specialized careers | 15 to 16 and 17 to 18 | What reaching master level in a specialized career takes, and how to get past its first rungs before the first job. |

The Draft pieces:

- **Sign-up page:** `/videos/join/` (built by `site/build.mjs` only when `VIDEO_SIGNUP_OPEN=1` is set at build time; not built in production until then). Once built: unlisted, noindex, no analytics, not in the sitemap. The form asks only for the parent's name and email, the child's age band (never a birthdate), the track, the fields or careers of interest, and availability. It never asks for a child's name, photo, school, town or contact details. Submissions go through `api/submit.js` to the private First-Rungs/intake repo only, nothing public, and are deleted after the season or sooner on request. The function refuses the form until `VIDEO_SIGNUP_OPEN=1` is set in Vercel.
- **Per-page sign-up:** a compact form on every field ladder page and career page (Jordan, 6 Dec 2026, 10:45 AM): "Want your child to ask the expert questions in our [field or career] interview video?" It collects only the parent's email and the child's age band, records the page it came from (`ladder:<id>` or `career:<slug>`), and offers an unticked box to also join the First Rungs newsletter. Each submission is one issue in the private First-Rungs/intake repo, titled and labelled by page id and age band, so that Jordan can later write to parents whose children were not picked about specific interviews he lines up.
  - **Follow-ups:** only about interviews for the page the parent signed up from. The newsletter only if the box was ticked. An unsubscribe link in every email.
  - **Feature flag:** not built until legal review clears. It is drawn only when `VIDEO_SIGNUP_OPEN=1` is set at build time and `site/video-signup.json` sets `show_on_pages: true` (or, with the switch set, in a preview build). The function also refuses both forms until `VIDEO_SIGNUP_OPEN=1` is set in Vercel; the site must be redeployed after setting it.
  - **Newsletter hook:** `api/_kit.js`, for a separate First Rungs Kit account that does not exist yet. It does nothing until `KIT_API_KEY` and `KIT_FORM_ID` are set in Vercel, and never blocks a sign-up.
- **Parent release:** [docs/video/parent-release-draft.md](video/parent-release-draft.md). Consent to record and publish, first name only, withdrawal before publication, no payment unless agreed separately, and YouTube's Made for Kids designation.
- **On-set safety checklist:** [docs/video/on-set-safety.md](video/on-set-safety.md). Parent present the whole time, two-adult rule, no private one-on-one contact with any child, public or studio location, breaks, no personal details on camera or in metadata, YouTube settings, footage storage and deletion.

Before launch: a Utah lawyer reviews the release, the checklist and both sign-up forms (listed in `ops/FOR-JORDAN.md`, under Parked, legal review). Then Jordan decides whether to set `VIDEO_SIGNUP_OPEN=1` in Vercel and redeploy (which builds `/videos/join/` and opens the forms), whether to set `show_on_pages` to true, and whether to link the page.

### Video buttons and the interview prompt on ladder and career pages (planned, not built; Jordan Clive, 7 Dec 2026)

Status: planned. **Blocked on three things:** the First Rungs YouTube channel exists, the separate First Rungs Kit newsletter account exists, and legal review of the sign-up for children and teens has cleared (above). Nothing here is built until all three are done. Tracked in ops/QUEUE.md, Protocol work.

1. **Request buttons, renamed.**
   - Field ladder pages: "I want this ladder" becomes **"I want a video for this ladder"**.
   - Career pages that have a ladder: "I want this career" becomes **"I want a video for this career"**.
   - Career pages with no ladder yet: keep a ladder request, worded **"I want a ladder for this career"**.
2. **Same counts, one new kind.** The existing request counts stay. The renamed video buttons feed the same counting (`api/request.js`, the private intake repo and the Plausible "Request" event) with a new kind, `video`, next to `ladder` and `career`. Counts already gathered are kept.
3. **A second prompt** on those pages: "Does your child want to interview an expert in [field or career] on camera? Apply here." It opens the parent sign-up drafted and held above (behind `VIDEO_SIGNUP_OPEN`). It replaces the per-page sign-up question described above.
   - The form asks a few key questions: the child's age band (never a birthdate) and what the child would ask the expert.
   - It also takes the parent's email and a newsletter box, unticked by default.
   - It collects no child's name, photo or contact details at sign-up.
4. **Each page names the ages wanted as interviewers (Jordan Clive, 7 Dec 2026).** Per the 6 Dec age-track ruling (the table above), the two young people in an episode come from adjacent bands, so each page shows one range of four to five years:
   - Field ladder pages, and their skill ladders: **ages 8 to 12** (the 8 to 10 and 11 to 12 bands).
   - General career pages: **ages 11 to 14** (11 to 12 and 13 to 14).
   - Specialized career pages: **ages 15 to 18** (15 to 16 and 17 to 18).
   - **Specialized** is defined from the BLS typical entry-level education: a bachelor's degree or higher, or a required license, is specialized; every other career is general. This depends on the BLS education column in `data/bls/ep-occupational-projections-2025-35.csv`, which is being restored separately.
   - The range appears in the prompt, for example: "Does your child (ages 8–12) want to interview an expert in Writing on camera? Apply here."
   - The sign-up form's age-band question offers only that page's two bands.

## FirstRungs.org intro video: the mastery arc (plan, 7 Dec 2026)

Status: planned (queue E5). Ruled by Jordan Clive, 7 Dec 2026: the mastery arc (docs/MASTERY-ARC.md, /mastery-arc/) is the spine of the FirstRungs.org intro video. Once rendered, it becomes the home page video, and the visitor orientation below moves to /how-it-works/. Narration: the synthesized voice, like the three orientation videos, so it renders from a script file (`video/intro.json`) and stays in step with the site; Jordan may record it in his own voice instead. Credits on the end card: Côté, Bloom, Montessori.

Running time: about 110 seconds.

| Scene | On screen | Narration (draft) |
|---|---|---|
| hook (10 s) | "What was your child born to do?" | What was your child born to do? Finding out takes years, and the years start early. |
| why (12 s) | The 0 to 100 field ladder; the lowest rungs fade. | Entry-level work is being automated in many careers. The work that is left rewards real mastery. So the climb toward mastery has to start before the first job. |
| absorb (10 s) | Phase 1 of 4, Absorb, ages 0 to 3: a young child surrounded by words, music and places. | It starts with absorbing the world. In the first years, a child takes in language, movement, music and people. There are no fields yet. |
| explore (14 s) | Explore, ages 4 to 11: several ladder icons, each lit only at its lowest rungs; no check marks. | Then comes exploring. A child tries a range of fields, on their lowest rungs, for the enjoyment of it. Notice which ones your child returns to on their own. |
| narrow (14 s) | Narrow, ages 12 to 15: three ladders remain; skill ladders climbed inside them toward rung 50; a mentor appears. | Then narrowing. Your child chooses a few fields and climbs skill ladders inside them. Mentors invest in young people who keep climbing. |
| commit (14 s) | Commit, ages 16 to 18: one ladder climbs past 50 toward 100; expert mentors line up beside it. | Then committing. One field gets a deep investment, and the first step is finding the right expert mentors. A commitment can be re-opened later. |
| per field (12 s) | One young person, three fields in three different phases at once; "Ages are typical, not gates." | The phases are set field by field. A teenager can be committed to music, narrowing in engineering and exploring cooking, all at once. |
| tools (14 s) | Ladders, Mentor Checks and the family's record, with their icons. | At every phase, First Rungs gives you the ladder for the field, Mentor Checks from people you trust, and a record your family keeps. |
| cta (10 s) | "Explore fields with your child", a Find a ladder button and firstrungs.org/mastery-arc. | Explore fields with your child, and be their first career mentor before finding the right expert to help them toward mastery. Start at firstrungs.org. |

## Visitor orientation: welcome to First Rungs

Audience and goal: a new visitor to the homepage; what First Rungs is for and how the site is organized (categories, field and skill ladders, rungs and can-dos, the three parts). It describes the site at the level of ideas, not page layout, so it stays true as pages change. Call to action: find a ladder.

Running time: about 101 seconds. The homepage shows it paused on the 0 to 100 field ladder (the poster is 2.2 seconds into the ladders scene).

| Scene | On screen | Narration |
|---|---|---|
| hook (12 s) | Welcome title: "What was your child born to do?", then what First Rungs is for. | What was your child born to do? First Rungs is the reference tool parents and caregivers use to help a young person climb past the first rungs of a field before their first job. |
| why (14 s) | Why it matters now, in two lines, then the tagline and descriptor. | Entry-level work is being automated in many careers. The work that is left rewards real mastery. So young people should reach their first job already past the first rungs of the field they chose. |
| categories (24 s) | The Foundation ladders tile first, then the seventeen category tiles with their icons (which come in as the first line plays), as on the homepage and the Ladders page. | The site is a library of ladders. Each ladder describes what mastery takes in one field. The foundation ladders come first, like reading, writing and personal finance. Career pages draw on them. Then the ladders are grouped into categories, from the arts and athletics to education, technology and the trades. Search by name, or browse a category. |
| ladders (10 s) | The 0 to 100 track with Foundations, Commit and Master zones filling in; then four Culinary Arts skill ladders as chips. | A field ladder runs from 0, knowing nothing, to 100, master level. Skill ladders are short ladders for one skill that count toward a field. |
| rung (9 s) | A rung card (Culinary Arts, rung 80) with Head, Hands and Heart can-dos; "Yes" and "Not yet" appear. | Each rung lists a few can-dos, across head, hands and heart. A mentor you trust watches each one, and says yes, or not yet. |
| pillars (14 s) | The three parts with their icons, and the line that First Rungs holds no data about children. | So First Rungs has three parts: the ladders, Mentor Checks, where someone you trust confirms each can-do, and portable records that your family keeps, in any app. First Rungs never holds data about children. |
| cta (17 s) | Call to action: "Find a field your child loves", a Find a ladder button and firstrungs.org. | Start with a field your child loves. Find a ladder at firstrungs.org. Automation is taking out the first career rungs. Explore fields with your child and be their first career mentor before finding the right expert to assist them toward mastery. |

## Reviewer orientation: review a ladder

Audience and goal: anyone who knows a field well; the call to action is to review a ladder at firstrungs.org/contribute.

Running time: about 107 seconds.

| Scene | On screen | Narration |
|---|---|---|
| hook (15 s) | Plain white stage; the two lines appear in turn, the second in Rung Green, then what First Rungs is for, in smaller type. | Entry-level work is being automated in many careers. The work that is left rewards real mastery. First Rungs helps young people climb past those first rungs in the field they choose, before their first job. |
| scale (18 s) | The 0 to 100 track with Foundations, Commit and Master zones; the green fill runs from 0 to 100 and lights each rung as it passes. | First Rungs is an open standard that describes what mastery takes in every field. Each field ladder runs from 0, knowing nothing, to 100, master level. Young people choose a field, build its foundations, and climb it past entry level toward master level. |
| rung (10 s) | A rung card from Culinary Arts, rung 80, with one Head, Hands and Heart can-do; "Yes", "Yes" and "Not yet" appear as the mentor line is spoken. | Each rung lists a few can-dos, across head, hands and heart. A mentor the family trusts watches each one, and says yes, or not yet. |
| draft (13 s) | "Every ladder starts as a Draft", then the six steps from Researched to Expert maintained; the first four are ticked and Expert reviewed is highlighted. | Every ladder starts as a Draft. Each one is researched, drafted and checked independently before it is published. The next step is review by people who practice the field. That step needs you. |
| review (12 s) | The real review form (Culinary Arts) scrolls past rung 0 with its Keep, Change and Remove choices; four points appear beside it. | If you know a field well, review its ladder. Go through it rung by rung. For each can-do, choose keep, change or remove, and say what is missing. You do not need an account. |
| matters (16 s) | "As little as five minutes": a suggested change to one rung is a start; who relies on the ladders, and why expert review matters to them. | Helping can take as little as five minutes, such as a suggested change to one rung. Young people will use it to get past the first rungs of your field before they start work. They need to know that people who practice the field stand behind the ladder. |
| credit (12 s) | Three points with the site's icons: handled in the open, credited by name if you choose, free and openly licensed. | Your review is handled in the open. If you choose, you are credited by name on the ladder. The ladders are free and openly licensed, for any family, school or program to use. |
| cta (12 s) | Call to action: "Review a ladder in your field", a Start your review button and the address firstrungs.org/contribute. | Pick a ladder in your field, and start your review at firstrungs.org/contribute. Help young people reach their first job already past the first rungs of your field. |

## Maintainer orientation: become a maintainer

Audience and goal: people who have reviewed a ladder; the call to action is to nominate themselves as a maintainer at firstrungs.org/nominate (a short address that redirects to the Nominate an expert form). It follows the Draft maintainer path (docs/MAINTAINERS.md, PR #124) and GOVERNANCE.md.

Running time: about 127 seconds.

| Scene | On screen | Narration |
|---|---|---|
| thanks (9 s) | Thank-you title for people who have just reviewed a ladder. | You have reviewed a First Rungs ladder. Thank you. If you practice your field at master's level, there is one more step you can take. |
| maintained (12 s) | The six steps, with Expert reviewed and Expert maintained highlighted. | A ladder is Expert reviewed once named experts have reviewed it, rung by rung. It is Expert maintained once named experts look after it and keep it current as the field changes. |
| duties (21 s) | Five duties with icons, then the line on two or three maintainers per field. | Maintainers approve changes to the ladders of one field. They keep its Safety Gates in place, and check every rung, link and credential once a year. They welcome new reviewers. They look after the field's career page, and ask professionals in their field to help keep it accurate. Each field has two or three maintainers, who are peers. |
| worth (20 s) | "As little as five minutes a month": the time it can take, why it matters to young people and parents, and public credit that can show leadership in the field. | Maintaining a field ladder and its skill ladders can take as little as five minutes a month. It makes a real difference to young people and their parents. They need to know that experts in the field stand behind the ladder. It is also public, credited work on an open standard, which can show leadership in your field. |
| who (14 s) | The four criteria (rung 80 or above, or a skill ladder's last rung; a review in the field; the code of conduct and license; declared interests). | A maintainer works, or has worked, at the top of the ladder: rung 80 or above. They have reviewed a ladder in the field, and accept the code of conduct and the open license. They declare any interest that could bias a decision. |
| path (28 s) | The six steps of the path as cards (nomination, fit check, trial review, decision, invitation, written consent); the steps the reviewer takes are tinted green; step 6 says maintainers are named on the field ladder page and cannot be anonymous. Footnote: the path is a Draft, open for comment. | First, nominate yourself. The field's maintainers, or the steering group, check your public professional record. A full review of the ladder serves as your trial review. The field's maintainers then vote, or the steering group decides where a field has none. A person, never an automated process, sends the invitation. Maintainers are named on their field ladder's page and cannot be anonymous, so you agree to this in writing before you are listed. |
| never (10 s) | Three things the role never is. | Maintainers never use the role to sell their services. They never collect data about learners, and never arrange mentoring through First Rungs. |
| cta (13 s) | Call to action: "Become a maintainer", a Nominate yourself button and firstrungs.org/nominate (a short address that redirects to the Nominate an expert form). | If you want to keep your field's ladder accurate and safe, nominate yourself. Go to firstrungs.org/nominate. Thank you for helping young people start work past the first rungs of your field. |
