# Review: What reaching Law Enforcement 100 opens up (article, draft)

Reviewed 15 Dec 2026 by the Independent Review thread (did not write the article). Branch `articles/law-enforcement`, PR #960. Files: `articles/law-enforcement.md`, `articles/data/law-enforcement/*` (`pay.csv`, `growth.csv`, `jobs.csv`, `charts.json`, `pay.svg`, `growth.svg`, `jobs.svg`).

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and checks.** `node tools/check.mjs` passes before and after the fixes ("All checks passed"). The full `npm test` was not rerun (CI runs it).
2. **Charts against data.** `node tools/article-charts.mjs` reproduces all three law-enforcement SVGs byte for byte (`git status` shows no change under `articles/data/law-enforcement/`). Every CSV row matches the table and text: pay $106,040, $93,790, $90,230, $76,210, $74,060, $50,980 (all jobs, gray); growth +3.5%, +3.3%, +3.2%, +0.2%, −5.7%, +3.5% (all jobs, gray); jobs 693,200, 160,200, 120,500, 6,200, 4,400. The undrawn columns in `growth.csv` (`jobs_2025`, `jobs_2035`, `change_2025_35`) match Table 1.2, including the all-occupations row (170,280.8 to 176,198.5 thousand, +5,917.6). No CSV changed.
3. **Sources.** Each figure below was checked on the cited page (the web tool served copies retrieved 14 to 15 Dec 2026).
4. **Exposure bands.** In `catalog/automation-exposure.csv` (`overall_band`): 33-3051.00, 33-3021.00 and 33-1012.00 are all "some", as the bullet says. The other two jobs in the table, 33-3031.00 (fish and game wardens) and 33-3052.00 (transit and railroad police), are also "some" but were left out of the bullet (fixed: added). The `<!-- automation-exposure -->` marker sits on its own line after the exposure bullets.
5. **Rungs and crosswalk.** Checked against `ladders/law-enforcement/ladder.yaml` and `rungs/*.md`. `workforce_entry` is rung 60 (police recruit, deputy sheriff trainee); certified officer working alone at 70 (`rungs/070.md`). Exploring at 35 and 40 matches the scope and the rung sources. Crosswalk: Crime Prevention merit badge 25, first aid and CPR/AED 35, basic peace officer certification 70, CIT 80, POST instructor or FBI Law Enforcement Instructor School 90, all "proposal until confirmed" as the yaml says. AI rungs: 60 hands (check an AI-drafted report against memory and footage before signing), 90 hands-1 (reviewing reports and camera footage as sergeant or lead detective), 100 head-2 (technology policy for AI report drafting, face recognition, licence plate readers, with community input, audits and human review). The rung 100 summary matches the scope's master-level line and `rungs/100.md`.
6. **Wording.** Formal and plain. "Kid" and "kids" do not appear; "young person" at the close. "Patrol" appears only inside quotation marks as the BLS occupation title, which check 9 and VOICE.md allow. No career advice; the article says so at the top and the end. No exclamation marks or hype.
7. **Originality.** Two table descriptions followed BLS sentences closely (detectives: "gather facts and collect evidence"; fish and game wardens: "enforce fishing, hunting, and boating laws"), and the transit cell was near BLS's "protect property and passengers"; all three reworded. No other sentence is copied from BLS, BJS, NIJ or the papers; numbers are restated, not quoted.
8. **Structure.** Same sections as `articles/soil-science.md`, with "Where the first paid work is" carrying its own chart and caption.

## Numbers checked

BLS Occupational Outlook Handbook, Police and Detectives (modified 27 Aug 2026):

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| Police and detectives: jobs 2025; change; numeric; openings | 824,200; 3%; 24,200; about 60,100 | same | OK |
| Median; lowest 10%; top 10%; all workers | $77,310; $48,160; $121,600; $50,980 | same | OK |
| Median by job | $93,790; $90,230; $76,210; $74,060 | same | OK |
| Industries | government 96%; educational services 3% | same | OK |
| Education; wardens; federal | high school diploma to college degree; wardens typically bachelor's; federal agencies may require a bachelor's for detectives | same | OK |
| Age; cadets | usually at least 21; cadets usually at least 18 with a driver's license | same | OK |
| Academy; detectives start as officers | graduate from the agency's academy; detectives typically begin as police officers | same | OK |
| AI or automation named | not mentioned | not mentioned | OK |

BLS Employment Projections, Table 1.2 (27 Aug 2026):

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| First-line supervisors (33-1012) | 160,200; +3.3%; 10,600; $106,040; less than 5 years experience | 160.2; 165.4; 3.3; 10.6; 106,040; "Less than 5 years" | OK |
| Detectives (33-3021) | 120,500; +0.2%; 7,800; $93,790 | 120.5; 120.7; 0.2; 7.8; 93,790 | OK |
| Fish and game wardens (33-3031) | 6,200; −5.7% (−400); 500 | 6.2; 5.8; −5.7; 0.5 | OK |
| Police and sheriff's patrol officers (33-3051) | 693,200; +3.5% (24,200); 51,500; $76,210 | 693.2; 717.3; 3.5; 51.5 | OK |
| Transit and railroad police (33-3052) | 4,400; +3.2%; 300; $90,230 | 4.4; 4.5; 3.2; 0.3 | OK |
| All occupations | 170.3 million; +3.5%; $50,980 | 170,280.8; 3.5; 50,980 | OK |

Other sources:

| Item | Article | Source | Result |
|---|---|---|---|
| BJS academies 2022 (Buehler, NCJ 309348, Nov 2024) | 806 hours; more than 14% did not finish; 8% involuntary; 5% withdrew | same | OK |
| NIJ, What Works in De-Escalation Training (Tich, 18 Aug 2023) | Louisville randomized trial of ICAT; force and civilian injuries each down more than 25%; officer injuries down 36% | same | OK |
| NIJ: supervisors | "effect weakened over time where supervisors did not reinforce the training" | training decay over time; supervisors were not reinforcing the de-escalation approach (two findings, causal link not stated) | Fixed (two findings stated separately) |
| Adams et al. 2024 | pre-registered RCT; 85 officers; 755 reports; New Hampshire; no significant change in writing time; year-long analysis of 6,084 reports | same (Manchester, NH) | OK |
| Boehme et al. 2025 | supervisors saw better quality and completeness; officers "who had used the tool and those who had not" rated usefulness the same | treated and control officers (by assignment, not use) did not differ (p = 0.506) | Fixed ("assigned to the tool" vs "comparison group") |
| BLS exposure page | four levels; "Super Intelligence"; exposure does not imply job loss; updated 30 Nov 2026 | same | OK |
| "BLS now builds the expected effects of AI into its ten-year forecasts" | uncited | news release (27 Aug 2026): BLS applies research-based adjustments conservatively and presents technological progress in line with historical patterns; the exposure page says it does not measure SI impacts on employment | Fixed (reworded and cited; release added to Sources) |

## Fixes made
- `articles/law-enforcement.md`:
  - Openings bullet: stray "(Handbook and Table 1.2 linked above)." replaced by linked citations in the usual form.
  - Table: detectives, transit and railroad police, and fish and game wardens descriptions reworded away from BLS wording.
  - NIJ bullet: the supervisor finding no longer implies a causal "where" the source does not state.
  - Boehme bullet: the comparison is by trial assignment, not by use of the tool.
  - AI section opening: the unsupported claim that BLS builds AI effects into its forecasts replaced by what the news release says, with a citation; the release added to Sources (archive URL).
  - Exposure bullet: fish and game wardens and transit and railroad police added ("some", as in the catalog), so all five table jobs are covered.

## Follow-ups (not blocking)
1. `articles/soil-science.md` (line 72) carries the same "BLS now builds the expected effects of AI into its ten-year forecasts" sentence; the Articles thread should apply the same correction there and in any other article that reuses it.
2. On the first run here, `node tools/article-charts.mjs` rewrote three SVGs of other articles (`wind-and-brass/growth.svg`, `writing/pay.svg`, `writing/growth.svg`); a second run did not. Those files were restored and not committed. Worth checking the script for output that is not deterministic.
3. The data links in the captions point to `github.com/.../blob/main/...` and will 404 until the branch merges (as with other articles).
4. `charts.json` `note` fields are still not drawn in the SVGs (open since the Leadership review).

## Web use
10 page fetches (BLS Handbook, Table 1.2 twice, BJS, NIJ, both Springer papers, the BLS exposure page, the BLS news release archive copy; one fetch of `bls.gov/news.release/ecopro.nr0.htm` was refused for provenance) and 1 search.

## Ready to merge
Yes, as a Draft, once the `checks` run succeeds.
