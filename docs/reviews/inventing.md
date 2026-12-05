# Review: Inventing 1.0.0 (skill ladder)

Reviewed by the Independent Review (a separate agent that did not write the draft). Pull request #248, branch `parallel-08/inventing`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `node tools/check.mjs` (178 ladders, all pass), `node site/build.mjs` (178 ladders, 1447 rung pages) pass before and after the fixes.
2. **Format.** Four named rungs, 20 can-dos after fixes (4, 5, 5, 5). Head, hands and heart on every rung. IDs use the rung order (`inventing-3-heart-2`), numbered in file order per facet. Every can-do starts with "Can" and has a mentor check; the "How a mentor checks it" lists match the front matter. No ages, points, percentages, "kid", hype or Patrol Family words. The changelog version line is the only dated text.
3. **Sources and links.** Opened: Scouting America Inventing merit badge (sketches, talking with users, model, prototype tested for cost, usefulness, appearance and function, intellectual property: confirmed); USPTO Videos and activities for grades K-12 (invention videos, activities and IP resources: confirmed); USPTO Search for patents (links to Patent Public Search: confirmed); The Henry Ford Invention Convention Worldwide (K-12 invention education built on the steps of the invention process: confirmed, but the home page does not list the steps, so the source note was narrowed). Not reopened (reused from live ladders, unverified here): Tinkercad, The Design of Everyday Things (Hachette).
4. **Originality.** Can-dos are First Rungs' own words. The merit badge is cited as a source and credential, never used as ours. Several can-dos repeat Industrial and Product Design rungs 5 to 20 word for word; that is First Rungs' own text and is intended, so the two ladders measure the same thing.
5. **Automation check.** AI can list ideas and search patents; the ladder keeps the learner on noticing real problems, listening, judging what a search found, building and testing with people. Sound.

## Points checked hardest
- **counts_toward Industrial and Product Design 20.** Before fixes the ladder covered ID 20 and most of 5 to 15 but missed ID 10 heart-1 (clean up the workspace) and ID 15 heart-1 (design for a user unlike themself). Both added (rung 2 heart-2, rung 3 heart-2). The four rungs now meet every can-do of ID rungs 5, 10, 15 and 20, so rung 20 stands.
- **counts_toward Entrepreneurship 0.** Rung 1 covers needs and honesty about what is not good yet; rung 4 testing with users covers "make something for someone and ask whether it helped". Stands.
- **Duplicate can-do.** Rung 3 head-2 and rung 4 head-1 both asked the learner to explain intellectual property and what a patent protects. Rung 4 head-1 now asks why the learner chose each material and joining method and how that affects strength, cost and safety (the badge's materials-list step, in our words).
- **Safety.** Tools stay at hand tools, craft knife and hot glue, as in ID 20; no power tools, heat beyond a glue gun, chemicals, lasers or mains work. Rung 4's safety entry lacked the hand saw, clamping and eye protection that ID 20 requires; added. User tests outside the family (rung 4 hands-2) and online patent searches with money-seeking invention-promotion offers (rung 3 hands-1) were only in body text; both now flagged in `safety`.

## Findings, ranked
1. **Rung 4 duplicated rung 3's IP can-do (fixed).**
2. **Two ID 5 to 15 can-dos missing, weakening counts_toward 20 (fixed).**
3. **Safety entries incomplete: hand saw, clamping, eye protection; user tests and online searches not flagged (fixed).**
4. **Henry Ford source note claimed more than the opened page shows (fixed).**
5. **Rung 2 head-1 read as a hands can-do (fixed:** now asks for a reason for the chosen idea).
6. **Dossier "sources opened" and calibration lines out of date (fixed).**

## Fixes made
- `ladders/inventing/rungs/build-and-test.md`: new head-1; fuller tool safety entry and Safety section; hands-2 flagged.
- `ladders/inventing/rungs/check-the-idea.md`: added heart-2; hands-1 flagged; Safety wording in the third person.
- `ladders/inventing/rungs/sketch-and-model.md`: head-1 reworded; added heart-2 (clean-up).
- `ladders/inventing/ladder.yaml`: Henry Ford and calibration source notes.
- `docs/dossiers/inventing.md`: calibration, safety and sources-opened lines.

## Safety Gate for Jordan
None. Hand tools, craft knife and hot glue follow the existing Industrial and Product Design rung 20 safety entry (shown, watched several times), which is not a gate; power tools are out of scope and point to the Carpentry gates.

## Ready to merge
Yes, as a Draft. Follow-ups for shared files: add `inventing` to `feeds`/`builds_on` back-links on Industrial and Product Design and Entrepreneurship as the Coordinator prefers; add an ICON-MAP row for `inventing` (shares `industrial-design`).
