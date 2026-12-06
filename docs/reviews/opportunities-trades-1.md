# Review: opportunities articles, batch trades-1 (draft)

Reviewed 6 Dec 2026 by the Independent Review thread (did not write the articles). Branch `opportunities/trades-1`. Files: `articles/<id>.md` and `articles/data/<id>/*` (`pay.csv`, `growth.csv`, `charts.json`, two SVGs) for 3d-fabrication, automotive-technology, bicycle-mechanics, cabinetmaking-and-furniture and carpentry. The review covers the drafting commit and the uncommitted edits after it: an `onet_soc` column in each `pay.csv`, an "AI and robots, job by job" bullet before each `<!-- automation-exposure -->` marker, and a reworded crosswalk bullet in Automotive Technology.

| Article | Verdict |
|---|---|
| 3d-fabrication (Digital Fabrication) | PASS |
| automotive-technology | PASS |
| bicycle-mechanics | PASS |
| cabinetmaking-and-furniture | PASS |
| carpentry | PASS WITH FIXES |

## Checks
1. **Build and tests.** `node tools/article-charts.mjs`, `npm run check`, `node site/build.mjs` and `npm test` all pass after the fixes.
2. **Charts against data.** `node tools/article-charts.mjs` redraws all SVGs with no change in `git status`. Every bar label and value in the ten SVGs matches its CSV row. The all-jobs bar is gray in every chart. The group rows ("Small engine mechanics (all)" and "All woodworkers") are gray too.
3. **CSVs against text.** Every value in each `pay.csv` and `growth.csv` matches its table row and the prose. The carpentry growth chart adds carpenter helpers (−2%, −400). The text gives that figure, but the table has no row for helpers.
4. **Automation exposure bands.** Each band in each "AI and robots, job by job" bullet matches `overall_band` in `catalog/automation-exposure.csv` (identical to `origin/main`) for the row's `onet_soc`. Where one row covers several O*NET codes (heavy vehicle technicians 49-3041/42/43; small engine mechanics 49-3051/52/53), every code has the same band (lower). The method was not reviewed. The wording matches the approved sentence in `docs/AUTOMATION-EXPOSURE.md` on main. The `soc` codes in `pay.csv` match the BLS Handbook. Each `onet_soc` is the `.00` code of that SOC.
5. **Rung 100 and crosswalk.** Each rung 100 summary matches `ladders/<id>/rungs/100.md`. Each crosswalk bullet matches the `credential_crosswalk` rungs in `ladders/<id>/ladder.yaml`. Automotive Technology now places L1 and L3 at about rung 90, as `ladder.yaml` does, and says the rung 100 page lists Master Automobile Technician with L1 and L3 as evidence. That edit was in the uncommitted changes and is correct. The carpentry rung 100 evidence wording was fixed (below).
6. **Wording.** No "kid" or "kids", exclamation marks, hype words, "you" or advice. Each article ends with the sentence that none of this says what any one young person should do. No sentences are copied from the sources. The quotes from the news release and the exposure page are short, attributed and verbatim. Every link points to the page that holds the number it supports.

## Numbers checked

BLS Occupational Outlook Handbook (May 2025 wages, 2025–35 projections), checked 5–6 Dec 2026:

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| Mechanical engineers: median / 10th / 90th | $104,110 / $73,990 / $164,340 | same | OK |
| Mechanical engineers: jobs, change, openings | 298,500; +11% (+33,500); about 17,800 | same | OK |
| Mechanical engineers: bachelor's; PE (degree, two exams, about 4 years); 5-year programs; automation needs engineers | yes | yes (modified 27 Aug 2026) | OK |
| Mech. engineering technicians: median / 10th / 90th | $74,510 / $48,400 / $106,050 | same | OK |
| Mech. engineering technicians: jobs, change, openings; associate's; 3D software; automation of routine tasks | 36,900; +1% (+500); about 3,100; yes | same | OK |
| CNC tool programmers: median, jobs, change | $68,120; 28,600; +6% (+1,700) | same (projections table) | OK |
| CNC tool operators: median, jobs, change | $50,690; 170,000; −9% (−15,900) | same | OK |
| Metal and plastic machine workers: 10th / 90th; openings; HS + about 1 year OJT; programmers need postsecondary | $36,020 / $69,790; about 78,100; yes | same (modified 14 Sep 2026) | OK |
| Machine workers: CNC and robots, several machines, new plants, patternmakers and 3D printing | yes | yes | OK |
| Machinists: median / 10th / 90th | $58,750 / $39,200 / $80,010 | same (machinists only) | OK |
| Machinists: jobs, change; group openings | 288,300; +1% (+3,000); about 30,400 | same | OK |
| Machinists: HS, no experience, long-term OJT, apprenticeships, CNC and CAD/CAM certificates optional | yes | yes (modified 29 Oct 2026) | OK |
| Automotive service technicians: median / 10th / 90th | $50,620 / $34,660 / $81,790 | same | OK |
| Automotive: jobs; dealers / shops / self-employed | 825,800; 32% / 25% / 15% | same | OK |
| Automotive: change, pace, openings | +5% (+40,900), faster than average; about 66,200 | same | OK |
| Automotive: growth reasons; postsecondary nondegree award; programs; trainees, helpers, lubrication workers; apprenticeships; certification; Section 609; diagnostics; EV and high-voltage | yes | yes (modified 14 Sep 2026) | OK |
| Diesel: median / 10th / 90th; jobs, change, openings | $61,770 / $44,530 / $88,740; 316,000; +4% (+11,400); about 24,400 | same | OK |
| Diesel: HS, long-term OJT; electric delivery trucks; less maintenance | yes | yes (modified 29 Oct 2026) | OK |
| Heavy vehicle: median / 10th / 90th; jobs, change, openings | $63,850 / $45,460 / $93,450; 242,400; +7% (+17,100); about 20,300 | same | OK |
| Heavy vehicle: SOC 49-3040 (49-3041, -3042, -3043); HS, long-term OJT | yes | yes | OK |
| Auto body repairers: median / 10th / 90th | $54,890 / $36,910 / $87,940 | same (body repairers only) | OK |
| Auto body: jobs, change; group openings; 2 or 3 years of training; cameras and sensors | 163,200; +4% (+6,100); about 13,900; yes | same | OK |
| Small engine mechanics: median / 10th / 90th; jobs, change, openings | $49,710 / $35,360 / $74,460; 77,500; +3% (+2,400); about 7,700 | same | OK |
| Motorcycle mechanics: median, jobs, change | $48,580; 14,200; +2% (+300) | same | OK |
| Outdoor power equipment mechanics: median, jobs, change | $47,880; 38,300; +2% (+900) | same | OK |
| Small engine: HS or nondegree award; several months to 3 years; motorcycle programs; electric engines incl. e-bikes | yes | yes (modified 29 Oct 2026) | OK |
| Woodworkers: median / 10th / 90th | $45,310 / $33,280 / $60,240 | same | OK |
| Woodworkers: jobs, change, openings (all replacement); self-employed | 199,900; −2% (−4,900); about 18,100; 4% | same | OK |
| Cabinetmakers and bench carpenters: median, jobs, change | $46,680; 81,800; −3% (−2,400) | same | OK |
| Furniture finishers: median, jobs, change | $44,540; 15,900; −3% (−600) | same | OK |
| Woodworking machine setters, except sawing: median, jobs, change | $43,380; 60,900; −3% (−1,500) | same | OK |
| Woodworkers: HS, no experience, 1 month to more than a year; highly technical; CNC certificates; CareerOneStop; automation; pay excludes self-employed | yes | yes (modified 29 Oct 2026) | OK |
| Carpenters: median / 10th / 90th; trades median; all-jobs median | $60,580 / $40,410 / $99,910; $58,150; $50,980 | same | OK |
| Carpenters: jobs, self-employed, change, pace, openings | 889,700; 25%; +4% (+35,000), about as fast; about 62,800 | same (modified 27 Aug 2026) | OK |
| Carpenters: HS, apprenticeship; CareerOneStop; prefabricated roofs, walls, buildings; laser measures, tablets | yes | yes | OK |
| Construction laborers: median, jobs, change | $47,120; 1,489,300; +7% (+109,300) | same (projections table) | OK |
| Laborers and helpers (group): 10th / 90th; openings | $34,820 / $76,400; about 137,000 | same | OK |
| Carpenter helpers: jobs, change; prefabrication reduces helpers | 21,900; −2% (−400); yes | same | OK |
| Construction managers: median / 10th / 90th | $114,990 / $69,690 / $189,440 | same | OK |
| Construction managers: jobs, change, pace, openings; self-employed | 609,100; +9% (+55,200), much faster; about 49,700; 38% | same (modified 27 Aug 2026) | OK |
| Construction managers: bachelor's; trade route; general contractors; software; productivity | yes | "may be more likely ... than to be hired as construction managers" | Fixed |
| Inspectors: median / 10th / 90th | $74,690 / $47,140 / $114,200 | same | OK |
| Inspectors: jobs, change, openings | 153,900; 0% (0), little or no change; about 14,800 | same (modified 29 Oct 2026) | OK |
| Inspectors: HS, 5 years or more; trades preferred; license; remote inspections | "most states" | "Many states and localities require some type of license or certification" | Fixed |

Other sources:

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| All-jobs growth; release date | 3.5%; 27 Aug 2026 | same | OK |
| Production occupations −0.4%; quoted reason | yes; verbatim | same | OK |
| AI fact sheet: four groups; date | computer and math, arts and media, business administration, legal; Aug 2026 | same (SOC 15, 27, 13/41/43, NAICS 5411); modified 27 Aug 2026. Production, construction and repair not named | OK |
| Exposure categories page | four levels; quote; 30 Nov 2026 | shared number, checked in Leadership and Reading reviews; not refetched | OK (shared) |
| All-jobs median $50,980 (Table 1.2) | yes | shared number; also confirmed on the Carpenters page | OK |
| Acemoglu and Restrepo, *JPE* 128(6), 2020, 2188–2244 | 0.2 percentage points; 0.42% | abstract: "reduces the employment-to-population ratio by 0.2 percentage points and wages by 0.42%" | OK |
| Bands (all 22 job rows) | as in each bullet | `catalog/automation-exposure.csv`, `overall_band` | OK |

## Fixes made
- `articles/carpentry.md`:
  - Inspectors: "most states and localities require a license or certification" now says "many states and localities require some type of license or certification", as BLS does.
  - Construction managers: "these people are more likely to become self-employed general contractors" now says they "may be more likely to work as self-employed general contractors than to be hired as managers". BLS hedges this and compares it with being hired as a manager.
  - Crosswalk: "it is shown by years of running crews" now matches `rungs/100.md` ("several builds run as lead or foreman, signed off by the builder, and by the apprentices trained").
- The other four articles needed no changes. The uncommitted Automotive Technology crosswalk edit was checked against `ladder.yaml` and kept.

## Follow-ups (not blocking)
1. The "how the bands are made" link and the data links point to `github.com/.../blob/main/...`. They resolve on main now, because `docs/AUTOMATION-EXPOSURE.md` has merged there. The CSV data links will resolve once this branch merges.
2. `ops/opportunities-backfill/BRIEF.md` still says not to use `catalog/automation-exposure.csv`. The brief should be updated to say the method was approved on 6 Dec 2026.
3. The "AI and robots, job by job" bullets band only the jobs that have a `pay.csv` row. Carpenter helpers (carpentry growth chart) and the small engine group row (bicycle) have no band. The Handbook gives helpers a median of $43,780 (May 2025), so they could get a `pay.csv` row (47-3012) and a band.
4. Bicycle repairers (SOC 49-3091) have OEWS data that the article does not use. A later pass could cite the OEWS page directly.
5. Placing the new bullet before `<!-- automation-exposure -->` breaks the brief's rule that the marker comes directly after the BLS exposure bullet. The new rule is in the task, so the brief should change to match.

## Web use
19 page fetches, no searches. BLS: 14 Handbook pages (two refetched to read one table row or one sentence; those refetches came from the 15-minute cache), the 2025–35 news release and the AI impacts fact sheet. MIT DSpace for Acemoglu and Restrepo. The exposure categories page and Table 1.2 were not refetched; they are shared numbers checked in earlier reviews. No page was left unverified.

## Ready to merge
Yes, as Drafts, once the `checks` run succeeds.
