# Independent review: integration kit for app makers (PR #916, branch dev/integration-kit)

Reviewer: independent First Rungs reviewer (not the builder), 9 Dec 2026. Verdict: **PASS WITH FIXES**.

Developer documentation and code built from existing specs; the coordinator cleared it to land without holding it for Jordan.

## Accuracy against the specs
- **Feed (docs/FEED.md).** `syncLadders` compares `content_hash`, fetches only new or changed ladders, refuses a file whose hash does not match the index, marks ladders gone from the index as withdrawn and keeps their copy (credit stays on record). `changeKind` follows the version contract. `STATUS_LABEL` and the example show status. `migrateRecord` moves `yes` credit through `rescale_map`, credits every `new_id` of a split, keeps `retired` on file without showing it, chains earlier maps, and re-applies the parent ceiling.
- **Learner records (docs/LEARNER-RECORD.md).** `learner` holds only `learner_id` (random UUID) and `nickname` (1 to 24). No age or birthdate anywhere. The parent ceiling (rung 30, skill ladders by `counts_toward`) is enforced on creation and on verification. Gated can-dos need `safety_gate: { affirmed: true, statement }`, while a `tier: note` entry is not a gate. `verifyParentCheck` checks both the pinned and the current version, which matches section 3 more closely than site/app/protocol.js. Signed documents are never edited. `progress` follows MENTOR-CHECKS section 12 (highest reached rung).
- **Schema.** The example's exported record was validated in a scratch directory with Ajv 8 (2020-12 draft, ajv-formats, all schema/*.json loaded): **valid**. Its holder signature and parent check signature also verify with the client and with the site app's own `verifySig` (interop).

## The example runs
`docs/examples/family-os-quickstart.mjs` ran against a local build of the feed (site/dist served on localhost). It synced 2 ladders, showed "Public Speaking (Draft, v1.0.1)" with the credit line, added a parent check on `public-speaking-00-head-1` and wrote a signed `.firstrungs.json`. The code shown on /developers/ matches the example's region without the test hook.

## Tests
`tests/first-rungs-client.test.mjs` (24) and `tests/adopt-counts.test.mjs` (10) run on local fixtures and fake fetches with no network. They cover sync, hash mismatch, the ceiling, gates, schema validity, migration, progress, the example, opt-in countMeIn and the throttle. The full `npm test` passes.

## Count me in (coordinator heads-up, 9 Dec)
- It stores only daily totals by type (`adopt/YYYY-MM-DD.json`) in the private intake repo.
- It reuses the request-button allowlist and throttle: one counted adoption per visitor per day, 20 an hour, and a site-wide cap of 500 a day.
- It stores no IP addresses or emails and nothing about any child. The throttle keeps only the existing salted, in-memory IP hash, never stored or logged, the same as the request buttons. The name field strips `@`.
- A named public app opens one private intake issue for review. It is never listed automatically.
- The client never counts silently. Nothing calls `countMeIn`, the example included, and a test enforces this.
- The public line is hidden at zero.

## Page, voice, scope
- The footer and /apps/ link to /developers/, and the CC BY credit line is shown. All internal links resolve in the local build.
- It has no Patrol Family wording and no "kid". It names no outside company beyond the repository host and runtimes.
- It adds no invented endpoints: /feed/v1/, /clients/first-rungs.mjs and the new /api/adopt/ are all real. It publishes nothing to npm and creates no new accounts.
- Layout checked at 375 and 1100 px: no horizontal overflow, the code block scrolls, and the form stacks cleanly.
- The page is about 980 words, longer than ideal. It is reference material and is acceptable for now.

## Fixes made on the branch
1. Count me in copy no longer says "the line above", which is hidden at zero. It now says "the public total of systems built on First Rungs, shown on this page once anyone is counted".
2. The intake issues a named public app opens now respect the website forms' site-wide cap (`siteWideWait`, label `from-website`). Over the cap, the count stands but no issue is opened.

## Follow-up (not in this PR)
- `site/app/protocol.js` checks the parent ceiling and Safety Gates only against the current ladder. LEARNER-RECORD section 3 says a can-do counts as above the ceiling, or gated, if it is so in either the version the check names or the current feed. The client library's `verifyParentCheck` already checks both. Bring the First Rungs app in line in a separate PR (coordinator, 9 Dec 2026).
- The coordinator confirmed on 9 Dec that the throttle's in-memory salted IP hash is acceptable. It is never stored and is the existing pattern.
