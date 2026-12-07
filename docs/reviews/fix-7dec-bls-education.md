# Review: BLS education and training columns restored, 45-1011 added (stream "Small fixes", part 2)

Reviewed 7 Dec 2026 by the independent reviewer for stream "Small fixes" (did not write the change). PR #832, branch `fix-7dec/bls-education`.

**Verdict: PASS**

## Checks
1. **Existing figures untouched.** Script comparison of data/bls/ep-occupational-projections-2025-35.csv against main: all 830 existing rows keep their change percent, openings and median wage byte for byte; none dropped; one row added (45-1011). The three new columns use BLS's own category names only (8 education values, 3 experience values, 6 training values; no stray spellings).
2. **Spot-check against bls.gov (WebFetch of the BLS table "Occupational projections, 2025-35, and worker characteristics, 2025", two page sections).** Fifteen rows, a random sample plus 45-1011, all three columns each (45 values), every one matches: 29-1213 Dermatologists; 19-3051 Urban and regional planners; 33-3041 Parking enforcement workers; 49-9071 Maintenance and repair workers, general; 13-1121 Meeting, convention, and event planners; 15-1241 Computer network architects (5 years or more); 43-9081 Proofreaders and copy markers; 17-2031 Bioengineers; 29-9099 Healthcare practitioners and technical workers, all other; 47-3011 Helpers, brickmasons and others; 13-2051 Financial and investment analysts; 43-4131 Loan interviewers and clerks; 25-1071 Health specialties teachers, postsecondary (Less than 5 years); 13-1020 Buyers and purchasing agents (aggregate row, Moderate-term); 45-1011 First-line supervisors of farming, fishing, and forestry workers.
3. **45-1011 row.** BLS prints +3.8 percent, 7.2 thousand openings, median $59,320, high school diploma, less than 5 years, no on-the-job training; the CSV matches. Its career page now gets pay and outlook in catalog/career-data.csv.
4. **tools/career-data.mjs.** Fills the existing, previously empty education, experience and training columns using the same SOC, group and aggregate joins as the outlook (996 of 1,016 careers). Script check: the only other change in catalog/career-data.csv is 45-1011's pay and outlook.
5. **Nothing new shown to families.** The site does not render the three columns yet (/compare/ still uses the O*NET job zone for preparation); showing them is a new visible section and is correctly left for Jordan.
6. **Credit and licence.** data/README.md names the BLS table and URL, the transcription dates and why WebFetch was used; public domain. LOG line present.
