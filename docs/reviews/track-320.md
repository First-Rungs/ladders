# Independent Review: rung track at 320 px (#958)

Reviewed Tue 15 Dec 2026 by an Independent Review subagent that did not write the change. Branch `site/track-320` at 4196da3, compared with `origin/main`. It closes the open follow-up in docs/reviews/a11y-audit.md ("Very narrow phones, 320px wide"). No web use other than reading issue #955 through the GitHub API.

## Verdict: PASS

No fixes needed. Nothing blocks merging.

## What was checked

**Builds and checks.** `node site/build.mjs` (657 ladders, 5278 rung pages), `npm run check`, `node tools/internal-links.mjs` (none broken) and `node tools/outbound.mjs` (no third-party requests) all pass. `npm test` was not rerun: this review changed no code.

**Accessibility.** `node tools/a11y.mjs` passes: 42 pages × 3 views plus 8 rung-track pages at 320 px. `node tools/page-width.mjs` passes. The built CSS has `@media (max-width: 359px)`, so the `token(breakpoint.xs)` placeholder is replaced.

**The 320 px run catches a regression.** With the new `@media` rule removed and the site rebuilt, `tools/a11y.mjs` exits 1 with `target-size` (serious) on 7 of the 8 rung-track pages, "23.6px instead of at least 24px". With the rule restored it passes.

**Measured spacing.** At 320 px, the smallest gap between linked dot centres is 24.59 px on every field ladder page and on one rung page of each field ladder (564 pages, 282 field ladders). On main the smallest gap was 23.8 px on /ladders/3d-fabrication/5/. At 330, 359, 360, 375 and 1100 px the gaps are 25.6, 28.5, 27.8, 29.3 and 41.1 px on rung pages. No page scrolls sideways.

**Look.** Screenshots at deviceScaleFactor 1 at 320, 330, 359, 360, 375 and 1100 px, of /ladders/3d-fabrication/ and its rungs 0, 5 and 100. Nothing is clipped. The 0 and 100 labels, "First job" and its tick show in full. At 360 px and wider the track looks the same as on main. At 320 px the only change is about 4 px less inset on each side. The rule uses tokens only (`--space-1`, `--space-2`, `breakpoint.xs`). There is no raw px and no new colour. On rung pages, `.track.in-nav` keeps its zero padding (its selector is more specific), so there only the `ol` inset changes. /design-system/ lists the new breakpoint and its use.

**Privacy.** No tracking, no new requests and no data about children.

**tools/a11y.mjs.** `trackPages` is the field ladder, one of its multiple-of-10 rungs, one of its in-between rungs, and an in-between rung from each of the next five field ladders. The `.slice(1, 6)` skips `field`, which is always first in the same order. `only` is taken out before `newContext`. `--quick` still runs phone/light only. The summary line reports the 320 run separately and leaves it out when `--quick` is used.

**Ops text.** The QUEUE item 69 quote matches `piano-first-steps-3-head-1` word for word. Its range (C3, second space of the bass staff, to C5, third space of the treble staff) and the parts it keeps (dotted rhythms and rests) are correct. The draft reply to #955 promises only what item 69 covers: same ID in a minor version, the two-card mentor check, credit by name in `contributors_and_reviewers` (the suggester agreed in the issue), and the chart link only after review and labelled as his own tool. It uses only the public issue: nothing from First-Rungs/intake is copied. The issue already has the `triaged` label and no comments. The LOG line matches what was measured.

## Follow-ups (not blocking)

- **The margin is small.** At 320 px the closest gap is 0.6 px above 24 px, so linked dots dip under 24 px below about 314 px. This still holds at 400% zoom on a desktop with a classic scrollbar: about 4 CSS px is lost, so the closest gap is about 24.2 px. If the track's padding or dot size changes, the 320 px run will catch it.
- **Crowded labels on rung pages, as on main.** At 320 px "COMMIT" and "MASTER" touch above the rail. On an in-between rung's page (for example rung 5), the "0" and "5" labels sit almost together at every phone width, 375 px included. This is cosmetic and not part of this change.
- **When item 69 is drafted,** also update the rung page's "How a mentor checks it" line. It repeats the `mentor_check` ("write middle C for each hand"), and that wording is part of the clef-is-hand problem.
