# Review: Expert reviewer "Referred by"

Reviewed by the Independent Review (did not write the change). Pull request #775, branch `community/referred-by`. Requested by Jordan on 6 Dec 2026: a "Referred by" field on expert reviewers, set by hand, with Jordan Clive referred by himself and Samantha Clive referred by Jordan Clive.

**Verdict: PASS**

## Checks
1. **Build and tests.** CI `checks` is green on the branch head (aa3a6636), which runs `npm test`, the checker and the site build. Locally `node tools/check.mjs` passes (553 ladders). The new tests in `tests/review-api.test.mjs`, `tests/people.test.mjs` and the `referred_by` test in `tests/contributors.test.mjs` pass; the local tests that build the whole site failed only because the review machine ran out of memory (the build process was killed, exit 137), not on any assertion, and the same tests pass in CI.
2. **Schema and checker.** `referred_by` is optional in `community/contributors.yaml`. `peopleProblems` refuses an empty or non-string value, a value over 120 characters, and any name that is not listed in the same file with `consent: true`; `referred_by` is added to the allowed keys. `loadPeople` keeps it only when the referrer is a consented entry and shows the referrer's listed name, so spelling and spacing cannot drift. Self-referral is allowed, as Jordan asked.
3. **Field name.** `referred_by` in the YAML and in `loadPeople` output; `referredBy` only in the form and API. Stable for the Connectors list planned in `site/lead-maintainer-connectors`.
4. **Privacy.** The form answer goes only to the private intake issue (beside the email) and the private people store (`api/_people.js` `recordPending`), never to the public review issue; a referral alone is enough to open the private intake. `publicExport` lists fields explicitly, so `referred_by` never reaches the public export. Deleting a person's data in `/api/manage/` already removes their contribution records, the referral with them. Nothing reaches the public site unless a maintainer copies it into `community/contributors.yaml`, and then only when both people are listed with consent. This matches the consent rules in docs/MAINTAINERS.md.
5. **Form function.** The input is optional (no `required`), `maxlength="120"`, `autocomplete="off"`, with a label and hint like the other fields. On the server the value passes through the same `clean` as the name (non-strings become empty, carriage returns removed, cut at 120) and runs of whitespace are collapsed. On the site it is escaped with `esc` in both the maintainer card and the reviewer row. It reaches GitHub only in the private intake issue as plain text, as the name already does. No injection path found.
6. **The two entries.** Jordan Clive: `referred_by: Jordan Clive`. Samantha Clive: `referred_by: Jordan Clive`. Both are consented entries, so both show "Referred by Jordan Clive".
7. **Voice.** "Who referred you?" and "The name of the person who asked you to review. Kept private with your contact details; shown beside your credit only if both of you agree to be named." Plain and accurate; no "kid"/"kids", no hype. CONTRIBUTING.md describes the field in the same terms.
8. **375 px.** No new layout: on maintainer cards the line uses the existing small muted `.pstat` style, and in reviewer rows it is one more item in `.rvmeta`, which wraps between items. Each item is `white-space: nowrap`, so a very long referrer name could run past a 375 px screen; real names (such as "Referred by Jordan Clive") fit easily. The Vercel preview is behind sign-in, so it was checked from the CSS, not on screen.

## Findings
- None blocking.
- Note: Samantha Clive's entry says she agreed to "name and role only". A referral line is a small new public detail about her; Jordan set it himself as the referrer. Worth confirming with her when she next approves her entry.
- Note: a referrer name near the 120-character limit would overflow a reviewer row on a phone (see 8). Not worth a change while every name is entered by hand.

## Fixes made
None.
