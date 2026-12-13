# Review: What reaching Health Informatics 100 opens up (article, draft)

Reviewed 13 Dec 2026 by the Independent Review thread (did not write the article). Branch `articles/health-informatics`, PR #944. Files: `articles/health-informatics.md`, `articles/data/health-informatics/*` (`pay.csv`, `growth.csv`, `hospital-ai.csv`, `charts.json`, `pay.svg`, `growth.svg`, `hospital-ai.svg`).

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and checks.** `npm run check` passes after the fixes. The full `npm test` was not rerun (CI runs it).
2. **Charts against data.** Before the fixes, `node tools/article-charts.mjs` reproduced all three committed SVGs byte for byte. Every bar matches its CSV row and the table: pay $123,860, $120,230, $105,850, $68,020, $51,140, $50,980 (all jobs, gray); growth +35%, +24%, +16%, +8%, +8%, +3.5% (all jobs, gray); hospital AI 66/71, 51/67, 36/61. The columns not drawn (`low10`, `high10`, jobs, numeric change, openings) match the Handbook pages. After the fixes only `hospital-ai.svg` changes (labels).
3. **Sources.** Each figure below was checked on the cited page (the web tool served copies retrieved 12 Dec 2026).
4. **Exposure bands.** `pay.csv` carries `soc` and `onet_soc`. In `catalog/automation-exposure.csv` (`overall_band`): 29-2072.00, 29-9021.00, 15-1211.00, 15-1211.01 (Health Informatics Specialists), 15-2051.00 and 15-2051.02 (Clinical Data Managers) are "higher"; 11-9111.00 is "some". The bullet says the same. The `<!-- automation-exposure -->` marker sits on its own line after the exposure bullets.
5. **Crosswalk and rungs.** All crosswalk rungs match `ladders/health-informatics/ladder.yaml` and the rung files: CCA and CPC 50; RHIT 60; RHIA and CCS 70; CHDA and CHPS 80; HOSA health informatics or medical terminology event at 30 (`rungs/030.md`, hands can-do); master's degree in health informatics or health information management at 100 (`rungs/100.md` credentials). `workforce_entry` is rung 50 with roles medical records specialist and medical coder. The rung 100 summary matches `rungs/100.md` (head-1, hands-1, hands-2). In the AI bullet, rung 50's employer audit (hands-2), rung 80's AI failure modes (head-1) and rung 100's AI rules with validation and monitoring (hands-2) hold; rung 40 asks for checking practice codes against an answer key, not against the code books (fixed).
6. **Wording.** Formal and plain. "Kid" and "kids" do not appear; no exclamation marks or hype. No career advice; the article says so at the top and the end. BLS hedges are kept ("may affect the demand", "some positions", "some employers require or prefer").
7. **Originality.** No sentence is copied from BLS, ASTP, AHIMA or the study beyond short attributed quotes. The managers' table description followed the BLS sentence on health information managers closely and is reworded; one BLS phrase on technologists' degrees is now shown as a quote.

## Numbers checked

BLS Occupational Outlook Handbook (May 2025 wages, 2025–35 projections):

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| Medical records specialists: median / 10th / 90th | $51,140 / $37,000 / $81,150 | same | OK |
| Medical records specialists: jobs, change, openings | 200,700; +8% (15,600); about 14,000, mostly replacement | same | OK |
| Medical records specialists: employers | hospitals 28%; offices of physicians 18% | same | OK |
| Medical records specialists: education | postsecondary nondegree award; some with high school diploma | high school diploma "and experience in a healthcare setting" for some positions; others a certificate, associate's or bachelor's | Fixed (experience added) |
| Medical records specialists: certification, growth reasons | exam usually; aging, chronic conditions | same | OK |
| Medical records specialists: AI | AI coding tools "may affect the demand" | same | OK |
| Health information technologists and registrars: median / 10th / 90th | $68,020 / $39,830 / $117,420 | same | OK |
| Health information technologists and registrars: jobs, change, openings | 42,000; +16% (6,700); about 3,000 | same | OK |
| Health information technologists and registrars: employers | hospitals 46%; offices of physicians 10% | same | OK |
| Health information technologists and registrars: associate's; some positions bachelor's or master's; growth from volume of electronic health information | yes | same (verbatim phrase) | OK; phrase now quoted |
| Computer systems analysts: median / 10th / 90th | $105,850 / $67,340 / $167,710 | same | OK |
| Computer systems analysts: jobs, change, openings | 544,400; +8% (42,900); about 32,900 | same | OK |
| Computer systems analysts: health care and social assistance | 7%; $101,570 | same | OK |
| Computer systems analysts: bachelor's; hospital analyst needs health plans, Medicare and Medicaid; AI among IT expansion | yes | same | OK |
| Data scientists: median / 10th / 90th | $120,230 / $67,240 / $199,130 | same | OK |
| Data scientists: jobs, change, openings | 275,600; +35% (95,400); about 24,800 | same | OK |
| Data scientists: bachelor's fields | math, statistics, computer science or related | mathematics, statistics, computer science, business, engineering | Fixed |
| Data scientists: master's or doctoral; AI as source of demand | yes | same | OK |
| Managers: median / 10th / 90th | $123,860 / $73,390 / $224,340 | same | OK |
| Managers: jobs, change, openings | 640,400; +24% (155,100); about 62,300 | same | OK |
| Managers: bachelor's; under 5 years' experience in an administrative or clinical role | yes | same | OK |
| Managers: health information managers' duties | close paraphrase of BLS sentence | same | Fixed (reworded) |
| All jobs: median, growth, release date, exposure page | $50,980; +3.5%; 27 Aug 2026; 30 Nov 2026 | shared numbers checked in earlier reviews | OK, not refetched |

Other sources:

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| ASTP Data Brief No. 80: date, authors, population | Sep 2025; Chang, Owusu-Mensah, Everson, Richwine; nonfederal acute care hospitals; AHA IT Supplement | same | OK |
| ASTP: any EHR-integrated predictive AI | 66% (2023), 71% (2024), of all hospitals | same | OK |
| ASTP: billing 36→61, scheduling 51→67 | presented as shares of all hospitals (text, chart caption, `charts.json` note) | shares of hospitals that used predictive AI (n = 1,696 and 1,587) | Fixed (base stated in text, caption, note and CSV labels) |
| ASTP: evaluated for accuracy / bias, 2024 | 82% / 74% of hospitals using the tools | same | OK |
| NEJM AI study: codes, models, best model | more than 27,000; four; GPT-4 | 7,697 + 15,950 + 3,673 = 27,320; GPT-3.5, GPT-4, Gemini Pro, Llama 2 70b; GPT-4 | OK |
| NEJM AI study: GPT-4 exact match | 33.9% ICD-10-CM; 49.8% CPT | same | OK |
| NEJM AI study: conclusion | "careful evaluation and human oversight" | paper: not appropriate for coding without additional research; release: rigorous evaluation and refinement ("human oversight" only in the release headline) | Fixed |
| NEJM AI study: title, author, date | "Large Language Models Are Poor Medical Coders"; Soroush and others; April 2024 | full title adds ": Benchmarking of Medical Code Querying"; Soroush first of eight; 19 Apr 2024, vol. 1 no. 5 | Fixed (full title, issue, date) |
| AHIMA RHIT eligibility | associate-level CAHIIM-accredited HIM program; health informatics not currently accepted | same | OK |
| AHIMA credentials listed | RHIA, CCA, CCS, CHDA, CHPS | same | OK |
| AAPC, CAHIIM links | yes | ladder crosswalk | OK, not refetched |

## Fixes made
- `articles/health-informatics.md`:
  - Hospital AI bullet: billing and scheduling figures now say they are shares of hospitals using predictive AI, as the brief gives them; the chart caption and alt text say the same.
  - Study bullet: the conclusion no longer claims the authors called for "human oversight"; it states the paper's conclusion (not fit for coding without more research) and the release's call for rigorous evaluation.
  - Crosswalk claim in the study bullet: rung 40 checks practice codes against an answer key (`rungs/040.md`, hands-1), not "the code books".
  - Medical records specialists entry: added BLS's "experience in a health care setting" to the high school route and the certificate route.
  - Data scientists entry: the fields now match BLS (mathematics, statistics, computer science, business, engineering).
  - Managers table description reworded away from the BLS sentence; the technologists' degree phrase is now a quote.
  - Sources: full NEJM AI title, volume and issue, and exact date.
- `articles/data/health-informatics/hospital-ai.csv`: scheduling and billing labels say "(hospitals using AI)".
- `articles/data/health-informatics/charts.json`: hospital-ai title and note state both bases. `hospital-ai.svg` redrawn.

## Follow-ups (not blocking)
1. The data links in the captions point to `github.com/.../blob/main/...` and will 404 until the branch merges (as with other articles).
2. `charts.json` `note` fields are still not drawn in the SVGs (open since the Leadership review), so the chart's mixed base shows only in its labels and the caption.
3. The DOI landing page was refused by the web tool; the study's details were checked on a full-text copy found by search and on the EurekAlert release.

## Web use
12 web calls: 11 page fetches (the five BLS Handbook pages, a second read of the medical records page for exact wording, the ASTP brief, the EurekAlert release, the AHIMA RHIT page, the DOI link, refused for provenance, and a full-text copy of the study) and 1 search. The news release and the AI exposure page were not refetched; their numbers are shared and confirmed in earlier reviews.

## Ready to merge
Yes, as a Draft, once the `checks` run succeeds.
