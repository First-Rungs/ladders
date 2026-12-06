# Review: ladder pages drawn as a ladder, top rung first (site change)

Reviewed by the Independent Review (a separate agent that did not write the change). Branch `site/ladder-graphic`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `node site/build.mjs`, `npm test` (237 pass, 0 fail) and the token check pass. No raw px or hex in the CSS.
2. **Pages in Chrome (390 light, 1280 light, 390 dark).** /ladders/accounting/ (field, with a first-job marker), /ladders/basketball/ (field, no marker), /ladders/3d-modeling/ (skill, 4 down to 1, no jump bar under 6 rungs), /ladders/chess/ (reference, 100 down to 0) and /design-system/. No horizontal overflow. The ladder graphic and the dashed marker read in both themes.
3. **Keyboard and jumps.** The jump links are reachable by Tab. "First job: Rung 70" on a phone puts rung 70 at the top of the screen, clear of the edge.
4. **Ids.** No duplicate ids on any ladder page or on /design-system/.
5. **Voice.** Formal and plain.

## Fixes (all applied)
- `reversed` on the list did nothing (numbers are hidden) and counted the marker: removed.
- The marker wording claimed more than docs/FIRST-JOB.md allows ("a guide, not a hiring rule"): now "Job ready from about rung N up".
- The design system showed only a skill ladder, so the jump links and the marker never appeared: a field ladder with a first-job rung added.
- docs/FIRST-JOB.md "On the site" now describes the marker and the jump link.
- The log entry now follows the usual format.
- An unused id on the marker: dropped.

## Noted, not changed
- The marker is a list item, so a screen reader counts one more item than there are rungs. Its text reads well in order; noted in the design-system description.

## Second review, after main was merged in (6 Dec 2026)

Reviewed by a fresh Independent Review agent that did not write the change or the merge.

**Verdict: PASS**

1. **Merge resolution in site/build.mjs.** Correct. The ladder page keeps the branch's `${rungJump(l)}${rungList(l)}` and main's mentor-guide hint (`hasGuide(l)`) as its own line under the list, then the credentials hint. `rungList` and `rungJump` are the branch's versions; main did not touch them. No markers left.
2. **Build and tests.** `npm test` 244 of 244 pass, `npm run check` all checks pass, `node site/build.mjs` builds 509 ladders and 4028 rung pages. The `checks` run on the branch is green.
3. **Pages at 375 and 1100 px (Playwright, local build of this branch).** The Vercel preview asks for a Vercel login, so the same branch was built and served locally. /ladders/accounting/: top rung 100 first; jump links "Top: Rung 100", "First job: Rung 70", "Start: Rung 0"; the "First job" link scrolls rung 70 to the top of the screen; the dashed marker "Job ready from about rung 70 up" sits under rung 70; the mentor-guide line shows under the list. /ladders/accounting/70/ and /ladders/3d-modeling/ (skill, 4 down to 1, no jump bar) render. No horizontal overflow and no page errors at either width.

No further fixes.
