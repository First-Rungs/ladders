# Review: What reaching Cosmetology and Barbering 100 opens up (article, draft)

Reviewed 6 Dec 2026 by the Independent Review thread (did not write the article). Pull request #742, branch `articles/cosmetology`. Files: `articles/cosmetology.md`, `articles/data/cosmetology/*` (`pay.csv`, `growth.csv`, `charts.json`, `pay.svg`, `growth.svg`).

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and checks.** `npm run check` and `node site/build.mjs` pass after the fixes. The fixes touch only article text, so the full `npm test` was not rerun.
2. **Charts against data.** `node tools/article-charts.mjs` reproduced both committed SVGs byte for byte. Every bar label and value matches its CSV row and the article table: pay $45,330, $35,880, $35,760 and $50,980 (all jobs, gray); growth +9%, +9%, +8%, +7%, +3.5% (all jobs, gray) and +3%. Barbers and hairdressers are left out of the pay chart because BLS gives their pay by the hour only, as the caption says. The alt text counts are right (three jobs plus all jobs; five job groups plus all jobs). The `growth.csv` columns not drawn (jobs, numeric change, openings) also match the Handbook.
3. **Sources.** Each figure below was checked on the cited page on 6 Dec 2026 (the web tool served copies retrieved 5 Dec 2026, and 29 Nov 2026 for the Texas page). The BLS pages show May 2025 wages and 2025–35 projections, as the article says.
4. **Crosswalk and exposure bands.** All six crosswalk rungs match `ladders/cosmetology/ladder.yaml`: Registered Apprenticeship admission 50; SkillsUSA state contest 60; NOCTI Cosmetology job ready assessment 60; NIC theory and practical exams 70; state cosmetology or barber license 70; WorldSkills UK Hairdressing national finalist 80. The bullet says these are proposals until issuers or maintainers confirm them. Bands match `catalog/automation-exposure.csv`: 39-5011, 39-5012, 39-5092 and 39-5094 are lower overall; 39-5093 Shampooers is higher, driven by robots. `pay.csv` carries `soc` and `onet_soc` (39-5010 maps to 39-5011.00 and 39-5012.00, both lower, so one band shows correctly). The `<!-- automation-exposure -->` marker sits on its own line after the exposure bullets.
5. **Wording.** Formal and plain. "Kid" and "kids" do not appear; the article says "young person". No exclamation marks, hype or Patrol Family words. It gives no career advice and says so at the top and the end. BLS hedges stay hedges ("in some states", "may be required", "some states", "generally"). No sentence is copied from a source; the two quotes from the BLS exposure page are the shared, already checked quotes.

## Numbers checked

BLS Occupational Outlook Handbook (May 2025 wages, 2025–35 projections):

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| Barbers, hairstylists and cosmetologists: median | $35,880 a year, tips included | $35,880 per year ($17.25 an hour); tips included | OK |
| Group pay range | blank | none given for the group | OK |
| Hairdressers: median / 10th / 90th | $17.21 / $13.00 / $34.23 an hour | same, hourly only | OK |
| Barbers: median / 10th / 90th | $18.37 / $13.75 / $36.76 an hour | same, hourly only | OK |
| Group: jobs, change, openings | 670,800; +7% (+48,400); about 80,300 | same | OK |
| Hairdressers: jobs, change | 595,000; +8% (+45,900) | same | OK |
| Barbers: jobs, change | 75,800; +3% (+2,500) | same | OK |
| Openings mostly replacement | yes | "Many ... result from the need to replace workers" | OK |
| Self-employed | barbers 80%; hairdressers 48% | same | OK |
| Entry education | postsecondary nondegree award | same | OK |
| License: all states; state-approved program; written test and in some cases practical or oral | yes | same | OK |
| Minimum age, high school diploma "generally"; classroom and hands-on; some states require health and safety training | yes | same | OK |
| Continuing education "may be required"; some states give reciprocity | yes | same | OK |
| Growth drivers: basic hair care; coloring, straightening and other advanced treatments; competition from nail and skin care; demand for personal appearance services | yes | same | OK; wording fixed |
| Tools listed | combs, brushes, clippers, scissors, straight razors, blow dryers, curling and flat irons | same | OK |
| No mention of AI, automation or robots; page modified | yes; 27 Aug 2026 | same | OK |
| All-jobs median | $50,980 | page shows $24.51 an hour (Total, all occupations, May 2025); $50,980 is the shared checked figure | OK; wording fixed |
| Skincare specialists: median / 10th / 90th | $45,330 / $14.22 / $39.45 an hour | $45,330 a year ($21.79 an hour); range hourly only | OK |
| Skincare: jobs, change, openings; self-employed | 104,200; +9% (+9,100); about 14,200; 29% | same | OK |
| Skincare: esthetician or cosmetology program and state exam; no AI mention; page modified | yes; 29 Oct 2026 | same | OK |
| Manicurists and pedicurists: median / 10th / 90th | $35,760 / $13.90 / $24.10 an hour | $35,760 a year ($17.19 an hour); range hourly only | OK |
| Manicurists: jobs, change, openings; self-employed | 201,800; +9% (+18,600); about 21,900; 23% | same | OK |
| Manicurists: "usually" a cosmetology or nail technician program; no AI mention; page modified | yes; 27 Aug 2026 | requirements "vary but usually include" the program and exam; same | OK |

Other sources:

| Item | Article | Source | Result |
|---|---|---|---|
| All-jobs growth; release date | +3.5%; 27 Aug 2026 | shared number (BRIEF) | OK |
| Exposure page: four levels; quotes; date | as shared | shared number (BRIEF) | OK |
| Texas Cosmetology Operator: 1,000 hours at a licensed school; minimum age 17; written exam after 900 hours; practical after all hours | yes | same (practical also after passing the written exam) | OK |
| Rung 100 summary | master stylist or barber; corrective and creative work; teaches the science; trains professionals | `ladders/cosmetology/rungs/100.md` | OK |

## Fixes made
- `articles/cosmetology.md`:
  - "The ladder keeps the stylist in charge" said "Apps can preview a cut or a color", an uncited claim, and described upper rungs in words the ladder does not use. It now states what rung 100 describes, from `rungs/100.md`.
  - The exposure bullet called Shampooers "the entry role the ladder names at rung 50". The ladder's `workforce_entry` names "salon assistant" and "shampoo assistant" and cites O*NET Shampooers as the basis. It now says Shampooers is the O*NET job behind the shampoo assistant role.
  - The growth paragraph said BLS "expects overall demand for personal appearance services to keep the group growing" after "competition from nail and skin care providers". BLS names the competitors as manicurists, pedicurists and skincare specialists, for hairdressers. The sentence now says so, and keeps the demand point in plain words.
  - The big-picture Pay bullet cited "same Handbook page" for $50,980; that page shows the all-jobs median by the hour ($24.51). The bullet now says so.

## Follow-ups (not blocking)
1. The data links in the captions point to `github.com/.../blob/main/...` and will 404 until the PR merges (as with other articles).
2. `charts.json` `note` fields are still not drawn in the SVGs (open since the Leadership review).
3. The Texas page carries no last-updated date; the Sources list gives the accessed date only, which is correct.

## Web use
5 page fetches (BLS Handbook: barbers, hairstylists and cosmetologists, twice; skincare specialists; manicurists and pedicurists; TDLR Cosmetology Operator). No searches. Shared numbers reused from the BRIEF.

## Ready to merge
Yes, as a Draft, once the `checks` run succeeds.
