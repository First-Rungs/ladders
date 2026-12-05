# Review: Data Science and Analytics 1.0.0 (field ladder)

Reviewed by the Independent Review (a separate agent that did not write the draft). Pull request #201, branch `parallel-08/data-science`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `node tools/check.mjs` (134 ladders, all pass), `node site/build.mjs` (134 ladders, 1124 rung pages) pass before and after fixes.
2. **Format.** Rungs 0 and every multiple of 10 to 100, with finer rungs 5, 15 and 25 (14 files). Every rung has 3 to 5 can-dos with head, hands and heart; IDs follow `data-science-<2-digit rung>-<facet>-<n>` in file order; mentor-check lists match the can-dos. Every can-do starts with "Can" and is observable. No ages, points, percentages, "kid", hype or Patrol Family words in rung text. "The learner" in every summary.
3. **Sources.** Opened: INFORMS CAP (three tiers do, own and lead the work; no eligibility for Essentials and Pro; CAP-Expert needs a master's and two years or a bachelor's and four; seven domains), GAISE II on NCTM (the Pre-K-12 framework report; the page itself does not show the levels or the cycle), CODAP (free, Concord Consortium, grades 5 to 14), National Academies report (old `nap.` URL redirects; replaced with the canonical page). Census at School (amstat.org) refused the fetch: unverified, kept. Unverified: O*NET 15-2051.00, Checkology, How Charts Lie (Norton), Data.gov, OpenIntro, ISL, Bootstrap:Data Science, Kaggle Learn, Jupyter, AP Statistics, Khan Academy pages, Python tutorial, amstat.org/education. Several of these are already live on other ladders.
4. **Originality.** Can-dos, summaries and examples are First Rungs' own wording. CAP tier phrases ("does, owns, leads the work") are cited as the issuer's, not used as rung titles.
5. **Automation.** Rung 30 checks AI-written steps, 50 judges AI-made analyses, 70 directs AI tools and sets their checks, 100 judges any analysis for fitness. Sound.

## Points checked hardest
- **Rungs 0 to 30: small enough steps.** 0 sort and count, 5 first survey, 10 tables and typical values, 15 reading graphs critically, 20 a full GAISE-style investigation, 25 cleaning real public data, 30 a coded notebook. The 25 to 30 step (spreadsheet to Python or R) is the largest; it sits beside Software Development 30 (first text language), and fitting a line at 30 is a tool-based fit a year ahead of Mathematics 40's hand fit. Acceptable; Software Development is now in `builds_on`.
- **Rung 40 and 50.** AP Statistics at 40 and "ready for entry analytics work or study" at 50 line up with Mathematics 50 (full school toolkit, simulation-based inference) and Artificial Intelligence 40 to 50 (first model in code, real data and fair tests).
- **Rungs 90 and 100 were over the master bar.** 90 asked for a large group's data strategy and platforms; 100 asked for mentees who now lead work of their own and for leading work across an organization. That is director level, beyond a highly capable 24-year-old. CAP-Expert's experience rule also puts it past 24 for most people. Fixed (see below); master's-depth methods are now named at 100, as Mathematics 100 names its comprehensive-exam depth.
- **Safety Gate for data about people (rungs 20, 40, 50): not needed.** The risk is privacy and consent, not physical harm, and no approved gate pattern fits. Each rung already flags the can-do, names who approves (teacher, school or club, supervisor) and keeps data anonymous and deleted. This matches how Software Development 20 treats private details. Rung 5's class or household survey lacked an entry; added. Rung 40 now names a science fair's human-participant review.

## Findings, ranked
1. **Rungs 90 and 100 over-calibrated** (fixed).
2. **Scope claimed Data and Statistics Basics "is" a skill ladder** that counts here; it is only in the catalog (`statistics-basics`). Fixed to "planned" in ladder.yaml and the dossier.
3. **Related ladders:** draft said Data Science feeds Software Development, while Software Development lists Data Science as something it feeds. Fixed: `builds_on` mathematics and software-development; `feeds` artificial-intelligence (Artificial Intelligence also lists Data Science in its `feeds`; harmless, noted).
4. **Rung 5 survey of class or household** had a body Safety note but no `safety` entry (fixed).
5. **National Academies URL** redirects (fixed to the canonical page in ladder.yaml and rungs 60, 90, 100).
6. **Spelling mix (minor, not changed):** "colour", "programme", "analyse" beside "organize". No house rule yet; leave for Brand.
7. **CAP-Essentials listed as a "course"** under ways to learn; it is an exam. Acceptable within the allowed kinds; minor.

## Fixes made
- `ladders/data-science/ladder.yaml`: scope wording on the planned skill ladder; related_ladders; CAP-Expert crosswalk note; National Academies URL.
- `ladders/data-science/rungs/005.md`: safety entry for hands-1.
- `ladders/data-science/rungs/040.md`: science fair human-participant review in safety entry and body.
- `ladders/data-science/rungs/090.md`: hands-1 now a team or department plan; summary and example to match.
- `ladders/data-science/rungs/100.md`: head-1 names master's-depth methods; hands-1 leads a project to a decision; heart-1 mentees run sound analyses on their own; CAP-Expert "about this rung or just past it".
- `ladders/data-science/rungs/060.md`, `090.md`, `100.md`: National Academies URL.
- `ladders/data-science/CHANGELOG.md`, `docs/dossiers/data-science.md`: review changes recorded.

## Safety Gate for Jordan
None.

## Ready to merge
Yes, as a Draft. Follow-ups for shared files are listed in the batch report (Mathematics and Software Development `feeds` already list data-science; no back-link changes needed; `statistics-basics` should set `counts_toward: data-science` when drafted).
