# Review: Opportunities articles, batch technology-1 (draft)

Reviewed 6 Dec 2026 by the Independent Review thread (did not write the articles). Branch `opportunities/technology-1`: the drafter's commit `4eb0c7b` plus uncommitted edits that add an `onet_soc` column to each `pay.csv`, an "AI and robots, job by job" bullet before each `<!-- automation-exposure -->` marker, and partial fixes from an earlier review that was cut off (checked here too). Files: `articles/<id>.md` and `articles/data/<id>/*` (2 CSVs, `charts.json`, 2 SVGs each) for the seven articles below.

| Article | Verdict |
|---|---|
| aerospace-engineering | PASS WITH FIXES |
| artificial-intelligence | PASS |
| cad-and-drafting | PASS |
| civil-engineering | PASS WITH FIXES |
| computer-science | PASS |
| cybersecurity | PASS WITH FIXES |
| data-science | PASS |

PASS WITH FIXES covers fixes from the earlier, interrupted review (kept after checking) as well as my own.

## Checks
1. **Build and tests.** `node tools/article-charts.mjs`, `npm run check`, `node site/build.mjs` and `npm test` all pass after the fixes.
2. **Charts.** `node tools/article-charts.mjs` redraws all 22 SVGs, and `git status` shows no SVG changes. The `onet_soc` column is not drawn. Every growth CSV row matches Table 1.2 (employment 2025, change, percent, openings). Every pay CSV median, 10th and 90th percentile matches its Handbook page. A script confirmed that every job's pay figure, percent and openings in the CSVs appears in the article table. The only values not in the text are the openings for the group reference rows, and those match Table 1.2.
3. **AI and robots bands.** For each job, the band in the bullet matches `overall_band` in `catalog/automation-exposure.csv` for the row's `onet_soc`. All are AI-driven, and none of the codes uses a fallback flag. Aerospace: higher for aerospace and mechanical engineers; some for A&E managers and aerospace technicians. Civil: higher for environmental engineers and civil technicians; some for A&E managers, civil engineers and surveyors. Every job in AI, CAD, CS, cybersecurity and data science is higher. Each bullet uses the approved sentence word for word. The method itself was not reviewed, as the instructions say.
4. **Ladders.** Each rung 100 summary matches `ladders/<id>/rungs/100.md`. Each crosswalk bullet matches the `credential_crosswalk` rungs in `ladder.yaml`. The earlier reviewer added NASA Student Launch at 50 and 70 and Student Steel Bridge at 60 and 70; both are correct. "Beyond 100" claims match the PE license (aerospace, civil), CISSP experience (cybersecurity) and CAP-Expert eligibility (data science).
5. **Wording.** No "kid" or "kids", no hype words, no exclamation marks. No career advice; each article ends with the "none of this says what any one young person should do" line. No copied sentences. The direct quotes (MLR, exposure page) are verbatim. Links point to the pages that hold the numbers.

## Numbers checked

BLS Employment Projections Table 1.2, 2025–35 (thousands):

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| All jobs: 2025, change, %, openings | 170,280.8; 5,917.6; 3.5%; 17,461.8 | same | OK |
| Architecture and engineering: 2025, 2035, change, % , openings | 2,690.0; ~2.87M; 182.4; 6.8%; 174.8 | 2,690.0; 2,872.5; 182.4; 6.8; 174.8 | OK |
| Computer and mathematical: 2025, 2035, change, %, openings | 5,493.6; ~5.90M; 403.1; 7.3%; 316.1 | 5,493.6; 5,896.7; 403.1; 7.3; 316.1 | OK |
| Architectural and engineering managers | 220.9; +12.2; 5.5%; 14.9 | same | OK |
| Computer and information systems managers | 685.8; +108.1; 15.8%; 53.5 | same | OK |
| Aerospace engineers | 68.7; +5.7; 8.3%; 3.8 | same | OK |
| Mechanical engineers | 298.5; +33.5; 11.2%; 17.8 | same | OK |
| Aerospace engineering and operations technicians | 11.6; +1.4; 11.9%; 1.1 | same | OK |
| Civil engineers | 380.6 → 405.1; +24.5; 6.4%; 22.7 | same | OK |
| Environmental engineers | 39.1; +2.4; 6.3%; 2.3 | same | OK |
| Surveyors | 52.0; +3.0; 5.8%; 3.1 | same | OK |
| Civil engineering technicians | 70.9; +2.3; 3.2%; 6.1 | same | OK |
| Mechanical engineering technicians | 36.9; +0.5; 1.3%; 3.1 | same | OK |
| Drafters (all) | 180.2; +1.1; 0.6%; 14.4 | same | OK |
| Architectural and civil / electrical / mechanical drafters | 104.1 +5.4 5.2% 9.1; 18.9 −0.6 −3.4% 1.4; 42.1 −2.5 −6.0% 2.9 | same | OK |
| Drafters, all other shrink ("other drafting to shrink") | yes | 15.2; −1.1; −7.3% | OK |
| Computer and information research scientists | 38.6; +8.4; 21.8%; 2.9 | same | OK |
| Software developers | 1,717.8; +174.7; 10.2%; 95.3 | same | OK |
| Computer systems analysts | 544.4; +42.9; 7.9%; 32.9 | same | OK |
| Computer network architects | 181.8; +14.1; 7.7%; 9.6 | same | OK |
| Computer programmers | 110.8; −8.1; −7.3%; 4.4 | same | OK |
| Information security analysts | 192.9 → 233.4; +40.6; 21.0%; 14.1 | same | OK |
| Network and computer systems administrators | 323.6; −13.2; −4.1%; 13.4 | same | OK |
| Database administrators / architects | 75.0 −0.1 −0.1% 3.3; 69.5 +6.5 9.4% 3.9 | same | OK |
| Data scientists | 275.6 → 371.0; +95.4; 34.6%; 24.8 | same | OK |
| Statisticians | 31.3; +3.4; 11.0%; 1.9 | same | OK |
| Operations research analysts | 113.1; +13.5; 11.9%; 7.5 | same | OK |
| Data scientists add more than the other four combined (derived) | yes | 95.4 vs 13.5 + 3.4 + 6.5 − 0.1 = 23.3 | OK |

BLS Occupational Outlook Handbook (May 2025 wages; page dates as shown on each page):

| Page (modified) | Article / CSV: median / 10th / 90th; other claims | Result |
|---|---|---|
| A&E home | $99,520; all jobs $50,980; 174,800 openings | OK |
| CIT home | $109,470; all jobs $50,980; 280,000 openings; bachelor's for developers, programmers, analysts, network and database architects; master's for research scientists | OK |
| Math home | $107,570; 36,100 openings | OK |
| Aerospace engineers (27 Aug 2026) | $134,960 / $86,700 / $205,890; 8%; bachelor's, no experience; 5-year programs; graduate degree for R&D or teaching; PE path, no license at entry; clearance, citizenship; noise, fuel, launch costs, drones; no AI or automation named | OK |
| Mechanical engineers (27 Aug 2026) | $104,110 / $73,990 / $164,340; bachelor's; automation creates demand, integrating automated machinery | OK |
| Aerospace technicians (27 Aug 2026) | $82,890 / $59,050 / $125,160; associate's; some accept diploma or certificate; clearance | OK |
| A&E managers (27 Aug 2026) | $171,270 / $120,810 / $262,760; 5 years or more; MEM, MSTM, MBA | OK |
| Civil engineers (27 Aug 2026) | $100,840 / $68,240 / $163,220; 22,700 openings, "many" from replacement; bachelor's, no experience; PE rules, state licensing; graduate degree + PE + experience help advance; infrastructure, funding | OK (earlier reviewer's "most" → "many" fix confirmed) |
| Environmental engineers (29 Oct 2026) | $107,110 / $69,990 / $162,220; bachelor's | OK |
| Surveyors (29 Oct 2026) | $75,440 / $46,880 / $125,590; bachelor's; internship/residency; licensed in all 50 states and DC | OK |
| Civil engineering technicians (27 Aug 2026) | $64,950 / $44,220 / $98,980; associate's, preferably civil engineering technology; certification not required; CAD drafting; CAD productivity may limit growth | OK |
| Drafters (29 Oct 2026) | $68,090 / $46,700 / $102,590; $66,150, $76,870, $71,550 by specialty; employment by specialty; 14,400 openings, "most" from replacement; associate's; certification not mandatory, offered for architectural, civil and mechanical; CAD and BIM reduce jobs; architectural and civil used more in early design | OK |
| Mechanical engineering technicians (27 Aug 2026) | $74,510 / $48,400 / $106,050; associate's; 3D layouts; automation of routine design may reduce need | OK |
| Research scientists (30 Nov 2026) | $140,300 / $82,200 / $230,630; 22%; master's; bachelor's for some federal jobs; experiments with data science and machine learning; expertise needed for new AI technologies | OK |
| Software developers (30 Nov 2026) | $135,980 / $82,460 / $214,670; bachelor's, no experience; AI, IoT, robotics and automation in outlook | OK |
| Computer programmers (30 Nov 2026) | $100,390 / $57,710 / $160,460; −7%; automation continues; AI automates repetitive tasks; higher-skilled tasks to software developers | OK |
| Computer systems analysts (30 Nov 2026) | $105,850 / $67,340 / $167,710; bachelor's, no experience | OK |
| Computer network architects (30 Nov 2026) | $134,050 / $79,900 / $202,680; 5 years or more; plan for information security among other needs | OK (earlier reviewer's wording fix confirmed) |
| Database administrators and architects (30 Nov 2026) | $104,620 / $60,230 / $163,320; $139,500 / $86,240 / $204,000; bachelor's; cloud lets fewer administrators serve more companies | OK |
| Information security analysts (30 Nov 2026) | $129,180 / $75,090 / $199,850; 21%; 14,100; bachelor's; diploma plus training and certifications; IT department, network admin background; certifications at entry and experienced levels; cyberattacks, new technologies, AI, e-commerce | OK |
| Network and computer systems administrators (27 Aug 2026) | $99,130 / $62,640 / $155,050; −4%; automating routine tasks; Networks-as-a-Service outsourcing | OK |
| Computer and information systems managers (30 Nov 2026) | $175,140 / $107,550 / $297,510; bachelor's, 5 years or more; graduate degree required or preferred by some; IT security manager may have been an analyst; AI in outlook | OK |
| Data scientists (30 Nov 2026) | $120,230 / $67,240 / $199,130; bachelor's, no experience; master's or doctorate preferred by some; firms integrating AI; data scientists help businesses use AI; machine learning | OK |
| Mathematicians and statisticians (29 Oct 2026) | statisticians $105,650 / $64,000 / $174,050; master's, some entry jobs accept bachelor's | OK |
| Operations research analysts (29 Oct 2026) | $88,940 / $57,060 / $159,910; bachelor's, no experience | OK |

Other sources:

| Item | Article | Source | Result |
|---|---|---|---|
| News release date; all-jobs growth | 27 Aug 2026; 3.5% | Thursday, 27 Aug 2026; 3.5 percent | OK |
| Computer and math: 7.3%, fifth fastest major group, driven by digital tools and AI | yes | "fifth fastest growing major occupational group"; "continued proliferation of digital tools and AI solutions" | OK |
| Data scientists (+34.6%), research scientists (+21.8%) among ten fastest | yes | yes | OK |
| Professional, scientific and technical services +926,700 (+8.6%); computing infrastructure +25.1%, AI-driven | yes | yes | OK |
| AI supports some jobs, productivity may dampen others | yes | yes | OK |
| AI fact sheet (27 Aug 2026): groups where AI changes concentrate | computer and math; arts, design, media; business and office; legal | SOC 15; SOC 27; SOC 13, 41, 43; legal (NAICS 5411) | Fixed: sales (SOC 41) added in aerospace and civil |
| Exposure page (30 Nov 2026): four levels; two quotes | yes | verbatim | OK |
| MLR, Feb 2025: A&E quote; aerospace engineers and technicians studied; civil engineers' quality-control rules; software "unlikely to experience a decline in employment"; drafters not studied | yes | yes | OK |
| Cui et al., *Management Science*: 4,867 developers; Microsoft, Accenture, a Fortune 100 firm; ~26% more tasks; less experienced adopt and gain more | yes | 26.08% (SE 10.3%); same | OK |

## Fixes made
- `articles/aerospace-engineering.md`, `articles/civil-engineering.md`: the summary of the BLS fact sheet said "several kinds of business and office work". The fact sheet names SOC 13, 41 and 43, which include sales, so the text now reads "business, sales and office work".
- Earlier reviewer's uncommitted fixes, checked and kept:
  - Civil engineers: openings "most" → "many" from replacement (the Handbook says "Many").
  - Network architects in Cybersecurity: "including how they are protected" → "planning for information security among other needs" (the Handbook names information security as one planning need, not a duty).
  - Crosswalk bullets: NASA Student Launch rungs 50 and 70 (Aerospace) and Student Steel Bridge rungs 60 and 70 (Civil), as in `ladder.yaml`.

## Follow-ups (not blocking)
1. In `articles/data/cad-and-drafting/pay.csv`, the "All drafters" row has four codes in `onet_soc` (`17-3011.00;17-3012.00;17-3013.00;17-3019.00`), and 17-3019.00 is `unrated` in the catalog. The row is a reference row and has no band in the article. Any future tool that joins on `onet_soc` should expect lists and blanks.
2. In each article, the "AI and robots, job by job" bullet comes right after the BLS exposure bullet and before the marker, so the marker no longer directly follows the BLS bullet as the brief describes. This is harmless, but a later pass could move or drop the marker once bands are wired in.
3. The software developer openings (95,300) come from Table 1.2. The Handbook gives only 106,100 for developers, QA analysts and testers combined. The table footnote covers this.
4. As in the Leadership and Reading reviews, the data links to `github.com/.../blob/main/...` will 404 until merge, and the `charts.json` notes are not drawn.
5. The articles still do not cite each job's BLS exposure level from the BLS XLSX. Doing so would make the exposure bullet concrete.

## Web use
34 WebFetch calls, 0 searches. They covered 30 distinct pages: BLS Table 1.2, news release, AI fact sheet, exposure categories, *Monthly Labor Review* article, 3 Handbook group pages, 21 Handbook occupation pages (3 re-asked for Quick Facts details), and the *Management Science* abstract. Every cited page opened; nothing is unverified.

## Ready to merge
Yes, as Drafts, once the `checks` run succeeds.
