# Review: Comics and Cartooning 1.0.0 (field ladder)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #403, branch `parallel-05/comics-and-cartooning`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** With origin/main merged in: `npm test` (130 tests, 0 failures), `npm run check` (327 ladders, all pass), `node site/build.mjs` (327 ladders, 2517 rung pages) all pass. An earlier run showed 4 test failures and a build error; they came from a full disk, not from this ladder, and cleared once the disk was freed. The diff touches only `ladders/comics-and-cartooning/`, `docs/dossiers/comics-and-cartooning.md`, `docs/reviews/comics-and-cartooning.md`, `icons/comics-and-cartooning.svg` and `ops/parallel-200/wave2-batch-05.md`.
2. **Sources.** 10 new URLs opened and checked: California College of the Arts (MFA in Comics learning outcomes), The Center for Cartoon Studies (programs), School of Visual Arts (BFA Comics curriculum), U.S. Copyright Office Zarya of the Dawn letter, Copyright Office NewsNet 1060 (Part 2 report), BookTrust (comics clubs), Comic Book Legal Defense Fund (Using Graphic Novels), Library of Congress (collecting independent comics), National Cartoonists Society (divisional awards guidelines) and StudioJJK. All opened. The rest are reused from merged live ladders and count as previously checked. 0 unverified. Spot-checks: the Zarya decision kept the text and arrangement and excluded the Midjourney images; the Part 2 report says prompts alone are not enough for authorship; CCA's six MFA outcomes and CCS's published, reviewed and exhibited thesis match the dossier. Confirmed, except for the Library of Congress wording (finding 1).
3. **Originality.** Can-dos, summaries and bodies use First Rungs' own wording. No merit badge title is used. Institutions are credited as sources and credential issuers, and the ladder takes no credit for their work.
4. **Template and rules.** 14 rungs (0, 5, 10, 15, 20, 25, 30, then every 10 to 100) with 4 to 6 can-dos each. Head, hands and heart appear on every rung. Every can-do starts with "Can", can be answered yes or no and has a mentor check. IDs follow the `comics-and-cartooning-NN-facet-n` pattern. Every rung has 3 or more kinds of ways to learn and the required headings. The voice is formal and uses "the learner", with no ages, percentages, hype or Patrol Family words. "Kids" appears only inside resource names (Tate Kids, Art for Kids Hub).
5. **Calibration.** Rungs 0 to 30 step well: following a comic and drawing faces with feeling (0), a three-box story (5), a four-panel strip with a consistent character (10), character sheets and a comics jam (15), a one-page comic planned by thumbnails (20), the sharing gate (25), and a printed minicomic (30). The credential crosswalk matches Illustration's placements: 4-H visual arts at 30, AP Drawing at 60, Scholastic regional Gold Key at 60, and YoungArts at 70. The 100 anchor (MFA in Comics at CCA and CCS, plus a published body of work) fits a highly capable 24-year-old at master level. Field ladder; `counts_toward` is empty, as it should be.
6. **Safety.** Rung 25 is a Safety Gate. It ties craft knives and trimmers to Drawing and Painting 25, and online publishing to Digital Content Creation 20 (live). The one new part is comics events with strangers, which uses an adult-present pattern. The gate is already written under Held for Jordan in `ops/parallel-200/wave2-batch-05.md`, with options and a recommendation following approved patterns. Later entries at 60, 70 and 90 cover collaboration, contracts, tabling and youth protection.
7. **Automation check and icon.** The automation check is sound and accurate: it rests on Zarya of the Dawn and the Part 2 report, and it moves through rungs 20, 50, 80 and 100 from telling fan art from original work up to writing a studio AI policy. The icon (speech balloon over two panels) is new and needs an ICON-MAP row, which is listed in Follow-ups.

## Findings, ranked
1. **Library of Congress claim overstated (fixed).** The source never says "minicomics". The `used_for` in `ladder.yaml` and the dossier paragraph now say "self-published and small-press comics" and name the Small Press Expo.
2. **why_it_matters wording slightly broad (fixed).** "such images are not the user's own authorship" now reads "images made from prompts alone are not the user's own authorship", which matches the Copyright Office's position more precisely.
3. **Shared-file follow-ups (open, for the Coordinator).** These are the ICON-MAP row, back-links on Illustration, Drawing and Painting, Animation and Journalism, a possible narrowing of Illustration's scope note, and institutions.csv rows. All are already listed in Follow-ups. They do not block merging.

## Fixes made
- `ladders/comics-and-cartooning/ladder.yaml`: Library of Congress `used_for` corrected; why_it_matters tightened.
- `docs/dossiers/comics-and-cartooning.md`: Library of Congress paragraph corrected.
- `ops/parallel-200/wave2-batch-05.md`: review verdict added to the Log.

## Ready to merge
Yes, as a Draft. The rung 25 Safety Gate waits on Jordan under Held for Jordan. Gates are ratified with the ladder, so this does not block merging a draft.
