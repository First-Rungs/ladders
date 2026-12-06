# Review: Opportunities articles, batch language-1 (drafts)

Reviewed 6 Dec 2026 by the Independent Review thread (did not write the articles). Branch `opportunities/language-1`: the drafter's commit `26cfd0b` plus the uncommitted edits that add an `onet_soc` column to each `pay.csv` and an "AI and robots, job by job" bullet before each `<!-- automation-exposure -->` marker. Articles: `articles/<id>.md` and `articles/data/<id>/*` (2 CSVs, `charts.json`, 2 SVGs each) for the six ladders below.

| Article | Verdict |
|---|---|
| Broadcasting and Podcasting | **PASS WITH FIXES** |
| Creative Writing | **PASS WITH FIXES** |
| Debate and Rhetoric | **PASS WITH FIXES** |
| Digital Content Creation | **PASS** |
| Journalism | **PASS** |
| Latin and Classical Greek | **PASS WITH FIXES** |

No article was rejected.

## Checks
1. **Build and tests.** After the fixes, `node tools/article-charts.mjs`, `npm run check` (all checks passed, including voice), `node site/build.mjs` (387 ladders, 2,925 rung pages) and `npm test` (187 pass, 0 fail) all pass.
2. **Charts.** Before the fixes, `node tools/article-charts.mjs` reproduced all twelve committed SVGs byte for byte (the new `onet_soc` column does not change the pay charts). After the fixes, only the three growth SVGs whose CSVs changed were redrawn (`creative-writing`, `debate-and-rhetoric`, `latin-and-classical-greek`). A second run leaves `git status` unchanged. Every bar label and value in all twelve SVGs matches its CSV row, and the all-jobs bars are the only gray (highlight 0) bars.
3. **Chart CSVs against the text.** Every pay, job count, change and openings value in the CSVs matches the article tables and bullets (after the fixes below).
4. **Sources.** Each figure in the table below was checked on the cited page on 6 Dec 2026 with the web fetch tool. The BLS pages show May 2025 wages and 2025–35 projections. Pages cited as "updated 30 Nov 2026" (Writers and Authors, Public Relations Specialists, Graphic Designers, Broadcast, Sound, and Video Technicians, Announcers and DJs, Interpreters and Translators, the exposure categories page) all show that date.
5. **Automation exposure bands.** Each band in the "AI and robots, job by job" bullets was checked against `catalog/automation-exposure.csv` (`overall_band`) for every `onet_soc` code in the article's `pay.csv`. All named bands match. The Latin and Classical Greek bullet left out the archivists, curators and museum workers row, whose three codes have mixed bands; it is now added (see Fixes). The method itself was not reviewed (approved by Jordan on 6 Dec 2026).
6. **Rung 100 and crosswalks.** Each article's rung 100 paragraph matches `ladders/<id>/rungs/100.md`, and each crosswalk bullet matches `credential_crosswalk` in `ladders/<id>/ladder.yaml` (rungs and credential names). Journalism, Digital Content Creation and Latin and Classical Greek correctly say no credential is mapped to rung 100.
7. **Wording.** No "kid" or "kids", no exclamation marks, no hype words. No career advice; each article ends with the sentence that none of this says what any one young person should do. No sentence is copied from a source; quotes are short and attributed. Links point to the pages that hold the numbers.

## Numbers checked

BLS Occupational Outlook Handbook (May 2025 wages, 2025–35 projections):

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| Producers and directors: median / 10th / 90th | $90,360 / $45,780 / $198,540 | same | OK |
| Producers and directors: jobs, change, openings | 181,000; +4% (+7,300); about 12,100 | same | OK |
| Producers and directors: entry; experience; growth reasons | bachelor's; less than 5 years; streaming shows, video advertising | same (page modified 29 Oct 2026; no AI) | OK |
| News analysts, reporters and journalists: median / 10th / 90th | $62,200 / $36,240 / $144,140 | same | OK |
| Reporters: jobs, change, openings | 47,100; −6% (−2,800); about 3,400 | same | OK |
| Reporters: entry; internships and school newspapers; ad revenue, online | yes | same; page does not mention AI | OK |
| Broadcast, sound and video technicians: median / 10th / 90th | $60,150 / $37,130 / $108,440 | same | OK |
| Technicians: jobs, change, openings | 136,600; +1% (+1,700); about 9,800 | same | OK |
| Technicians: postsecondary; broadcast techs associate's; certification by exam; AI lets fewer technicians run systems | yes | same (modified 30 Nov 2026) | OK |
| Broadcast announcers and radio DJs: hourly median / 10th / 90th | $22.76 / $13.55 / $66.56 | same; hourly only | OK |
| Announcers: jobs, change; openings (all announcers and DJs, all replacement) | 21,800; −8% (−1,700); about 3,700 | same | OK |
| Announcers: bachelor's in journalism, broadcasting or communications; consolidation; SI DJs | yes | same (modified 30 Nov 2026) | OK |
| Writers and authors: median / 10th / 90th | $76,910 / $44,310 / $139,870 | same | OK |
| Writers and authors: jobs, change, openings; self-employed | 140,300; 0% (−500), "little or no change"; about 11,900; 65% | same | OK |
| Writers and authors: entry; experience; training; AI for writing | bachelor's; none; long-term on the job; yes | same (modified 30 Nov 2026) | OK |
| Editors: median / 10th / 90th | $77,920 / $41,250 / $153,700 | same | OK |
| Editors: jobs, change, openings; entry; degree field; experience; print decline | 105,000; −1% (−1,100); about 7,900; bachelor's; English, communications, journalism; less than 5 years; yes | same; page does not mention AI | OK |
| College English, communications, foreign language teachers: median | $78,760; $78,580; $79,350 | same (Pay tab) | OK |
| College English and literature teachers: jobs, change | was "+7% (all college teachers)" | 69,300; 0% (0) | **Fixed** |
| College communications teachers: jobs, change | was "+7% (all college teachers)" | 35,800; +2% (+800) | **Fixed** |
| College foreign language and literature teachers: jobs, change | was "+7% (all college teachers)"; "no separate forecast" | 24,600; 0% (+100) | **Fixed** |
| Postsecondary teachers (all): jobs, change, openings; Ph.D.; community colleges and master's | 1,378,200; +7% (+98,200); about 103,300 (not given by subject); yes | same; no AI | OK |
| High school teachers: median / 10th / 90th | $72,040 / $48,780 / $107,600 | same | OK |
| High school teachers: jobs, change, openings; entry; license; clubs | 1,087,500; 0% (−2,500); about 63,500; bachelor's; yes; yes | same; no AI, Latin or Greek | OK |
| Lawyers: median / 10th / 90th | $159,670 / $78,360 / $351,600 | same | OK |
| Lawyers: jobs, change, openings; faster than average | 863,700; +5% (+40,600); about 28,700; yes | same | OK |
| Lawyers: J.D. from accredited school, license, bar exam; persuasion; routine work may be automated | yes | same | OK |
| Public relations specialists: median / 10th / 90th | $74,750 / $44,110 / $135,150 | same | OK |
| PR: jobs, change, openings; slower than average; entry; experience | 314,500; +2% (+5,700); about 23,000; yes; bachelor's; none | same | OK |
| PR: news spreads through the internet; social media duty; AI inroads into social media | yes | same (modified 30 Nov 2026) | OK |
| Film and video editors: median / 10th / 90th | $75,420 / $40,280 / $148,550 | same | OK |
| Film and video editors: jobs, change; openings (with camera operators); self-employed; experience | 39,400; +4% (+1,500); about 5,600; 35%; none | same; no AI | OK |
| Film editors: work put online, especially videographers | yes | same | OK |
| Graphic designers: median / 10th / 90th | $62,960 / $39,520 / $104,910 | same | OK |
| Graphic designers: jobs, change, openings; self-employed; experience; digital presence; automated design tools incl. AI | 253,100; −2% (−4,200); about 16,000; 20%; none; yes; yes | same (modified 30 Nov 2026) | OK |
| Historians: median / 10th / 90th; jobs, change, openings; master's | $76,750 / $42,730 / $131,810; 3,800; +3% (+100); about 300; yes | same; no AI | OK |
| Archivists, curators and museum workers: median / 10th / 90th; jobs, change, openings | $60,330 / $37,030 / $101,400; 38,500; +4% (+1,600); about 4,300 | same | OK |
| Archivists, curators, conservators master's; museum technicians bachelor's | yes | same; no AI, Latin or Greek | OK |
| Interpreters and translators: median / 10th / 90th; jobs, change, openings | $60,170 / $37,070 / $103,660; 73,900; +2% (+1,500); about 6,000 | same | OK |
| Interpreters: bachelor's; two languages; certification; demand sources; AI makes translators more efficient | yes; "fluently" not confirmed | "proficient in at least two languages"; rest same (modified 30 Nov 2026) | OK; wording fixed |
| All-jobs median | $50,980 | $50,980, May 2025 (Media and Communication home) | OK |

Other sources:

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| All-jobs growth, 2025–35; release date | 3.5%; 27 Aug 2026 | 3.5 percent; 27 Aug 2026 | OK |
| News release: generative AI may limit demand in arts, design, entertainment, sports and media | yes | same | OK |
| AI fact sheet: four areas of concentration include SOC 27 and Legal (NAICS 5411); date | yes; Aug 2026 | same; modified 27 Aug 2026 | OK |
| Exposure page: four levels; quote; exposure not job loss; date | yes; updated 30 Nov 2026 | same; quote verbatim | OK |
| Deming, *QJE* 132(4), 2017 | nearly 12 points; 3.3 points; 1980–2012 | same (NBER w21473 abstract) | OK |
| Hui, Reshef and Zhou, *Organization Science* 35(6), Nov 2024 | jobs and earnings fell; top freelancers not spared; similar effects after image models | same (DALL-E, Midjourney) | OK |
| Noy and Zhang, *Science*, July 2023 | 453; −40% time; +18% quality | not refetched; checked on the same page in the Reading review (5 Dec 2026) | OK (prior review) |
| NYU Podcasting and Audio Reportage MA: portfolio-quality capstone | yes | "portfolio-quality audio work" | OK |
| CMU MA in Rhetoric: theory to describe, explain, critique communication | yes | learning objective, paraphrased | OK |
| HubSpot Academy Content Marketing Certification: free; four topics; exam | yes | same | OK |
| Rung 100 summaries and crosswalks (six ladders) | yes | `ladders/<id>/ladder.yaml`, `rungs/100.md` | OK |
| Automation exposure bands (24 codes) | as in each article | `catalog/automation-exposure.csv` `overall_band` | OK; Latin row added |

## Fixes made
- **College teachers (Creative Writing, Debate and Rhetoric, Latin and Classical Greek).** The three articles gave the subject's college teachers the all-subjects forecast (+7%), and Latin and Classical Greek said the Handbook gives no separate forecast for foreign language teachers. The Postsecondary Teachers page has a row for each subject: English and literature 69,300 jobs, 0%; communications 35,800, +2% (+800); foreign language and literature 24,600, 0% (+100). The tables, footnotes, growth bullets and `growth.csv` now use the subject rows; openings stay "about 103,300 (all college teachers)", since BLS gives openings only for all subjects. The growth charts were redrawn: the "College teachers (all subjects)" bar is replaced by the subject's own bar. Latin and Classical Greek's "Growth" item in The big picture was reworded to match.
- **Creative Writing.** With the fix above, none of the four jobs grows, so the section heading "Where the jobs are growing, and where they are not" is now "Where the jobs are flat or shrinking".
- **Latin and Classical Greek, AI and robots bullet.** It left out archivists, curators and museum workers. Added by code: archivists and curators (higher), museum technicians and conservators (some), as in the CSV.
- **Latin and Classical Greek, translation.** "Must speak, read and write at least two languages fluently" became "must be proficient in at least two languages", which is what the Handbook page now says.
- **Broadcasting and Podcasting.** "It names AI directly on several of these pages" became "on two of these pages" (Announcers and DJs; Broadcast, Sound, and Video Technicians). The Producers and Reporters pages do not mention AI.

## Follow-ups (not blocking)
1. **Reading article.** Its college row uses the all-subjects forecast (+7%) too, though the Handbook gives English and literature teachers their own (69,300 jobs, 0%). Its review called this a possible future update; the figure is on the same page, so it can be fixed now. Check other batches for the same pattern.
2. The "AI and robots, job by job" lists join job names with "and" without serial commas ("producers and directors and film and video editors", "editors, writers and authors and news analysts…"), which is hard to read. Semicolons between jobs would help; left as written because the wording around it was approved.
3. The bullets link `docs/AUTOMATION-EXPOSURE.md` on `main`, and this branch does not carry that file or `catalog/automation-exposure.csv` (both untracked here). The link resolves only once the method lands on `main`.
4. Data links in captions point to `github.com/.../blob/main/...` and 404 until merge (as for Leadership and Reading).
5. Non-numeric source links not refetched (budget): Iowa Writers' Workshop, AWP hallmarks, Columbia M.S., Society of Broadcast Engineers certification, NSDA professional development, NFHS credential, Society for Classical Studies. They carry no numbers; the claims match the ladders' own reviewed sources. Marked **unverified** for this review.
6. Journalism names ACEJMC without a link; a link to the council or to the KU page the ladder cites would help.

## Web use
25 web fetches, no searches; 12 further attempts were refused because the shared 100-an-hour budget was exhausted, and were retried after waits. BLS (20): 16 Handbook fetches of 15 occupation pages (Postsecondary Teachers read twice, the second time for the subject-level projections table), the Media and Communication home page, the news release, the AI fact sheet and the exposure categories page. Other (5): NBER (Deming), WUSTL (Hui, Reshef and Zhou), NYU, Carnegie Mellon, HubSpot Academy.

## Ready to merge
Yes, as Drafts, once the `checks` run succeeds.
