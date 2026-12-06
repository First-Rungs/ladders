# Review: Opportunities articles, batch sciences-2 (draft)

Reviewed 6 Dec 2026 by the Independent Review thread (did not write the articles). Branch `opportunities/sciences-2`: the drafter's commit `0887f61` plus the uncommitted edits that added an `onet_soc` column to each `pay.csv` and an "AI and robots, job by job" bullet before each `<!-- automation-exposure -->` marker. Articles: `environmental-science`, `marine-biology`, `mathematics`, `meteorology`, `physics`, `psychology`, `chess`.

## Verdicts

| Article | Verdict |
|---|---|
| environmental-science | PASS WITH FIXES |
| marine-biology | PASS WITH FIXES |
| mathematics | PASS WITH FIXES |
| meteorology | PASS |
| physics | PASS |
| psychology | PASS WITH FIXES |
| chess | PASS WITH FIXES |

No article was rejected. Every number checked matches its source. The fixes are one hardened BLS phrase, one major the source does not name, two blank data cells, one missing band entry and one sentence that left out part of a BLS definition.

## Checks
1. **Build and tests.** After the fixes, `node tools/article-charts.mjs`, `npm run check` (all checks passed, including check 9, voice), `node site/build.mjs` (449 ladders, 3,506 rung pages) and `npm test` (217/217) all pass.
2. **Charts.** `node tools/article-charts.mjs` redraws all 15 SVGs in this batch (two per article, plus `meteorology/employers.svg`) byte for byte, before and after the fixes. `git status` shows no SVG changes. Every CSV label appears in its SVG. Every pay, growth and employer-pay value in the CSVs matches the article tables and the source. The all-jobs and all-atmospheric-scientists bars are gray (`highlight` 0). Jobs with pay only for a group (college teachers, psychologist types) carry no 10th or 90th percentile, as the footnotes say.
3. **AI and robots bands.** Each band was checked against `catalog/automation-exposure.csv` (`overall_band`) for the job's `onet_soc`. All 30 rows with a code match:
   - Higher: 17-2081.00, 19-2043.00, 19-2041.00, 25-1051.00, 25-1042.00, 19-1023.00, 19-4021.00 (set by robots), 15-2021.00, 15-2051.00, 15-2041.00, 15-2031.00, 25-1022.00, 19-2021.00, 19-2012.00, 17-2161.00, 19-2011.00, 19-2032.00, 25-1054.00, 19-3032.00, 25-1066.00.
   - Some: 19-1031.00, 19-4042.00, 15-2011.00, 19-3039.00, 19-3033.00, 19-3034.00, 25-3021.00.
   - Psychology's counselor row (BLS 21-1018) has no `onet_soc`, because O*NET splits it into 21-1011.00 (lower) and 21-1014.00 (some). The coordinator's bullet left the job out silently. As the brief allows, the bullet now names the two detailed jobs by band.
   - The approved wording (docs/AUTOMATION-EXPOSURE.md, 6 Dec 2026) is used word for word. The method was not reviewed, as instructed.
4. **Rung 100 and crosswalks.** Each rung 100 summary, crosswalk sentence and "Beyond 100" claim was checked against `ladders/<id>/ladder.yaml` (`credential_crosswalk`, `scope`) and `rungs/100.md`. Every rung matches. Each "beyond 100" item the articles name (QEP; the doctorate; doctoral research; AMS CCM and CBM; licensure as psychologist, counselor or marriage and family therapist; Senior Master, IM and GM) is in the ladder's scope note. Chess rung 100 lists the FIDE Candidate Master title in `rungs/100.md`, as the article says.
5. **Wording.** No "kid" or "kids", no exclamation marks, no hype words and no Patrol Family words. "Super Intelligence" is BLS's own term, quoted. No career advice: each article says so in its Draft line and closes with the sentence that none of this says what any one young person should do. No sentence is copied; quotes are short, attributed and verbatim. Links point to the pages that hold the numbers.

## Numbers checked

BLS Occupational Outlook Handbook (May 2025 wages, 2025–35 projections), each page fetched once on 6 Dec 2026:

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| Life, physical and social science median; all jobs | $82,530; $50,980 | same (modified 27 Aug 2026) | OK |
| Environmental scientists: median / 10th / 90th | $82,220 / $52,520 / $140,010 | same | OK |
| Environmental scientists: jobs, change, openings, pace | 93,400; +6% (+5,700); about 7,300; "faster than the average" | same | OK |
| Environmental scientists: bachelor's; internship "may help"; certification preferred or required; no AI | yes | yes; majors named are natural resources, biology, physical science | Fixed (see below) |
| Environmental engineers: median / 10th / 90th | $107,110 / $69,990 / $162,220 | same | OK |
| Environmental engineers: jobs, change, openings; licenses; no AI | 39,100; +6% (+2,400); about 2,300; no license for entry, PE, some states HAZWOPER | same | OK |
| Hydrologists: median / 10th / 90th | $96,600 / $64,020 / $153,130 | same | OK |
| Hydrologists: jobs, change, openings; master's preferred; quote; date | 6,300; +1% (+100); about 400; yes; "integrated technology and review systems…"; 27 Aug 2026 | same | OK |
| Conservation scientists: median / 10th / 90th | $73,010 / $47,550 / $110,410 | same | OK |
| Conservation scientists: jobs, change; openings with foresters; GIS; credentials | 27,700; +5% (+1,500); about 3,000 (group); yes; "several states may" | same | OK |
| Env. science technicians: median / 10th / 90th | $55,090 / $38,170 / $94,160 | same | OK |
| Env. science technicians: jobs, change, openings; associate's; growth reasons; licenses; OSHA | 36,400; +7% (+2,500); about 5,300; yes | same | OK |
| Zoologists and wildlife biologists: median / 10th / 90th | $76,780 / $49,100 / $126,440 | same | OK |
| Zoologists: jobs, change, openings; pace | 19,500; +4% (+700); about 1,400; "as fast as average" | "about as fast as the average for all occupations" | Fixed |
| Zoologists: marine biologists quote; master's, Ph.D. to lead research; boats; biodiversity quote; funding; GIS; date | yes; 29 Oct 2026 | same | OK |
| Biological technicians: median / 10th / 90th; jobs, change, openings | $57,510 / $40,330 / $84,940; 74,400; +7% (+5,500); about 9,400 | same | OK |
| Biological technicians: less education with lab experience; software | yes | same | OK |
| College teachers: atmospheric/earth/marine/space | $103,170; 12,000; +2% (+300) | same | OK |
| College teachers: biology; math; physics; psychology | $84,620, 62,000, +7% (+4,500); $79,940, 57,100, +2% (+1,000); $100,310, 16,400, +2% (+400); $80,340, 52,300, +4% (+2,100) | same | OK |
| College teachers, all: openings; Ph.D.; community colleges may hire with a master's; no AI | about 103,300; yes | same | OK |
| Math occupations: median; pace; openings | $107,570; "much faster than the average"; about 36,100 | same | OK |
| Actuaries: median / 10th / 90th; jobs, change, openings; exams; up to 7 years | $130,000 / $78,570 / $215,100; 31,200; +9% (+2,900); about 1,500; yes | same | OK |
| Mathematicians: median / 10th / 90th; jobs, change | $126,710 / $69,240 / $195,190; 2,200; +1% (0) | same | OK; numeric change added to CSV |
| Statisticians: median / 10th / 90th; jobs, change | $105,650 / $64,000 / $174,050; 31,300; +11% (+3,400) | same | OK; numeric change added to CSV |
| Mathematicians and statisticians: openings (group); entry education; federal funding; software code | about 2,000; yes | same | OK |
| Data scientists: median / 10th / 90th; jobs, change, openings | $120,230 / $67,240 / $199,130; 275,600; +35% (+95,400); about 24,800 | same | OK |
| Data scientists: SI quotes; machine learning; date | verbatim; 30 Nov 2026 | same | OK |
| Operations research analysts: median / 10th / 90th; jobs, change, openings; "faster and easier" data | $88,940 / $57,060 / $159,910; 113,100; +12% (+13,500); about 7,500; yes | same | OK |
| Atmospheric scientists: median / 10th / 90th; jobs, change, openings; pace | $99,070 / $53,060 / $161,890; 10,700; +3% (+300); about 800; "about as fast as the average" | same | OK |
| Atmospheric scientists: five industry medians | $127,960; $122,700; $103,970; $80,060; $78,610 | same | OK |
| Atmospheric scientists: computer models quote; growth reasons; certification quote; no AI; date | yes; 27 Aug 2026 | same | OK |
| Physicists and astronomers: combined median; jobs, change, openings; pace | $166,880; 25,600; +7%; about 1,500; "much faster than average" | same | OK |
| Physicists / astronomers: median / 10th / 90th; jobs, change | $172,250 / $82,110 / $274,110, 23,200, +7% (+1,700); $128,820 / $78,010 / $195,190, 2,400, +8% (+200) | same | OK |
| Physicists: doctoral entry; postdoc 2–3 years; federal jobs quote; federal spending quote; date | yes; 29 Oct 2026 | same | OK |
| Nuclear engineers: median / 10th / 90th; jobs, change, openings; reasons; licenses; programming | $133,970 / $92,960 / $196,290; 16,600; 0% (+100); about 800; yes | same | OK |
| Materials scientists: median / 10th / 90th; jobs, change; openings with chemists; SI; date | $117,790 / $66,820 / $197,290; 8,600; +8% (+700); about 6,500; yes; 30 Nov 2026 | same | OK |
| Psychologists: median / 10th / 90th; jobs, change, openings | $99,110 / $59,080 / $163,380; 209,400; +6%; about 11,300 | same | OK |
| Psychologist types: medians; jobs and change | I-O $193,950, 4,000, +6% (+300); all other $110,840, 60,000, +2% (+1,400); clinical $100,580, 81,300, +12% (+9,500); school $95,990, 64,000, +1% (+500) | same | OK |
| Psychologists: education by type; licenses ("most states", all states and DC for independent practice); fewer school-age children; date | yes; 27 Aug 2026 | same | OK |
| Counselors: median / 10th / 90th; jobs, change, openings; education; growth reasons; date | $59,350 / $38,940 / $97,590; 533,400; +18% (+98,000); about 50,500; yes; 29 Oct 2026 | same | OK |
| Self-enrichment teachers: median; jobs; change; pace; entry | $46,800; 419,100; +3% (+14,600); "as fast as average"; high school diploma | same (Data for Occupations Not Covered in Detail) | OK |

Other sources:

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| SOC 25-3021 definition quotes | "for the primary purpose of self-enrichment or recreation"; "competition, or fitness" | verbatim; definition also excludes Coaches and Scouts (27-2022) | OK; sentence fixed |
| US Chess Certified Chess Coach program | rebuilt; extended through 31 Dec 2026; no new applications; notice 26 Aug 2025 | same | OK |
| All-jobs growth 3.5%; release 27 Aug 2026; BLS exposure page (four levels, quote, 30 Nov 2026) | as in the brief | shared numbers checked in the Leadership and Reading reviews | Not refetched |
| AI and robots bands (30 rows) | as listed in Check 3 | `catalog/automation-exposure.csv` | OK |

## Fixes made
- `articles/environmental-science.md`: "majors such as environmental science, natural resources, biology or physical science" became "natural resources, biology or physical science". The Handbook does not list environmental science there.
- `articles/marine-biology.md`: the zoologists' growth quote "as fast as average" became BLS's wording, "about as fast as the average for all occupations".
- `articles/data/mathematics/growth.csv`: filled the blank `change_2025_35` for statisticians (3,400) and mathematicians (0). Not drawn; SVG unchanged.
- `articles/psychology.md`, bands bullet: added the counselor job, which was silently missing. Its detailed O*NET jobs differ (mental health counselors some; substance abuse and behavioral disorder counselors lower), so the bullet names each.
- `articles/chess.md`: the sentence on where BLS counts chess coaches now says the definition leaves out teaching for competition and names coaches and scouts as a separate job, before saying BLS does not say where a chess coach is counted.

## Follow-ups (not blocking)
1. 21-1011.00 (substance abuse and behavioral disorder counselors) carries `m:missing` in the catalog, so its "lower" band rests on one AI source; the method note says such a band can understate exposure. The method note says only 51-2099.00 is rated on one part, which does not match this row.
2. The data links in captions and the "how the bands are made" link point to `github.com/.../blob/main/...` and 404 until merge, as in earlier batches.
3. The brief's "do not use the bands" paragraph is out of date after the 6 Dec 2026 ruling.
4. The meteorology sentence on pay by employer has no inline link; the chart caption below it cites the Handbook page.

## Web use
29 WebFetch calls, 23 of them answered: 21 Occupational Outlook Handbook pages (18 job pages, the Life, Physical, and Social Science and Math group pages, and Data for Occupations Not Covered in Detail), the BLS SOC 25-3021 definition and the US Chess coach program page. Each page was read once. 6 calls were refused because the shared 100-an-hour budget was spent; each was retried after a wait and answered. The news release and exposure page were not refetched (shared numbers in the brief). No searches. Nothing is marked unverified.

## Ready to merge
Yes, as a Draft, once the `checks` run succeeds.
