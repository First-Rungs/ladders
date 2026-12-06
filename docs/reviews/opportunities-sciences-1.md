# Review: Opportunities articles, batch sciences-1 (drafts)

Reviewed 6 Dec 2026 by the Independent Review thread (did not write the articles). Branch `opportunities/sciences-1`. Files: `articles/<id>.md` and `articles/data/<id>/*` (`pay.csv`, `growth.csv`, `charts.json`, two SVGs) for astronomy, bioinformatics, biology, botany-and-plant-science, chemistry and ecology-and-wildlife-biology. The review also covers the coordinator's later edits: the `onet_soc` column in each `pay.csv` and the "AI and robots, job by job" bullet before each `<!-- automation-exposure -->` marker.

## Verdicts

| Article | Verdict |
|---|---|
| Astronomy | PASS |
| Bioinformatics | PASS WITH FIXES |
| Biology | PASS WITH FIXES |
| Botany and Plant Science | PASS WITH FIXES |
| Chemistry | PASS WITH FIXES |
| Ecology and Wildlife Biology | PASS WITH FIXES |

No article is rejected. Every BLS number in the six articles matches its Handbook page. The fixes are about wording: growth rates that BLS calls "about as fast as the average" were described as "faster", one paraphrase went beyond what BLS says, and four table descriptions tracked the Handbook's wording too closely.

## Checks
1. **Build and tests.** `node tools/article-charts.mjs`, `npm run check` (all checks passed, including check 9, voice), `node site/build.mjs` and `npm test` pass after the fixes.
2. **Charts against data.** `node tools/article-charts.mjs` reproduces all twelve SVGs byte for byte, before and after the fixes; `git status` shows no SVG changes. Every `pay.csv` and `growth.csv` value matches the article tables and text. The all-jobs bar is gray (`highlight` 0) in every chart. Jobs without a 10th/90th percentile (college teachers; soil and plant scientists) leave those columns blank and say why in a footnote.
3. **AI exposure bands.** Each `onet_soc` is the job's SOC code plus `.00`, and each band in the "AI and robots, job by job" bullet matches `overall_band` in `catalog/automation-exposure.csv` for that row (22 jobs; table below). No broad group with mixed bands is used. Only the band was checked, not the method, as the brief asks.
4. **Sources.** Each figure was checked on the cited BLS page with the web fetch tool on 6 Dec 2026. The pages show May 2025 wages and 2025–35 projections.
5. **Rung 100 and crosswalk.** Each article's rung 100 summary matches `ladders/<id>/rungs/100.md` (Biology's "people and animals" matches the rung's own summary). Each crosswalk bullet matches `credential_crosswalk` in `ladder.yaml` rung for rung; summaries leave out some entries (for example Astronomy's Universe Sampler at 25 and Lunar at 30, Ecology's Fish and Wildlife Management at 30) but misplace none. Each "Beyond 100" claim matches the ladder's note.
6. **Wording.** No "kid"/"kids", hype words or exclamation marks. No career advice; each article says it is not career advice and ends with the sentence that none of this says what any one young person should do. BLS hedges ("may need", "may be limited", "several states may") are kept as hedges. Short quotes are attributed and verbatim.
7. **Links.** Each number links to the Handbook page that holds it; the all-jobs median links to the Physicists and Astronomers page, which shows $50,980 (total, all occupations).

## Numbers checked

BLS Occupational Outlook Handbook (May 2025 wages, 2025–35 projections):

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| Astronomers: median / 10th / 90th | $128,820 / $78,010 / $195,190 | same | OK |
| Astronomers: jobs, change | 2,400; +8% (+200) | same | OK |
| Physicists: median / 10th / 90th | $172,250 / $82,110 / $274,110 | same | OK |
| Physicists: jobs, change | 23,200; +7% (+1,700) | same | OK |
| Physicists and astronomers: openings; entry education | about 1,500 (together); doctoral or professional | same | OK |
| Physicists and astronomers page: all-jobs median | $50,980 | $50,980 | OK |
| Aerospace engineers: median / 10th / 90th | $134,960 / $86,700 / $205,890 | same | OK |
| Aerospace engineers: jobs, change, openings | 68,700; +8% (+5,700); about 3,800 | same | OK |
| Aerospace engineers: bachelor's; no license at entry; PE later | yes | yes | OK |
| Postsecondary teachers: medians, physics / biology / chemistry / agricultural sciences | $100,310 / $84,620 / $93,250 / $98,700 | same | OK |
| Postsecondary teachers: jobs and change, same four subjects | 16,400, +2% (+400); 62,000, +7% (+4,500); 24,900, +2% (+600); 10,900, +3% (+300) | same | OK |
| Postsecondary teachers (all): openings; Ph.D. typical, community colleges may hire with a master's | about 103,300; yes | same | OK |
| Biochemists and biophysicists: median / 10th / 90th | $127,410 / $74,290 / $201,110 | same | OK |
| Biochemists and biophysicists: jobs, change, openings; entry | 35,200; +12% (+4,300); about 2,900; doctoral | same | OK |
| Biochemists page: bioinformaticians; graduate courses in bioinformatics; modeling software for 3-D protein structures | yes | yes | OK |
| Data scientists: median / 10th / 90th | $120,230 / $67,240 / $199,130 | same | OK |
| Data scientists: jobs, change, openings; entry | 275,600; +35% (+95,400); about 24,800; bachelor's | same | OK |
| Data scientists: machine learning; AI-based systems in workflows; page date | yes; yes; 30 Nov 2026 | yes (firms integrating SI/AI-based systems); modified 30 Nov 2026 | OK; wording fixed |
| Statisticians: median / 10th / 90th | $105,650 / $64,000 / $174,050 | same | OK |
| Statisticians: jobs, change; openings (with mathematicians) | 31,300; +11% (+3,400); about 2,000 | same | OK |
| Statisticians: master's typical, some entry jobs accept a bachelor's; biostatisticians in drug companies, public health agencies, hospitals | yes | yes | OK |
| Medical scientists: median / 10th / 90th | $103,410 / $64,800 / $177,780 | same | OK |
| Medical scientists: jobs, change, openings; entry; licensing | 181,000; +13% (+22,700); about 10,500; doctoral; licensed only if they practice medicine | same | OK |
| Biological technicians: median / 10th / 90th | $57,510 / $40,330 / $84,940 | same | OK |
| Biological technicians: jobs, change, openings; entry; software to collect, analyze and model data | 74,400; +7% (+5,500); about 9,400; bachelor's; yes | same | OK |
| Microbiologists: median / 10th / 90th | $87,990 / $54,670 / $150,000 | same | OK |
| Microbiologists: jobs, change, openings; entry | 20,100; +6% (+1,300); about 1,500; bachelor's | same | OK |
| Zoologists and wildlife biologists: median / 10th / 90th | $76,780 / $49,100 / $126,440 | same | OK |
| Zoologists and wildlife biologists: jobs, change, openings; entry | 19,500; +4% (+700); about 1,400; bachelor's | same; BLS calls it "about as fast as the average" | OK; wording fixed |
| Zoologists: quotes "may need a master's degree for higher level jobs", "may be limited by budgetary constraints"; Ph.D. to lead research; GIS and modeling software | yes | verbatim | OK |
| Soil and plant scientists: median; jobs, change | $78,850; 19,900, +7% (+1,300) | same | OK |
| Agricultural and food scientists (group): 10th / 90th; openings | $48,730 / $142,300; about 2,700 | same | OK |
| Agricultural and food scientists: quote "employers may prefer or require…"; Ph.D. for some research; license | yes; yes; "may need a state license" | verbatim; yes; "may need a license" (no "state") | Fixed |
| Conservation scientists: median / 10th / 90th; jobs, change | $73,010 / $47,550 / $110,410; 27,700, +5% (+1,500) | same | OK |
| Foresters: median / 10th / 90th; jobs, change | $76,400 / $50,790 / $109,700; 13,200, +2% (+300) | same | OK |
| Conservation scientists and foresters: openings; bachelor's in forestry, natural resources or related; "several states may require" credentials, some must be licensed; drones, aerial photographs, satellite images, GIS | about 3,000 (together); yes; yes; yes | same; group growth 4%, "about as fast as the average" | OK |
| Chemists: median / 10th / 90th; jobs, change | $91,240 / $58,460 / $160,830; 84,900, +6% (+5,500) | same | OK |
| Materials scientists: median / 10th / 90th; jobs, change | $117,790 / $66,820 / $197,290; 8,600, +8% (+700) | same | OK |
| Chemists and materials scientists: openings; bachelor's; quote "may need a master's degree or Ph.D. …"; modeling and simulation; theoretical chemists and AI; page date | about 6,500 (together); yes; yes; yes; yes; 30 Nov 2026 | same | OK |
| Chemical technicians: median / 10th / 90th | $60,390 / $41,740 / $92,040 | same | OK |
| Chemical technicians: jobs, change, openings; associate's and moderate-term on-the-job training | 60,000; +5% (+3,000); about 7,600; yes | same | OK |
| Chemical engineers: median / 10th / 90th | $125,040 / $79,420 / $182,880 | same | OK |
| Chemical engineers: jobs, change, openings; bachelor's; no license at entry; PE steps; each state issues its own | 21,900; +5% (+1,000); about 1,100; yes; yes; yes; yes | same | OK |
| Environmental scientists and specialists: median / 10th / 90th | $82,220 / $52,520 / $140,010 | same | OK |
| Environmental scientists and specialists: jobs, change, openings; entry | 93,400; +6% (+5,700); about 7,300; bachelor's | same | OK |
| "Do not mention AI or automation": physicists and astronomers, aerospace engineers, postsecondary teachers, biochemists, statisticians, medical scientists, microbiologists, zoologists, agricultural and food scientists, conservation scientists and foresters, chemical technicians, chemical engineers, environmental scientists, biological technicians | yes | none of these pages uses AI, artificial intelligence, machine learning or automation | OK |

Other sources:

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| All-jobs growth, 2025–35; release date | 3.5%; 27 Aug 2026 | 3.5 percent; Thursday, 27 Aug 2026 | OK |
| Exposure page: four levels; quote; exposure is not job loss; date | low, moderate, high, very high; "also known as artificial intelligence or AI"; yes; 30 Nov 2026 | same; "Exposure does not imply job loss…"; updated 30 Nov 2026 | OK |

AI and robots bands (`catalog/automation-exposure.csv`, `overall_band`):

| Article | Higher | Some | Result |
|---|---|---|---|
| Astronomy | 19-2012.00, 17-2011.00, 19-2011.00, 25-1054.00 | none | OK |
| Bioinformatics | 19-1021.00, 15-2051.00, 15-2041.00, 19-1042.00, 19-4021.00 | none | OK |
| Biology | 19-1021.00, 19-1042.00, 25-1042.00, 19-1023.00, 19-4021.00 | 19-1022.00 | OK |
| Botany and Plant Science | 25-1041.00, 19-1013.00, 19-4021.00 | 19-1032.00, 19-1031.00 | OK |
| Chemistry | 19-2032.00, 25-1052.00 | 17-2041.00, 19-2031.00, 19-4031.00 | OK |
| Ecology and Wildlife Biology | 19-2041.00, 19-1023.00, 19-4021.00 | 19-1031.00 | OK |

## Fixes made
- `articles/biology.md`:
  - "The big picture" said BLS expects all six jobs to grow faster than the 3.5% for all jobs. Zoologists and wildlife biologists (+4%) are projected to grow "about as fast as the average", in BLS's words. It now says "at least as fast as all jobs (3.5%)" and names the BLS label for the 4%.
  - The AI section repeated "faster than all jobs"; it now says "at least as fast as all jobs".
- `articles/ecology-and-wildlife-biology.md`:
  - "All four jobs are expected to grow a little faster than all jobs" now says "at least as fast as all jobs", and that BLS calls the 4% for zoologists and wildlife biologists, and the 4% for conservation scientists and foresters as a group, about as fast as the average.
  - The environmental scientists "What they do" cell tracked the Handbook's opening sentence almost word for word. It is now in our own words.
- `articles/botany-and-plant-science.md`: "may need a state license" became "may need a license". The Agricultural and Food Scientists page does not say who issues it.
- `articles/bioinformatics.md`:
  - The Handbook does not say data scientists "bring AI-based systems into their workflows"; it says firms will integrate them. The sentence now says BLS "expects firms to bring AI-based systems into their workflows".
  - The data scientists "What they do" cell tracked the Handbook's summary sentence closely; reworded.
- `articles/chemistry.md`: the chemists and chemical technicians "What they do" cells tracked the Handbook's summary sentences closely; reworded.

No CSV or SVG changed in review.

## Follow-ups (not blocking)
1. The data links in the captions and the "how the bands are made" link point to `github.com/.../blob/main/...` and will 404 until the PR merges (as with Leadership and Reading).
2. Every article cites the Physicists and Astronomers page for the all-jobs median. It is correct, but a reader of the Chemistry or Biology article may find it odd. A later pass could cite each article's own first Handbook page, since every Handbook pay tab shows the all-jobs median.
3. The Chemistry article says the four lab and engineering jobs grow "somewhat faster" than all jobs. That holds against 3.5%, but the Handbook's own label for 5% was not checked on the Chemical Technicians and Chemical Engineers pages.
4. Several articles share the same Postsecondary Teachers footnote and biological technicians row; a later edit to either should be made in all of them.

## Web use
18 successful page fetches with the web fetch tool, no searches (BLS: 16 Handbook pages, the Employment Projections news release and the AI exposure categories page, each fetched once), plus 9 calls the proxy refused because the shared budget was spent. The shared hourly fetch budget ran out several times; the reviewer waited and retried each refused page, and every cited page was opened in the end. Nothing is marked unverified.

## Ready to merge
Yes, as Drafts, once the `checks` run succeeds.
