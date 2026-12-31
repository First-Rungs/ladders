# Review: What reaching Supply Chain and Logistics 100 opens up (article, draft)

Reviewed 30 Dec 2026 by the Independent Review thread (did not write the article). Branch `articles/supply-chain-and-logistics`, PR #1082. Files: `articles/supply-chain-and-logistics.md`, `articles/data/supply-chain-and-logistics/*` (`pay.csv`, `growth.csv`, `employers.csv`, `charts.json`, `pay.svg`, `growth.svg`, `employers.svg`).

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and checks.** `node tools/check.mjs` passes before and after the fixes ("All checks passed"). `node site/build.mjs && node tools/internal-links.mjs`: 705 ladders built; "428180 links on 9165 pages, none broken" (the links to Ground Transportation Operations and Heavy Equipment Operation resolve).
2. **Charts against data.** `node tools/article-charts.mjs` reproduces all three SVGs byte for byte, before and after the fixes; `git status` shows no SVG changes anywhere. Every CSV row matches the table and text: pay $148,080, $107,230, $82,320, $62,890, $59,650, $52,260, $50,980 (all jobs, gray), $50,340, $46,420, $45,260, $40,240, $37,330; growth +17.6%, +8.9%, +6.2%, +6.1%, +4.0%, +3.5% (all jobs, gray), +3.0%, +1.8%, +1.5%, −0.7%, −1.3%, −7.6%; employers 22%, 15%, 14%, 11%, 11%. Undrawn columns (`soc`, `jobs_2025`, `change_2025_35`, `openings_per_year`) match Table 1.2. The all-jobs `soc` is `00-0000`.
3. **Sources.** BLS Table 1.2 (all three parts of the page), the four Handbook pages, DOL Fact Sheet #43 and the Burtch, Greenwood and Ravindran IDEAS/RePEc page read with the web tool; the Boston University and George Mason University news releases on the paper were read to check the "Amazon" framing. The BLS exposure categories page could not be fetched this run (the web tool's permission request timed out); the bullet uses the same facts (four levels, SI is BLS's term for AI, relative, not a forecast of job loss, updated 30 Nov 2026) verified in the Coaching review of 28 Dec and used in other reviewed articles.
4. **Exposure bands.** In `catalog/automation-exposure.csv` (`overall_band`, `driver`): 53-7065.00 higher, robots; 53-7062.00 higher, robots; 53-7051.00 higher, robots; 43-5071.00 higher, ai; 43-5061.00 higher, ai; 43-5011.00 higher, ai; 43-5032.00 higher, ai; 11-3071.00 higher, ai; 13-1081.00 some, ai; 11-3061.00 some, ai. Matches the bullet. First-line supervisors (53-1047) are in the table but not the bullet, which is acceptable. The `<!-- automation-exposure -->` marker sits on its own line after the exposure bullets.
5. **Crosswalk and rungs.** Checked against `ladders/supply-chain-and-logistics/ladder.yaml` and `rungs/*.md`: `workforce_entry` rung 30 with warehouse associate, stocker and order filler, material handler; receiving and shipping to standard rung 40, coordinating orders and shipments rung 50, running a logistics function as planner or supervisor rung 70, managing a distribution center or sourcing program rung 80 (rung titles). Crosswalk: MSSC CLA 30; MSSC CLT and forklift training under 29 CFR 1910.178(l) 40 (rung 40's gate supports "once the learner is old enough"); ASCM CLTD, CPIM and customs broker license 70; ASCM CSCP and ISM CPSM 80; master's in supply chain management with a record of training others 100. All match and are marked as proposals. "What the ladder asks" matches rung 60 hands-2 and rung 80 hands-2. The rung 100 description matches the calibration note and the rung 100 title. "The ladder keeps powered equipment out of its lower rungs" matches the rung 30 Safety Gate.
6. **Wording.** Formal and plain. Status line "Draft — numbers as of December 2026" opens the body. "Kid" and "kids" do not appear; "young person" at the close. No exclamation marks or hype. No career advice; said at the top and the end.
7. **Originality.** Ten sentences followed source wording closely and were reworded (see Fixes). No direct quotes from sources. Shared short labels ("What BLS lists as typical entry", "Certification is optional") are house bullet labels used in several reviewed articles; no other sentence is copied from another First Rungs article.

## Numbers checked

BLS Employment Projections Table 1.2 (2025 employment and median wage, 2025–35 projections; page dated 27 Aug 2026), thousands in the source:

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| Stockers and order fillers 53-7065: jobs, change, %, openings, median, entry | 2,804,300; +250,700, 8.9%; 430,700; $37,330; no credential, short-term OJT | 2,804.3; 250.7, 8.9; 430.7; $37,330; same | OK |
| Laborers and freight, stock and material movers, hand 53-7062 | 2,940,300; +51,600, 1.8%; 340,500; $40,240; no credential, short-term OJT | 2,940.3; 51.6, 1.8; 340.5; $40,240; same | OK |
| Industrial truck and tractor operators 53-7051 | 765,200; +11,100, 1.5%; 64,700; $46,420; no credential, short-term OJT | 765.2; 11.1, 1.5; 64.7; $46,420; same | OK |
| Shipping, receiving and inventory clerks 43-5071 | 827,700; −62,800, −7.6%; 61,300; $45,260; HS diploma, OJT | 827.7; −62.8, −7.6; 61.3; $45,260; HS, short-term OJT | OK |
| Production, planning and expediting clerks 43-5061 | 392,100; −5,000, −1.3%; 32,600; $59,650 | 392.1; −5.0, −1.3; 32.6; $59,650 | OK |
| Cargo and freight agents 43-5011 | 100,300; +6,200, 6.2%; 9,000; $52,260; HS diploma, OJT | 100.3; 6.2, 6.2; 9.0; $52,260; HS, short-term OJT | OK |
| Dispatchers 43-5032 | 203,500; −1,500, −0.7%; 16,000; $50,340; HS diploma, OJT | 203.5; −1.5, −0.7; 16.0; $50,340; HS, moderate-term OJT | OK |
| First-line supervisors 53-1047 | 621,500; +18,800, 3.0%; 54,900; $62,890 | 621.5; 18.8, 3.0; 54.9; $62,890 | OK |
| Logisticians 13-1081 | 255,100; +44,900, 17.6%; 26,600; $82,320; bachelor's | 255.1; 44.9, 17.6; 26.6; $82,320; bachelor's | OK |
| Transportation, storage and distribution managers 11-3071 | 228,100; +14,000, 6.1%; 18,300; $107,230 | 228.1; 14.0, 6.1; 18.3; $107,230 | OK |
| Purchasing managers 11-3061 | 88,300; +3,500, 4.0%; 6,400; $148,080 | 88.3; 3.5, 4.0; 6.4; $148,080 | OK |
| Packers and packagers, hand 53-7064 | −5% | −27.5, −5.0 | OK |
| Total, all occupations | 170.3 million; +5,917,600, 3.5%; 17,461,800; $50,980 | 170,280.8; 5,917.6, 3.5; 17,461.8; $50,980 | OK |

Other sources:

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| Handbook, Logisticians: $50,890 / $133,160; employers 22, 15, 14, 11, 11; federal $103,790, transportation and warehousing $63,530; modified 27 Aug 2026 | yes | same | OK |
| Logisticians: growth reasons | "weight placed on on-time delivery" | e-commerce complexity, inventory volume, multiple supply chains, faster delivery expectations for online purchases | Fixed |
| Logisticians: openings from replacement | "most openings" | "many" | Fixed |
| Logisticians: full time, some over 40 hours; fast paced | yes | same, plus "may be stressful" | OK; reworded |
| Logisticians: bachelor's, fields, experience may substitute, military; certification not required, shows competence | yes | same | OK; certification sentence reworded |
| Handbook, Hand Laborers: $38,220; $30,190 / $52,340; retail 35%, transportation and warehousing 22%; training a month or less; stockers +9%, packers −5%; modified 27 Aug 2026 | yes | same | OK |
| Hand Laborers: work "often" repetitive; part-time and night and weekend shifts "common" | yes | "usually" repetitive; part-time common; schedules "may include" nights and weekends | Fixed |
| Hand Laborers: stockers' growth from online orders "including" buy-online-pick-up-in-store | yes | the page names the buy-online, pick-up-in-store preference | Fixed (restated as the page states it) |
| Hand Laborers: warehouses "are installing" conveyors and sorters; packaging technology "takes over" manual tasks | yes | "some warehouses have installed"; packers "have fewer manual tasks" as technology evolves | Fixed |
| Handbook, Transportation, Storage, and Distribution Managers: $65,120 / $194,900; 30%, 15%, 13%; HS diploma, several years, bachelor's in business, transportation or engineering; floor-to-supervisor-to-warehouse-manager path; e-commerce complexity and integration of logistics with business systems | yes | same | OK; path and degree sentences reworded |
| Handbook, Material Recording Clerks: group −6%; automated storage and retrieval, RFID, collaborative robots; advance with training, e.g. purchasing agent; modified 29 Oct 2026 | yes | same | OK; reworded; "can move up" softened to "may" |
| DOL Fact Sheet #43 (rev. Dec 2016): 18 for hazardous orders; hoisting apparatus incl. forklifts (operate, ride, assist); all compactors and balers; 14–15 kept out of most warehousing | yes | same | OK; hoisting sentence reworded |
| Burtch, Greenwood and Ravindran, *ILR Review* 78(4), 587–613 (2025), doi 10.1177/00197939251333754: 40% fewer severe, 77% more non-severe injuries; at least partly from pace | yes | same | OK |
| Same: "a study of Amazon fulfillment centers"; "such as strains and sprains"; "One company is a narrow base" | yes | the cited abstract names no company and no injury types (Amazon and the examples appear only in a university news release) | Fixed (removed; caveat restated to fit the abstract) |
| BLS exposure page: four levels, SI is BLS's term for AI, relative, not a forecast of job loss, updated 30 Nov 2026 | yes | not refetched this run (see Check 3) | Accepted on prior verification |

## Fixes made
- `articles/supply-chain-and-logistics.md`:
  - Big picture: logistician growth reasons now name faster delivery expectations as the Handbook does; "most openings" changed to BLS's "many"; the clerk-decline sentence says the Handbook's reason is for material recording clerks as a group.
  - Jobs section: hand laborer working conditions restated to the Handbook's "usually" and "may include"; logistician schedule sentence reworded and the page's "may be stressful" added.
  - Where the jobs are growing: the stockers sentence restated to the buy-online, pick-up-in-store reason the page gives.
  - How people get there: the hoisting-equipment sentence reworded away from Fact Sheet #43; the floor-to-manager path and the degree sentence reworded away from the Handbook; the clerk advancement sentence softened to "may".
  - Degrees and credentials: certification sentence reworded.
  - AI section: clerk automation sentence reworded; "are installing" conveyors changed to "some warehouses have added"; packaging sentence matches the page; the study description no longer names Amazon or strains and sprains, which the cited abstract does not say, and the caveat now fits the source.
- No CSV, `charts.json` or SVG changes.

## Follow-ups (not blocking)
1. The BLS exposure categories page should be refetched in a later run (permission timed out this run, as in the Food and Beverage Service review).
2. If maintainers want the Amazon context for the warehouse robotics study, cite the paper's full text or the authors' university release directly rather than the IDEAS abstract.
3. The table's short job descriptions were not checked line by line against each Handbook's What They Do tab; they are plain descriptions.
4. The data links in the captions point to `github.com/.../blob/main/...` and will 404 until the PR merges (as with other articles).
5. `charts.json` `note` fields are still not drawn in the SVGs (open since the Leadership review).
6. The article uses British "analyse" and the ladder uses "organised", "labour" and "centre"; a house spelling rule is still not in `brand/VOICE.md` (raised in the Food and Beverage Service review).

## Web use
14: 1 search; 12 page fetches (BLS Table 1.2 three times, at offsets 0, 100000 and 200000; Handbook Logisticians; Hand Laborers and Material Movers; Transportation, Storage, and Distribution Managers; Material Recording Clerks; DOL Fact Sheet #43; IDEAS/RePEc twice; Boston University and George Mason University news releases on the paper), plus 1 fetch refused (BLS exposure categories, permission timed out).

## Ready to merge
Yes, as a Draft, once the `checks` run succeeds.
