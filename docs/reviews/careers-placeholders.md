# Review: Career pages, empty experience section hidden and job outlook filled or explained

Reviewed 6 Dec 2026 by an Independent Review run (did not write the work). Pull request #782, branch `site/careers-placeholders`. A Coordinator decision on the public career pages.

**Verdict: PASS**

## Checks
1. **Experience section.** Built locally (`node site/build.mjs`, 676 career pages): 671 pages have no "4. Build experience before the job" heading and no "Coming. Experience ideas" text; the 5 pilot pages keep the section. The lede mentions building experience only when the section is there. Nothing on the site links to `#experience`, and the section was last in the numbered list, so hiding it leaves no gap in the numbering.
2. **Aggregate joins match the BLS file.** Every aggregate in `EP_AGGREGATE` is a row of `data/bls/ep-occupational-projections-2025-35.csv`, and none of the 13 codes it covers has a row of its own. The 14 filled rows of `catalog/career-data.csv` match the file (percent; openings = thousands x 1,000): 21-1018 18.4% / 50,500; 25-2052 -0.4% / 16,400; 25-9045 -0.3% / 176,200; 51-2028 5.0% / 25,900; 53-1047 3.0% / 54,900. The BLS group titles match the BLS wording.
3. **The group is named on the page**, as #756 did for the 0-ending groups: all 13 built pages with these figures carry "About these figures: Figures are for the BLS group ..., which includes this job." Spot-read: Mental Health Counselor (+18.4%, about 50,500 openings a year), First-Line Supervisors of Transportation Workers, All Other (+3%, about 54,900).
4. **No BLS outlook.** 11-1031 (Legislators) and 55-1011 (Air Crew Officers) are absent from the CSV. Confirmed upstream: the BLS Employment Projections occupation table (data.bls.gov/projections/occupationProj, read by curl) lists 832 codes; it has 11-1011 and 11-1021 but no 11-1031 and no 55- codes. The "inferred" note in the PR is now verified. Both pages say "BLS does not publish a job outlook for this job."
5. **45-1011 keeps "Coming", correctly.** The CSV has no 45-1011 row, so there is nothing to join. The same BLS table does list it (it is the only code in that table missing from the transcribed CSV), so the CSV is short one row, not the join.
6. **Voice and layout.** New text is plain and formal; no "kid"/"kids", no hype. The new lines are ordinary items in the existing facts list, which wraps at 375 px like the #756 group line. `node tools/check.mjs` passes; `tests/careers.test.mjs` (5 tests) passes; the CI `checks` run on the head commit is green.

## Fixes made
None.

## Findings
1. **Follow-up (not blocking):** add the missing 45-1011 row to `data/bls/ep-occupational-projections-2025-35.csv` from the BLS table (it shows 3.8% change and about 7,200 openings a year), then rerun `tools/career-data.mjs`; that page's outlook then fills and its "Coming" goes.
2. **Follow-up (not blocking):** pay tiles still say "Coming" on these pages, including Legislators, which BLS OEWS does publish. Out of scope here.
