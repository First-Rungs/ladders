# Review: Opportunities articles, batch arts-1

Reviewed 6 Dec 2026 by the Independent Review thread (did not write the articles). Branch `opportunities/arts-1`: the drafter's commit plus the coordinator's uncommitted additions (an `onet_soc` column in each `pay.csv` and an "AI and robots, job by job" bullet before each `<!-- automation-exposure -->` marker). Files: `articles/<id>.md` and `articles/data/<id>/*` (two CSVs, `charts.json`, two SVGs each) for six ladders.

## Verdicts

| Article | Verdict |
|---|---|
| `animation` | PASS |
| `architecture` | PASS |
| `audio-production` | PASS WITH FIXES |
| `ceramics` | PASS |
| `comics-and-cartooning` | PASS |
| `dance` | PASS WITH FIXES |

## Checks
1. **Build and tests.** `node tools/article-charts.mjs`, `npm run check`, `node site/build.mjs` and `npm test` all pass after the fixes.
2. **Charts against data.** `node tools/article-charts.mjs` reproduces all twelve committed SVGs byte for byte, before and after the fixes (`git status` shows no SVG change). Every bar label and value in the SVGs matches its CSV row, and every CSV value matches the article table and text. All-jobs bars are the unhighlighted rows. Dance leaves dancers and choreographers out of the yearly pay chart because BLS gives their pay only by the hour, as the brief asks, and says so in the caption.
3. **Sources.** Every BLS Handbook page the articles cite was opened with the web fetch tool on 6 Dec 2026 (one fetch per page) and every number below was checked against it. The pages show May 2025 wages and 2025–35 projections. Pages that name AI were last modified 30 Nov 2026, as the articles say.
4. **Automation exposure bands.** Each band in each "AI and robots, job by job" bullet matches the `overall_band` of the `catalog/automation-exposure.csv` row for the job's `onet_soc` (method not reviewed, as instructed). The bullet wording matches the approved sentence in `docs/AUTOMATION-EXPOSURE.md`.
5. **Rung 100 and crosswalk.** Each article's rung 100 summary matches `ladders/<id>/rungs/100.md`, and every crosswalk rung in the "ladder's own crosswalk" bullet matches `credential_crosswalk` in `ladders/<id>/ladder.yaml`. Each says mappings are proposals until issuers confirm them.
6. **Wording.** No "kid" or "kids", no exclamation marks, no hype words, no emoji. No career advice; each article says it is a picture of the work, not career advice, and ends the AI section with the sentence that none of this says what any one young person should do. No sentence is copied from a source; the short quotes ("little or no change", "is projected to dampen demand", "these productivity gains also allow architects to be more involved in the full building process", "also known as artificial intelligence or AI") are attributed and match the pages. BLS hedges ("may", "some", "about two-thirds") are kept as hedges. Links point to the pages that hold the numbers.

## Numbers checked

BLS Occupational Outlook Handbook (May 2025 wages, 2025–35 projections), fetched 6 Dec 2026:

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| Special effects artists and animators: median / 10th / 90th | $102,030 / $58,600 / $177,110 | same | OK |
| Animators: jobs, change, openings, self-employed | 51,900; 0% (−100), "little or no change"; about 4,200; 63% | same | OK |
| Animators: bachelor's; AI may dampen demand; games, film, TV demand | yes | yes (modified 30 Nov 2026) | OK |
| Art directors: median / 10th / 90th | $114,850 / $64,900 / $213,050 | same | OK |
| Art directors: jobs, change, openings; pace; entry; experience; AI | 140,200; +4% (+5,900); about 12,200; about as fast; bachelor's; 5 years or more; not named | same (modified 29 Oct 2026) | OK |
| Graphic designers: median / 10th / 90th | $62,960 / $39,520 / $104,910 | same | OK |
| Graphic designers: jobs, change, openings; AI and digital presence | 253,100; −2% (−4,200); about 16,000; yes | same (modified 30 Nov 2026) | OK |
| College art, drama and music teachers: median; jobs; change | $78,620; 116,900; +2% (+2,600) | same | OK |
| All postsecondary teachers: openings; doctoral typical; master's at some community colleges; art experience; AI | about 103,300; yes; yes; yes; not named | same (modified 27 Aug 2026) | OK |
| Architects: median / 10th / 90th | $99,280 / $62,300 / $161,420 | same | OK |
| Architects: jobs, change, openings; pace | 124,600; +4% (+5,300); about 6,900; about as fast | same | OK |
| Architects: license in all states and DC; about two-thirds accredited degree; 5-year B.Arch; paid internship about 3 years; continuing education; ARE; NAAB not named | yes | yes | OK |
| Architects: BIM, SI/AI, productivity quote | yes | verbatim (modified 30 Nov 2026) | OK |
| Landscape architects: median / 10th / 90th; jobs; change; openings | $79,870 / $54,770 / $130,190; 23,500; +4% (+1,000); about 1,700 | same | OK |
| Landscape architects: license in all states; water and waterway pollution | yes | yes | OK |
| Interior designers: median / 10th / 90th; jobs; change; openings | $67,190 / $41,420 / $114,140; 97,100; +3% (+2,600); about 7,700 | same | OK |
| Interior designers: state rules; exam needs bachelor's and 2 years | yes | yes | OK |
| Architectural and civil drafters: median; jobs; change | $66,150; 104,100; +5% (+5,400) | same | OK |
| All drafters: 10th / 90th only for all drafters; change; openings; associate's; certification not mandatory; CAD/BIM; early design | yes; +1%; about 14,400; yes; yes; yes; yes | same | OK |
| Broadcast, sound and video technicians: group median / 10th / 90th | $60,150 / $37,130 / $108,440 | same | OK |
| Group jobs, change, openings | 136,600; +1%; about 9,800 | same (+1,700) | OK |
| Sound engineering / broadcast / audio and video technicians: median | $73,130 / $59,570 / $58,100 | same | OK |
| Same three: jobs, change | 15,000, −3% (−500); 24,100, −3% (−800); 87,600, +4% (+3,400) | same | OK |
| Technicians: education range; broadcast associate's; no experience; short-term training; certification may help; video conferencing and digital signs | yes | yes | OK |
| Technicians: SI/AI lets fewer technicians run systems | yes | yes (modified 30 Nov 2026) | OK; "reduce demand" wording removed (see fixes) |
| All-jobs median on the technicians page | $50,980 | $50,980 | OK |
| Music directors and composers: median / 10th / 90th; jobs; change; openings | $73,710 / $39,880 / $165,760; 51,100; +1% (+600); about 4,200 | same | OK |
| Music directors: bachelor's; less than 5 years; funding limits; AI | yes; yes; yes; not named | same (modified 27 Aug 2026) | OK |
| Craft and fine artists: group median / 10th / 90th | $55,290 / $31,490 / $131,810 | same | OK |
| Group jobs, change, openings, self-employed | 53,400; −1%; about 4,300, all replacement; 58% | same | OK |
| Craft artists: median; jobs; change | $46,080; 11,500; +2% (+200) | same | OK |
| Fine artists: median; jobs; change | $55,490; 28,900; −3% (−800) | same | OK |
| Craft and fine artists: education, portfolio, practice, teaching certificate; cartoonists and ceramic artists described; machine-made goods; collectors and museums; SI/AI and illustrators | yes | yes (modified 30 Nov 2026) | OK |
| Industrial designers: median / 10th / 90th; jobs; change; openings; bachelor's; 3D CAD and printers; AI | $83,910 / $53,460 / $139,770; 35,400; +2% (+900); about 2,800; yes; yes; not named | same | OK |
| Writers and authors: median / 10th / 90th; jobs; change; openings; self-employed | $76,910 / $44,310 / $139,870; 140,300; 0% (−500); about 11,900; 65% | same | OK |
| Writers and authors: AI "is projected to dampen demand" | yes | verbatim (modified 30 Nov 2026) | OK |
| Dancers: hourly median / 10th / 90th; jobs; change | $24.80 / $14.88 / $52.30; 13,800; +2% (+300) | same; hourly only | OK |
| Choreographers: hourly median / 10th / 90th; jobs; change | $26.59 / $16.39 / $66.65; 4,700; +3% (+100) | same; hourly only | OK |
| Dancers and choreographers: total jobs; change; openings | 18,600; +2%; about 2,200 | same (+400) | OK |
| Dance: training, credentials, teaching, injuries, outlook factors; AI | yes; not named | same (modified 14 Sep 2026) | OK |
| Fitness trainers: median / 10th / 90th; jobs; change; openings | $47,160 / $28,800 / $83,100; 388,400; +7% (+28,500); about 68,000 | same | OK |
| Fitness trainers: high school diploma; most certified; yoga and Pilates; dance and AI not mentioned | yes | yes (modified 27 Aug 2026) | OK |
| All-jobs median, Arts and Design home | $50,980 | $50,980 | OK |

Other sources:

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| All-jobs growth 3.5%, 2025–35; release 27 Aug 2026 | yes | Shared number from the brief, checked in the Leadership and Reading reviews; not re-fetched here (fetch budget) | OK (shared) |
| BLS AI exposure categories: four levels, quote, exposure is not job loss, updated 30 Nov 2026 | yes | Shared number from the brief; not re-fetched here (fetch budget) | OK (shared) |
| Exposure bands, all 23 job rows in the six pay tables plus dancers and choreographers | as in each article | `catalog/automation-exposure.csv`, `overall_band` by `onet_soc` | OK |
| Rung 100 summaries and crosswalks, six ladders | as in each article | `ladders/<id>/ladder.yaml`, `rungs/100.md` | OK |

## Fixes made
- `articles/audio-production.md`: the AI bullet said BLS "expects this to reduce demand for these workers". The Handbook page says SI "will allow fewer technicians to set up and operate broadcast, lighting, and sound systems"; the extra demand clause could not be confirmed on the page. The bullet now says only that BLS says AI and other advances will let fewer technicians set up and run these systems, and keeps the sentence noting the −3% forecasts beside it.
- `articles/dance.md`: the "AI and robots, job by job" bullet named only the two neighbouring jobs (college arts teachers, fitness trainers), because dancers and choreographers are not in `pay.csv` (hourly pay only) and the script reads `pay.csv`. It left out the two jobs the ladder leads to. Added from `catalog/automation-exposure.csv`: choreographers (27-2032.00, some) and dancers (27-2031.00, lower). The bullet now reads: higher, college art, drama and music teachers; some, choreographers; lower, dancers and fitness trainers and instructors.

## Follow-ups (not blocking)
1. The band script reads only `pay.csv`. Jobs left out of the pay chart (hourly pay, as for dancers and choreographers) drop out of the bands bullet. A later script run should also read `growth.csv`, or `pay.csv` should keep hourly jobs with a flag. Dance's two added bands have no `onet_soc` column in any CSV; their codes are in the ladder's `careers` list.
2. The data links in captions and the "how the bands are made" link point to `github.com/.../blob/main/...` and will 404 until the pull request merges.
3. Writers and authors are linked as `/OOH/` while the other pages use `/ooh/`; both resolve. Normalise in a later pass.
4. `charts.json` `note` fields are still not drawn in the SVGs (open from the Leadership review).
5. Ceramics and comics share the craft and fine artists group figures (53,400 jobs; 4,300 openings). Neither divides them; both footnote that the range and openings are group figures.

## Web use
24 WebFetch calls, of which 16 succeeded and 8 were refused by the shared 100-an-hour budget and retried after waiting. One successful fetch per BLS page: Handbook pages for special effects artists and animators, art directors, graphic designers, postsecondary teachers, architects, landscape architects, interior designers, drafters, broadcast, sound and video technicians, music directors and composers, craft and fine artists, industrial designers, writers and authors, dancers and choreographers, fitness trainers and instructors, and the Arts and Design home. The news release and the AI exposure categories page were not re-fetched; their figures are the brief's shared numbers. No web searches.

## Ready to merge
Yes, as Drafts, once the `checks` run succeeds.
