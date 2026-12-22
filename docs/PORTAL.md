# The review portal: experts review their own field on a phone (Draft v0.1)

**Status: Draft v0.1.** The full scope of the portal, written before the first build. Nothing in it is switched on: the page is built only into previews, production leaves it out (`site/portal.json`), and nothing on the site links to it. What exists and what is missing is in [PORTAL-GAPS.md](PORTAL-GAPS.md). Items marked **(to rule)** wait on the Lead Maintainer.

It builds on the earlier proposal `docs/REVIEW-APP.md` (pull request 1012, not merged) and replaces it where the two differ. Like that proposal, it adds no new role: [MAINTAINERS.md](MAINTAINERS.md) and [GOVERNANCE.md](../GOVERNANCE.md) already hold the ones it needs.

## Why

Every ladder is a Draft until named experts have reviewed it. Reviewing today means reading a whole ladder and filling in a form. The portal gives an expert one card at a time, in their own field, on the phone they already carry, so that a few spare minutes are enough to help.

"The portal's name" is a working title. **(to rule)**

## Words

- **Ways to climb** are the activities that build a rung's can-dos. The unratified ones are private drafts.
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

- A way to climb with a moderate or high hazard is approved only by a verified Reviewer or a Ladder Maintainer. So is a can-do with a Safety Gate.
- Anything unclear counts as a hazard: a missing safety block, an unknown hazard word, or a safety flag.
- A safety block that is missing a required line cannot be signed off by anyone.
- Choosing a field never verifies a person in it. Only a person who has looked at the evidence does.
- Changing a ladder's own status still takes two Ladder Maintainers. Sign-offs inform that decision and never make it.

### 2. Getting in

- An email link, with no account and no password, on the design in [PEOPLE.md](PEOPLE.md). Opening the link does nothing until the person presses the button and says they are 18 or older.
- First visit: name, one to three fields, a public evidence link, interests to declare, consent to be credited by name, and agreement to the Code of Conduct, CC BY 4.0 and the rule that nothing about a real child is ever written.

### 3. The card

- One at a time, phone first, about 30 seconds each.
- **A can-do** shows Head, Hands or Heart, its wording, "How a mentor checks it", its rung, and its Safety Gate or note.
- **A way to climb** shows its rung, type, steps, the can-dos it builds, and its full safety block.
- Three answers: **Looks right · Needs a change · Not my area**.
- "Needs a change" keeps the review form's own answers: change or remove, and pitched too low, about right or too high.

### 4. Needs a change

- One plain sentence, typed or spoken.
- AI turns it into new wording for one part of the card, shown before and after. The reviewer confirms it, fixes it, or files only the sentence.
- The AI sees the card and the sentence, and nothing about the reviewer. If it is off, unsure or fails, the sentence is filed as written, and the card says so.
- An edit that touches a safety line is marked. Removing or weakening a Safety Gate still needs the steering group.

### 5. The queue

1. Only the reviewer's own fields.
2. Safety-flagged ways to climb first: high hazard, then hazard not set, then moderate.
3. Then the rungs learners climb most, then the rest. First Rungs collects no usage data, so the lowest rungs stand in for the most climbed.
4. The same version of a card never appears twice. A changed card comes back.
5. Progress is shown per field and saved between visits.

### 6. Sign-off records

- Each holds who (level and credential), which version they saw, and when. The version is a hash of exactly the parts a reviewer judges.
- A sign-off approves that version only. An edit makes a new version and needs a new sign-off.
- A card moves Draft, Under review, Expert reviewed. An open change from a verified person holds it at Under review.

### 7. Where it goes

- Answers about published can-dos go through the existing review form's pipeline (`api/review.js`) to a public issue, with the reviewer and their experience named only if they agreed.
- Anything about unratified ways to climb, and all contact details, go only to the private intake.
- Nothing private is ever made public. An answer that names a private draft is treated as private.

### 8. The Ladder Maintainer's view

Suggested edits in their fields, accept or decline, a pull request made from the accepted ones, and the sign-offs so far. People merge; the portal never does.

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
| Nothing private reaches a public issue | `tests/portal-api.test.mjs` |
| A preview never reaches GitHub and never sends an email, whatever keys it holds | `tests/portal-api.test.mjs` |
| Production leaves the portal out, and no page links to it | `tests/portal-build.test.mjs` |
| Every screen passes the accessibility check on a phone, a computer and in dark mode | `tools/a11y.mjs`, through `tools/portal-walk.mjs` |

## Switches, all off

| Switch | What it does |
|---|---|
| `site/portal.json` `publish` | Builds the page into production |
| `PORTAL_LIVE=1`, with `PEOPLE_ENABLED=1` and `PEOPLE_SECRET` | Lets the production function sign people in and file answers |
| `ANTHROPIC_API_KEY` | Turns on the AI's before and after |

A deployment that is not production is always a demo, whatever the switches say.
