# Review: Opportunities articles, batch athletics-1 (draft)

Reviewed 6 Dec 2026 by the Independent Review thread (did not write the articles). Branch `opportunities/athletics-1`: the drafter's commit `d42dca5` plus the uncommitted edits that added an `onet_soc` column to each `pay.csv` and an "AI and robots, job by job" bullet before each `<!-- automation-exposure -->` marker. Articles: `aquatics`, `cheerleading`, `climbing`, `cycling`, `fitness-and-strength`, `ice-hockey`, `martial-arts` (each with `articles/data/<id>/pay.csv`, `growth.csv`, `charts.json` and two SVGs).

## Verdicts

| Article | Verdict |
|---|---|
| aquatics | PASS WITH FIXES |
| cheerleading | PASS WITH FIXES |
| climbing | PASS WITH FIXES |
| cycling | PASS WITH FIXES |
| fitness-and-strength | PASS WITH FIXES |
| ice-hockey | PASS WITH FIXES |
| martial-arts | PASS WITH FIXES |

No article was rejected. Every number checked matches its source. The fixes are wording: the band lists, one crosswalk range, and one ladder reference.

## Checks
1. **Build and tests.** After the fixes, `node tools/article-charts.mjs`, `npm run check` (all checks passed, including check 9, voice), `node site/build.mjs` (387 ladders, 2,925 rung pages) and `npm test` (187/187) all pass.
2. **Charts.** `node tools/article-charts.mjs` redraws all 14 SVGs in this batch byte for byte. `git status` shows no SVG changes. The fixes did not touch any value that is drawn. Every pay and growth value in the CSVs matches the article tables and the source. The all-jobs bars are not highlighted. In `martial-arts/growth.csv`, self-enrichment teachers (+3%) come after the all-jobs row (+3.5%), which is correct for a chart sorted by value.
3. **AI and robots bands.** Each band was checked against `catalog/automation-exposure.csv` (`overall_band`) for the job's `onet_soc`. All 10 distinct jobs match:
   - "some": athletes 27-2021.00, coaches 27-2022.00, officials 27-2023.00, exercise physiologists 29-1128.00, athletic trainers 29-9091.00, recreation workers 39-9032.00, and lifeguards 33-9092.00 (set by the robot part).
   - "lower": fitness trainers 39-9031.00.
   - Self-enrichment teachers (25-3021) have no `onet_soc`. They are not in `catalog/careers.csv`, so they have no band. The article now says so.
   - The approved sentence (docs/AUTOMATION-EXPOSURE.md, 6 Dec 2026) is used word for word. The method was not reviewed, as instructed.
4. **Rung 100 and crosswalks.** Each article's rung 100 summary and crosswalk sentence was checked against `ladders/<id>/ladder.yaml` (`credential_crosswalk`, `scope`) and `rungs/100.md`. All agree except two points, both fixed (see below). Cheerleading's "about rungs 90 to 100" for US National Team selection matches the yaml note. Ice Hockey's officiating at about rung 50 matches the scope. Fitness correctly ends its crosswalk at rung 80 (CSCS), the highest mapped rung. Ladders named as homes for other work exist: `bicycle-mechanics` and `outdoor-leadership-and-guiding`. No `coaching` ladder exists yet.
5. **Wording.** No "kid" or "kids", no exclamation marks, no hype words and no Patrol Family words. "Ski patrol" is the allowed profession term, and "Super Intelligence" is BLS's own term, quoted. There is no career advice: each article says so in its Draft line and closes with the sentence that none of this says what any one young person should do. No sentence is copied. The short quotes from the news release and the exposure page are verbatim and attributed. BLS-tracking phrases (for example "few people make a full-time living") are paraphrased and attributed. Links point to the pages that hold the numbers.

## Numbers checked

BLS Occupational Outlook Handbook (May 2025 wages, 2025–35 projections), each page fetched once on 6 Dec 2026:

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| Coaches and scouts: median / 10th / 90th | $47,320 / $28,790 / $98,860 | same | OK |
| Coaches and scouts: jobs, change, openings | 298,800; +6% (+18,100); about 36,400 | same | OK |
| Coaches: bachelor's; 18 and CPR/first aid; safety or coaching classes; public high school certification or courses; sport-specific certification | yes | yes (modified 27 Aug 2026; no AI mention) | OK |
| Athletes: median / 10th / 90th | $66,710 / $26,500 / $742,310 | same | OK |
| Athletes: jobs, change, openings | 22,900; +6% (+1,300); about 2,200 | same | OK |
| Athletes: no formal credential; long-term OJT; start young (clubs, school, college, lessons, camps); few full-time; short careers | yes | yes (modified 27 Aug 2026; no AI mention) | OK |
| Officials: median / 10th / 90th | $40,710 / $26,540 / $82,960 | same | OK |
| Officials: jobs, change, openings | 18,200; +5% (+900); about 4,300 | same | OK |
| Officials: high school diploma; up to a year OJT; register with the state body; rules exam; yearly training to renew; part-time and seasonal; other main jobs; video replay | yes | yes (moderate-term OJT; modified 27 Aug 2026; no AI mention) | OK |
| Fitness trainers: median / 10th / 90th | $47,160 / $28,800 / $83,100 | same | OK |
| Fitness trainers: jobs, change, openings | 388,400; +7% (+28,500); about 68,000 | same | OK |
| Fitness: high school diploma; short-term OJT; degree preferred; certified before working with clients; CPR/first aid/AED; 15% self-employed; part-time, nights, weekends; growth reasons; stationary bicycles | yes | yes (modified 27 Aug 2026; no AI mention) | OK |
| Recreation workers: median / 10th / 90th | $36,560 / $27,600 / $50,410 | same | OK |
| Recreation workers: jobs, change, openings | 346,900; +4% (+15,000); about 67,000 | 361,900 − 15,000 = 346,900; 4%; 67,000 | OK |
| Recreation: high school diploma; short-term OJT; CPR, driver's license, background check; may specialize in swimming; most full time, many part-time or seasonal; mostly replacement openings | yes | yes (modified 27 Aug 2026; no AI mention) | OK |
| Lifeguards and related: median / 10th / 90th | $33,580 / $25,780 / $43,970 | same | OK |
| Lifeguards and related: jobs, change, openings | 162,000; +5% (+8,900); about 45,400 | same | OK |
| Lifeguards: no formal credential; short-term OJT; certification; CPR/first aid; minimum age; background check; swim test; part-time; seasonal | yes | yes (modified 14 Sep 2026; no AI mention) | OK |
| Athletic trainers: median / 10th / 90th | $62,520 / $48,180 / $88,760 | same | OK |
| Athletic trainers: jobs, change, openings | 35,200; +13% (+4,400); about 2,400 | 39,600 − 4,400 = 35,200; 13%; 2,400 | OK |
| Athletic trainers: master's from accredited program; nearly all states license or certify; exam; continuing education | yes | yes (modified 27 Aug 2026; no AI mention) | OK |
| Exercise physiologists: median / 10th / 90th | $59,460 / $42,760 / $80,560 | same | OK |
| Exercise physiologists: jobs, change, openings | 21,200; +13% (+2,700); about 1,400 | same | OK |
| Exercise physiologists: bachelor's; Louisiana license; BLS or ACLS | yes | yes (modified 29 Oct 2026; no AI mention) | OK |
| Choreographers: median hourly; jobs | $26.59; about 4,700 | same (modified 14 Sep 2026) | OK |
| Self-enrichment teachers: median; jobs; change | $46,800; 419,100; +3% (+14,600); no range or openings | same; table gives only median and change | OK |
| "Pages updated 27 Aug and 14 Sep" (aquatics), "between 27 Aug and 29 Oct" (fitness), "all updated 27 Aug" (climbing, cycling) | as stated | as stated | OK |
| All-jobs median | $50,980 | $50,980, May 2025 (Entertainment and Sports home; also on the coaches, athletes and lifeguard pages) | OK |
| Entertainment and Sports home: athletes and coaches median (cycling Pay bullet) | $66,710; $47,320 | same | OK |

Other sources:

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| Release date; all-jobs growth | 27 Aug 2026; 3.5% | Thursday, 27 Aug 2026; 3.5 percent | OK |
| Generative AI "may limit demand for some jobs" in arts, design, entertainment, sports and media | quote | verbatim | OK |
| Personal care and service and protective service not named for AI | yes | not named | OK |
| Health care support and practitioners: almost a third of new jobs (fitness) | yes | "almost one-third of all new jobs created through 2035" | OK |
| AI fact sheet: SOC 27 one of the groups where changes concentrate; date | yes; Aug 2026 | one of four; modified 27 Aug 2026 | OK |
| Exposure page: four levels; two quotes; date | low, moderate, high, very high; updated 30 Nov 2026 | same; both quotes verbatim | OK |
| SOC 25-3021 definition (martial-arts) | self-enrichment or recreation, not job, degree, competition or fitness; coaches and fitness instructors excluded | same | OK |
| AI and robots bands (10 jobs) | as listed in Check 3 | `catalog/automation-exposure.csv` | OK |
| Rung 100 summaries and crosswalks (7 ladders) | as written | `ladder.yaml`, `rungs/100.md` | OK after two fixes |

## Fixes made
- **All seven articles, "AI and robots, job by job".** The job lists were hard to parse because job names that contain "and" were joined with "and". For example, "coaches and scouts and umpires, referees and other sports officials (some exposure)". Each list now names the band first and separates the jobs with semicolons. For example: "some exposure for athletes and sports competitors; coaches and scouts; and umpires, referees and other sports officials. Lower exposure for fitness trainers and instructors."
- **All seven articles, the same bullet.** It now names the three bands: "(higher, some and lower)".
- **`articles/martial-arts.md`, crosswalk.** The sentence put "regional coaching and judging licenses" at about rung 60. The ladder maps the USA Karate regional judge licenses (Kata Judge C, Kumite Judge B) to rung 50. It now reads "first dan, USA Wrestling Copper certification or a regional USA Karate judging license (about rung 50), through regional coaching and refereeing licenses (about rung 60)".
- **`articles/martial-arts.md`, bands bullet.** Added "Self-enrichment teachers are not yet in the First Rungs career list and have no band." Without it, the fifth job in the table was silently missing from the list.
- **`articles/aquatics.md`.** "Coaching as a career belongs to the Coaching ladder" now says "a Coaching ladder". No `coaching` ladder exists yet, and the other articles in the batch already say "a Coaching ladder".
- **`articles/cycling.md`.** The two-job "some" list reads "athletes and sports competitors, and for coaches and scouts".

## Follow-ups (not blocking)
1. The brief asks for a `soc` column. The drafter kept `soc` and added `onet_soc`, which is what joins to `catalog/automation-exposure.csv`. Both are filled in correctly. The brief's "do not use the bands" paragraph is now out of date, after the 6 Dec 2026 ruling.
2. Self-enrichment teachers (25-3021.00) are not in `catalog/careers.csv`, so they have no band. Add the job to the catalog if martial arts and other teaching-for-recreation fields should show one.
3. The "how the bands are made" link and the data links in captions point to `github.com/.../blob/main/...`. The data links 404 until this PR merges, as in earlier batches.
4. In the officials row, "judge performances to decide a winner" applies to some sports only, as BLS words it. It is acceptable as a short summary.
5. `charts.json` `note` fields are still not drawn in the SVGs (open since the Leadership review).

## Web use
15 page fetches, all on bls.gov, each page fetched once: 9 Handbook pages (coaches and scouts; athletes; officials; fitness trainers; recreation workers; recreational protective service workers; athletic trainers; exercise physiologists; dancers and choreographers), the Data for Occupations Not Covered in Detail table, the Entertainment and Sports home, the Employment Projections news release, the AI impacts fact sheet, the exposure categories page and the OEWS 25-3021 definition. 14 more attempts were refused because the shared 100-an-hour budget was used up. I waited and retried; nothing was left unverified. No web searches.

## Ready to merge
Yes, as Drafts, once the `checks` run succeeds.
