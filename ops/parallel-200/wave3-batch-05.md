# Wave three, batch 05: field ladders from the coverage list

Owner: parallel drafting thread 05. Only this thread edits this file. Rows are taken from `catalog/coverage/new-ladders.csv` at positions 5, 15, 25, 35, 45, 55, 65 and 75 (batch N takes data rows N, N+10, N+20 and so on). Each pull request adds the ladder's row to `catalog/catalog.csv` first, then follows the Ladder Factory loop in `ops/parallel-200/README.md` with the wave-two notes in `WAVE-2.md`: Draft only, an independent review, Safety Gates held for Jordan. Every field ladder carries the "Who masters this field" block (`docs/WHO-MASTERS.md`) and its first job (`workforce_entry`, `docs/FIRST-JOB.md`).

Thread 05's wave-one and wave-two lists (art, crafts, collecting, comics, fashion and beauty) are finished apart from Nail Art (PR #705, landed by the review-and-merge job). The coverage rows below are not art fields; batch 05 takes them by row position, as every wave-three batch does.

Status marks: `[ ]` not started · `[~]` claimed (PR open) · `[x]` merged · `[!]` held (review failed twice, or PR left unmerged; reason on the line). Add the PR link and review verdict to the line when you tick it.

## Ladders

1. [!] `physician-assistant` Physician Assistant (field, authored; Health & care; coverage row 5; licensed master's-entry profession that Medicine's scope leaves out; Safety Gates reuse the Medicine rungs 40 to 100 gates) · needs review: [PR #722](https://github.com/First-Rungs/ladders/pull/722) (drafted 6 Dec; `checks` green; no Agent tool in this run, so no Independent Review yet)
2. [!] `education-administration` Education Administration (field, authored; Education, moved from the coverage row's Leadership & service; coverage row 15; school, district and college leadership; Safety Gates at 50 for student records and work with students, see Held for Jordan) · needs review: [PR #729](https://github.com/First-Rungs/ladders/pull/729) (drafted 6 Dec; `checks` green; no Independent Review yet)
3. [!] `petroleum-engineering` Petroleum Engineering (field, authored; Technology; coverage row 25; drilling, reservoir and production engineering, plus carbon storage and geothermal; Safety Gates reuse Chemistry 25 and Mining, Quarrying, Oil and Gas Operations 45 and 50) · needs review: [PR #735](https://github.com/First-Rungs/ladders/pull/735) (drafted 6 Dec; no Independent Review yet)
4. [x] `funeral-service` Funeral Service (field, authored; Health & care; coverage row 35; mortuary science and funeral direction; **likely Safety Gate:** embalming chemicals, care of the deceased, families in grief) · PR https://github.com/First-Rungs/ladders/pull/811 (drafted 7 Dec 2026 by stream wave-left) · review: PASS WITH FIXES
5. [x] `general-construction` General Construction and Site Work (field, authored; Trades & making; coverage row 45; **likely Safety Gate:** power tools, heights, trenches, site work) · PR https://github.com/First-Rungs/ladders/pull/815 (drafted 7 Dec 2026 by stream wave-left) · review: PASS WITH FIXES
6. [x] `plastics-and-rubber-processing` Plastics and Rubber Processing (field, authored; Trades & making; coverage row 55; **likely Safety Gate:** hot moulding machines, fumes) · PR https://github.com/First-Rungs/ladders/pull/817 (drafted 7 Dec 2026 by stream wave-left) · review: PASS WITH FIXES
7. [x] `glass-and-ceramics-production` Glass and Ceramics Production (field, authored; Trades & making; coverage row 65; **likely Safety Gate:** kilns, furnaces, hot glass, silica dust) · PR https://github.com/First-Rungs/ladders/pull/820 (drafted 7 Dec 2026 by stream wave-left) · review: PASS WITH FIXES
8. [x] `communication-studies` Communication and Media Studies (field, authored; Language & communication; coverage row 75; **likely Safety Gate:** none expected) · PR https://github.com/First-Rungs/ladders/pull/822 (drafted 7 Dec 2026 by stream wave-left) · review: PASS

## Held for Jordan

Ruled by Jordan 6 Dec 2026, 8:46 AM: every gate below that was held after the earlier approvals is approved as written (option (a)), and has moved out of this section. Record: `ops/ratified/held-safety-gates-2026-12-06.csv`. Items: Education Administration, Physician Assistant.

- **Glass and Ceramics Production (PR #820): four new Safety Gates, rungs 30, 40, 50 and 60 (`glass-and-ceramics-production-30-hands-1` to `-60-hands-1`); rung 20 reuses the approved Ceramics gates.** Question, options and recommendation (a) in ops/FOR-JORDAN.md. Merged as Draft with the gate text in place; Independent Review agrees with (a).
- **Plastics and Rubber Processing (PR #817): four new Safety Gates, rungs 20, 30, 50 and 60 (`plastics-and-rubber-processing-20-hands-1`, `-30-hands-1`, `-50-hands-1`, `-60-hands-1`).** Question, options and recommendation (a) in ops/FOR-JORDAN.md. Merged as Draft with the gate text in place; Independent Review agrees with (a).
- **General Construction and Site Work (PR #815): six new Safety Gates, rungs 10 to 60 (`general-construction-10-hands-1` to `-60-hands-1`).** Question, options and recommendation (a) in ops/FOR-JORDAN.md. Merged as Draft with the gate text in place; Independent Review agrees with (a).
- **Funeral Service (PR #811): three new Safety Gates, rungs 40, 50 and 60 (`funeral-service-40-hands-1`, `-50-hands-1`, `-60-hands-1`).** Question, options and recommendation (a) in ops/FOR-JORDAN.md. Merged as Draft with the gate text in place; Independent Review agrees with (a).

## Follow-ups

- All three: brand/ICON-MAP.csv rows `physician-assistant,physician-assistant` (a clinician's coat with a green stethoscope), `education-administration,education-administration` (a schoolhouse with a green pennant) and `petroleum-engineering,petroleum-engineering` (a pumpjack with a green drop).
- physician-assistant: `feeds` back-links on ladders/medicine, ladders/nursing and ladders/allied-health-technology; Medicine's scope already names the PA as outside it and could link here. institutions.csv rows if missing: NCCPA, ARC-PA, AAPA, PAEA (PACKRAT, End of Rotation, CASPA), NREMT.
- education-administration: `feeds` back-links on ladders/teaching, ladders/leadership and ladders/running-a-meeting. The coverage row listed Leadership & service; the draft files it under Education (beside Teaching and Tutoring); the Coordinator may move it. institutions.csv rows if missing: NPBEA (PSEL, NELP), ETS (SLLA), CAEP, NASSP (NASC), ACPA.
- petroleum-engineering: `feeds` back-links on ladders/earth-science-and-geology, ladders/mining-and-extraction and ladders/chemistry; Mining, Quarrying, Oil and Gas Operations already names a petroleum engineering master's at its 100 and could link here. institutions.csv rows if missing: SPE (PetroBowl, Energy4me), ABET, NCEES, IADC, Open Porous Media.

## Log

- 6 Dec 2026: file created from rows 5, 15, 25, 35, 45, 55, 65 and 75 of `catalog/coverage/new-ladders.csv` (resumed job 5).
- 6 Dec 2026: lines 1 to 3 drafted and opened as PRs #722, #729 and #735. This run had no Agent tool, so none has had its Independent Review; each is marked `[!] needs review` for the next run that can start a reviewer (ops/THREADS.md). Next: line 4, funeral-service.
