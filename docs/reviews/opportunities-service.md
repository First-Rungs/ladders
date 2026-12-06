# Review: opportunities articles, service batch (draft)

Reviewed 6 Dec 2026 by an Independent Review run (did not write the articles). Pull request #724, branch `opportunities/service-1`. Files: `articles/{civics-and-government,emergency-management,family-life,firefighting,occupational-safety,teaching}.md` and their `articles/data/<id>/` folders (pay and growth CSVs, `charts.json`, SVGs).

**Verdict: PASS WITH FIXES** (all six articles)

| Article | Verdict |
|---|---|
| Civics and Government | PASS WITH FIXES |
| Emergency Management | PASS WITH FIXES |
| Family Life and Home Management | PASS |
| Firefighting | PASS WITH FIXES |
| Occupational Safety | PASS |
| Teaching and Tutoring | PASS |

## Checks
1. **Build and tests.** `npm test`, `npm run check` (including check 9, voice) and `node site/build.mjs` run after the fixes; results in the PR's `checks` run.
2. **Charts against data.** `node tools/article-charts.mjs` reproduced all twelve committed SVGs byte for byte. Every CSV row matches its table row and its source. All-jobs bars are unhighlighted. Jobs with only hourly pay ranges (childcare workers) or group-only ranges (child, family and school social workers) leave the range blank in the CSV and say so in the table note.
3. **Sources.** Every BLS Handbook page cited was opened with the web fetch tool on 6 Dec 2026 (pages show May 2025 wages and 2025–35 projections, last modified 27 Aug to 29 Oct 2026). None of them names AI. The AI fact sheet (27 Aug 2026) lists computer and mathematical, arts and media, business and office groups, and legal work as where AI-related changes concentrate. All-jobs median $50,980 (May 2025) is on the Healthcare Occupations page.
4. **Bands.** Each "AI and robots, job by job" band matches `catalog/automation-exposure.csv`. The two "no band" groups are correct: BLS's career and technical education teachers include postsecondary teachers (higher) beside middle and secondary (some); special education teachers include "all other" (higher) beside the rest (some).
5. **Crosswalks.** Every rung named in "The ladder's own crosswalk" matches `ladders/<id>/ladder.yaml`.
6. **Wording.** Plain, formal, short sentences. No "kid"/"kids", no Patrol Family words, no hype. Each article says it is not career advice and ends with the no-advice sentence. No sentence copied from a source; quotes are short and attributed ("is tied to federal funding", "essential", the exposure-page quote). BLS hedges kept as hedges ("may", "many", "some states").

## Numbers checked (BLS Occupational Outlook Handbook)

Median / lowest 10% / top 10%; jobs 2025; change 2025–35; openings a year. All OK against the cited page.

| Job | Figures | Result |
|---|---|---|
| Political scientists | $142,080 / $83,350 / $195,190; 6,100; −2% (−100); 400; master's; 68% federal ("more than half") | OK |
| Economists | $124,720 / $67,360 / $238,060; 18,600; +5% (+900); 1,100 | OK |
| Urban and regional planners | $89,320 / $60,010 / $134,490; 45,800; +4% (+1,800); 3,200; master's; New Jersey licenses | OK |
| Social and community service managers | $80,390 / $53,150 / $132,260; 231,000; +7% (+16,600); 18,500; older adults; experience "essential" | OK |
| Emergency management directors | $93,330 / $54,210 / $166,430; 14,000; +4% (+500); 1,100; bachelor's, 5 years or more; CEM, CBCP | OK |
| Occupational health and safety specialists | $90,150 / $55,000 / $134,950; 143,100; +18% (+26,400); 20,900 with technicians | OK |
| Occupational health and safety technicians | $61,560 / $46,280 / $100,160; 31,200; +19% (+6,100) | OK |
| Growth reasons (safety) | worker health and wellness, robotics, natural hazards such as heat | OK |
| EMTs | $44,470 / $34,130 / $62,500; 181,900; +6% (+10,600) | OK |
| Paramedics | $60,600 / $44,230 / $84,850; 102,200; +6% (+5,800); 18,200 with EMTs | OK |
| Firefighters | $59,280 / $34,910 / $101,040; 355,300; +4% (+13,100); 26,800 | OK |
| Fire inspectors and investigators | $75,920 / $46,530 / $118,750 (detailed job); 17,600, +6% (+1,000), 1,900 (all fire inspectors, noted); fire codes for new and existing buildings | OK |
| Health and safety engineers | $115,160 / $68,420 / $171,250; 22,300; +5% (+1,200); 1,200; new regulations; fire protection engineers licensed in some states | OK |
| Public safety telecommunicators | $53,040 / $37,320 / $79,830; 105,600; +4% (+3,900); 9,000; high school, moderate-term training; "many states and localities" certify | OK |
| Construction and building inspectors | $74,690 / $47,140 / $114,200; 153,900; 0% (0); 14,800 | OK |
| Dietitians and nutritionists | $76,400 / $49,090 / $103,720; 86,300; +8% (+6,700); 5,700 | OK |
| Career and technical education teachers | $65,150 / $47,220 / $103,620; 250,200; 0% (−900); 15,500; states "may" license | OK |
| Health education specialists | $64,070 / $42,990 / $118,200; 70,400; +6% (+3,900); 6,900 | OK |
| Child, family and school social workers | $59,550; 405,100; +4% (+17,800); 69,100 (all social workers, noted); budgets may limit | OK |
| Childcare workers | $34,980; under $11.66 / over $22.12 an hour; 1,010,300; −2% (−19,900); 150,300 | OK |
| Instructional coordinators | $77,440 / $47,980 / $121,670; 248,700; +2% (+4,100); 23,100; master's, 5 years or more | OK |
| High school teachers | $72,040 / $48,780 / $107,600; 1,087,500; 0% (−2,500); 63,500 | OK (also checked in the Reading review) |
| Special education teachers | $67,170 / $49,230 / $105,020; 584,100; 0% (−300); 37,100 | OK |
| Middle school teachers | $64,370 / $48,080 / $102,540; 630,100; 0% (−2,600); 38,800 | OK |
| Elementary school teachers | $63,970 / $47,960 / $104,340 (detailed job); 1,530,500, 0% (−6,100), 99,400 (with kindergarten, noted) | OK |
| School and career counselors and advisors | $64,330 / $45,020 / $104,770; 389,500; +3% (+11,400); 27,800; master's | OK |

## The entry-education discrepancy (firefighters)

The BLS Firefighters page disagrees with itself. Its Quick Facts table gives the typical entry-level education as "Postsecondary nondegree award". Its How to Become One text says firefighters typically need a high school diploma and training in emergency medical services, and its Education section says a high school diploma or equivalent. The EMTs and Paramedics page gives a postsecondary nondegree award, consistently.

- The Emergency Medical Services article on main is correct as written: it reports the Quick Facts value for both EMTs and paramedics and firefighters. Not changed.
- The Firefighting article said BLS "lists a high school diploma or equivalent as the typical entry education". "Lists" points to the Quick Facts table, which says otherwise. Fixed: it now gives both, the summary table's postsecondary nondegree award and the How to Become text's high school diploma plus EMS training, so the two articles agree.

## Fixes made
- `articles/firefighting.md`: entry-education sentence (above). "All five jobs are expected to grow a little faster than all jobs" changed to "at least as fast as": BLS calls 4% (firefighters) "as fast as average".
- `articles/civics-and-government.md`: the AI bullet said the forecasts are explained "not by technology", but the Economists page ties growth to economic and big-data analysis. Now names that and says "not by AI".
- `articles/emergency-management.md`: the IAEM link `https://www.iaem.org/certification/intro` returns 404; replaced with `https://www.iaem.org/get-certified/`, which names the AEM and CEM.

## Notes, not blocking
- The same dead IAEM link is in `ladders/emergency-management/ladder.yaml` (CEM entry and sources). Reviewers may not edit `ladders/`; fix in a ladder patch.
- `articles/data/family-life/pay.csv` gives `soc` 25-2032 (secondary CTE) for the career and technical education teachers group, which also covers middle school and postsecondary CTE teachers. `onet_soc` is correctly blank, so no band is shown.
- Three credential links refuse plain curl (403): CRLA, NCFR and OSHA Outreach. Not opened; they are issuer home pages for named credentials, not number sources.
- The PR also adds lines to `ops/LOG.md` (coordinator's log), outside the brief's file list; harmless.
