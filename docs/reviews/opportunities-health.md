# Review: opportunities articles, health batch (draft)

Reviewed 6 Dec 2026 by the Independent Review thread (did not write the articles). Branch `opportunities/health`. The review covers the drafter's commit `73906a7` and the uncommitted edits that added an `onet_soc` column to each `pay.csv` and an "AI and robots, job by job" bullet before each `<!-- automation-exposure -->` marker. Articles: `dentistry`, `early-childhood-and-childcare`, `emergency-medical-services`, `medicine`, `nursing`, `nutrition`, `veterinary-medicine`. Each has `articles/data/<id>/pay.csv`, `growth.csv`, `charts.json` and two SVGs. Nursing also has `aprn.csv` and `aprn.svg`.

## Verdicts

| Article | Verdict |
|---|---|
| dentistry | PASS WITH FIXES |
| early-childhood-and-childcare | PASS |
| emergency-medical-services | PASS WITH FIXES |
| medicine | PASS WITH FIXES |
| nursing | PASS WITH FIXES |
| nutrition | PASS |
| veterinary-medicine | PASS |

No article was rejected. Every BLS number checked matches its source. The most serious problem was in the bands bullets: three jobs had their band left out, and one job had an incomplete code list. Dentists, physicians and surgeons, and the advanced practice nurse group each span several O*NET occupations with different bands, so the bullets left them out without saying so. The physicians and surgeons row also listed only 8 of its 23 O*NET codes.

## Checks
1. **Build and tests.** After the fixes, `node tools/article-charts.mjs`, `npm run check` (all checks passed, including voice), `node site/build.mjs` (387 ladders, 2925 rung pages) and `npm test` (187 pass, 0 fail) all pass.
2. **Charts against data.** `node tools/article-charts.mjs` redraws every SVG. After the fixes, `git status` shows no SVG changes. The 15 committed SVGs therefore match their CSVs. Every CSV value (pay, 10th and 90th percentiles, percent change, jobs, numeric change, openings) matches the article tables and text, and matches the source.
3. **AI and robots bands.** Each job's `onet_soc` was joined to `catalog/automation-exposure.csv` (`overall_band`). The method was not reviewed, as instructed. The approved sentence (docs/AUTOMATION-EXPOSURE.md, 6 Dec 2026) is used word for word.
   - Single-code jobs: all 17 match. Early childhood: directors, preschool teachers and childcare workers are "some". EMS: paramedics, EMTs and firefighters are "lower". Medicine: medical scientists are "higher" and physician assistants "lower". Nursing: registered nurses are "some"; LPNs and nursing assistants are "lower". Nutrition: dietitians and health education specialists are "higher"; food scientists are "some". Veterinary medicine: veterinarians are "some"; technologists and technicians, and assistants and caretakers, are "lower". Dentistry: hygienists and assistants are "lower".
   - Multi-code jobs were left out of the bullets. Dentists: 29-1021, 29-1022 and 29-1024 are "lower", 29-1023 (orthodontists) is "some", and 29-1029 is unrated. Physicians and surgeons: every specialty is "some" except anesthesiologists (29-1211, "lower") and surgeons, all other (29-1249, unrated). Nurse anesthetists, midwives and practitioners: 29-1151 is "lower"; 29-1161 and 29-1171 are "some". The bullets now name these occupations by band (see Fixes).
   - Physicians and surgeons: the `onet_soc` list stopped at 29-1218. The BLS page covers physicians (29-1210: 29-1211 to 29-1229) and surgeons (29-1240: 29-1241 to 29-1249). The `soc` cell is now `29-1210;29-1240`, and `onet_soc` lists all 23 codes.
4. **Rung 100 and crosswalks.** Each article's rung 100 paragraph and crosswalk bullet were checked against `ladders/<id>/ladder.yaml` and `rungs/100.md`. All match, apart from two small points that are now fixed (dentistry: DANB exams sit at rungs 50 and 60; EMS: rung 100 asks for critical care training or certification). Medicine says the full license and residency sit beyond rung 100, and the yaml says so too. Nursing places advanced practice past 100, and so does the yaml. Early childhood says the early grades are shared with Teaching, and so does the yaml's scope.
5. **Wording.** There is no "kid" or "kids", no exclamation mark, no hype word and no Patrol Family word. "Super Intelligence" is BLS's own term and is quoted. There is no career advice: each article says so in its Draft line and closes with the sentence that none of this says what any one young person should do. No sentence is copied from a source. The quote from the exposure page is verbatim. The BLS page says "Exposure does not imply job loss…", and the articles paraphrase it, with attribution, as "does not by itself mean jobs will be lost". Links point to the pages that hold the numbers.

## Numbers checked

BLS Occupational Outlook Handbook (May 2025 wages, 2025–35 projections), each page fetched once on 6 Dec 2026:

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| Dentists: median / 10th / 90th | $176,110 / $89,100 / $337,210 | same | OK |
| Dentists: jobs, change, openings; entry; license | 161,400; +6% (+9,000); about 4,800; doctoral; DDS/DMD, written and clinical exams; specialties need more training | same | OK |
| Dental hygienists: median / 10th / 90th | $98,100 / $74,880 / $126,050 | same | OK |
| Dental hygienists: jobs, change, openings; entry; license | 225,300; +8% (+17,900); about 15,000; associate's; all states license | same | OK |
| Dental assistants: median / 10th / 90th | $48,070 / $37,130 / $62,250 | same | OK |
| Dental assistants: jobs, change, openings; entry | 388,600; +7% (+28,800); about 53,000; postsecondary nondegree award | same | OK |
| Dental: totals (derived) | 775,300 jobs; 72,800 openings; top tenth over three times the lowest | sums; 337,210 / 89,100 = 3.8 | OK |
| Preschool and childcare center directors | $59,300 / $38,580 / $98,240; 91,900; −3% (−2,900); about 5,200; bachelor's | same | OK |
| Preschool teachers | $38,140 / $28,990 / $61,390; 583,200; +4% (+26,200); about 66,700; associate's; Head Start "at least 50 percent" bachelor's | same | OK |
| Childcare workers | $34,980; $11.66 / $22.12 an hour; 1,010,300; −2% (−19,900); about 150,300; 24% self-employed; CDA renewed every 3 years | same | OK |
| EMTs; paramedics: median / 10th / 90th | $44,470 / $34,130 / $62,500; $60,600 / $44,230 / $84,850 | same | OK |
| EMTs and paramedics: jobs, change, openings | 284,100 (181,900 + 102,200); +6% (+16,400: 10,600 + 5,800); about 18,200 | same | OK |
| Firefighters | $59,280 / $34,910 / $101,040; 355,300; +4% (+13,100); about 26,800 | same | OK |
| Physicians and surgeons | $275,930 / $76,560 / $488,320; 862,800; +4% (+31,300); about 22,100; residency 3–9 years, fellowship 1–3 | same | OK |
| Physician assistants | $135,880 / $99,380 / $190,280; 168,900; +21% (+35,700); about 11,500; master's | same | OK |
| Medical scientists | $103,410 / $64,800 / $177,780; 181,000; +13% (+22,700); about 10,500; Ph.D. or medical degree | same | OK |
| Nurse anesthetists, midwives and practitioners | $134,920 / $102,190 / $224,490; 399,000; +36% (+144,000); about 32,200 | same | OK |
| The same group, by role: median; jobs; change | NP $132,300, 336,300, +41% (+137,800); midwives $134,040, 8,200, +11% (+900); anesthetists $236,590, 54,500, +10% (+5,300) | same | OK |
| Registered nurses | $97,550 / $68,940 / $137,470; 3,465,400; +6% (+194,700); about 180,800; bachelor's; three routes | same | OK |
| LPNs and LVNs | $64,400 / $49,740 / $83,440; 666,900; +3% (+19,700); about 51,800 | same | OK |
| Nursing assistants | $42,260 / $33,940 / $51,980; 1,505,900; +3% (+39,000); 203,300 openings with orderlies | same | OK |
| Dietitians and nutritionists | $76,400 / $49,090 / $103,720; 86,300; +8% (+6,700); about 5,700; RDN needs a master's | same | OK |
| Health education specialists | $64,070 / $42,990 / $118,200; 70,400; +6% (+3,900); about 6,900 | same | OK |
| Food scientists and technologists | $88,720; 14,100; +6% (+900); 2,700 openings (all agricultural and food scientists); no percentiles given | same | OK |
| Veterinarians | $130,100 / $73,920 / $215,700; 91,100; +9% (+8,600); about 3,100 | same | OK |
| Veterinary technologists and technicians | $47,380 / $35,710 / $63,180; 131,400; +9% (+12,300); about 13,400 | same | OK |
| Veterinary assistants and lab animal caretakers | $38,150 / $30,120 / $49,150; 132,100; +9% (+12,000); about 23,200; certification not required | same | OK |
| Veterinary totals (derived) | 354,600 jobs; 39,700 openings; vets earn over 2.5 times what techs earn | sums; 130,100 / 47,380 = 2.75 | OK |
| No Handbook page above names AI in its outlook | yes | none mentions AI | OK |

Other sources:

| Item | Article | Source | Result |
|---|---|---|---|
| Healthcare home: all-jobs median; practitioner group median | $50,980; $86,530 (May 2025) | same | OK |
| News release: date; all-jobs growth | 27 Aug 2026; 3.5% | same | OK |
| News release: healthcare support +13.3%, practitioners +8.0%, fastest; almost one-third of new jobs | yes | same | OK |
| News release: office and administrative support −4.0%, automation tools including AI | yes | same | OK |
| News release: nurse practitioners 41.0%, fastest of all detailed occupations | yes | same | OK |
| AI fact sheet: four groups where changes concentrate; date | as listed; 27 Aug 2026 | same; healthcare not mentioned | OK |
| Exposure page: four levels; quote; date | low, moderate, high, very high; "also known as artificial intelligence or AI"; 30 Nov 2026 | same | OK |
| Machovec, Rieley and Rolen, *MLR*, Feb 2025: medical transcriptionists | core tasks most easily done by GenAI; projected to shrink through 2033 | same (−4.7%) | OK |
| AI and robots bands | as in Check 3 | `catalog/automation-exposure.csv` | OK after fixes |

## Fixes made
- **`articles/dentistry.md`, bands bullet.** Dentists were missing. It now reads "Some exposure: orthodontists. Lower exposure: general dentists; oral and maxillofacial surgeons; prosthodontists; dental hygienists; dental assistants. Other dental specialists are not rated."
- **`articles/medicine.md`, bands bullet.** Physicians and surgeons were missing. It now reads "Some exposure: most physician and surgeon specialties, from family medicine and psychiatry to orthopedic surgery. Lower exposure: anesthesiologists; physician assistants. The catch-all group of other surgeons is not rated."
- **`articles/data/medicine/pay.csv`.** The `soc` cell is now `29-1210;29-1240`, and `onet_soc` lists all 23 O*NET codes in those groups. Before the fix, it covered only 29-1211 to 29-1218. This column is not drawn, so the SVG is unchanged.
- **`articles/nursing.md`, bands bullet.** The advanced practice group was missing. Its three roles are now listed: nurse practitioners and nurse midwives under "some", and nurse anesthetists under "lower".
- **`articles/nursing.md`, `medicine.md`, `emergency-medical-services.md`, openings bullets.** "Most of them to replace people who retire…" became "many of them". BLS says "many".
- **`articles/medicine.md`.** The source page does not say that the physician assistant license exam is national. "Passing a national exam" became "passing a certification exam".
- **`articles/nursing.md`.** The RN license now "takes an approved program and a licensing exam". The page says "a qualifying exam".
- **`articles/emergency-medical-services.md`.** The firefighter route now also gives BLS's typical entry education (postsecondary nondegree award), not only long-term on-the-job training. The crosswalk's rung 100 now reads "critical care training or certification", as in the ladder.
- **`articles/dentistry.md`, crosswalk.** DANB exams now sit at "about rungs 50 and 60". The DANB CDA is at 60 in `ladder.yaml`.

## Follow-ups (not blocking)
1. The brief asks for a `soc` column and says not to use the bands. The drafter kept `soc` and added `onet_soc`, which is what joins to the catalog. The brief's band paragraph is out of date after the 6 Dec 2026 ruling.
2. Jobs that span several O*NET occupations can have mixed bands, and the drafting script (it lists only jobs with a single band) leaves them out. It also builds code lists by prefix, so a broad SOC group such as 29-1210 lost 29-1221 to 29-1229. Fix the script before the next batch.
3. Early childhood cites the all-jobs median to the Healthcare Occupations home page. The number is there, but a reader may expect the Education or Personal Care home.
4. The data links in captions and the "how the bands are made" link point to `github.com/.../blob/main/...`. The data links 404 until this PR merges, as in earlier batches.
5. Non-BLS credential links (CODA, NREMT, CDR, AVMA and others) were not opened. They hold no numbers in the articles and are the same links the ladders cite.

## Web use
26 page fetches, all on bls.gov, each page fetched once: 22 Handbook pages (the Healthcare home and 21 occupation pages), the Employment Projections news release, the AI impacts fact sheet and the exposure categories page, plus the *Monthly Labor Review* article. No web searches. Nothing is left unverified.

## Ready to merge
Yes, as a Draft, once the `checks` run succeeds.
