# Review: Statistics 1.0.0 (field ladder)

Written by the Independent Review (did not write the draft), on branch `ladder/statistics`, 7 Dec 2026.

**Verdict: PASS WITH FIXES** (five small fixes made in the tree; no Safety Gate, nothing for Jordan)

## Checks
1. **Build and checks.** `npm test` (346 pass, 0 fail), `npm run check` (618 ladders, all checks passed) and `node site/build.mjs` (618 ladders, 4874 rung pages) pass before and after the fixes. `api/_ladders.js` is unchanged.
2. **Scope of the change.** The ladder (11 rungs, 51 can-dos), the dossier, new careers rows (Biostatisticians 15-2041.01, Epidemiologists 19-1041.00) with their interests and traits rows, new rows in field-interests (ICS) and field-riasec, a rebuilt `statistics` row in field-traits (six careers instead of one), a catalog note, and Data and Statistics Basics 1.0.1 (counts toward Statistics 20; patch bump, no can-do change). The breadth row (life 30, work 35) and ICON-MAP row (`statistics,statistics`) were already present.
3. **Format.** Rungs 0 to 100 at every 10, 3 to 6 can-dos per rung, head, hands and heart on every rung, IDs follow the pattern, every can-do starts with "Can" and is yes/no observable, one mentor check per can-do and the body lists match. Required headings present; three or more kinds of ways to learn on every rung. No ages, points, percentages, "kid" or "kids", hype words or borrowed brand words; no Patrol Family words anywhere. Rung 0 "Before the first data question" (rung 10 asks the first data question); rung 100 "Designs studies and defends inferences".
4. **Sources and links (7 Dec 2026).** All 46 distinct URLs in the ladder and dossier return 200 with a browser user agent (two redirect: the NSF REU page, now updated to its new address, and the ASA poster competition short link, which lands on the right page). YouTube playlist titles confirmed (Crash Course Statistics; Statistics 110). The dossier's one dead link (`amstat.org/education/census-at-school`, used by other ladders) is a deliberate note to maintainers.
5. **Originality.** Opened the University of Iowa MS outcomes, the ASA accreditation page and AP Central. Can-dos cover the same ground in First Rungs' own words (Iowa "identify and criticize inappropriate use of statistics" becomes rung 90's review can-do, worded fresh). A six-word overlap scan of all rung text and ladder.yaml against GAISE II, the GAISE College Report, the ASA curriculum guidelines and the ASA Ethical Guidelines finds only document titles and the common definition phrase "the science of learning from data" in the scope. The rung 10 statistical-question example ("How tall am I?") is not GAISE II's (which uses a plant). Institutions are cited and credited; no credit is claimed.
6. **Automation check.** Software computes summaries and fits models; the can-dos ask the learner to choose methods (50, 70, 100), check a tool's or AI's answer against the design (50), write rerunnable analyses and pre-planned analyses (60), review AI-made analyses (90) and direct tools while standing behind every number (100). Passes.

## Points checked hardest
- **Calibration of 100.** Master's-depth theory (GLM, mixed, Bayesian), causal methods with sensitivity analysis, study design defended to a review board, reproducible analysis and honest communication of uncertainty: this matches the Iowa and Stanford MS outcomes and a strong 24-year-old fresh from a top program. Steps are even: AP depth (50), early college probability and regression (60), upper-level theory and design (70), graduating major (80), first-year master's (90). No leaps.
- **Credentials.** AP Statistics at 50; Exam P at 70 for probability only (sensible; it is calculus-based probability without design or modelling); RSS GradStat at 80 (degree-based); ASA GStat at 100 (advanced degree, no experience required, confirmed on the ASA page); ASA PStat and RSS CStat past 100 (five years of work after the degree, confirmed). All marked as proposals.
- **Against Data Science and Mathematics.** AP Statistics sits at 40 on Data Science, 50 here and 60 on Mathematics (score of 4 or 5, beside calculus). The spread is justified rather than a miscalibration: Data Science reaches a first analyst job at 50, so AP depth is a step before it; Mathematics' 60 is a college-level rung whose centre is calculus and proof; Statistics spends its lower rungs on design and inference, so AP depth is its Foundations top. First job: Data Science 50 (junior data analyst, portfolio entry), Mathematics 80 (actuarial analyst), Statistics 80 (statistical assistant, research assistant). O*NET 31.0 puts Statistical Assistants (43-9111.00) in Job Zone 4 (bachelor's) and Statisticians in Job Zone 5 (graduate), so 80 with `job-data` and 100 for statistician roles follow docs/FIRST-JOB.md.
- **Who masters.** Rebuilt the field-traits and career-traits rows with `tools/who-masters.mjs` from the committed O*NET 31.0 data: the `statistics`, Biostatisticians and Epidemiologists rows match exactly (the rebuild also drifts many unrelated rows on main, so those files were restored; see follow-ups). Habits lead with the distinctive styles (Intellectual Curiosity, Innovation, Tolerance for Ambiguity), then Attention to Detail and Integrity, each grown on named rungs; work values Independence, Achievement, Recognition match the row. No fixed-gift words.
- **Safety.** No physical risk. Parent notes at 20 (classroom surveys through a school or program, anonymous, nothing sensitive, deleted afterwards), 80 (an organization's personal data stays under its rules) and 90 (consulting on studies of people goes through the institution's ethics review). This follows the approved Data and Statistics Basics pattern. Rungs 90 and 100 involve supervised professional consulting by an adult; like Accounting's upper rungs, no gate is needed. Psychology gates its human-participant research at 25, but that covers interviews, tests and experiments on people; the surveys here are anonymous and ask nothing sensitive, and rung 40 experiments use plants or objects.
- **Icon.** The existing `icons/statistics.svg` (bell curve over a baseline, the mean as a dashed green line): 48 by 48, ink `#14181F` at 2.25, round caps, no fills, one `#0B7A53` idea, reads at 24 px. Shared with Data and Statistics Basics as the icon guide allows.
- **Catalog rows.** All six careers are real O*NET-SOC 31.0 codes with matching titles in `catalog/careers.csv`; Holland ICS follows the averaged interests (I 6.35, C 5.17, S 2.57).

## Findings, ranked
1. **Crash Course Statistics on rung 0 (fixed).** An AP-level series is too advanced for sorting buttons; the Data and Statistics Basics review removed it from its first rung for the same reason. Replaced with Peg + Cat (PBS KIDS), a counting and early-math series (checked live). It stays on rung 40, where it fits.
2. **`catalog/field-interests.csv` row out of order (fixed).** The `statistics` row sat before `spanish`; moved after it to keep the file alphabetical.
3. **Rung 60 "Not yet" called the learner "it" (fixed):** "Adds every variable they can find".
4. **NSF REU link redirects (fixed):** now `https://www.nsf.gov/funding/initiatives/reu`.
5. **ladder.yaml source title named two occupations but linked one (fixed):** retitled "Statisticians (15-2041.00) and Statistical Assistants (43-9111.00)"; the 43-9111.00 page is also cited under `workforce_entry`.
6. **Rung 100 head-1 "Can command statistical theory" (minor, not changed).** The verb is broad, but the mentor check (compare two approaches and name the deciding assumptions) makes it observable. An expert may sharpen it in a patch.
7. **Three Open Library search links for textbooks (minor, not changed)** on rungs 70, 90 and 100. They resolve and follow house practice for books without a free edition.

## Fixes made
- `ladders/statistics/rungs/000.md`: video swapped to Peg + Cat (PBS KIDS).
- `ladders/statistics/rungs/060.md`: "it" to "they" in Not yet.
- `ladders/statistics/rungs/080.md`: NSF REU URL updated.
- `ladders/statistics/ladder.yaml`: O*NET source title.
- `catalog/field-interests.csv`: row order.

## Safety Gate for Jordan
None.

## Ready to merge
Yes, as a Draft. Follow-ups for shared files (not in this change): add `statistics` to `builds_on` in `ladders/data-science/ladder.yaml` (Mathematics already lists it in `feeds`); Data Science's scope still calls Data and Statistics Basics "planned"; the `amstat.org/education/census-at-school` link used by 18 other ladder files is dead and should move to `https://ww2.amstat.org/censusatschool/`; running `tools/who-masters.mjs` on main changes many unrelated rows in `catalog/field-traits.csv` and `catalog/career-traits.csv`, so a separate data-refresh PR should bring them in line.
