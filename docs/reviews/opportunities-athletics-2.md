# Review: Opportunities articles, batch athletics-2 (draft)

Reviewed 6 Dec 2026 by the Independent Review thread (did not write the articles). Branch `opportunities/athletics-2`: the drafter's commit `40f8f240` plus the uncommitted edits that added an `onet_soc` column to each `pay.csv` and an "AI and robots, job by job" bullet before each `<!-- automation-exposure -->` marker. Articles: `running-and-athletics`, `skateboarding`, `skiing-field`, `snowboarding-field`, `soccer`, `figure-skating`, `gymnastics` (each with `articles/data/<id>/pay.csv`, `growth.csv`, `charts.json` and two SVGs).

## Verdicts

| Article | Verdict |
|---|---|
| running-and-athletics | PASS |
| skateboarding | PASS WITH FIXES |
| skiing-field | PASS WITH FIXES |
| snowboarding-field | PASS WITH FIXES |
| soccer | PASS |
| figure-skating | PASS WITH FIXES |
| gymnastics | PASS |

No article was rejected. Every number checked matches its source. The most serious problem was in `figure-skating`: dancers are in the table but were missing from the "AI and robots, job by job" bullet, because the script reads only `pay.csv` and dancers are left out of it (BLS gives their pay only by the hour). The other fixes are wording.

## Checks
1. **Build and tests.** After the fixes, `node tools/article-charts.mjs`, `npm run check` (all checks passed, including check 9, voice), `node site/build.mjs` (458 ladders, 3,612 rung pages) and `npm test` (224/224) all pass.
2. **Charts.** `node tools/article-charts.mjs` redraws all 14 SVGs in this batch byte for byte, before and after the fixes; `git status` shows no SVG changes. Every bar label and value in the SVGs matches its CSV row, and every CSV value matches the article tables and the source. The all-jobs bars are gray. Dancers are left out of the figure-skating pay chart (hourly pay only), as the caption says. In `figure-skating/growth.csv`, dancers (+2%) come after the all-jobs row (+3.5%), which is correct for a chart sorted by value.
3. **AI and robots bands.** Each band was checked against `catalog/automation-exposure.csv` (`overall_band`) for the job's `onet_soc`. Each `onet_soc` was checked against the BLS group's own SOC code, and each SOC code has exactly one detailed O*NET code (`.00`) in `catalog/onet-occupations.csv`, so no broad group needs its detailed jobs named by band.
   - "some": athletes 27-2021.00, coaches and scouts 27-2022.00, officials 27-2023.00, athletic trainers 29-9091.00, recreation workers 39-9032.00, recreational protective service workers 33-9092.00 (set by the robot part).
   - "lower": dancers 27-2031.00 (figure-skating only; not in `pay.csv`, added by hand).
   - Every job in each article's table now appears in its bullet. The approved sentence (docs/AUTOMATION-EXPOSURE.md, 6 Dec 2026) is used word for word, in the same form as the merged athletics-1 articles. The method was not reviewed, as instructed.
4. **Rung 100 and crosswalks.** Each article's rung 100 summary and crosswalk sentence was checked against `ladders/<id>/ladder.yaml` (`credential_crosswalk`, `scope`) and `rungs/100.md` (and, for figure-skating and gymnastics, whose tests and levels sit on the rung pages, every rung page's `credentials`). Every rung number matches. Skiing: OEC at 80, AIARE 2 at 90, Alpine Level 3 at 100; U.S. Ski & Snowboard club coach education at 70 matches the yaml ("about rungs 70 to 100"). Snowboarding: ski patrol is an optional path "not covered rung by rung" (scope), and "never teaches technique, park tricks or avalanche rescue" matches the scope. Soccer: rung 100 has no certificate; the license names are marked proposed in the yaml. Skateboarding: one fix (see below).
5. **Wording.** No "kid" or "kids", no exclamation marks, no hype words and no Patrol Family words ("ski patrol" is the allowed profession term; "Super Intelligence" is BLS's own term, quoted). No career advice: each article says so in its Draft line and closes with the sentence that none of this says what any one young person should do. No sentence is copied; the short quotes from the news release and the exposure page are verbatim and attributed. BLS hedges ("may", "often", "nearly all states") are kept as hedges. Links point to the pages that hold the numbers.

## Numbers checked

BLS Occupational Outlook Handbook (May 2025 wages, 2025–35 projections), each page fetched once on 6 Dec 2026:

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| Athletes: median / 10th / 90th | $66,710 / $26,500 / $742,310 | same | OK |
| Athletes: jobs, change, openings | 22,900; +6% (+1,300); about 2,200 | same | OK |
| Athletes: no formal credential; long-term OJT; start young; club, high school, college; few full-time; short careers, little security; review videos; soccer named | yes | yes (modified 27 Aug 2026; no AI mention) | OK |
| Coaches and scouts: median / 10th / 90th | $47,320 / $28,790 / $98,860 | same | OK |
| Coaches and scouts: jobs, change, openings | 298,800; +6% (+18,100); about 36,400 | same | OK |
| Coaches: bachelor's; at least 18, CPR and first aid; safety and fundamentals classes; public high school certification or courses; part-time common; ice skating named; scouts view videos | yes | yes (modified 27 Aug 2026; no AI mention) | OK |
| Officials: median / 10th / 90th | $40,710 / $26,540 / $82,960 | same | OK |
| Officials: jobs, change, openings | 18,200; +5% (+900); about 4,300 | same | OK |
| Officials: high school diploma; up to a year OJT; judge to decide a winner; gymnastics form; video replay; seasonal; other main jobs; register and rules exam | yes | yes (modified 27 Aug 2026; no AI mention) | OK |
| Athletic trainers: median / 10th / 90th | $62,520 / $48,180 / $88,760 | same | OK |
| Athletic trainers: jobs, change, openings | 35,200; +13% (+4,400); about 2,400 | same | OK |
| Athletic trainers: master's; nearly all states license or certify, varying by state; prevent, diagnose, treat muscle and bone injuries | yes | yes (modified 27 Aug 2026; no AI mention) | OK |
| Recreation workers: median / 10th / 90th | $36,560 / $27,600 / $50,410 | same | OK |
| Recreation workers: jobs, change, openings | 346,900; +4% (+15,000); about 67,000 | same | OK |
| Recreation: high school diploma; short-term OJT; some employers require CPR or first aid; may specialize; many part-time, irregular or seasonal | yes | yes (modified 27 Aug 2026; no AI mention) | OK |
| Recreational protective service workers: median / 10th / 90th | $33,580 / $25,780 / $43,970 | same | OK |
| Recreational protective service workers: jobs, change, openings | 162,000; +5% (+8,900); about 45,400 | same | OK |
| Ski patrol: no formal credential; short-term OJT; EMC or wilderness response; rescue or lift training; seasonal, winter; respond, assess, transport down; ski instructors not named | yes | yes (modified 14 Sep 2026; no AI mention) | OK |
| Ski patrol: "often must be certified in first aid" | as written | "Common certifications include CPR and first aid" | Fixed |
| Dancers: median / 10th / 90th (hourly) | $24.80 / $14.88 / $52.30 | same; no yearly pay given | OK |
| Dancers: jobs, change; openings (with choreographers) | 13,800; +2% (+300); about 2,200 | same; openings only for both together | OK |
| Dancers: start young; credential not always required; part-time common | yes | yes (modified 14 Sep 2026; no AI mention) | OK |
| Page dates in Sources (27 Aug; 14 Sep for recreational protective and dancers) | as stated | as stated | OK |

Other sources:

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| Release date; all-jobs growth | 27 Aug 2026; 3.5% | Thursday, 27 Aug 2026; 3.5 percent | OK |
| Generative AI "may limit demand for some jobs" in arts, design, entertainment, sports and media | quote | verbatim | OK |
| AI fact sheet: SOC 27 one of the groups where changes concentrate; date | yes; Aug 2026 | one of four; modified 27 Aug 2026 | OK |
| Exposure page: four levels; two quotes; date | low, moderate, high, very high; updated 30 Nov 2026 | same; both quotes verbatim | OK |
| All-jobs median | $50,980 | shared number from the brief (checked in the Leadership and Reading reviews); Table 1.2 not refetched | OK (not refetched) |
| AI and robots bands (7 jobs) | as listed in Check 3 | `catalog/automation-exposure.csv` | OK after one fix |
| Rung 100 summaries and crosswalks (7 ladders) | as written | `ladder.yaml`, `rungs/*.md` | OK after one fix |

## Fixes made
- **`articles/figure-skating.md`, "AI and robots, job by job".** Added "Lower exposure: dancers." Dancers are the fourth job in the table but were not in `pay.csv` (hourly pay only), so the script gave them no band. `catalog/automation-exposure.csv` rates 27-2031.00 Dancers "lower".
- **`articles/skateboarding.md`, rung 100 sentence.** "Coaches riders to national level, judges with authority" made coaching and judging both required. Rung 100 says "coach riders to national championships or judge at national level". It now reads "coaches riders to national championships or judges at national level".
- **`articles/skiing-field.md` and `articles/snowboarding-field.md`, ski patrol bullet.** "Recreational protective service workers often must be certified in first aid" hardened the Handbook, which says "Common certifications include CPR and first aid". It now says BLS "names CPR and first aid among the common certifications".

## Follow-ups (not blocking)
1. The "AI and robots" script reads only `pay.csv`, so any job left out of it (hourly-pay jobs such as dancers) gets no band. A future version could also read the table or `growth.csv`.
2. The brief's "do not use `catalog/automation-exposure.csv`" paragraph is out of date after the 6 Dec 2026 ruling.
3. The running crosswalk sentence leaves out the NFHS "Coaching Track and Field" certificate (rung 60). The list is a summary, not a full copy; the ladder page has it.
4. The data links in captions and the "how the bands are made" link point to `github.com/.../blob/main/...` and 404 until this PR merges, as in earlier batches.
5. `charts.json` `note` fields are still not drawn in the SVGs (open since the Leadership review).
6. "One of the groups where most of the AI-related changes ... are concentrated" follows the fact sheet's framing; the same wording passed review in athletics-1.

## Web use
10 page fetches, all on bls.gov, each page fetched once: 7 Handbook pages (athletes; coaches and scouts; officials; athletic trainers; recreation workers; recreational protective service workers; dancers and choreographers), the Employment Projections news release, the AI impacts fact sheet and the exposure categories page. About 9 more attempts were refused because the shared 100-an-hour budget was used up; I waited and retried each one. Table 1.2 was not fetched (the all-jobs median is a shared number). Nothing is left unverified. No web searches.

## Ready to merge
Yes, as Drafts, once the `checks` run succeeds.
