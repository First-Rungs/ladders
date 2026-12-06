# Review: Opportunities articles, batch language-2

Reviewed 6 Dec 2026 by the Independent Review thread (did not write the articles). Branch `opportunities/language-2`. Files: `articles/<id>.md` and `articles/data/<id>/*` (2 CSVs, `charts.json`, 2 SVGs each) for Literature, Public Speaking, Writing, American Sign Language, English as an Additional Language and French, plus the coordinator's later edits (an `onet_soc` column in each `pay.csv` and the "AI and robots, job by job" bullet before each `<!-- automation-exposure -->` marker).

## Verdicts

| Article | Verdict |
|---|---|
| Literature | PASS |
| Public Speaking | PASS WITH FIXES |
| Writing | PASS |
| American Sign Language | PASS |
| English as an Additional Language | PASS WITH FIXES |
| French | PASS |

No article is rejected.

## Checks
1. **Build and tests.** `node tools/article-charts.mjs`, `npm run check` (all checks passed), `node site/build.mjs` (458 ladders, 3,612 rung pages) and `npm test` (224 pass, 0 fail) all pass after the fixes.
2. **Charts against data.** Before the fixes, `node tools/article-charts.mjs` reproduced all twelve committed SVGs byte for byte (the new `onet_soc` column is not drawn). Every bar label and value in each SVG matches its CSV row, and every CSV value matches the article text. After the one data fix (English as an Additional Language growth), the tool redrew only that SVG; a second run changed nothing (checksums identical), so `git status` shows no SVG changes beyond the one drawn from the fixed CSV.
3. **Sources.** Each BLS figure below was checked on the cited page on 6 Dec 2026. The Handbook pages show May 2025 wages and 2025–35 projections, as the articles say. Every BLS link in the tables points to the page that holds the row's numbers (after the English as an Additional Language fix below).
4. **AI and robots, job by job.** Each band matches the row in `catalog/automation-exposure.csv` for the job's `onet_soc`. Every `onet_soc` is the detailed O*NET code of the BLS group's own SOC code (25-1122, 25-1123, 25-1124, 25-2031, 25-3011, 25-4022, 27-3011, 27-3023, 27-3031, 27-3041, 27-3042, 27-3043, 27-3091). None is a broad group whose detailed O*NET jobs differ: 27-3043 has a second detailed row (27-3043.05, Poets, Lyricists and Creative Writers), and it carries the same band (higher). Every job in each article's table appears in its bullet, after the Public Speaking fix below.

   | Job | onet_soc | Band (CSV) | Articles |
   |---|---|---|---|
   | College communications teachers | 25-1122.00 | higher | Public Speaking |
   | College English and literature teachers | 25-1123.00 | higher | Literature |
   | College foreign language and literature teachers | 25-1124.00 | higher | ASL, French |
   | High school teachers | 25-2031.00 | some | Literature, ASL, EAL, French |
   | Adult basic and secondary education and ESL teachers | 25-3011.00 | some | EAL |
   | Librarians and library media specialists | 25-4022.00 | higher | Literature |
   | Broadcast announcers and radio DJs | 27-3011.00 | higher | Public Speaking (added) |
   | News analysts, reporters and journalists | 27-3023.00 | higher | Writing |
   | Public relations specialists | 27-3031.00 | higher | Public Speaking, Writing |
   | Editors | 27-3041.00 | higher | Literature, Writing |
   | Technical writers | 27-3042.00 | higher | Writing |
   | Writers and authors | 27-3043.00 (and .05) | higher | Literature, Writing |
   | Interpreters and translators | 27-3091.00 | higher | ASL, EAL, French |

5. **Rung 100 and crosswalks.** Each article's rung 100 sentence matches the summary in `ladders/<id>/rungs/100.md`, and each "Beyond 100" claim matches the scope note in `ladder.yaml` (doctoral scholarship for Literature; leading the teaching of speaking at a university and CSP holders for Public Speaking). Every credential and rung in the six crosswalk bullets matches `credential_crosswalk` in `ladder.yaml`. The extra placements named in three articles also match: ASL (ACTFL Distinguished, ASLPI 5 and SLPI Superior Plus at 100, from `external_standard` and `rungs/100.md`), English as an Additional Language (ACTFL Distinguished at 100; C2 Proficiency and CEFR C2 reach up to 100, per `rungs/100.md`) and French (DALF C1 at 80, DALF C2 at 90 and 100, from the DELF and DALF `level_mapping`).
6. **Wording.** Plain words throughout; no "kid" or "kids", no hype words, no exclamation marks. No career advice; each article says so at the top and ends the AI section with the "none of this says what any one young person should do" sentence. No sentence is copied from a source; the short quotes ("is projected to dampen demand", "is increasingly making inroads", the two exposure-page quotes) are attributed. BLS hedges are kept as hedges ("may", "most states", "typically").

## Numbers checked

BLS Occupational Outlook Handbook (May 2025 wages, 2025–35 projections):

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| Postsecondary: English, communications, foreign language teachers median | $78,760; $78,580; $79,350 | same | OK |
| Postsecondary: English teachers jobs, change | 69,300; 0% (0) | same | OK |
| Postsecondary: communications teachers jobs, change | 35,800; +2% (+800) | same | OK |
| Postsecondary: foreign language teachers jobs, change | 24,600; 0% (+100) | same | OK |
| Postsecondary (all): growth; openings | 7%; about 103,300 | 7% (+98,200); about 103,300 | OK |
| Postsecondary: Ph.D. typical; community colleges may hire with a master's; no AI mention | yes | yes (modified 27 Aug 2026) | OK |
| Editors: median / 10th / 90th | $77,920 / $41,250 / $153,700 | same | OK |
| Editors: jobs, change, openings | 105,000; −1% (−1,100); about 7,900 | same | OK |
| Editors: bachelor's; less than 5 years; book editors vs print; no AI mention | yes | yes (modified 29 Oct 2026) | OK |
| Writers and authors: median / 10th / 90th | $76,910 / $44,310 / $139,870 | same | OK |
| Writers and authors: jobs, change, openings | 140,300; 0% (−500); about 11,900 | same, "little or no change" | OK |
| Writers and authors: bachelor's; no experience; long-term OJT; 65% self-employed | yes | same | OK |
| Writers and authors: AI "projected to dampen demand"; updated 30 Nov 2026 | yes | yes; modified 30 Nov 2026 | OK |
| High school teachers: median / 10th / 90th | $72,040 / $48,780 / $107,600 | same | OK |
| High school teachers: jobs, change, openings | 1,087,500; 0% (−2,500); about 63,500 | same | OK |
| High school teachers: bachelor's; all states license public school teachers; ESL/ESOL teachers work "exclusively with students who are learning the English language"; no AI mention | yes | yes (modified 27 Aug 2026) | OK |
| Librarians: median / 10th / 90th | $68,270 / $43,660 / $103,990 | same | OK |
| Librarians: jobs, change, openings; master's typical; no AI mention | 142,300; +3% (+3,600); about 12,600; yes | same | OK |
| Public relations specialists: median / 10th / 90th | $74,750 / $44,110 / $135,150 | same | OK |
| Public relations specialists: jobs, change, openings; mostly replacement | 314,500; +2% (+5,700); about 23,000; yes | same | OK |
| Public relations specialists: bachelor's; no experience; drafts speeches and arranges interviews for top executives | yes | yes | OK |
| Public relations specialists: AI "making inroads" into social media, may reduce demand; updated 30 Nov 2026 | yes | yes | OK |
| Broadcast announcers and radio DJs: median / 10th / 90th (hourly only) | $22.76 / $13.55 / $66.56 an hour | same; no annual figure | OK |
| Broadcast announcers and radio DJs: jobs, change; openings for all announcers and DJs | 21,800; −8% (−1,700); about 3,700 | same | OK |
| Announcers: bachelor's typical; some jobs with a high school diploma; stations without live DJs or with AI DJs; updated 30 Nov 2026 | yes | yes | OK |
| Technical writers: median / 10th / 90th | $90,390 / $57,440 / $145,270 | same | OK |
| Technical writers: jobs, change, openings; bachelor's; less than 5 years | 46,400; +1% (+400); about 3,200; yes | same | OK |
| Technical writers: AI tools may slow growth by raising productivity; updated 30 Nov 2026 | yes | yes | OK |
| News analysts, reporters and journalists: median / 10th / 90th | $62,200 / $36,240 / $144,140 | same | OK |
| News analysts: jobs, change, openings; bachelor's; no AI mention | 47,100; −6% (−2,800); about 3,400; yes | same (modified 27 Aug 2026) | OK |
| News analysts: advertising revenue, consolidation and sharing, online news may partly offset | yes | yes | OK |
| Interpreters and translators: median / 10th / 90th | $60,170 / $37,070 / $103,660 | same | OK |
| Interpreters: industry medians (government, hospitals, educational services, professional services) | $74,320; $63,000; $61,230; $60,850 | same | OK |
| Interpreters: jobs, change, openings; mostly replacement | 73,900; +2% (+1,500); about 6,000; yes | same | OK |
| Interpreters: demand from diverse population, globalization, military and national security, ASL via video relay services | yes | yes | OK |
| Interpreters: bachelor's; general certification typically not required; most states certify court interpreters; federal courts certify several languages; State Department tests not a credential | yes | yes | OK |
| Interpreters: conference interpreting example from Spanish and French into English | yes | yes | OK |
| Interpreters: computer tools "including ... AI" make translators more efficient; post-editing; many jobs cannot be entirely automated; updated 30 Nov 2026 | yes | yes | OK |
| Adult basic and secondary education and ESL teachers: median | $61,540 | $61,540 (own page and Similar Occupations tab of Interpreters page) | OK |
| Adult basic and secondary education and ESL teachers: 10th / 90th; jobs, change, openings | added: $41,810 / $98,030; 41,100; −14% (−5,700); about 3,800 | same (modified 27 Aug 2026); no AI mention | Added (see fixes) |
| All-jobs median | $50,980 | $50,980, May 2025 (Media and Communication home) | OK |

Other sources:

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| All-jobs growth, 2025–35; release date | 3.5%; 27 Aug 2026 | 3.5 percent; Thursday, 27 Aug 2026 | OK |
| Generative AI "may limit demand for some jobs" in the arts, design, entertainment, sports and media group | yes | yes (news release) | OK |
| Exposure page: four levels; "also known as artificial intelligence or AI"; "does not imply job loss, productivity gains, automation probability, or wage effects"; updated 30 Nov 2026 | yes | same; quotes verbatim | OK |
| Literature, Public Speaking, Writing: "five" / "three" / "five" jobs; pay ranges "about $68,000 to $79,000" and "about $62,000 to $90,000"; "only librarians" grow about as fast as all jobs; "all five" grow more slowly, hold flat or shrink (derived) | yes | from the rows above | OK |
| Non-BLS links (BU, Fordham, MLA, Utah State, NCA, NSA CSP, SJSU, Editors Canada, ACES, Gallaudet, NTID, RID, Texas BEI, ASLTA, Middlebury x2, France Éducation international) | as linked | could not be opened this session (see Web use) | Unverified; each URL is the same one cited in the ladder's own `ladder.yaml` or rung pages |

## Fixes made
- `articles/public-speaking.md`: the "AI and robots, job by job" bullet left out broadcast announcers and radio DJs, who are in the table but not in `pay.csv` (BLS gives their pay only by the hour), so the script gave them no band. Added "broadcast announcers and radio DJs" to "Higher exposure" (27-3011.00, `higher`).
- `articles/english-as-an-additional-language.md` and `articles/data/english-as-an-additional-language/`:
  - The adult ESL row linked to its own Handbook page but showed only a median taken from another page's Similar Occupations tab, with a footnote saying its figures "could not be checked against their own Handbook page in time". Its own page was checked: the row now gives $61,540 / $41,810 / $98,030, 41,100 jobs, −14% and about 3,800 openings, and the footnote now says adult ESL teachers are counted with adult basic and secondary education teachers.
  - `pay.csv`: added the 10th and 90th percentiles and pointed the source at the job's own page. `growth.csv`: added the row (−14%, 41,100, −5,700, 3,800); `growth.svg` redrawn.
  - Big picture: the growth bullet now says BLS expects adult basic and secondary education and ESL teachers to decline 14%, and the openings bullet adds about 3,800 for them. Both cite the job's own page. The openings bullet's "(same page)" became an explicit link.
  - Growth section: added a bullet for adult ESL teachers (about 5,700 fewer jobs, the largest decline of the three); the growth chart's alt text now says "three jobs".
  - AI section: the sentence on pages that do not mention AI now names the adult ESL page too.
  - Pay chart caption: "pages named in the table" became "pages linked in the table".

## Follow-ups (not blocking)
1. Broadcast announcers and radio DJs have no `onet_soc` row in `pay.csv`, because they are left out of the yearly pay chart. If the script reruns, it will drop the band added here by hand. A later script change could also read `growth.csv`, or take a list of hourly-pay jobs.
2. The adult ESL forecast (−14%) and openings cover all adult basic and secondary education and ESL teachers. The footnote says so; BLS does not publish ESL alone.
3. The non-BLS institution links could not be opened this session. A link check (`tools/linkcheck.mjs`) or a later reviewer should confirm them.
4. As in earlier reviews, the data links in captions point to `github.com/.../blob/main/...` and will 404 until merge, and OOH links mix `/ooh/` and `/OOH/` and `?external_link=true`.

## Web use
15 successful BLS fetches with the web fetch tool: 12 fetches of 11 Handbook pages (Postsecondary Teachers, Editors, Writers and Authors, High School Teachers, Librarians, Public Relations Specialists, Announcers and DJs, Technical Writers, News Analysts, Adult Basic and Secondary Education and ESL Teachers, and Interpreters and Translators twice, the second time only to confirm the AI wording), plus the Media and Communication home page, the Employment Projections news release and the AI exposure categories page. The shared fetch budget ran out several times; each page was retried after a wait and all BLS pages were opened. 11 fetch attempts were refused by the budget (5 of them for non-BLS pages, never retried). France Éducation international returned a security-check page. Plain `curl` to every non-BLS site was refused by the proxy (CONNECT 403), so those links are marked unverified. No searches.

## Ready to merge
Yes, as Drafts, once the `checks` run succeeds.
