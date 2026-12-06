# Review: Career data for every career (BLS outlook 2025-35 and median pay)

Reviewed 6 Dec 2026 by an Independent Review run (did not write the work). Pull request #720, branch `careers/full-data-pass`.

**Verdict: PASS**

## Checks
1. **Join is by SOC code.** `tools/career-data.mjs` reads `data/bls/ep-occupational-projections-2025-35.csv` (landed in #707, itself checked row by row against bls.gov) and keys outlook and pay by the first seven characters of the O*NET-SOC code (13-2011.00 takes 13-2011). Where Employment Projections publishes only a group whose code ends in 0, the career takes that group (29-2011 and 29-2012 take 29-2010). Rebuilding every row of `catalog/career-data.csv` from the source file by script: all 981 careers with an outlook and all 975 with pay match the file exactly (percent, openings = thousands x 1,000, median). 961 and 955 of these are direct matches; 20 careers in seven EP groups (13-1020, 13-2020, 29-2010, 31-1120, 39-7010, 47-4090, 51-2090) carry their group's figures, as BLS itself does in the Occupational Outlook Handbook.
2. **Against bls.gov.** 30 random careers (seeded sample) plus the five pilots were compared with the BLS table read by WebFetch: Electrician 47-2111 (9.2%, 72.7k openings, $63,190), Registered Nurse 29-1141 (5.6%, 180.8k, $97,550), Software Developer 15-1252 (10.2%, 95.3k, $135,980), Accountant 13-2011 (5.0%, 115.3k, $83,680), Graphic Designer 27-1024 (-1.7%, 16.0k, $62,960), and 11-3031, 11-9041, 13-1199, 17-2071, 17-3026.01, 19-4012, 25-1051, 25-1053, 25-1062, 25-1067, 25-1111, 27-1025, 27-2012.05, 29-1161, 29-1229, 29-1229.03, 29-1292, 29-2033, 29-2057, 31-9093, 41-4011, 41-9091, 49-1011, 49-3022, 49-3052, 51-2092 (via 51-2090), 51-4035, 51-4071, 51-6091, 51-7099. **All match.**
3. **Nothing guessed.** `wage_p10`, `wage_p90`, `wage_hourly` and `wage_topcoded` are blank for every career (the web table has medians only; the tenths wait for the OEWS workbook). The 35 careers EP does not publish (military 55-xxxx, legislators, and codes EP folds into a newer code such as 21-1011 into 21-1018) have blank outlook and pay rather than a borrowed figure.
4. **Build.** `npm test`, `node tools/check.mjs` and `node site/build.mjs` pass.

## Fixes made
None in this PR. Merging this data puts median pay and outlook on the questionnaire's field-report pages, whose source line claims a "lowest tenth to highest tenth" range that is not shown. #732 already edits that line (release years); the range wording is corrected there, so the two PRs do not conflict.

## Findings
1. **Follow-up (not blocking):** several of these careers could take an outlook through the BLS EP-to-O*NET crosswalk once `ep-onet-crosswalk.xlsx` is added (21-1011 and 21-1014 to 21-1018; 25-9042/43/49 to 25-9045 and so on). Until then they show nothing, which is correct.
2. Group-figure careers carry no flag in the CSV. If a career page ever shows the figure, it should name the group ("Clinical laboratory technologists and technicians").
