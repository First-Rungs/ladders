# Review: Opportunities articles, batch arts-2

Reviewed 6 Dec 2026 by the Independent Review thread (did not write the articles). Branch `opportunities/arts-2`: the drafter's commit plus the coordinator's uncommitted additions (an `onet_soc` column in each `pay.csv` and an "AI and robots, job by job" bullet before each `<!-- automation-exposure -->` marker). Files: `articles/<id>.md` and `articles/data/<id>/*` (two CSVs, `charts.json`, two SVGs each) for six ladders.

## Verdicts

| Article | Verdict |
|---|---|
| `drawing-and-painting` | PASS |
| `fiber-arts` | PASS |
| `filmmaking` | PASS WITH FIXES |
| `graphic-design` | PASS WITH FIXES |
| `illustration` | PASS |
| `industrial-design` | PASS WITH FIXES |

## Checks
1. **Build and tests.** `node tools/article-charts.mjs`, `npm run check` (all checks passed, including check 9, voice), `node site/build.mjs` (458 ladders, 3,612 rung pages) and `npm test` (224 pass, 0 fail) all pass after the fixes.
2. **Charts against data.** `node tools/article-charts.mjs` was rerun before and after the fixes. `git status` shows no SVG change either time, so the twelve committed SVGs match their CSVs. The `onet_soc` column and the pay-range columns are not drawn. Every `pay.csv` and `growth.csv` value matches the article table and text. The all-jobs rows are the unhighlighted bars ($50,980; +3.5%).
3. **Sources.** Every BLS Handbook page the articles cite, and the BLS AI fact sheet, was opened once with the web fetch tool and every number below was checked against it. The pages show May 2025 wages and 2025–35 projections. The pages that name AI (craft and fine artists, special effects artists and animators, graphic designers, web developers and digital designers) were last modified 30 Nov 2026, as the articles say.
4. **AI exposure bands.** Each band in the six "AI and robots, job by job" bullets matches the `overall_band` in `catalog/automation-exposure.csv` for the job's `onet_soc` (method not reviewed; approved by Jordan on 6 Dec 2026). Every job in each article's table is named in its bullet; all table jobs are in `pay.csv`, so none dropped out. Each `onet_soc` list was checked against the O*NET codes under the BLS group's SOC code (`catalog/onet-occupations.csv`). Three lists were incomplete. Producers and directors (27-2012) is a broad group with mixed bands; the other two groups carry one band (see Fixes).
5. **Rung 100 and crosswalk.** Each article's rung 100 summary matches `ladders/<id>/rungs/100.md` and the ladder summary, and every crosswalk rung matches `credential_crosswalk` in `ladders/<id>/ladder.yaml` (including the ranges "rungs 90 to 100" for the Student Academy Awards finalist and "rungs 80 to 90" for the CSUMB certificate, taken from the notes). Graphic Design maps nothing to rung 100, and the article says so. Each says mappings are proposals until issuers confirm them.
6. **Wording.** No "kid" or "kids", no exclamation marks, no hype words, no emoji. No career advice; each article says it is a picture of the work and ends the AI section with the sentence that none of this says what any one young person should do. No sentence is copied from a source; the short quotes ("most fine artists", "also known as artificial intelligence or AI") are attributed and match. BLS hedges ("may", "some", "may limit") stay hedges. Links point to the pages that hold the numbers.

## Numbers checked

BLS Occupational Outlook Handbook (May 2025 wages, 2025–35 projections), fetched 6 Dec 2026:

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| Craft and fine artists: group 10th / 90th; openings, all replacement; self-employed | $31,490 / $131,810; about 4,300; 58% | same | OK |
| Fine artists: median; jobs; change | $55,490; 28,900; −3% (−800) | same | OK |
| Craft artists: median; jobs; change | $46,080; 11,500; +2% (+200) | same | OK |
| Craft and fine artists: "most fine artists" pursue postsecondary education; no experience; long-term training; other job to support art; galleries, dealers, fairs, online; earnings vary; commissions and choosing projects; collectors and museums; machine-made imitations; locally made goods; degrees in fine and performing arts | yes | yes | OK |
| Craft and fine artists: SI/AI illustrations may compete with illustrators, reducing jobs; modified | yes; 30 Nov 2026 | same | OK |
| Art directors: median / 10th / 90th | $114,850 / $64,900 / $213,050 | same | OK |
| Art directors: jobs, change, openings; self-employed; bachelor's; 5 years or more; prior jobs; AI | 140,200; +4% (+5,900); about 12,200; 62%; yes; yes; graphic designers, illustrators, copy editors, photographers; not named | same (modified 29 Oct 2026) | OK |
| Special effects artists and animators: median / 10th / 90th | $102,030 / $58,600 / $177,110 | same | OK |
| Animators: jobs, change, openings; self-employed; bachelor's; no experience; AI may reduce demand | 51,900; 0% (−100); about 4,200; 63%; yes; yes; yes | same ("may dampen demand"; modified 30 Nov 2026) | OK |
| Graphic designers: median / 10th / 90th; all-jobs median | $62,960 / $39,520 / $104,910; $50,980 | same | OK |
| Graphic designers: jobs, change, openings; self-employed; bachelor's; no experience; no training | 253,100; −2% (−4,200); about 16,000; 20%; yes; yes; yes | same | OK |
| Graphic designers: AI tools more productive, reduce need; still needed for layouts and branding | yes | same (modified 30 Nov 2026) | OK |
| College art, drama and music teachers: median; jobs; change; no subject openings or range | $78,620; 116,900; +2% (+2,600); yes | same | OK |
| Postsecondary teachers: Ph.D. typical; community colleges may hire with a master's | yes | same (modified 27 Aug 2026) | OK |
| Fashion designers: median / 10th / 90th | $80,960 / $39,490 / $146,870 | same | OK |
| Fashion designers: jobs, change, openings; self-employed; bachelor's; no experience; influencers, direct online sales, eco- and vegan-friendly materials; AI | 32,700; 0% (0), little or no change; about 2,500; 36%; yes; yes; yes; not named | same (modified 27 Aug 2026) | OK |
| Producers and directors: median / 10th / 90th | $90,360 / $45,780 / $198,540 | same | OK |
| Producers and directors: jobs, change, openings; self-employed; bachelor's and fields; less than 5 years; assistants, low-profile jobs, internships; MFA for stage directors; video advertising, streaming; AI | 181,000; +4% (+7,300); about 12,100; 20%; yes; yes; yes; yes; yes; not named | same (modified 29 Oct 2026) | OK |
| Film and video editors: median / 10th / 90th; jobs; change | $75,420 / $40,280 / $148,550; 39,400; +4% (+1,500) | same | OK |
| Camera operators: median / 10th / 90th; jobs; change | $74,990 / $38,520 / $135,180; 32,600; +1% (+400) | same | OK |
| Editors and camera operators: openings for the group only; self-employed; bachelor's; no experience; work online brings recognition; AI | about 5,600; 35% and 35%; yes; yes; yes; not named | same (modified 27 Aug 2026) | OK |
| Web and digital interface designers: median; 10th / 90th | $104,000; blank in draft | $104,000; $53,750 / $201,550 | Fixed (range added) |
| Web and digital interface designers: jobs, change; group openings; bachelor's; no experience; no training | 132,700; +6% (+8,000); about 13,600; yes | same | OK |
| Web developers and digital designers: AI may make workers more productive, let workers in other jobs do basic web tasks, soften growth | yes | same (modified 30 Nov 2026) | OK |
| Industrial designers: median / 10th / 90th | $83,910 / $53,460 / $139,770 | same | OK |
| Industrial designers: jobs, change, openings; bachelor's; no experience; computers a major tool; more than 360 accredited institutions; growth drivers; AI | 35,400; +2% (+900); about 2,800; yes; yes; yes; yes; yes; not named | same (modified 27 Aug 2026) | OK |
| Mechanical engineers: median / 10th / 90th | $104,110 / $73,990 / $164,340 | same | OK |
| Mechanical engineers: jobs, change, openings; bachelor's; no experience; license for those who sell services to the public, all states and DC; not for entry level; AI | 298,500; +11% (+33,500); about 17,800; yes; yes; yes; yes; not named | same (modified 27 Aug 2026) | OK |
| Mechanical drafters: median; jobs; change | $71,550; 42,100; −6% (−2,500) | same | OK |
| All drafters: 10th / 90th; openings; associate's; CAD and BIM lead to fewer jobs for many types of drafters, more productive, engineers and architects do tasks; AI | $46,700 / $102,590; about 14,400; yes; yes; not named | same (modified 29 Oct 2026) | OK |

Other sources:

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| BLS AI fact sheet: arts, design, entertainment, sports and media one of four groups where changes concentrate; date | yes; Aug 2026 | yes (SOC 27, one of four bullets); modified 27 Aug 2026 | OK |
| All-jobs growth 3.5%, 2025–35; release 27 Aug 2026 | yes | Shared number from the brief, checked in the Leadership and Reading reviews; not re-fetched (fetch budget) | OK (shared) |
| BLS AI exposure categories: four levels, quote, exposure is not job loss, updated 30 Nov 2026 | yes | Shared number from the brief; not re-fetched (fetch budget) | OK (shared) |
| Exposure bands, all 24 table rows in the six articles, plus the three talent, programming and technical director codes | as in each article | `catalog/automation-exposure.csv`, `overall_band` by `onet_soc` | OK after fixes |
| Rung 100 summaries and crosswalks, six ladders | as in each article | `ladders/<id>/ladder.yaml`, `rungs/100.md` | OK |

## Fixes made
- `articles/filmmaking.md` and `articles/data/filmmaking/pay.csv`: producers and directors (SOC 27-2012) is a broad group whose O*NET jobs carry different bands. The `onet_soc` cell listed only 27-2012.00 (some). It now lists 27-2012.00;27-2012.03;27-2012.04;27-2012.05. The bullet now says BLS counts producers and directors as one group whose detailed jobs fall in two bands, and names them: higher exposure, talent directors (27-2012.04); some exposure, producers and directors, media programming directors, and media technical directors and managers.
- `articles/graphic-design.md` and `articles/data/graphic-design/pay.csv`:
  - BLS gives a pay range for web and digital interface designers ($53,750 to $201,550). The draft left the cells blank and the footnote said the range was "not included here". The range is now in the table and in `pay.csv` (`low10`, `high10`; not drawn), and the footnote clause is removed.
  - `onet_soc` for web and digital interface designers (15-1255) now lists 15-1255.00;15-1255.01 (Video Game Designers sits in the same SOC code). Both are higher, so the bullet is unchanged.
- `articles/data/industrial-design/pay.csv`: `onet_soc` for mechanical engineers (17-2141) now lists 17-2141.00;17-2141.01;17-2141.02 (fuel cell and automotive engineers sit in the same SOC code). All three are higher, so the bullet is unchanged.

No SVG changed after the fixes were drawn.

## Follow-ups (not blocking)
1. The band script takes only the `.00` code for each SOC. It should list every O*NET code under the SOC and report a mixed group, as here for producers and directors. Multi-code cells use `;`, as in the food batch.
2. The data links in captions and the "how the bands are made" link point to `github.com/.../blob/main/...` and will 404 until the pull request merges.
3. The producers and directors page says workers typically need several years of on-set experience, while its Quick Facts list less than 5 years. The article uses the Quick Facts figure; both are true to the page.
4. `charts.json` `note` fields are still not drawn in the SVGs (open from the Leadership review).
5. Drawing and Painting and Illustration share the fine artists group figures (range and 4,300 openings for all craft and fine artists); both footnote this and neither divides them.

## Web use
22 WebFetch calls, of which 13 succeeded and 9 were refused by the shared 100-an-hour budget and retried after waiting. One successful fetch per page: BLS Handbook pages for craft and fine artists, art directors, special effects artists and animators, graphic designers, postsecondary teachers, fashion designers, producers and directors, film and video editors and camera operators, web developers and digital designers, industrial designers, mechanical engineers and drafters (12 pages), and the BLS AI impacts fact sheet. The news release and the AI exposure categories page were not re-fetched; their figures are the brief's shared numbers. No web searches. Nothing was left unverified.

## Ready to merge
Yes, as Drafts, once the `checks` run succeeds.
