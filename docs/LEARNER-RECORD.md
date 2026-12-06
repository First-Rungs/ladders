# First Rungs learner record and parent checks, draft v0.1

**Status: Draft v0.1, open for comment.** This document extends the [Mentor Checks protocol](MENTOR-CHECKS.md) (Draft v0.1). It adds two things: a **parent check**, for the lower rungs a parent or caregiver can confirm themselves, and the **learner record**, the one object every check, request and card in a family's app is attached to. The First Rungs app ([docs/FAMILY-APP.md](FAMILY-APP.md)) is the first app built on it; any app MAY implement it. Suggest changes by pull request.

## Conventions

The key words MUST, MUST NOT, REQUIRED, SHOULD, SHOULD NOT, RECOMMENDED, MAY and OPTIONAL in this document are to be interpreted as described in BCP 14 ([RFC 2119](https://www.rfc-editor.org/rfc/rfc2119) and [RFC 8174](https://www.rfc-editor.org/rfc/rfc8174)) when, and only when, they appear in all capitals, as shown here. Terms such as rung, can-do, field ladder, skill ladder, Safety Gate and Climb Card are used as defined in the [First Rungs glossary](https://firstrungs.org/glossary/). Canonical JSON, signatures, keys and ladder references work exactly as in [MENTOR-CHECKS.md section 6](MENTOR-CHECKS.md#6-identity-and-signing).

## 1. Purpose

Mentor Checks let a trusted adult confirm a can-do. Most of a young person's exploring happens lower down, on rungs 0 to 30, where a parent or caregiver can see for themselves whether the learner can do it. A family also needs one place where everything about one learner's climb lives, so it can move between apps, be shared with a second caregiver, and be deleted in one step.

This document defines:

- **Parent checks** (`parent-attested`): a parent confirms can-dos up to the parent ceiling (section 3).
- **The learner record**: the family's own file for one learner, holding parent checks, mentor check records, the requests that produced them, the mentors the family trusts and the cards it has shared. It is the data object everything else attaches to, and the way other apps read and write a family's data (section 6).

First Rungs still holds nothing that identifies a child. Learner records live on the family's devices and travel only as files the parent chooses to send.

## 2. Principles

The principles in [MENTOR-CHECKS.md section 2](MENTOR-CHECKS.md#2-principles) apply unchanged. In addition:

1. **One learner, one record.** Every check, request and card names exactly one learner, by a random `learner_id` and a nickname the parent chooses. Nothing else identifies the learner.
2. **No age, no birthdate.** The parent ceiling is set by rung, not by age. The protocol never asks how old a learner is.
3. **Parent checks are honest about what they are.** A parent check is `parent-attested`. It never counts as mentor-checked, and an app MUST NOT present it as one.
4. **Masters check the upper rungs.** Above the parent ceiling, only a Mentor Check counts.

## 3. The parent ceiling

The **parent ceiling** is rung **30** (decided by the maintainer, 5 Dec 2026: "any field up to level 30. Beyond 30 they need to find a mentor").

- **Field ladders.** A parent MAY check a can-do on a rung numbered 30 or lower. Rungs above 30 need a Mentor Check.
- **Skill ladders.** A skill ladder's top rung counts toward the field rungs listed in its `counts_toward`. A parent MAY check every can-do on a skill ladder whose `counts_toward` rungs are all 30 or lower, or that counts toward nothing. When any `counts_toward` rung is above 30, every can-do on that skill ladder needs a Mentor Check.
- **Reference ladders** carry no can-dos, so there is nothing to check.
- **Safety Gates.** A parent MAY check a gated can-do at or below the ceiling only by affirming the gate exactly as a mentor does ([MENTOR-CHECKS.md section 8](MENTOR-CHECKS.md#8-safety-gates)): the app shows the gate's `why` and the parent affirms they meet its qualified-adult condition. The result carries `safety_gate: { affirmed: true, statement }`. The parent app MAY take one affirmation per ladder version for standard gates (MENTOR-CHECKS.md section 8); a safety entry with `tier: note` is not a gate.
- **Versions.** The ceiling is applied to the ladder version named in the check. When a later version moves a can-do above the ceiling, existing parent checks on it stay on file and are shown as parent-attested, and the can-do needs a Mentor Check to count above 30. A reader that does not have the named version's ladder applies the current feed's `counts_toward` and rung numbers, and treats a can-do as above the ceiling if it is above it in either, as MENTOR-CHECKS.md section 8 does for Safety Gates.

An app MUST refuse to create a parent check above the ceiling, and a reader MUST NOT count one (section 5).

## 4. Parent check

A **parent check** is signed by the family app's key (the same key that signs its Mentor Check requests and Climb Cards). Schema: [`schema/parent-check.schema.json`](../schema/parent-check.schema.json). Example: [`docs/examples/parent-check.example.json`](examples/parent-check.example.json).

| Field | Meaning |
|---|---|
| `protocol`, `type` | `first-rungs-parent-check/0.1`, `parent-check` |
| `check_id` | Random UUID |
| `learner_id` | The learner record's `learner_id` |
| `nickname` | The learner record's nickname when the check was signed (1 to 24 characters) |
| `issuer_app` | `id`, `name`, `public_key`, as in a Mentor Check request |
| `ladder` | `id`, `version`, `content_hash` from the feed |
| `results` | 1 to 30 entries: `can_do_id`, `result` (`yes` or `not-yet`), `checked_at`, and `safety_gate` for a gated can-do. No notes: the parent already knows what they saw |
| `evidence_level` | Always `parent-attested` |
| `created_at`, `proof` | When it was signed, and the family app's signature |

A parent check has no request and no mentor. It MAY cover can-dos from more than one rung of the same ladder.

## 5. Verifying and counting

A reader verifying a parent check MUST check that the signature verifies with `issuer_app.public_key`; that its `learner_id` is the learner record's `learner_id`; that every `can_do_id` is on the named ladder and at or below the parent ceiling (section 3) in the version named; and that every gated can-do carries an affirmed `safety_gate`. A check that fails is shown with the reason, never dropped silently and never counted.

How a learner's progress is computed, for display in a family's own app:

- A can-do is **parent-checked** when a parent check that verifies has a `yes` for it.
- A can-do is **mentor-checked** as in [MENTOR-CHECKS.md section 12](MENTOR-CHECKS.md#how-rung-reached-is-computed).
- A can-do is **checked** when it is either. A rung whose can-dos a parent may check (section 3) is **reached** when every can-do on it is checked. Any other rung is reached only when every can-do on it is mentor-checked.
- An app MUST show which kind each check is. The RECOMMENDED words are "Checked by you" (or "by a parent") and `Mentor-checked by <display name>`.
- A **Climb Card** (protocol v0.1) carries only mentor check records, and its rung reached counts only mentor checks. Parent checks do not go on a card. (Whether a card should show parent-attested progress separately is open question 2.)
- A later `not yet` does not undo an earlier `yes`.

## 6. The learner record

The **learner record** is the family's own file for one learner. It is the core data object of the First Rungs app and the way any app reads or hands over a family's data. Schema: [`schema/learner-record.schema.json`](../schema/learner-record.schema.json). Example: [`docs/examples/learner-record.example.json`](examples/learner-record.example.json).

| Field | Meaning |
|---|---|
| `protocol`, `type` | `first-rungs-learner-record/0.1`, `learner-record` |
| `learner` | `learner_id` (random UUID, never derived from anything about the child) and `nickname` (1 to 24 characters). Nothing else: no name, birthdate, age, photo, school, location or contact details |
| `holder` | The family app that exported it: `id`, `name`, `public_key` |
| `parent_checks` | Every parent check for this learner, as signed |
| `requests` | Every Mentor Check request issued for this learner, as signed, with `status` (`open`, `answered`, `withdrawn`, `expired`). A record can only be verified against its request, so requests travel with the record |
| `mentor_records` | Every Mentor Check record the parent confirmed, as signed, notes included (the notes are the family's) |
| `mentors` | The mentors the family has used: `display_name`, `public_key`, `status` (`trusted` or `revoked`), `first_seen_at` |
| `cards` | The Climb Cards the parent has made: `card_id`, `created_at`, `expires_at`. Not the cards themselves |
| `exported_at`, `proof` | When the file was made, and the holder's signature over all of it |

The holder's signature shows the file has not changed since it was exported. Each check inside keeps its own signature, so an importing app verifies every check on its own merits.

### Rules for apps that hold learner records

An app that holds learner records (a **holder**) MUST:

1. Keep them under the parent's control: the parent is the account holder and consents before any learner record is created.
2. Store nothing about the learner beyond the schema. Free text (nicknames, notes, mentor names) is personal information and is treated as such.
3. Let the parent export any learner record as a file, at any time, in this format.
4. Let the parent delete a learner record fully, on the device and on any server, within 30 days (on-device deletion SHOULD be immediate).
5. Never sell learner records, use them for advertising, or share them with anyone the parent has not chosen.
6. Meet the child privacy laws that apply to it. That is each holder's duty, not First Rungs'. This document is not legal advice.

### Importing and merging

So a family can move between apps, or keep two caregivers' devices in step, a holder SHOULD import learner records and merge them:

- **Verify first.** Check the file's `proof`, then verify every parent check (section 5), every request, and every mentor record on its own. An importing app did not issue the requests, so it verifies mentor records as in [MENTOR-CHECKS.md section 11](MENTOR-CHECKS.md#11-portability): the mentor's signature, can-do IDs and Safety Gates, `request_hash` against a request carried in the same file's `requests` (a record with no matching request there is not accepted), and `created_at` within that request's window. Every parent check's `learner_id` MUST equal `learner.learner_id`. Keep what verifies; show the parent what did not and why.
- **Same learner.** Two learner records merge only when their `learner_id` is the same. The app MUST ask the parent before merging and MUST NOT match learners by nickname.
- **Union by ID.** Parent checks merge by `check_id`, requests by `request_id`, records by `record_id`, mentors by public key, cards by `card_id`. Signed documents are never edited, so two copies of one ID are identical; if they differ, the app keeps both aside and asks the parent.
- **Revocation wins.** A mentor revoked on either side stays revoked.
- **Nickname.** If the nicknames differ, the parent picks one. Checks keep the nickname they were signed with; Climb Cards count mentor records only under the exact nickname (MENTOR-CHECKS.md section 12), so a family that renames a learner makes new cards under the new nickname.
- **Signing key.** After import, the importing app signs new checks and requests with its own key. Checks signed by the old key stay valid.

### Handing a learner record to another app

There is no First Rungs service, so the hand-off is a file:

- **Export.** The holder saves the learner record as JSON with the extension `.firstrungs.json` and media type `application/json`, through the device's share sheet, a download or a file picker.
- **Import.** The receiving app opens the file, verifies and merges it as above.
- **Live access by other apps** (for example, a program's app reading a learner's progress with the parent's permission) is not part of v0.1. Open question 3 proposes a parent-approved, read-only hand-off for v0.2.

A holder MUST NOT upload a learner record anywhere the parent did not choose, and MUST NOT send one to First Rungs.

## 7. Mentors and the fields they check

The protocol does not vouch for mentors (MENTOR-CHECKS.md section 6). The First Rungs app adds one app-level rule, decided by the maintainer on 5 Dec 2026: a mentor chooses **one or two field ladders** in which they have earned mastery, and checks can-dos only on those field ladders and the skill ladders that count toward them. This is a statement the mentor makes, shown to the parent; v0.1 records do not carry it. Open question 1 proposes signing it into records in v0.2.

## 8. Versioning

- `first-rungs-parent-check/0.1` and `first-rungs-learner-record/0.1` follow the rules in [MENTOR-CHECKS.md section 7](MENTOR-CHECKS.md#7-versioning-how-records-survive-ladder-changes). Parent check credit migrates through `rescale_map` exactly as mentor credit does, and the ceiling is re-applied to the new rung.
- A learner record of version 0.1 MAY carry documents of any protocol version it lists; a reader ignores documents it does not understand and tells the parent.

## 9. Conformance

| Level | Must |
|---|---|
| **Learner record reader** | Verify a learner record and everything in it (sections 5 and 6), show parent checks and mentor checks apart, never alter a signed document. |
| **Holder** | Reader, plus create parent checks within the ceiling, keep and export learner records, import and merge them, and meet the holder rules (section 6). |

A holder that also issues Mentor Check requests is a Parent app under [MENTOR-CHECKS.md section 13](MENTOR-CHECKS.md#13-conformance-levels).

## 10. Open questions

1. **Mentor fields in records.** Add an optional, signed `mentor.fields` (one or two field ladder IDs) to the Mentor Check record in v0.2, so a parent and any later reader can see the mentor's declared fields?
2. **Parent checks on a Climb Card.** Keep cards mentor-only, or let a card show parent-attested rungs as a separate, clearly labelled line?
3. **Live, read-only access for other apps.** A parent-approved hand-off where another app (a program, a camp, a school club) receives a learner's progress summary, never the notes, without a First Rungs service. Candidates: the Climb Card itself (already works), or a v0.2 verifiable presentation (MENTOR-CHECKS.md section 17).
4. **A family member as mentor.** The maintainer ruled on 6 Dec 2026 that a parent does not mentor their own child above the ceiling, and the First Rungs app refuses it (docs/FAMILY-APP.md section 3). Open: whether the protocol itself should say so for every app.

---
Schemas, examples and this spec: Apache 2.0. Comments and changes welcome by pull request.
