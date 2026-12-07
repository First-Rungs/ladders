# Independent review: Field of the week redesign (PR #835)

Reviewer: independent review subagent, 7 Dec 2026. Branch `fotw-redesign/v2`. Jordan designed this himself and approved it on 7 Dec 2026, so it is not held for him; the "held for Jordan" notes were removed from the PR body and from ops/LOG.md.

**Verdict: PASS WITH FIXES (made by the reviewer on the branch).**

## The four problems in the builder's screenshot

1. **Fake weeks.** "Week of November 29" and "Week of November 22" were never in the data. The builder's screenshot script cloned the real card twice in the browser to show a fuller row (one with a check). The build reads only `catalog/field-of-week.csv` and keeps rows whose `week_start` is on or before the build date (`fowWeeks`). A production build on 7 Dec 2026 shows one card: Week of December 6, 2026, Public Speaking, "Seeking a maintainer" (`hasMaintainer` is false). Writing (13 Dec) is left out until its week starts. Fresh screenshots were taken from that build with no injection.
2. **Inconsistent status.** Fixed. The "Seeking a maintainer" pill is now placed absolutely on the card's top-right corner, straddling the top edge the way the check badge overlaps it. The week heading has room above both. Neither state adds height, and every card in the row has the same height (items stretch in the flex row; the card fills its item). A test now checks that both are absolutely placed.
3. **Title wrapping.** Cause: `.fow-item.found .fcard .ftop{padding-right}` narrowed only the found card's title, so "Public Speaking" wrapped there alone. Removed. All items share one fixed width (`flex:0 0 min(1.25 × grid card, 80%)`). Measured with QA clones: every card 288 × 224 px at 1100 and 259 × 261 px at 375.
4. **Date label.** "Week of December 6, 2026" kept: weeks start on Sunday.

## Other checks

- **Layout shift.** Dismissal does not shift: a head script reads localStorage (in try/catch) and sets `.fow-off` before first paint; the click handler is also in try/catch. Storing an older week brings the bar back. But the bar did shift the page at first load on narrow screens: the fallback font wraps the bar to 3 lines at 375 px and Atkinson to 2, so the font swap moved everything under it by 20 px (CLS 0.26 on the home page at 375). **Fixed** by preloading the two Atkinson weights in every page's head. Measured CLS on the home page is now 0 at 375 and 1100 (this also removed an older 0.06 hero shift at 1100). A slow network can still swap late; preload makes that rare.
- **Banner links.** "See how to help →" goes to /field-of-the-week/. All 11 internal links on that page resolve. Not on /card/ pages.
- **Arrows and keyboard.** The arrows show only on fine pointers and only when the row overflows. "Newer" is disabled at the start; "Earlier" scrolls one card and enables "Newer". The row is a focusable region, and the arrow keys scroll it. No script errors.
- **Breadcrumb and sitemap.** /field-of-the-week/ shows "Home › Field of the week" and is in sitemap.xml with one h1 and a lede. The shared page-top test gains one exception for it, because it is the one top-level page with a breadcrumb. That exception is justified: Jordan's design makes it a child of home, and it is not in the main nav, so the crumb is its way back. Note, not a blocker: its separator (›) and the current-page item differ from the site's other breadcrumbs (ancestors only, " / "). Under the current `page()`, a Home-only crumb is not shown at all, so this form was kept.
- **Selection logic vs docs/GROWTH.md.** `rankCandidates`: fields with 5 or more demand points lead, by score and then needs rank, and fields under 5 follow in needs order. The 8-week skip (`recentlyFeatured`) is applied after ordering, so it holds however high the demand. The pick is locked once its week starts: the tool adds only the next week's row and refuses a week that already has one. The site never recomputes. Public Speaking is 2026-12-06 and Writing is 2026-12-13, as designed. Writing's one-day run no longer sits in the CSV at 12-06, so it is not skipped. The tests cover demand scoring, ordering, the fallback and the skip with demand.
- **catalog/request-counts-8w.json.** It holds aggregate totals only: `as_of`, `since`, and per-ladder and per-career counts summed from the day files (`sumDays`). It has no visitor data. It is committed empty.
- **Wording.** No Patrol Family wording. No "kid"/"kids". `npm run check` passes. The full feature's closing hint still said the field is "the field at the top of the ladders needing contributors". It now says demand comes first, to match the new rule.

## Fixes made by the reviewer

- Status pill moved onto the card corner; found-only title padding removed; layout test added (`tests/field-of-week.test.mjs`).
- Font preload in `page()` to stop the bar's font-swap layout shift.
- Feature hint wording updated to demand first.
- "Held for Jordan" removed from the PR body and the LOG line.

## Follow-up (not a blocker)

Which weeks have started is decided at build time. A new week appears only when the site is rebuilt on or after its Sunday. Merges to main happen daily, so in practice this is fine. A weekly scheduled redeploy on Sunday would make it certain.

## Results

`npm test` (under the heavy-command lock): 338 pass, 0 fail. `npm run check` clean. Screenshots from production data, at 375 and 1100 px: /home/claude/work/fotw-tools/final/.
