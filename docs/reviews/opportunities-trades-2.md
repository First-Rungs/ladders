# Review: opportunities articles, batch trades-2

Reviewed 6 Dec 2026 by the Independent Review thread (did not write the articles). Branch `opportunities/trades-2`: the drafter's commit `c86accf9` plus the coordinator's uncommitted additions (an `onet_soc` column in each `pay.csv` and an "AI and robots, job by job" bullet before each `<!-- automation-exposure -->` marker). Articles: `articles/electrical-trade.md`, `articles/plumbing.md`, `articles/tailoring-and-sewing.md`, `articles/welding.md`, and their `articles/data/<id>/` folders (2 CSVs, `charts.json`, 2 SVGs each).

| Article | Verdict |
|---|---|
| Electrical Trade | **PASS WITH FIXES** |
| Plumbing and Pipefitting | **PASS WITH FIXES** |
| Tailoring and Sewing | **PASS WITH FIXES** |
| Welding | **PASS WITH FIXES** |

## Checks
1. **Build and tests.** `node tools/article-charts.mjs`, `npm run check`, `node site/build.mjs` and `npm test` pass after the fixes. `git status` shows no SVG changes after regenerating, so the committed SVGs match the CSVs.
2. **Charts against data.** Every bar label and value in the eight SVGs matches its CSV row and the article tables. All-jobs and all-production bars are the unhighlighted rows. Tailors and sewing machine operators are left out of the growth chart because O*NET gives only a range; the caption says so.
3. **Sources.** Each figure below was checked on the cited page on 6 Dec 2026. The BLS Handbook pages show May 2025 wages and 2025–35 projections.
4. **AI and robots bands.** Each band in the four bullets matches the `overall_band` of the `catalog/automation-exposure.csv` row for the job's `onet_soc`. Every job in each article's table appears in its bullet. Each `onet_soc` list was checked against the SOC codes of the BLS group: the Line Installers page gives figures only for electrical power-line installers (49-9051); the Ironworkers page splits structural iron and steel workers (47-2221) from rebar workers, and the row is the structural detail; the Welders page covers 51-4121 only; the Plumbers page covers 47-2152, whose O*NET detail 47-2152.04 (Solar Thermal Installers) is also "some"; the Inspectors page covers 47-4011, whose detail 47-4011.01 (Energy Auditors) is also "some". No broad group carries mixed bands, so no job needed to be split by band.
5. **Wording.** No "kid" or "kids", no hype words, no exclamation marks. No career advice; each article says so twice. No sentence is copied from a source; quotes are short and attributed.
6. **Crosswalk and rung 100.** Each rung 100 summary matches `rungs/100.md`. Every credential named in the crosswalk bullets sits at the rung `ladder.yaml` gives it. Two credentials in `ladder.yaml` were missing from the bullets and were added (see fixes).

## Numbers checked

BLS Occupational Outlook Handbook (May 2025 wages, 2025–35 projections):

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| Electricians: median / 10th / 90th | $63,190 / $42,640 / $108,510 | same | OK |
| Electricians: jobs, change, openings; self-employed | 821,000; +9% (+75,900), much faster than average; about 72,700; 7% | same | OK |
| Electricians: industry medians | $79,820 government; $74,550 manufacturing; $61,570 electrical contractors | same | OK |
| Construction trades median; all-jobs median | $58,150; $50,980 | same (Electricians, Plumbers pages) | OK |
| Electricians: entry, training, apprenticeship | HS diploma; none; apprenticeship 4 or 5 years, about 2,000 hours a year | same | OK |
| Electricians: AI and data centers as growth drivers; solar and wind | yes | "Super Intelligence or SI (also known as artificial intelligence or AI)"; data centers | OK |
| Electricians: licensing; continuing education | most states; NEC | "Most states require…"; continuing education "may be required" | Fixed ("some states require" was not on the page) |
| Electrical power-line installers: median / 10th / 90th | $95,320 / $51,470 / $128,690 | same | OK |
| Power-line: jobs, change, openings | 131,900; +10% (+13,600); about 10,900 | same | OK |
| Power-line: growth reasons | grid upgrade; data centers | rising electricity demand from AI and data centers, "related electrical grid needs" | Reworded to match |
| Power-line: training; apprenticeship; college | HS diploma, long-term OJT; up to 3 years; 1-year certificate or 2-year associate's | same | OK |
| Construction and building inspectors: median / 10th / 90th | $74,690 / $47,140 / $114,200 | same | OK |
| Inspectors: jobs, change, openings | 153,900; 0% (0), little or no change; about 14,800 | same | OK |
| Inspectors: entry; experience; remote inspections | HS diploma; 5 years or more; reduce need in state and local government | same | OK |
| Inspectors: licensing | "many states and localities require some type of…" | "Most states and localities require…" | Fixed (hedge was weaker than the source) |
| Construction managers: median / 10th / 90th | $114,990 / $69,690 / $189,440 | same | OK |
| Construction managers: jobs, change, openings, self-employed | 609,100; +9% (+55,200); about 49,700; 38% | same | OK |
| Construction managers: bachelor's; trade route; software; productivity | yes | same | OK |
| Plumbers: median / 10th / 90th | $63,800 / $44,150 / $108,420 | same | OK |
| Plumbers: jobs, change, openings, self-employed | 510,600; +7% (+34,500), much faster than average; about 42,000; 8% | same | OK |
| Plumbers: industry medians | $71,660 government; $63,010 PHVAC contractors | same | OK |
| Plumbers: growth reasons; sprinklerfitters; BIM | new construction, repair; all states' fire codes; BIM | same | OK |
| Plumbers: apprenticeship; sponsors; licensing | 4 or 5 years, 2,000 hours; unions, trade associations, businesses; most states, 2 to 5 years, master for contractor in some states, gas lines | same | OK |
| Water and wastewater operators: median / 10th / 90th | $60,020 / $39,110 / $91,060 | same | OK |
| Water operators: jobs, change, openings | 131,000; −6% (−7,500); about 10,000 | same | OK |
| Water operators: automation; training; license | automated systems, complex controls; HS, long-term OJT; license usually required | same | OK |
| Fashion designers: median / 10th / 90th | $80,960 / $39,490 / $146,870 | same | OK |
| Fashion designers: jobs, change, openings, self-employed | 32,700; 0%; about 2,500; 36% | same | OK |
| Fashion designers: industry medians | $105,350; $79,040; $43,020 | same | OK |
| Fashion designers: growth reasons; CAD; bachelor's; portfolio; 360+ schools | yes | same | OK |
| Welders: median / 10th / 90th | $53,750 / $39,240 / $77,530 | same | OK |
| Welders: jobs, change, openings | 437,700; +2% (+10,300), slower than average; about 40,300 | same | OK |
| Welders: industry medians | $59,440 specialty trade contractors; $51,210 manufacturing | same | OK |
| Welders: growth reasons; automation; training; licensing | rebuild bridges, highways, buildings; manufacturing plants; automation may limit demand; several months OJT; some states and localities | same | OK; "aging" dropped, growth bullet now names manufacturing too |
| Boilermakers: median / 10th / 90th | $76,410 / $50,490 / $110,370 | same | OK |
| Boilermakers: jobs, change, openings | 10,200; −2% (−200); about 700 | same | OK |
| Boilermakers: coal; automation; robotic welders; 4-year apprenticeship; welding priority | yes | "Renewable photovoltaic and wind generation systems do not have boilers" | Fixed ("solar" → "solar photovoltaic") |
| Structural iron and steel workers: median / 10th / 90th | $62,780 / $44,580 / $108,260 | same | OK |
| Structural ironworkers: jobs, change; openings | 68,300; +3% (+2,100); about 6,800 for all ironworkers | same; openings only for all ironworkers | OK |
| Ironworkers: apprenticeship; certifications; growth reasons | 3 or 4 years, 144 hours + 2,000 hours a year; welding, rigging, crane signaling | same | OK |

Other sources:

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| O*NET 51-6052.00: median; employment; growth; openings | $41,640 (2025); 33,200; "Decline (-1% or lower)"; 3,700 | same; label "Projected job openings (2025-2035)" | Numbers OK; openings label fixed (below) |
| O*NET 51-6052.00: Job Zone; education shares | 1–2; 58% / 17% / 16% | same | OK |
| O*NET 51-6031.00: median; employment; growth; openings | $36,670; 117,200; decline; 9,800 | same | Numbers OK; label fixed |
| O*NET site update date | 6 October 2026 | same | OK |
| Table 1.2: all-jobs median; openings column | $50,980; openings are a "2025–35 annual average" | same | OK |
| News release: date; all-jobs growth; production −0.4% and automation | 27 Aug 2026; 3.5%; yes | same | OK |
| AI exposure categories page | four levels; quote; 30 Nov 2026 | shared number, checked in the Leadership and Reading reviews | Not refetched |
| Bands (16 jobs) | per bullet | `catalog/automation-exposure.csv` `overall_band` | OK |

## Fixes made
- `articles/tailoring-and-sewing.md`: **openings label.** The table column "Openings" with "3,700 (2025–2035)" and "9,800 (2025–2035)", and the big-picture line "O*NET lists 3,700 projected job openings … for 2025–2035", read as ten-year totals. O*NET's label is "Projected job openings (2025-2035)" with no per-year note, but it reports the BLS projections, whose openings are an annual average (Table 1.2 column "Occupational openings, 2025–35 annual average"); 3,700 a decade would also be about 1% of 33,200 jobs a year, far below the 10% all-jobs rate. The column is now "Openings a year", the cells read "3,700¹" and "9,800¹", and the footnote and big-picture line quote O*NET's label and say the figures are yearly averages, citing Table 1.2.
- `articles/tailoring-and-sewing.md`: added the Trained Sewing Instructor (rung 80, teaching only) to the crosswalk bullet.
- `articles/electrical-trade.md` and `articles/plumbing.md`: inspectors' licensing now says "most states and localities", as BLS does (was "many").
- `articles/electrical-trade.md`: continuing education now follows BLS ("may have to take"), not "some states require"; power-line growth reasons reworded to the page's wording (AI and data centers raising electricity demand, "related needs of the electrical grid"); added the optional NABCEP PV Associate (rung 80) to the crosswalk bullet.
- `articles/welding.md`: "solar and wind systems do not use boilers" → "solar photovoltaic and wind systems do not have boilers" (BLS's words; solar thermal plants do use boilers); dropped "aging", which was not on the page; the AI section's growth bullet now names manufacturing as well as infrastructure.

## Follow-ups (not blocking)
1. The Table 1.2 rows for 51-6052 and 51-6031 could not be read: the fetch tool cuts the table off before code 51. A later pass could confirm O*NET's 3,700 and 9,800 against those rows, and give the numeric projected change instead of O*NET's range.
2. The data and "how the bands are made" links point to `github.com/.../blob/main/...` and 404 until the branch merges.
3. OOH links mix `/ooh/` and `/OOH/`; all resolve.
4. The BLS AI exposure level for each job (BLS XLSX) is still not cited; the First Rungs bands now fill that gap.

## Web use
16 page fetches, plus 2 refused when the shared 100-an-hour budget ran out (both retried after a wait): BLS Handbook pages for Electricians, Line Installers, Construction and Building Inspectors, Construction Managers, Plumbers, Water and Wastewater Operators, Fashion Designers, Welders, Boilermakers and Ironworkers; the news release; Table 1.2 (three reads, cut off before production jobs); O*NET 51-6052.00 and 51-6031.00. The AI exposure categories page was not refetched (shared number). No searches.

## Ready to merge
Yes, as Drafts, once the `checks` run succeeds.
