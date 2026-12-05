# Review: Data and Statistics Basics 1.0.0 (skill ladder)

Reviewed by the Independent Review (a separate agent that did not write the draft). Pull request #214, branch `parallel-08/statistics-basics`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `node tools/check.mjs` (148 ladders, all checks passed) and `node site/build.mjs` (148 ladders, 1224 rung pages) pass before and after the fixes.
2. **Format.** 4 named rungs, 18 can-dos (4, 5, 4, 5). Head, hands and heart on every rung. IDs follow `<ladder>-<order>-<facet>-<n>`, numbered in file order per facet. Every can-do starts with "Can" and is yes/no observable. The "How a mentor checks it" lists match the can-dos. No ages, points, percentages, "kid", hype, exclamation marks or Patrol Family words. Only date is the changelog version line.
3. **Sources and links.** Opened: Crash Course Statistics topic page (series covers mean, median, mode, spread, sampling and bias, probability; built on the AP Statistics course), Hachette page for *The Art of Statistics* (Basic Books; a guide to statistical thinking), GAISE II page on nctm.org (exists; titled as the Pre-K–12 GAISE II report; the page itself does not show the four-part cycle, which is in the report it links to), CODAP (free web app from the Concord Consortium for students). Census at School on amstat.org refused the fetch (client error, not a missing page); it is used on several live ladders and is marked unverified. Unverified: Khan Academy (both URLs), How Charts Lie (W. W. Norton), all reused from live Data Science rungs.
4. **Originality.** Can-dos, summaries and examples are First Rungs' own wording. Rung 4 deliberately reuses Data Science rung 20 can-do text (First Rungs' own text, so no copying issue). Nothing is copied or closely reworded from GAISE II, Khan Academy or Crash Course. No merit badge is used.
5. **Automation check.** Tools and AI compute summaries and draw charts. The ladder keeps the judgement: choosing the measure that describes what is typical, judging a sample's fairness, spotting a misleading graph and stating the uncertainty. Hand calculation at rung 2 is learning, not a job claim. Passes.

## Points checked hardest
- **counts_toward data-science 20: holds, after one fix.** Rung 4 carried Data Science 20's head-1, hands-1 and heart-1 word for word, but its head-2 dropped "why a bigger, fairer sample is more trustworthy". Rung 3 head-2 covers it, but the top rung should meet the field rung on its own; the clause is now restored in rung 4 head-2. Rung 4 head-3 adds Data Science 15's misleading-graph can-dos. Rungs 1 to 3 line up with Data Science 0 to 15 (tally and bar graph; centre and spread; who was counted). The claim is exact, not generous.
- **Collecting data from people: safety was missing.** Data Science flags its rung 5 survey and rung 20 permission can-dos in `safety`; this ladder had `safety: []` on every rung, even though rung 1 and rung 4 collect answers from people. Fixed (see below).
- **Evidence levels.** Three rungs said "teacher-attested", which is not one of the three levels (parent-attested, mentor-attested, credentialed). A teacher who checks the work is a mentor here. Fixed.

## Findings, ranked
1. **No `safety` entries for surveys of people (fixed).** Rung 1 hands-1 and rung 4 hands-1 and heart-1 now flagged, with the why, matching the Data Science 5 and 20 pattern.
2. **Rung 4 Safety section allowed sensitive questions "with an adult's review" (fixed).** Now: approved first by a responsible adult, anonymous, nothing sensitive, data deleted at the end, never posted to strangers online.
3. **Top rung short of Data Science 20 head-2 (fixed).** See above; mentor check updated in both places.
4. **"teacher-attested" not a defined evidence level (fixed)** on rungs 2, 3 and 4.
5. **Crash Course Statistics on rung 1 (fixed by removal).** The series is built on AP Statistics and is too advanced for tallies and bar graphs. Kept on rungs 2 and 3, where it fits. Rung 1 still has three kinds (course, tool, program).
6. **Dossier safety line said the money rule was Data Science 20 wording (fixed).** It is not; the line now states the actual pattern.
7. **Census at School unverified (open, minor).** The site refused the automated fetch; the nightly link check should confirm it.
8. **Rung 1 head-1 reads heavily (minor, not changed).** The example sits mid-sentence; an expert may tidy it in a patch version.

## Fixes made
- `ladders/statistics-basics/rungs/count-and-graph.md`: safety entry for hands-1; Safety section says family or class only, with an adult's agreement; removed Crash Course from ways to learn.
- `ladders/statistics-basics/rungs/typical-and-spread.md`, `chance-and-samples.md`: evidence level "mentor-attested".
- `ladders/statistics-basics/rungs/investigate-a-question.md`: head-2 adds the bigger, fairer sample; head-2 and heart-1 mentor checks sharpened (front matter and body list); safety entries for hands-1 and heart-1; Safety section rewritten; evidence level.
- `docs/dossiers/statistics-basics.md`: safety and counts-toward lines corrected.

## Safety Gate for Jordan
None. No can-do needs a qualified instructor. Survey rules follow the approved Data Science rung 5 and 20 pattern (adult approval, anonymous, nothing sensitive, deleted afterwards); chance experiments never use money.

## Ready to merge
Yes, as a Draft. Follow-ups for shared files: add `statistics-basics` to `builds_on` in `ladders/data-science/ladder.yaml` (and optionally `ai-literacy` and `coding-basics`); the catalog's Statistics parent has no ladder yet, so its back-link waits. ICON-MAP already lists `statistics-basics,statistics`; no icon file needed.
