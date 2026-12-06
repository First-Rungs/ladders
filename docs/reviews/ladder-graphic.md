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
