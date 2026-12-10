# Review: What reaching Education Administration 100 opens up (article, draft)

Reviewed 10 Dec 2026 by the Independent Review thread (did not write the article). Pull request #923, branch `articles/education-administration`. Files: `articles/education-administration.md`, `articles/data/education-administration/*` (`pay.csv`, `growth.csv`, `degrees.csv`, `charts.json`, `pay.svg`, `growth.svg`, `degrees.svg`).

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and checks.** `node tools/check.mjs` and `node site/build.mjs` pass after the fixes. The fixes touch only article text, so the full `npm test` was not rerun (CI runs it).
2. **Charts against data.** `node tools/article-charts.mjs` reproduced all three committed SVGs byte for byte (`git status` clean for the folder and elsewhere). Every bar matches its CSV row and the article: pay $105,870, $104,590, $77,440, $64,330, $59,300, $50,980 (all jobs, gray); growth +3.5% (all jobs, gray), +3%, +2%, +2%, 0%, −3%; degrees 62, 25, 11, 2 (sums to 100). The columns not drawn (`low10`, `high10`, jobs, numeric change, openings) match their sources. The numeric changes agree with the rounded percents (for example −1,200 of 343,800 rounds to 0%). The degrees chart is a third chart drawn from a clear, cited NCES series, as the BRIEF allows.
3. **Sources.** Each figure below was checked on the cited page on 10 Dec 2026 (the web tool served copies retrieved 9–10 Dec 2026). All five BLS Handbook pages show May 2025 wages and 2025–35 projections and were last modified 27 Aug 2026. None of them mentions AI, as the article says.
4. **Exposure bands.** `pay.csv` carries `soc` and `onet_soc`. In `catalog/automation-exposure.csv`, 25-9031.00 and 21-1012.00 are "higher" overall and 11-9032.00, 11-9033.00 and 11-9031.00 are "some" overall, all AI-driven, as the bullet says. (21-1012.00 carries the flag `ai-sources-differ`; the band itself matches, as in the Teaching article.) The `<!-- automation-exposure -->` marker sits on its own line after the exposure bullets.
5. **Crosswalk and rungs.** All three crosswalk rungs match `ladders/education-administration/ladder.yaml`: initial or preliminary state teaching license 70; SLLA (Praxis 6990) 100; master's in educational leadership with internship, or in higher education and student affairs, 100. The state administrator license past 100 matches the scope ("Beyond 100") and the crosswalk note. The rung 100 summary matches `rungs/100.md` and the scope text. "First paid college office role, such as admissions counselor or program coordinator, at rung 70" matches `workforce_entry` and `rungs/070.md`. The bullet says the mappings are proposals until issuers confirm them.
6. **Wording.** Formal and plain. "Kid" and "kids" do not appear; no exclamation marks, hype or borrowed idiom. No career advice; the article says so at the top and the end. Structure follows the BRIEF's sections in order. Two hardened claims and one uncited sentence were fixed (see below).
7. **Originality.** No sentence is copied from a source; BLS and NCES facts are paraphrased. The AI section's lead and the exposure bullets follow the shared house pattern used across the articles, which is acceptable. Two table descriptions repeated `articles/teaching.md` word for word (instructional coordinators; school and career counselors) and are reworded.

## Numbers checked

BLS Occupational Outlook Handbook (May 2025 wages, 2025–35 projections; pages last modified 27 Aug 2026):

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| Principals: median / 10th / 90th | $105,870 / $76,280 / $167,770 | same | OK |
| Principals: jobs, change, openings | 343,800; 0% (−1,200); about 20,600 | same (342,700 in 2035) | OK |
| Principals: local public / private median | $107,860 / $98,020 | same | OK |
| Principals: master's; 5 years or more; usually teaching | yes | same ("several years of teaching experience") | OK |
| Principals: licensing (most states; master's, exam, background check; private none) | "usually" with master's, exam, background check | "most" states for each | OK |
| Principals: outlook by enrollment, budgets, consolidation or closure | yes | same | OK |
| College administrators: median / 10th / 90th | $104,590 / $64,560 / $215,620 | same | OK |
| College administrators: jobs, change, openings | 231,800; +2% (+4,100); about 14,500 | same (235,900 in 2035) | OK |
| College administrators: state / private median | $107,540 / $102,790 | same | OK |
| College administrators: master's; less than 5 years | yes | same | OK |
| College administrators: enrollment; registrars, admissions, student affairs; budgets | yes | same | OK |
| Provost and dean posts "mostly fixed" | paraphrase | "typically a set number of these positions per institution" | Fixed (closer to the source) |
| Center directors: median / 10th / 90th | $59,300 / $38,580 / $98,240 | same | OK |
| Center directors: jobs, change, openings | 91,900; −3% (−2,900); about 5,200 | same (89,000 in 2035) | OK |
| Center directors: bachelor's; several years in early childhood education | yes | same | OK |
| Center directors: licensing | "States may license centers and require background checks, training" | states may require centers to be licensed; licensing generally requires a background check and minimum training; some states CPR and first aid | Fixed (hedges restored) |
| Center directors: low birth rates, childcare cost | yes | same | OK |
| Instructional coordinators: median / 10th / 90th | $77,440 / $47,980 / $121,670 | same | OK |
| Instructional coordinators: jobs, change, openings | 248,700; +2% (+4,100); about 23,100 | same (252,800 in 2035) | OK |
| Instructional coordinators: master's; 5 years or more | "need" | typical entry education | Fixed ("BLS lists") |
| Counselors: median / 10th / 90th | $64,330 / $45,020 / $104,770 | same | OK |
| Counselors: jobs, change, openings | 389,500; +3% (+11,400); about 27,800 | same (400,900 in 2035) | OK |
| No AI mention on the five pages | yes | none | OK |

Other sources:

| Item | Article | Source | Result |
|---|---|---|---|
| All-jobs median | $50,980 | shared number (BRIEF; checked in earlier reviews) | OK, not refetched |
| All-jobs growth; release date | +3.5%; 27 Aug 2026 | news release | OK |
| Office and administrative support: −4.0%, 752,100 jobs, largest loss of any major group | yes | same ("the most of any major occupational group") | OK |
| Automation tools, including those powered by AI | yes | same | OK |
| Exposure page: four levels; SI term; no job loss implied; 30 Nov 2026 | yes | same ("Exposure does not imply job loss...") | OK |
| NCES 2020–21: master's / Ed.S. / doctorate / bachelor's or lower | 62 / 25 / 11 / 2 | same | OK |
| NCES: private principals with bachelor's or lower | 28% | same | OK |
| NCES: public principals with 3 or fewer years as principal | 35% | same | OK |
| NCES: NTPS 2020–21; updated November 2023 | yes | same | OK |
| RAND: nearly 60% of principals used AI tools, 2023–24 | yes | same ("Nearly 60 percent") | OK |
| RAND: American School Leader Panel; authors; 11 Feb 2025; RR-A134-25 | yes | same (Kaufman, Woo, Eagan, Lee, Kassan) | OK |
| ETS SLLA (Praxis 6990): used by many states | yes | ladder crosswalk note and ETS page cited there | OK, not refetched |

## Fixes made
- `articles/education-administration.md`:
  - Opening paragraph said "In most states" the administrator license and the principal's job come later, after years of teaching. No cited source says "most states" for both. It now says they "usually" come later, matching the ladder's scope and crosswalk note.
  - The provost and dean sentence said the number of posts is "mostly fixed". It now follows BLS: each institution typically has a set number of these posts.
  - The center directors' licensing sentence dropped BLS hedges. It now says states may require centers to be licensed, that licensing generally means a background check and minimum training, and that some states also require CPR and first aid certification.
  - The instructional coordinators bullet said they "need" a master's degree. It now says BLS lists one as typical, with the experience usually as a teacher or instructional leader.
  - Removed the uncited sentence "Secretaries and clerks in school and college offices are counted in that group."
  - Reworded two table descriptions that repeated `articles/teaching.md` word for word.

## Follow-ups (not blocking)
1. The data links in the captions point to `github.com/.../blob/main/...` and will 404 until the PR merges (as with other articles).
2. `charts.json` `note` fields are still not drawn in the SVGs (open since the Leadership review).
3. A maintainer may want to say that the office-and-administrative-support decline includes school and college office staff, with a citation to the BLS group page or Table 1.2.

## Web use
15 web calls: 6 searches and 9 page fetches (the five BLS Handbook pages, the Employment Projections release, the BLS AI exposure categories page, the NCES indicator and the RAND report page). The BLS Healthcare Occupations page (all-jobs median) and the ETS page were not refetched; the median is a shared number from the BRIEF confirmed in earlier reviews.

## Ready to merge
Yes, as a Draft, once the `checks` run succeeds.
