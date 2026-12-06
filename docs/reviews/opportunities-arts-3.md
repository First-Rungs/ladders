# Review: Opportunities articles, batch arts-3

Reviewed 6 Dec 2026 by the Independent Review thread (did not write the articles). Branch `opportunities/arts-3`: the drafter's commit `6c31b726` plus the coordinator's uncommitted additions (an `onet_soc` column in each `pay.csv` and an "AI and robots, job by job" bullet before each `<!-- automation-exposure -->` marker). Files: `articles/<id>.md` and `articles/data/<id>/*` (two CSVs, `charts.json`, two SVGs each) for six ladders.

## Verdicts

| Article | Verdict |
|---|---|
| `music-composition` | PASS WITH FIXES |
| `music-performance` | PASS WITH FIXES |
| `photography` | PASS WITH FIXES |
| `technical-theater` | PASS WITH FIXES |
| `theater-acting` | PASS WITH FIXES |
| `drums-and-percussion` | PASS WITH FIXES |

No article is rejected. Every fix is small; most concern the bands bullet.

## Checks
1. **Build and tests.** `node tools/article-charts.mjs`, `npm run check`, `node site/build.mjs` and `npm test` all pass after the fixes.
2. **Charts against data.** `node tools/article-charts.mjs` reproduces all twelve SVGs byte for byte, before and after the fixes (`git status` shows no SVG change; the `onet_soc` column is not drawn). Every bar label and value in the SVGs matches its CSV row, and every CSV value matches the article table, the text and the source. The all-jobs bars are the unhighlighted rows. Musicians and singers and actors are left out of the yearly pay charts because BLS gives their pay only by the hour, and the captions say so.
3. **Sources.** Each BLS page the articles cite was opened once with the web fetch tool on 6 Dec 2026, and every number below was checked against it. The pages show May 2025 wages and 2025–35 projections. The "updated" dates in the AI sections match each page's last-modified date.
4. **AI and robots bands.** Each band was checked against `overall_band` in `catalog/automation-exposure.csv` for the job's `onet_soc` (method not reviewed, as instructed). Every band the script wrote matches: college art, drama and music teachers (25-1121.00) higher; music directors and composers (27-2041.00) higher; art directors (27-1011.00) higher; producers and directors (27-2012.00), sound engineering (27-4014.00), lighting (27-4015.00) and audio and video technicians (27-4011.00), photographers (27-4021.00), camera operators (27-4031.00) and film and video editors (27-4032.00) some. Two gaps were fixed (see Fixes):
   - Jobs left out of `pay.csv` because BLS gives only hourly pay had no band: musicians and singers (27-2042.00, some) in Music Composition, Music Performance and Drums and Percussion, and actors (27-2011.00, some) in Theater Acting. In three of these articles that job is the main job.
   - BLS's producers and directors (SOC 27-2012) covers four O*NET jobs: 27-2012.00 producers and directors (some), .03 media programming directors (some), .04 talent directors (higher) and .05 media technical directors/managers (some). `onet_soc` listed only `.00`. The list now has all four codes, and the bullets name talent directors in the higher band.
   Every other `onet_soc` is the only O*NET code under its BLS SOC code. The bullets keep the approved sentence from `docs/AUTOMATION-EXPOSURE.md` word for word.
5. **Rung 100 and crosswalk.** Each rung 100 summary matches `ladders/<id>/rungs/100.md` and the ladder summary. Every crosswalk rung matches `credential_crosswalk` in `ladder.yaml` (for Drums and Percussion, the `external_standard` level mappings and the rung 100 credentials). Photography correctly says no credential is mapped at rung 100 (`credentials: []`). Technical Theater says the ladder expects most people to earn ETCP certification "at or after rung 100", as its notes say. Each article says mappings are proposals until issuers confirm them.
6. **Wording.** No "kid" or "kids", no exclamation marks, no hype words, no emoji. No career advice; each article says it is a picture of the work, not career advice, and ends the AI section with the sentence that none of this says what any one young person should do. No sentence is copied from a source. The short quotes ("little or no change", "such as stock photos", "also known as artificial intelligence or AI", "may limit demand for some jobs in the arts, design, entertainment, sports, and media occupational group") match the pages and are attributed. BLS hedges ("may", "some", "may be enough") stay hedges. Links point to the pages that hold the numbers.

## Numbers checked

BLS Occupational Outlook Handbook (May 2025 wages, 2025–35 projections), fetched 6 Dec 2026:

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| Music directors and composers: median / 10th / 90th | $73,710 / $39,880 / $165,760 | same | OK |
| Music directors: jobs 2025 and 2035; change; openings; self-employed | 51,100; 51,700; +1% (+600); about 4,200; 25% | same | OK |
| Music directors: median by industry | $78,760 performing arts; $64,770 religious, civic and similar; $62,970 schools | same | OK |
| Music directors: bachelor's; less than 5 years; master's in theory, composition or conducting may be preferred; popular composers; funding; school funding; AI | yes; not named | same (modified 27 Aug 2026) | OK |
| Musicians and singers: hourly median / 10th / 90th; no yearly figure | $47.80 / $20.35 / $132.56 | same; hourly only | OK |
| Musicians and singers: jobs 2025 and 2035; change; openings; self-employed | 170,400; 170,900; 0% (+600), "little or no change"; about 17,400; 48% | same (BLS rounding gives +600) | OK |
| Musicians: no formal credential; long-term training; bachelor's and master's; recordings or audition; start young; live music, classical attendance, church; AI | yes; not named | same (modified 27 Aug 2026) | OK |
| College art, drama and music teachers: median; jobs; change | $78,620; 116,900; +2% (+2,600) | same | OK |
| All postsecondary teachers: openings; Ph.D. typical; master's may be enough at some community colleges | about 103,300; yes; yes | same (modified 27 Aug 2026; no AI) | OK |
| Broadcast, sound and video technicians: group median / 10th / 90th | $60,150 / $37,130 / $108,440 | same | OK |
| Group jobs 2025 and 2035; change; openings | 136,600; 138,400; +1%; about 9,800 | same (+1,700) | OK |
| Sound engineering / lighting / audio and video technicians: median | $73,130 / $68,060 / $58,100 | same | OK |
| Same three: jobs, change | 15,000, −3% (−500); 9,900, −5% (−500); 87,600, +4% (+3,400) | same | OK |
| Technicians: high school diploma to college degree; no experience; short-term training; video conferencing; digital signs | yes | same | OK |
| Technicians: SI/AI lets fewer technicians run broadcast, lighting and sound systems; "expected to reduce demand" | yes | same (modified 30 Nov 2026) | OK |
| Photographers: median; 10th / 90th hourly only | $44,660; $14.82 / $44.14 an hour | same | OK |
| Photographers: jobs 2025 and 2035; change; openings, all replacement; self-employed | 145,000; 144,000; −1% (−1,000); about 10,700; 67% | same | OK |
| Photographers: high school; no experience; moderate-term training; classes; bachelor's; assistants; portfolio; FAA drones | yes | same | OK; "prefer" now "require or prefer" |
| Photographers: smartphones; portraits; advertising; self-employed growth; SI/AI partly replacing stock photos | yes | same (modified 30 Nov 2026) | OK |
| Camera operators: median / 10th / 90th; jobs; change | $74,990 / $38,520 / $135,180; 32,600; +1% (+400) | same | OK |
| Film and video editors: median / 10th / 90th; jobs; change | $75,420 / $40,280 / $148,550; 39,400; +4% (+1,500) | same | OK |
| Editors and camera operators: openings for the group only; bachelor's; content and effects; robotic cameras, combined roles, amateur footage | about 5,600; yes | same (modified 27 Aug 2026; no AI) | OK |
| Art directors: median / 10th / 90th | $114,850 / $64,900 / $213,050 | same | OK |
| Art directors: jobs; change; openings; bachelor's; 5 years or more; start as fine artist or photographer; online ads, video, internet design | 140,200; +4% (+5,900); about 12,200; yes | same (modified 29 Oct 2026; no AI) | OK |
| Producers and directors: median / 10th / 90th | $90,360 / $45,780 / $198,540 | same | OK |
| Producers and directors: jobs; change; openings; self-employed | 181,000; +4% (+7,300); about 12,100; 20% | same | OK |
| Producers and directors: by industry | $74,240 performing arts and sports; $105,300 motion picture and video | same | OK |
| Producers and directors: bachelor's; less than 5 years; video advertising, streaming; theater depends on funding | yes | same (modified 29 Oct 2026; no AI) | OK |
| Actors: hourly median / 10th / 90th; no yearly figure | $29.05 / $16.50 / $143.68 | same; hourly only | OK |
| Actors: jobs 2025 and 2035; change; openings; self-employed | 67,500; 67,500; 0%, "little or no change"; about 6,300; 23% | same | OK |
| Actors: some college, no degree; long-term training; conservatory or college program; bachelor's can help, usually not required; school plays; profitability shift | yes | same | OK |
| Actors: SI/AI "may replace some actors in certain subfields" | yes | verbatim (modified 30 Nov 2026) | OK |
| All-jobs median (Media and Communication home) | $50,980, May 2025 | same | OK |

Other sources:

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| News release: all-jobs growth 2025–35; date; arts quote | 3.5%; 27 Aug 2026; "may limit demand…" | same; quote verbatim | OK |
| AI fact sheet: arts, design, entertainment, sports and media among the groups where changes concentrate; date | yes; Aug 2026 | yes (SOC 27, one of four); modified 27 Aug 2026 | OK |
| Exposure categories page: four levels; quote; exposure is not job loss; date | yes; 30 Nov 2026 | same ("Exposure does not imply job loss") | OK |
| Bands, 15 job rows plus musicians and singers and actors | as in each article after fixes | `catalog/automation-exposure.csv`, `overall_band` by `onet_soc` | OK after fixes |
| Rung 100 summaries and crosswalks, six ladders | as in each article | `ladders/<id>/ladder.yaml`, `rungs/100.md` | OK |

## Fixes made
- **Bands for hourly-pay jobs.** The script reads only `pay.csv`, so the main job in three articles had no band. Added "Some exposure: musicians and singers" (27-2042.00) to `music-composition.md`, `music-performance.md` and `drums-and-percussion.md`, and "actors" (27-2011.00, some) to `theater-acting.md`.
- **Producers and directors.** `articles/data/technical-theater/pay.csv` and `articles/data/theater-acting/pay.csv`: `onet_soc` is now `27-2012.00;27-2012.03;27-2012.04;27-2012.05`, all the O*NET jobs under BLS SOC 27-2012. The bullets now read "Higher exposure: … talent directors, one of the detailed jobs within producers and directors. Some exposure: … the other producers and directors …". The column is not drawn, so the SVGs are unchanged.
- `articles/technical-theater.md`: the big-picture count called the group "broadcast, sound and lighting technicians". BLS's group is broadcast, sound and video technicians (136,600), and the name is now corrected.
- `articles/photography.md`: "some employers prefer a bachelor's degree" is now "require or prefer", as the Handbook says.
- `articles/music-composition.md`: the Handbook citation in the AI section said "updated 2026". It now gives the pages' dates (27 Aug 2026 and 30 Nov 2026).

## Follow-ups (not blocking)
1. The band script reads only `pay.csv`. Jobs left out of the pay chart for hourly pay (musicians and singers, actors) drop out of the bullet, as in the arts-1 batch (dancers). Their codes are not in any CSV column. A later script run should also read `growth.csv`, or keep hourly jobs in `pay.csv` with a flag.
2. Broad BLS groups with several O*NET jobs (here 27-2012) need the full `onet_soc` list. `broadcasting-and-podcasting` and `digital-content-creation` (other batches) also list only `27-2012.00` and show producers and directors as "some" without naming talent directors. The same fix applies there.
3. The arts-1 review removed "expected to reduce demand" from the technicians bullet in Audio Production because it could not be confirmed. This fetch shows the Handbook page does say the change "is expected to reduce demand for these workers" (modified 30 Nov 2026). The Technical Theater wording is kept, and the Audio Production wording can be restored.
4. Data links in captions and the "how the bands are made" link point to `github.com/.../blob/main/...` and 404 until merge.
5. Photography links its Handbook page as `/OOH/`; the others use `/ooh/`. Both resolve.
6. Non-numeric institution links were not opened (fetch budget): Boston University, USC Thornton, UT Arlington, NASM, PPA CPP, Yale (two), Actors' Equity, ETCP (two), Trinity, RSL, ABRSM, Northwestern. They carry no numbers, and the claims match the ladders' own notes, which were reviewed. These links are **unverified** in this review.

## Web use
17 WebFetch calls: 13 succeeded and 4 were refused by the shared 100-an-hour budget and retried after waiting. There was one successful fetch per page: Handbook pages for music directors and composers, musicians and singers, postsecondary teachers, broadcast, sound and video technicians, photographers, film and video editors and camera operators, art directors, producers and directors, and actors, plus the Media and Communication home, the Employment Projections news release, the AI impacts fact sheet and the AI exposure categories page. No web searches.

## Ready to merge
Yes, as Drafts, once the `checks` run succeeds.
