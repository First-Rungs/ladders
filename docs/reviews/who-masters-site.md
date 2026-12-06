# Independent Review: "Who masters this field" on field ladder pages (branch site/who-masters)

Reviewed 6 Dec 2026 by the Independent Review thread (did not write the change). The change is uncommitted in site/build.mjs, site/styles.css and, after this review, site/design-system.mjs.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `node site/build.mjs` (406 ladders, 3053 rung pages), `npm test` (198 of 198 pass), `npm run check` (all checks pass; notice: 2 field ladders without `who_masters` yet) and `node tools/check-tokens.mjs` (design tokens only) all pass after the fixes.
2. **Where it renders.** Compared every built ladder page with its ladder.yaml: the section appears exactly on field ladders that have `who_masters` (143) and on no skill ladder, reference ladder or field ladder without the block. On physics and french it sits after the 0 to 100 track and the "What mastery looks like" block, before About this ladder.
3. **Escaping and markup.** Summary, habit names and how-it-grows sentences all go through `esc()`; `onet_release` is pattern-checked by the schema and escaped too. The section is labelled by its h2 (`aria-labelledby="who-h"`); no duplicate IDs on the physics or french pages, or on /design-system/. No habit name ends in punctuation, so the added full stop after each bold name is safe.
4. **Voice.** Plain, formal, no hype, no fixed-gift words. Every one of the 143 summaries already ends with a line that the habits grow on the rungs (the schema asks for it), so the hint line repeated it.
5. **Link.** `docs/WHO-MASTERS.md` is on origin/main, so the `blob/main` link resolves.

## Fixes made
- **Credit line, O\*NET blocks.** O\*NET's terms (onetcenter.org/license_db.html) ask for the release, USDOL/ETA as the source, a link to the license, the O\*NET® trademark notice, and, for modified data, a note that it was modified and that USDOL/ETA has not approved, endorsed or tested the changes. The original line had the release and "USDOL/ETA, CC BY 4.0" only. It now reads: "Based on the O\*NET® 31.0 Database (Work Values from 30.2) by the U.S. Department of Labor, Employment and Training Administration (USDOL/ETA), used under CC BY 4.0. First Rungs averaged the careers this field leads to and wrote the results in its own words; USDOL/ETA has not approved, endorsed or tested these changes. O\*NET® is a trademark of USDOL/ETA." CC BY 4.0 links to the license.
- **Work Values release.** The summaries draw on Work Values, which come from the 30.2 release (O\*NET stopped publishing them with 30.3). Saying "O\*NET 31.0" alone was inaccurate. The build now reads `values_release` from catalog/field-traits.csv and names it when it differs from `onet_release`.
- **Authored blocks.** "Written from what this ladder's own rungs ask for, since no set of careers describes the field well." became "Written by First Rungs from the habits this ladder's own rungs ask for, because no set of careers describes the field well." It now says who wrote it.
- **Redundant hint.** Removed "These are habits that grow with practice, not gifts a learner has or lacks." The summary above it already says so on every ladder.
- **Summary whitespace.** The folded YAML summary kept a trailing newline inside the paragraph; trimmed.
- **/design-system/.** The redesign added each new ladder-page component there (rung list, rung heading, accordion). Added `c-who`, "Who masters this field", rendered by the real `whoMastersBlock()` for one O\*NET ladder and one authored ladder, with demo heading IDs renamed so the page keeps unique IDs. `whoMastersBlock` is passed to `designSystemBody()`.

## Not blocking, for the Coordinator
- docs/WHO-MASTERS.md still heads its site section "On the site (planned)" and says "beside the mastery block". Update it to describe the shipped section (after the mastery block) when this merges.
- The French block's habits carry O\*NET `work_style` codes although its basis is `authored`. Harmless on the site (codes are not shown), but worth a look in the language review.
