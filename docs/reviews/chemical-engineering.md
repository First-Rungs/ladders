# Review: Chemical Engineering 1.0.0 (new field ladder)

Written by the Independent Review (did not write the draft), on branch `ladder/chemical-engineering`, 25 Dec 2026. Queue item C47, catalog priority 3, coverage gap rank 20, Technology. Also covers the Materials Engineering 1.0.4 and Petroleum Engineering 1.0.1 patches, the catalog and coverage rows, and the new item in `ops/FOR-JORDAN.md`.

**Verdict: PASS WITH FIXES** (one sentence on rung 20's "What it looks like" no longer has the learner drilling bottles on a rung with no Safety Gate. The two new or adapted Safety Gates stay held for Jordan; the follow-ups below do not block a Draft.)

## Checks

- `npm test`: 425 of 425 pass on the draft, and 425 of 425 again after the fix.
- `npm run check`: all checks passed before and after the fix (690 ladders; 48 field ladders still have no first-job marker, not this one).
- `node site/build.mjs`: built 690 ladders and 5,656 rung pages. GitHub answered 401 to the request and adopt counts, so those were skipped. No tracked file changed.
- `node tools/internal-links.mjs`: 417,220 links on 8,948 pages, none broken. `node tools/page-weight.mjs`: 8,948 pages within their limits. `node tools/outbound.mjs`: 9,648 files, no third-party requests.
- `node tools/calibration.mjs` (report only): the only listing for this ladder is the Chemistry merit badge, which it places at 30, the same as Chemistry.
- All 46 distinct addresses in the ladder, rungs and dossier were requested with curl through the proxy (GET, following redirects). 36 answered 200. Two answered 403: aiche.org (read through WebFetch, see point 3) and the Department of Labor child-labor page, a bot block other ladders already accept. The eight openlibrary.org search links got no connection from this environment (connection reset). They follow the pattern used in 387 other rung files and were not verified here. abet.org and scouting.org answered 200, but abet.org's 200 is a bot-challenge page, not the criteria.

## Points checked hardest

1. **Calibration.** 100 is a highly capable master's graduate in chemical engineering. The example is Georgia Tech's M.S., and its catalog page confirms 31 credit hours, which the ladder rounds to "about thirty". Rung 100's five can-dos fit a strong 24-year-old and are not post-doctoral: taking lab chemistry to a plant concept and defending it, judging new research and AI tools, original master's-level work experts accept, leading a design team's process safety work, and putting people and environment first while teaching it. The pattern matches Biomedical, Nuclear, Materials and Environmental Engineering: the ABET bachelor's, FE Chemical, IChemE Associate Member and ST0473 sit at 70, early-career plant engineering at 80, master's depth at 90 to 100, and PE, chartership and CCPSC beyond 100. The ST0473 placement is sound: the Skills England page confirms level 6, typically 60 months, at the IEng standard.
   - **Steps.** Taking a dry mixture apart and following a recipe (0); a sand and salt separation and a recipe drawn as a flow diagram (10); mass in equals mass out and drain-time data (20); running papermaking and yeast processes and improving one step (30); the finer lab-gate rung (35); component balances, a tap-water heat exchanger and a bench separation (40); degree-ready maths and science, a CSB investigation and a recycle balance (50); degree-year engineering science and first supervised work (60); the graduate (70); a running plant with management of change and LOPA (80); leading PHAs and graduate research (90). 35 is a real safety step, not a near-duplicate of 30 or 40. 50 to 60 is the largest leap, as on the other engineering ladders.
   - **First job at 60** (`job-data`): chemical engineering technician trainee and pilot plant technician trainee, with engineers named at 70 in the note. This follows Biomedical and Nuclear Engineering, which have a distinct technician occupation (19-4031.00) and apprenticeship (RAPIDS 0969). Both roles read correctly after "a". Sound. Chemistry puts the journey-level chemical technician at 70, and this ladder puts the trainee at 60 and RAPIDS 0969 completion at 70, so the two agree once "trainee" and "journey level" are read apart (follow-up 2).
2. **Can-dos.** All 59 start with "Can" and are yes/no observable. Each has one mentor check, repeated under "How a mentor checks it". Head, hands and heart are present on every rung.
   - Head can-dos are knowledge and judgment: dissolving, balances, heat flow, rates, flow diagrams, PSM elements, reactor and separation choice, control and alarms, bottlenecks, model checking, route comparison, technology judgment.
   - Hands can-dos are doing: sorting, filters, weighing tables, papermaking, yeast bottles, lab solutions, the heat exchanger, a bench separation, a spreadsheet balance, sampling, teaching rigs, Chem-E-Car, the capstone, HAZOP, MOC, LOPA, PHA, research, the thesis.
   - Heart can-dos are conduct: asking before touching cleaners, persistence, honest records, a safety question on a tour, reporting a spill, a hazard list and accepting correction, refusing untrained tasks, owning a design shortfall, refusing an unsafe change, mentoring, safety over output.
   - 40-heart-1 leans toward head (listing hazards), but the habit of doing it before every experiment and changing the plan when told is conduct. Acceptable.
   - Text rules: no ages, percentages, points, hype, borrowed idiom or fixed-gift words, and no "kid"/"kids". Rung 0's title, "Before the first mixture taken apart", names rung 10's first achievement. Rung 100's title, "Designs safe, sustainable chemical processes", is five words without "master level".
3. **Originality.** A six-word overlap scan of ladder.yaml, every rung, the changelog and the dossier against three sources fetched this review found only titles: "Science industry process and plant engineer (degree)" and "Master of Science in Chemical Engineering". The three sources were the NCEES FE Chemical specification PDF, Skills England ST0473 and the Georgia Tech M.S. catalog. The FE note lists subject names only. The dossier's "seventeen knowledge areas", with material and energy balances the largest, is correct. AIChE's Chem-E-Car rules page was read through WebFetch. It confirms the safety training course and quiz, the course certificate in the engineering design package, the management of change request form and the safety inspectors' checklist. The ladder's wording of these is First Rungs' own.
   - The ABET criteria page could not be read: curl got a bot challenge, and the WebFetch permission request was not answered. The crosswalk note's topic list (balances, thermodynamics, transport and separations, reaction engineering, design and control, process hazards) is labelled "summarized by topic" and is only subject names. It matches the published ChE program criteria as this reviewer knows them, but it is not verified against the page (see Not verified).
   - Institutions are credited and nothing of theirs is claimed.
4. **Automation check.** These can-dos put the learner in charge of judging the machine's work:
   - 70-head-2: judging loop tuning and alarms through an upset.
   - 70-hands-1: a simulator model checked against hand balances.
   - 80-head-2: checking simulator, control system and AI answers against plant data and equipment limits.
   - 90-head-2: judging greener-route claims.
   - 100-head-2: judging new methods and AI tools.

   No can-do asks for routine calculation that software now does unjudged. Passes.
5. **Neutrality.** No Patrol Family word, colour or account appears in the ladder, rungs, dossier, icon, catalog rows or the FOR-JORDAN item. The founding supporter is not named. The credit is "First Rungs, founding maintainer (drafted with AI)".
6. **Icon.** `icons/chemical-engineering.svg` already exists, and `brand/ICON-MAP.csv` has `chemical-engineering,chemical-engineering`. It has viewBox 0 0 48 48; ink `#14181F` at 2.25 with round caps and joins; `fill="none"`; and `<title>Chemical Engineering</title>`. There is one green idea: a flask fed by a pipe from an ink column. It uses three shapes, no text, and padding of about 4 to 5 units. Rendered at 64 and 24 px beside Chemistry, Materials Engineering, Process and Plant Operations and Petroleum Engineering, it reads at 24 px and is not confusable with any of them. Nothing off-limits.
7. **Safety.**
   - **Tiers.** 17 entries: 13 gates and 4 parent notes. The gates are 10-hands-1, 35-hands-1, 35-hands-2, 40-hands-2, 50-hands-2, 60-hands-1, 60-hands-2, 60-hands-3, 70-hands-3, 80-hands-1, 90-hands-1, 90-hands-2 and 100-hands-1. The notes are 10-hands-2, 30-hands-1, 30-heart-1 and 50-heart-1. Head and heart can-dos that only name hazards are not gated. Desk work at 70 to 100 (designs, HAZOP and LOPA records) is rightly left ungated.
   - **Reused wording.** A script compared each `why` with the source rung files. Every reused entry contains its source word for word, followed only by a sentence naming the source or narrowing it:
     - Chemistry 20 gate on 10-hands-1.
     - Chemistry 25 gate on 35-hands-1, 35-hands-2 and 40-hands-2.
     - Chemistry 50 entry on 50-hands-2.
     - Chemistry 80 entry, added at 60-hands-1.
     - Chemistry 90 and 100 entries on 90-hands-2 and 100-hands-1.
     - Process and Plant Operations 50 gate on 60-hands-1 and 70-hands-3.
     - Process and Plant Operations 40 gate on 60-hands-2.
     - Environmental Engineering 10, Paper and Packaging 10, Process and Plant Operations 30 and Nuclear Engineering 50 parent notes, each with the same tier as its source.

     `ops/ratified/held-safety-gates-2026-12-06.csv` lists the Chemistry rung 25 gate and the Process and Plant Operations rung 40 and 50 gates as "approved as written".
   - **New gates.** 60-hands-3 (Chem-E-Car and similar projects) is protective and specific. It allows only college or university teams with a named adviser and requires AIChE's safety training, an adviser-approved hazard review and management of change. Chemistry stays in the university lab with another trained person present. Pressure parts must be bought, rated and fitted with relief. Nothing happens at home or in student housing, and the Chemistry 25 adult-in-room rule applies while the learner is a minor. 80-hands-1 (adult engineer in an operating plant) defers to the site's PSM, MOC, PSSR and permits, keeps operation with qualified operators, and has a senior engineer approve every calculation. 90-hands-1 applies it.
   - **40-hands-1** (a counter-flow heat exchanger on hot and cold tap water) carries no entry, and the dossier names it as a judgment call. The hazard is household hot water and tubing on a bench, which is close to ordinary daily life, so no entry is acceptable for a Draft. A parent note would still be useful (follow-up 1).
8. **FOR-JORDAN.** `git diff ops/FOR-JORDAN.md` shows one added line and no earlier item touched. It asks a concrete question with three options and a recommendation. Its counts match the rung files: 2 new or adapted gates, 1 applying and 10 reused make 13, matching the 13 gate entries, and the four notes match. Agree with recommendation (a).
9. **Catalog and coverage.** Nine CSV files changed, each by whole-line edits or added rows for this field only:
   - The catalog row adds 19-4031.00, CIP 15.0615, RAPIDS 0969, youth programs and notes.
   - New field-interests (IRC, six careers) and field-riasec rows; the field-traits row is regenerated over the six careers.
   - Coverage rows are moved to this ladder: SOC 17-2041.00 and 19-4031.00; seven ESCO titles; six CIP and five HECoS rows; and RAPIDS 0969.
   - Line endings are unchanged: the coverage files are CRLF and every changed line keeps CRLF, and the catalog files stay LF.

   `who_masters` follows the field-traits row. Its habits are the three most distinctive styles (innovation, intellectual curiosity, leadership orientation) plus cautiousness and attention to detail, each with the plain name from `catalog/work-styles.csv`. The summary's "investigative and hands-on with an orderly side" and "independence and achievement" match IRC and the top work values. No fixed-gift words; every rung the habits cite says what the habit claims. Dependability, the strongest style, is not one of the five habits but is reflected in "finish what they start"; that is a judgment call.
10. **Materials Engineering 1.0.4 and Petroleum Engineering 1.0.1.** Each changes only the version and drops "(catalogued)" after Chemical Engineering in one scope sentence, with a changelog line. No can-do changed, so patch bumps are right.

## Fixes made

1. **Rung 20, "What it looks like"** (`ladders/chemical-engineering/rungs/020.md`): "They drill three holes in three bottles, time each one draining twice, and plot the results." now reads "A parent makes a hole of a different size in each of three bottles, and the learner times each one draining twice and plots the results." Rung 20 has no Safety Gate, so the example no longer shows the learner using a drill. The can-do itself is unchanged.

## Follow-ups (not blocking a Draft)

1. **40-hands-1:** a maintainer could add a parent note at the next minor version. For example: hot water only from the household tap at its normal setting, never from a kettle or stove; tubing clamped so it cannot spring loose; an adult nearby while it runs.
2. **Chemical technicians across ladders:** Chemistry places the chemical technician first job at 70, and this ladder places the trainee at 60. The two are consistent, but a consolidation pass could have Chemistry's scope point to this ladder's technician path. The dossier's open questions also stand: one ladder or two paths; first job at 60 or 70; Lab Safety and Technique toward 35 and Engineering Design Process toward 30; a `builds_on: [chemical-engineering]` back-link on Process and Plant Operations; Paper and Packaging's "where drafted".
3. **10-hands-2's reused note** names charcoal, which the can-do does not use. It is harmless because the note is reused word for word.
4. **Coverage refresh:** `gaps.csv`, `GAPS.md`, `isco-coverage.csv`, `isced-coverage.csv` and the README totals still show this field as planned until they are next regenerated. RAPIDS 0558 (Tank Setter) still names this ladder as planned and needs re-homing. QUEUE C47 is still marked claimed.

## Not verified

- **The ABET 2025-2026 chemical engineering program criteria page.** curl got a bot challenge and the WebFetch permission request went unanswered, so the crosswalk topic list rests on the drafter's summary and this reviewer's knowledge.
- The eight openlibrary.org search links (no connection from this environment).
- The Department of Labor child-labor page (403, as on other ladders).
- The Chemistry rung 20, 50, 80, 90 and 100 entries were not traced to a ratification row in `ops/ratified/`. Other reviews have accepted them as approved, and the wording here matches the source files exactly.
- The IChemE grade facts and the RAPIDS 0969 listing rest on the drafter's read. The pages loaded but were not re-read.

## Ready to merge

Yes, as a Draft, once the `checks` run passes. The two new or adapted gates ratify with the ladder and do not block a Draft.

## Web use

5 page reads: ABET with curl (bot challenge), the NCEES FE Chemical PDF, Skills England ST0473 and the Georgia Tech M.S. catalog with curl, and the AIChE Chem-E-Car rules with WebFetch. One more WebFetch, for ABET, got no permission answer, plus one openlibrary retry. No web searches. Plus one GET status request for each of the 46 addresses in the ladder, rungs and dossier.
