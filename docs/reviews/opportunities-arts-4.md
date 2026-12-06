# Review: opportunities articles, batch arts-4 (Guitar, Piano, Violin and Strings, Voice and Singing)

Reviewed 6 Dec 2026 by the Independent Review thread (did not write the articles). Branch `opportunities/arts-4`. Files: `articles/{guitar,piano,violin-and-strings,voice-singing}.md` and `articles/data/<id>/*` (`pay.csv`, `growth.csv`, `charts.json`, two SVGs each). The drafter's commit plus the coordinator's uncommitted `onet_soc` columns and "AI and robots, job by job" bullets were reviewed together.

| Article | Verdict |
|---|---|
| Guitar | **PASS WITH FIXES** |
| Piano | **PASS WITH FIXES** |
| Violin and Strings | **PASS WITH FIXES** |
| Voice and Singing | **PASS WITH FIXES** |

## Checks
1. **Build and tests.** `node tools/article-charts.mjs`, `npm run check`, `node site/build.mjs` and `npm test` pass after the fixes. A second run of `node tools/article-charts.mjs` changed nothing; the only SVG changes are the four Piano and Violin and Strings charts redrawn for the added high school teachers row.
2. **Charts against data.** Every bar label and value in the eight SVGs matches its CSV row, and every CSV value matches the article table and text. The all-jobs bars are gray. Musicians and singers (and, on Voice and Singing, actors) are left out of the pay charts because BLS gives their pay only by the hour, as the captions say.
3. **Sources.** Each figure below was checked on the cited page on 6 Dec 2026 with the web fetch tool. The BLS pages show May 2025 wages and 2025–35 projections. The Handbook pages for broadcast, sound and video technicians and for actors were modified 30 Nov 2026 and carry the AI sentences quoted; the pages for musicians and singers, music directors and composers, postsecondary teachers and high school teachers (modified 27 Aug 2026) do not mention AI.
4. **AI and robots bands.** Each band in each bullet was checked against `catalog/automation-exposure.csv` for the job's `onet_soc`: 25-1121.00 higher; 27-2041.00 higher; 27-4014.00 some; 27-2042.00 some; 27-2011.00 some; 25-2031.00 some. Each `onet_soc` matches its BLS SOC code; all six are single detailed O*NET occupations (O*NET 30.0 lists no `.01`-type splits for them), so no job needs naming by detailed sub-job. The method itself was not reviewed (approved 6 Dec 2026).
5. **Rung 100 and crosswalk.** Each article's rung 100 paragraph matches `rungs/100.md`. Every crosswalk placement (RCM, ABRSM, Trinity classical and Rock & Pop, RSL Rockschool, AMEB, Scouts BSA Music merit badge, bachelor's at 80, master's at 100) was checked against `ladder.yaml`: all match, including the Piano RCM LRCM at 90 reaching up to 100, AMEB Grade 8 and Certificate of Performance both at 60, and no Initial Grade for ABRSM guitar or singing. Piano's rung 80 workforce entry (freelance or church pianist) matches `workforce_entry`. Guitar's "the ladder's own career list" matches `who_masters.basis.careers`.
6. **Wording.** No "kid" or "kids", no exclamation marks, no hype. No career advice; each article says so twice. Quotes from BLS are short and attributed; no copied passages. Every link points to the page holding its numbers.

## Numbers checked

BLS Occupational Outlook Handbook (May 2025 wages, 2025–35 projections):

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| Musicians and singers: median / 10th / 90th (hourly only) | $47.80 / $20.35 / $132.56 an hour | same; no annual median given | OK |
| Musicians and singers: jobs, change, openings | 170,400; 0%; about 17,400 | same (+600, "little or no change") | OK; +600 added to `growth.csv` |
| Musicians and singers: self-employed; part-time | 48%; common | same | OK |
| Musicians and singers: entry; training | no formal credential; long-term on the job | same | OK |
| Musicians and singers: classical/opera degrees; recordings or audition; master's | yes | yes | OK |
| Musicians and singers: "a degree is not required"; "begin young" | stated | not stated on the page | Fixed (removed) |
| Teaching music in elementary, middle or high school: bachelor's and license, typically | yes | yes | OK; heading softened |
| Musicians and singers: live music, classical attendance, church participation | yes | yes | OK |
| Music directors and composers: median / 10th / 90th | $73,710 / $39,880 / $165,760 | same | OK |
| Music directors and composers: jobs, change, openings | 51,100; +1% (+600); about 4,200 | same | OK |
| Music directors and composers: bachelor's; less than 5 years; most positions need experience; may first perform in a group | yes | yes | OK |
| College art, drama and music teachers: median | $78,620 | $78,620 | OK |
| College art, drama and music teachers: jobs, change | 116,900; +2% (+2,600) | same | OK |
| All postsecondary teachers: openings | about 103,300 | same | OK |
| Ph.D. typical; community colleges may hire with a master's; hands-on experience in art | yes | yes | OK |
| Sound engineering technicians: median | $73,130 | same | OK |
| Sound engineering technicians: jobs, change | 15,000; −3% (−500) | same | OK |
| Broadcast, sound and video technicians: openings | about 9,800 | same | OK |
| Sound engineering: high school diploma to college degree; short-term training | yes | yes | OK |
| Sound work AI quote | "will allow fewer technicians to set up and operate broadcast, lighting, and sound systems" | verbatim; page modified 30 Nov 2026 | OK |
| Actors: median / 10th / 90th (hourly only) | $29.05 / $16.50 / $143.68 an hour | same | OK |
| Actors: jobs, change, openings | 67,500; 0% (0); about 6,300 | same | OK |
| Actors: some college, no degree; long-term training; may sing, dance or play | yes | yes | OK |
| Actors AI quote | "may replace some actors in certain subfields" | verbatim; page modified 30 Nov 2026 | OK |
| High school teachers (added, Piano and Violin and Strings): median / 10th / 90th | $72,040 / $48,780 / $107,600 | same | OK |
| High school teachers: jobs, change, openings | 1,087,500; 0% (−2,500); about 63,500 | same | OK |
| High school teachers: bachelor's; public school teachers must hold a state-issued certification or license; electives such as music | yes | yes | OK |
| All-jobs median | $50,980 | $50,980 (Media and Communication home) | OK |

Other sources:

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| All-jobs growth, 2025–35; release date | 3.5%; 27 Aug 2026 | 3.5 percent; Thursday, 27 Aug 2026 | OK |
| Generative AI may limit demand for some arts, design, entertainment, sports and media jobs | yes | yes (news release) | OK |
| Exposure page: four levels; SI "also known as artificial intelligence or AI"; "does not imply job loss…"; updated | yes; 30 Nov 2026 | same | OK |
| AI and robots bands (six jobs) | as listed in check 4 | `catalog/automation-exposure.csv` | OK after fixes |

## Fixes made
- **All four articles, "AI and robots, job by job".** The script reads only `pay.csv`, so it left out every job paid only by the hour. Added "Some exposure: musicians and singers" to all four (the main job each ladder leads to), and "actors" (27-2011.00, some) to Voice and Singing.
- **Piano and Violin and Strings: high school teachers added.** The drafter left them out for lack of fetches. The page was verified, and the job was added to the table (with a note that every figure covers all subjects), the pay and growth CSVs and charts (SVGs redrawn), the growth paragraph, "How people get there", the "Not named for these jobs" AI bullet, the bands bullet (some, 25-2031.00) and Sources. Chart alt text counts were updated.
- **All four, "How people get there".** Removed "BLS says a degree is not required" and "begin young", which the Musicians and Singers page does not say. The public-school bullet heading said teaching "needs a license"; it now says "typically takes a license", as BLS does, and names elementary, middle or high school.
- **All four `growth.csv`.** Filled the blank `change_2025_35` for musicians and singers (+600). Not drawn; the SVG is unchanged.

## Follow-ups (not blocking)
1. The automation-exposure script should also read `growth.csv` (or the table), so hourly-only jobs get their band without a manual fix.
2. Guitar and Voice and Singing could also add high school teachers on the same terms; not done here, because the brief named only Piano and Violin and Strings.
3. The data and method links point to `github.com/.../blob/main/...` and will 404 until merge (as in earlier batches).
4. `charts.json` `note` fields are still not drawn (open since the Leadership review).

## Web use
9 page fetches, no searches, all with the web fetch tool: BLS Handbook pages for Musicians and Singers, Music Directors and Composers, Postsecondary Teachers, Broadcast, Sound, and Video Technicians, Actors, High School Teachers and the Media and Communication home; the Employment Projections news release; the AI exposure categories page. Each page was fetched once. Nothing was left unverified. University and NASM pages were not fetched; those claims were checked against `ladder.yaml`, which cites them.

## Ready to merge
Yes, as Drafts, once the `checks` run succeeds.
