# The expert review app (parked proposal)

**Status: Parked proposal, recorded 21 Dec 2026.** The founder has set the direction in outline. Nothing here is built, scheduled or offered on firstrungs.org, and no work starts until the founder brings it back (`ops/FOR-JORDAN.md`, Parked). It changes no rule in [GOVERNANCE.md](../GOVERNANCE.md), [CONTRIBUTING.md](../CONTRIBUTING.md) or [MAINTAINERS.md](MAINTAINERS.md); where they differ, those documents win until they are amended.

## What it is

A simple way for an expert to review the ladders of their own field on a phone, a few can-dos at a time, without GitHub. Today every ladder is a Draft, and a review goes through a form or GitHub. The app would make each expert's time go further and leave a clear record of who checked what.

It is a **mobile website first**. Anything after that is left open.

It has nothing to do with children. It holds no learner records, takes no Mentor Checks, and is for adults only. It is separate from the First Rungs app for parents and mentors ([FAMILY-APP.md](FAMILY-APP.md)).

## Direction set

### Three levels

| Level | Who | What their answers do |
|---|---|---|
| **Contributor** | Any adult who reviews or suggests a change | Counted as advice. Approves nothing |
| **Verified reviewer** | An expert whose standing in the field has been checked | Signs off can-dos in that field, including those with a Safety Gate |
| **Domain maintainer** | The Ladder Maintainer of the field, as GOVERNANCE.md defines the role | Looks after the field's ladders and approves changes to them. A can-do with a Safety Gate still needs a verified reviewer |

These are working names. This proposal reads "domain maintainer" as the existing Ladder Maintainer role, not a new one; the founder has yet to confirm that.

**A can-do with a Safety Gate is approved only by verified reviewers.** A contributor's answer on one is kept as advice and never counts as approval.

### One card at a time

1. The reviewer sees one can-do on one card, with its rung, its mentor check and any Safety Gate.
2. They choose one of three answers: **Looks right**, **Needs a change** or **Not my area**.
3. For **Needs a change**, they say what is wrong in a plain sentence. AI turns the sentence into a proposed edit to the can-do.
4. The next card follows. A reviewer can stop after any card.

The proposed edit is a suggestion. It follows the approval rules in CONTRIBUTING.md like any other change, and nobody approves their own change.

### A record of every sign-off

Every sign-off is recorded with the reviewer, their level, the answer, and the exact version of the can-do they saw. A sign-off belongs to that version.

### Credit for each expert

Each expert is credited for what they reviewed, by name only with their consent, under the credit rules in CONTRIBUTING.md.

### How experts arrive

- **Recruited reviewers, field by field.** Recruiting could begin with the fields that carry the most high-hazard can-dos, where an expert's check matters most.
- **Invited mentors.** A mentor may be invited to review the field they know.

## Order of work, if it is taken up

Each step waits for the one before it.

1. Settle the open questions below, and amend GOVERNANCE.md, CONTRIBUTING.md and MAINTAINERS.md where the answers need it.
2. Define the sign-off record: its fields, where it is kept, and how it ties to a can-do ID and version.
3. Build the card flow for one field, with the three answers and no AI edits, leaving out can-dos with a Safety Gate until step 4.
4. Add verification of reviewers, and the rule that only they approve can-dos with a Safety Gate.
5. Add the plain sentence that becomes a proposed edit, delivered as a pull request for the usual review.
6. Add credit, using the verified-email design in [PEOPLE.md](PEOPLE.md) where it fits.
7. Open it to more fields, possibly starting with those that carry the most high-hazard can-dos.

## Open questions

- **Verification.** What evidence makes a reviewer verified, who checks it, and does it lapse? MAINTAINERS.md already sets criteria for maintainers that could be adapted.
- **Safety Gates.** How many verified reviewers must approve a can-do with a Safety Gate, and does the founder's ruling on each new gate still come first? How does this fit the steering group's say over removing or weakening a gate?
- **Sign-in.** PEOPLE.md chose a confirmed email link over accounts. Is that enough for a verified reviewer's sign-off?
- **Later changes.** When a can-do changes after a sign-off, which changes need a new one? A patch, which keeps the meaning, may not.
- **Status.** How many sign-offs, on how much of a ladder, support a move from Draft to expert-reviewed? Promotion stays a decision by people, never automatic.
- **Public record.** Which parts of a sign-off are public, and which stay in the private intake?
