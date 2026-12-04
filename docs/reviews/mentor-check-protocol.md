# Review: Mentor Check protocol, Draft v0.1

Reviewer: Independent Review thread (did not write the change). Date: 4 Dec 2026. Reviewed as a security and privacy protocol review against the project's constraints: no central service and no kid data held by First Rungs; no mentor discovery or mentor–kid messaging; the parent holds the account and consents; the kid is known only by a nickname the parent chooses; the parent can revoke; offline use; portable records.

## Verdict

**PASS WITH FIXES.** The design fits the constraints: nothing goes through First Rungs, the parent starts and confirms every check, and records are signed files the family keeps. The fixes below tighten what the signatures actually prove, close a way to put kid data in a URL, make Safety Gate checks explicit and tested, and stop the page breaking the build once the design-tokens branch lands. It stays a Draft (v0.1, open for comment); nothing here promotes it.

## What was checked

- `npm ci`, `npm test` (52 pass, 10 of them mentor-check tests after this review), `node tools/check.mjs` and `node site/build.mjs` all pass.
- Token check: the page adds no CSS and no inline styles, and uses existing classes (`notice ok`, `cards`, `card`) and existing icons (`icons/ui/can-dos`, `mentor-check`, `evidence`). Merged with the unmerged `site/tokens-dark-hierarchy` branch, `node tools/check-tokens.mjs` passes, but the build failed (see fix 1).
- The flow end to end (sections 4–6, 9): request, hand-off, check, return, parent confirmation, revocation and deletion. Coherent.
- Signatures: re-verified both examples; `request_hash` binds the record to one exact signed request (id, ladder version, `content_hash`, can-dos, nickname, expiry); tampering breaks verification. Single-use return URL plus "not yet answered" blocks replay.
- Every can-do ID in the feed (2,504) matches the schema's ID pattern; the example's `content_hash` matches the current skiing feed.
- Schemas: every object has `additionalProperties: false` (now enforced by a test that walks both schemas).
- Public page: plain language, says "kids", never names Patrol Family, links the draft spec, says First Rungs holds no kid data and never vets mentors.

## Sources

| Source | Opened | Result |
|---|---|---|
| W3C VC Data Model v2.0, <https://www.w3.org/TR/vc-data-model-2.0/> | Yes (curl) | "W3C Recommendation 15 May 2025"; `credentials/v2` context. Accurate. |
| 1EdTech Open Badges 3.0, <https://www.imsglobal.org/spec/ob/v3p0> | Yes (curl) | Final Release, Document Version 1.4.5, issued 29 June 2026; examples use `eddsa-rdfc-2022`; alternative flow issues the badge to a parent or guardian identifier. Accurate. |
| RFC 8785 (JCS), <https://www.rfc-editor.org/rfc/rfc8785> | Yes (curl) | Keys sorted by UTF-16 code units; strings as ECMAScript serializes them. For these number-free documents the spec's canonical form is the same. Added. |
| 16 CFR 312 (COPPA rule), eCFR | Yes (curl, §312.3) | Applies to operators of services directed to children and operators with actual knowledge; verifiable parental consent required. The spec's summary is accurate. eCFR link added. |
| FTC COPPA page, <https://www.ftc.gov/legal-library/browse/rules/childrens-online-privacy-protection-rule-coppa> | No (bot block, 404 to curl) | **Unverified.** Kept as an overview link; the claim now also rests on the eCFR text, which was verified. |

The VC/Open Badges alignment is described honestly as a goal for v0.2 with an untested mapping. COPPA is stated as the adopter's duty and "not legal advice".

## Fixes made (separate commit on this branch)

1. **Build break once the tokens branch merges.** The page declared `const ui`, which the tokens branch also declares (an inline-SVG helper), so `site/build.mjs` threw "Identifier 'ui' has already been declared". Renamed to `stepIcon`, with a note to switch to `ui()` when that lands. Confirmed a trial merge builds and passes the token check.
2. **Kid data could ride in the return URL.** `return.url` only had to start with `https://`, so an app could send `?name=…&school=…` to the mentor. The schema now forbids a query string or fragment, the spec says nothing about the kid goes in the path, and a test checks it.
3. **What signatures prove, stated honestly.** The public key travels inside each document, so a signature proves the document was not changed, not who made it. The spec said a record is "verifiable by anyone"; it now says what that does and doesn't prove, that the request signature doesn't authenticate the parent app, and that imported records show as mentor-attested as kept by the family, never as credentialed.
4. **Verification rules tightened (section 6).** Check `request_id` as well as `request_hash`; `created_at` must fall inside the request window and the parent app must itself receive the record before `expires_at` (offline clocks are not trusted alone); a failed record is shown to the parent with the reason, never dropped silently.
5. **Key loss and mentor binding.** New "Lost or changed keys" rules (mentor device lost, parent app key lost, stored requests lost, stolen key). Said plainly that a request doesn't name its mentor, so whoever gets the link can answer it; the parent confirms the display name, can reject and re-send, and may compare a key fingerprint in person.
6. **Request-in-link hygiene.** Fragment is now the SHOULD (never sent to servers or link-preview bots); a page reading it must load no third-party scripts and should clear it. The hosted short-URL option needs a 128-bit random token, no query string, expiry, and must expect preview bots to fetch it.
7. **Safety Gates matched to the feed and made hard to skip.** The spec said gates sit "on the rung"; the feed actually lists `{can_do, why}` per rung, so a can-do is gated when its ID appears there, and the mentor sees `why`. A can-do counts as gated if it is gated in the record's version or the current feed (so pinning an old version can't skip a newer gate); importers apply the same check; Reader conformance now includes gate checks.
8. **rescale_map matches docs/FEED.md.** Added: split `old_id`s credit every `new_id`, move by ID not `wording`, `not yet` is not migrated, and keep each map seen because the feed carries only the latest.
9. **QR size.** One QR holds under 3 KB; a record with many notes won't fit, so the mentor app falls back to a file or the network.
10. **Tests.** Added: schema walker for `additionalProperties: false` (verified it fails when one is removed); extra fields refused in nested objects; return-URL query/fragment refused; a reference version of the parent app's checks that accepts the example and refuses a replay, a late record, a record for another request, an unrequested can-do, and a gated can-do (`skiing-2-hands-2`, lift riding) without an affirmed gate.

## Open questions (for the spec's authors and commenters; not rulings)

1. Add an optional `mentor_public_key` to requests, so a parent who already knows a mentor can refuse answers from anyone else who got the link? (Added as spec question 7.)
2. Large records offline: several QR codes or a file? (Spec question 8.)
3. "Answered" today means a record was received. If a stranger answers first, the real mentor is shut out until the parent re-sends. Should a request close only when the parent confirms?
4. Should `not yet` on a gated can-do also need the gate affirmation? The spec requires it for any mark; that may be stricter than needed.
5. The mentor app is told to show the wording of the request's version "when it has it cached", but the feed serves only the current version. Should the feed keep past versions, or should the request carry the can-do text (more data in the link)?
6. Nickname and notes are free text and could still hold personal details; the schema can't stop that. Is a shorter note limit (spec question 5) worth it?

## Not in scope, noticed

Every skiing can-do on each rung shares one identical `mentor_check` line (for example, all five first-day can-dos say "Watch two stops on the beginner slope…"). That's a ladder issue for the skiing maintainers, not this PR.

## Blocks merging

Nothing, once these fixes are in. Merge order: if `site/tokens-dark-hierarchy` merges first, switch `stepIcon` to `ui()` for dark-mode icons (not required to build).
