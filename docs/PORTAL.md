# The mentor app: check a learner, and improve the ladder (Draft v0.2)

**Status: Draft v0.2.** The first version was a review portal. This one puts a second job beside it, so that using a ladder and improving it feed each other. Nothing in it is switched on: the page is built only into previews, production leaves it out (`site/portal.json`), and nothing on the site links to it. What exists and what is missing is in [PORTAL-GAPS.md](PORTAL-GAPS.md). Items marked **(to rule)** wait on the Lead Maintainer.

It builds on the earlier proposal `docs/REVIEW-APP.md` (pull request 1012, not merged) and replaces it where the two differ. Like that proposal, it adds no new role: [MAINTAINERS.md](MAINTAINERS.md) and [GOVERNANCE.md](../GOVERNANCE.md) already hold the ones it needs.

**Who it is for.** Mentors, Ladder Maintainers and the Lead Maintainer. Parents have no role in it. A family uses an app that has built in First Rungs, and everything about a learner is kept there. A preview includes a "Sample Family App" that stands in for such an app, so that a whole check can be tried. It has its own banner, never the First Rungs header, and production never gets its code.

## Two jobs, one home screen

1. **Check.** A parent sends a mentor a link from the family's own app. The mentor answers "Yes" or "Not yet" to one can-do at a time, signs, and sends the result back with one tap. It uses the protocol in [MENTOR-CHECKS.md](MENTOR-CHECKS.md).
2. **Improve.** A mentor reviews the can-dos, ways to climb, credentials and routines of their own field, and suggests changes. That is the rest of this document.

After each answer in a check, the mentor is asked "Was this can-do clear and at the right level?" One tap answers it. A can-do they flag comes first when they open Improve, and its Ladder Maintainer sees the count. The answer names the can-do and says nothing about the learner.

### Rules for Check

- First Rungs receives nothing about the learner. The request arrives in the part of the link that browsers never send to a server. The mentor's key and answers stay in their browser, and the result leaves as a link to the family's app. First Rungs keeps a receipt: the mentor's account, the day and a fingerprint (below).
- The mentor sees the nickname and the can-dos the parent chose, and nothing else. The app finds no mentors and carries no messages.
- A mentor opens a check and answers every card without signing in. Signing needs an account, asked for with the answers already saved on the phone. The mentor says they are 18 or older and know the field. Above rung 30 they also say they are not the learner's parent or caregiver.
- Every can-do with a Safety Gate asks for the gate to be confirmed, on every check and for both answers.
- The parent accepts or refuses the result in their own app. Once it has arrived, the mentor's phone forgets it. A request that expires is forgotten too.

### Accounts and receipts

Ruled on 28 Dec 2026. The rules are in [MENTOR-CHECKS.md section 19](MENTOR-CHECKS.md#19-draft-v02-mentor-accounts-and-receipts) and `site/app/receipts.js`.

- One account for each adult who works on First Rungs: contributor, mentor, Ladder Maintainer, Lead Maintainer. A role is something an account gains, never a second account. Parents have none.
- Sign-in is an email with a six-digit code and a link. There is no password. The code is typed into the page that asked for it, so a mentor keeps the answers in front of them. It works for 15 minutes and stops after five wrong tries. The link works for seven days. Using either one ends both.
- An account holds nothing about a learner, and nothing about a check beyond its receipts. Only the mentor sees their own list of receipts.
- A mentor can withdraw a check. The receipt stays, marked, and the family's app sees that.
- A mentor can close the account. Receipts then keep the day and the fingerprint, without a name.
- The app never says that an account means First Rungs has checked someone's skill or background.

## Why

Every ladder is a Draft until named experts have reviewed it. Reviewing today means reading a whole ladder and filling in a form. The portal gives an expert one card at a time, in their own field, on the phone they already carry, so that a few spare minutes are enough to help.

"The portal's name" is a working title. **(to rule)**

## Words

- **Ways to climb** are the activities that practice a rung's can-dos. The app shows the public drafts in `ways-to-climb/` ([WAYS-TO-CLIMB.md](WAYS-TO-CLIMB.md)). Drafts that are not public yet are never shown.
- **A routine** is something the learner repeats. First Rungs has none yet. **Proposed (to rule):** a routine is not a new type. It is a way to climb of the type Practice with three more lines: how often, how long each time, and until when. It keeps the same safety block, and the last line says what the learner can do when the routine has done its work, so that it ends. There are no streaks, points or reminders.
- **A credential** is one line of a ladder's `credential_crosswalk`: an outside credential, who issues it, the rung it fits and its link.
- **Learner** or **young person** in the portal's own text ([brand/VOICE.md](../brand/VOICE.md)).
- **Draft · Under review · Expert reviewed** are the only statuses.
- **Sign-off**: a verified person's "Looks right" on one version of one card.

## Scope

### 1. Who

| Level | How a person gets it | What "Looks right" means |
|---|---|---|
| **Contributor** | Anyone invited who confirms their email | Advice. It is counted and shown to the Ladder Maintainers, and approves nothing |
| **Reviewer** | A person checks their public professional record, license or certification (MAINTAINERS.md, Criteria 1), field by field | A sign-off |
| **Ladder Maintainer** | Added by vote (GOVERNANCE.md) | A sign-off, and they decide suggested changes in their field |
| **Lead Maintainer** | Jordan Clive | Sees who is waiting. Does not outrank a field's Ladder Maintainers on their ladders |

- A way to climb or a routine with a moderate or high hazard is approved only by a verified Reviewer or a Ladder Maintainer. So is a can-do with a Safety Gate, and a credential that a Safety Gate asks for.
- Anything unclear counts as a hazard: a missing safety block, an unknown hazard word, or a safety flag.
- A safety block that is missing a required line cannot be signed off by anyone.
- Choosing a field never verifies a person in it. Only a person who has looked at the evidence does, and the app asks them to say so. Every decision is kept with who made it and when. Nobody verifies themselves.
- Changing a ladder's own status still takes two Ladder Maintainers. Sign-offs inform that decision and never make it.

### 2. Getting in

- An account opened by an email link, with no password, on the design in [PEOPLE.md](PEOPLE.md). Opening the link does nothing until the person presses the button and says they are 18 or older.
- First visit: name, one to three fields, a public evidence link, interests to declare, consent to be credited by name, and agreement to the Code of Conduct, CC BY 4.0 and the rule that nothing about a real child is ever written.

### 3. The card

- One at a time, phone first, about 30 seconds each.
- **A can-do** shows Head, Hands or Heart, its wording, "How a mentor checks it", its rung, and its Safety Gate or note.
- **A way to climb** shows that it is a draft nobody has reviewed, how long it takes, its steps, and the can-dos it practices. It appears once, on the ladder whose file holds it. The public files have no hazard level, so it counts as unclear: nobody can sign it off yet, and "Looks right" is advice.
- **A credential** asks three things: is it the right one, is it at the right rung, and does its link work?
- **A routine** shows its steps, its three lines and its full safety block. The ones in the preview are marked samples.
- Three answers: **Looks right · Needs a change · Not my area**.
- "Needs a change" asks which: change the wording, fix the link (credentials), move it to another rung, or remove it.
- "Something is missing" adds a can-do, a way to climb, a credential or a routine, and asks whether a learner could be badly hurt doing it. Anything but a plain "no" counts as a hazard.

### 4. Needs a change

- One plain sentence, typed or spoken.
- AI turns it into new wording for one part of the card, shown before and after. The reviewer confirms it, fixes it, or files only the sentence.
- The AI sees the card and the sentence, and nothing about the reviewer. If it is off, unsure or fails, the sentence is filed as written, and the card says so.
- An edit that touches a safety line is marked. Removing or weakening a Safety Gate still needs the steering group.

### 5. The queue

1. Only the reviewer's own fields.
2. Cards with a flagged safety block first: high hazard, then hazard not set, then moderate. The public ways to climb hold no safety block and sit on rungs with no safety line, so they follow the can-dos of their rung.
3. Then the rungs learners climb most, then the rest. First Rungs collects no usage data, so the lowest rungs stand in for the most climbed.
4. The same version of a card never appears twice. A changed card comes back.
5. Progress is shown per field and saved between visits.

### 6. Sign-off records

- Each holds who (level and credential), which version they saw, and when. The version is a hash of exactly the parts a reviewer judges.
- A sign-off approves that version only. An edit makes a new version and needs a new sign-off.
- A card moves Draft, Under review, Expert reviewed. An open change from a verified person holds it at Under review.

### 7. Where it goes

- Answers about published can-dos go through the existing review form's pipeline (`api/review.js`) to a public issue, with the reviewer and their experience named only if they agreed.
- Anything about a way to climb, a credential or a routine, and all contact details, go only to the private intake.
- Nothing private is ever made public. An answer that names a private draft is treated as private.

### 8. The Ladder Maintainer's view

- Suggestions for their field, each with before, after and the mentor's reason. They accept it, edit it first, or decline it with a reply. A decline needs a reply.
- A field with no Ladder Maintainer yet sends its suggestions to the Lead Maintainer.
- Nobody accepts their own suggestion. A maintainer with an interest in one passes it on, which says nothing for or against it.
- Rewording or removing a Safety Gate goes to the Lead Maintainer, once the Ladder Maintainer says that they support it.
- A new can-do that may carry a risk is accepted only with a Safety Gate, which the decider writes.
- If a verification is taken back, the changes that rested on it and are not merged yet are decided again.
- The Lead Maintainer cannot accept a change that carries a hazard on the word of someone who is not verified. They verify the person first. The one exception is a Safety Gate change that the field's Ladder Maintainer supports.
- Accepted changes become one pull request per ladder: the new text of each file with only the changed lines different, the version, the changelog entry and the reasons. Wording is a patch, a new can-do is a minor version, and a retired or moved can-do is a major version with a `rescale-map.csv`, so that no family's record is lost. People merge; the app never does.
- A change to a way to climb edits its file in `ways-to-climb/` and leaves the ladder's version alone, because it is not part of the standard. None can be added or moved to a rung with a safety line, and a new one that may carry a risk cannot be accepted. A can-do that moves or is retired is taken off the activities that name it. A rung that gains a safety line loses its activities until they are reviewed, and the pull request names them.
- Two changes to the same words cannot both go in. The second is left out and goes back to be decided.
- If a change would leave a rung with too few or too many can-dos, or without Head, Hands or Heart, the app says so before it is accepted.
- The mentor sees what happened to each suggestion: waiting, accepted, in the ladder, or not accepted, with the reply.

### 9. The Lead Maintainer's view

Reviewers waiting to be verified (approve or decline with one tap), counts per field, safety-flagged ways to climb still without a Reviewer, and the ones signed off and waiting to be ratified.

### 10. Invitations

One invite link per field, from the Lead Maintainer, a Ladder Maintainer, or a Connector, who is credited as MAINTAINERS.md says. A mentor whom a family found through a family app may be invited too, only with that family's permission, and the link carries nothing about the family.

### 11. Credit and thanks

The contributors page, a reviewer badge, and the thank-you email. No points and no rankings inside the portal.

### 12. Safety and privacy

- No data about children, ever. Reviewers never see families, and families never see reviewers.
- The forms' limits apply (`api/_guard.js`).
- Declared interests are shown beside a reviewer's sign-offs. If the reviewer is not named, only the fact that one was declared is public.
- The portal is for adults. It has no messages, calls or meetings.

### 13. Form

A mobile website that installs to the home screen, not an app-store app. It meets WCAG 2.2 AA in the repository's own check, uses no analytics, and loads nothing from another site.

## Rules that are tests

Every rule that can be checked is a test, not a sentence.

| Rule | Test |
|---|---|
| Queue order, own fields only, never the same version twice | `tests/portal.test.mjs` |
| No sign-off on a moderate, high or unclear hazard without verification; none on an incomplete safety block | `tests/portal.test.mjs`, and through the server in `tests/portal-api.test.mjs` |
| The version changes with anything a reviewer judges, and an edit ends the sign-off | `tests/portal.test.mjs` |
| Who may accept what; hazards and Safety Gates | `tests/portal.test.mjs` |
| The page and the server show the same published ways to climb, all of them | `tests/portal-build.test.mjs` |
| Every kind of accepted change makes files that pass `npm run check`, and only the changed lines differ | `tests/portal-change.test.mjs` |
| A check goes out and comes back, and a changed, repeated or unconfirmed one is refused | `tests/portal-check.test.mjs` |
| Only the Lead Maintainer verifies a person, after looking, and never themselves | `tests/portal-api.test.mjs` |
| Nothing private reaches a public issue | `tests/portal-api.test.mjs` |
| A preview never reaches GitHub and never sends an email, whatever keys it holds | `tests/portal-api.test.mjs` |
| Production leaves the portal out, and no page links to it | `tests/portal-build.test.mjs` |
| Every screen passes the accessibility check on a phone, a computer and in dark mode | `tools/a11y.mjs`, through `tools/portal-walk.mjs` |

## Switches, all off

| Switch | What it does |
|---|---|
| `site/portal.json` `publish` | Builds the page into production |
| `PORTAL_LIVE=1`, with `PEOPLE_ENABLED=1` and `PEOPLE_SECRET` | Lets the production function sign people in and file answers |
| `SUPABASE_URL` and `SUPABASE_SECRET_KEY`, set only in Vercel | Connects the server to the private database for accounts and receipts (`db/`). Without both, nobody can sign in and `/api/receipt/` answers "not found" |
| `ANTHROPIC_API_KEY` | Turns on the AI's before and after |

A deployment that is not production is always a demo, whatever the switches say.
