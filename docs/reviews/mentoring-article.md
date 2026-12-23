# Review: What reaching Mentoring 100 opens up (article, draft)

Reviewed 23 Dec 2026 by the Independent Review thread (did not write the article). Pull request #1027, branch `articles/mentoring`. Files: `articles/mentoring.md`, `articles/data/mentoring/*` (`mentored.csv`, `pay.csv`, `growth.csv`, `charts.json`, `mentored.svg`, `pay.svg`, `growth.svg`), and the one-line `share` format added to `tools/article-charts.mjs`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and checks.** `node tools/check.mjs` reports "All checks passed" before and after the fixes (one standing notice about field ladders without `workforce_entry`, unrelated). `npm test` was not rerun; the fixes touch only article text.
2. **Charts against data.** `node tools/article-charts.mjs` reproduced every committed SVG byte for byte, for this article and all others (`git status` showed no SVG changes). The new `share` format only applies when a chart asks for it, so existing charts are untouched; it prints whole percents with no sign (27%, 25%, 12%, 9%). Every bar label matches its CSV row, and every CSV value matches the article text and table (including `growth.csv` counts: +51,100, +34,200, +16,600, +11,400, −500).
3. **Format.** Follows the house article shape: draft banner, rung 100 summary, nearest job groups, big picture, a data section (who has had a mentor), jobs table with footnote, growth, how people get there, credentials, AI and robots (with the `<!-- automation-exposure -->` marker on its own line), closing line, dated sources.
4. **Ladder.** Rung 100 summary matches `rungs/100.md` and the calibration in `ladder.yaml` (master practitioner who trains mentor trainers; master's depth in mentoring and coaching, youth development, education or social work, or master-level accreditation). `workforce_entry` is rung 70 with match support specialist and mentoring program coordinator, as the article says. The rung 70 paraphrase (caseload of matches, check-ins and written notes, hard conversations with mentors and families) matches `mentoring-70-hands-1` and `mentoring-70-heart-1`; the rung 100 paraphrase matches `mentoring-100-head-2`. The crosswalk bullets match `credential_crosswalk`: program screening and pre-match training (e.g. Big Brothers Big Sisters) 50; EIA Foundation or Practitioner 80; Senior Practitioner 90; Master Practitioner 100, all marked as proposals.
5. **Exposure bands.** `catalog/automation-exposure.csv`: 25-3041, 13-1151, 21-1012 and 21-1093 higher (AI); 11-9151 some (AI). Matches the bullet.
6. **Wording.** Formal and plain. "Kid" and "kids" do not appear. No hype words, no career advice (said at the top and the end). Every number is cited. One general statement is not cited: "Mentoring programs screen and train their own volunteers, and staff are hired by the program" (Degrees and credentials). It is the ladder's own framing of rung 50 and reads as such; left as is.
7. **Originality.** No sentence is copied from a source after the fixes. Two near-copies and one close paraphrase were reworded (see fixes). The BLS exposure bullet and the First Rungs bands bullet are shared house text, as in other articles.

## Numbers checked

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| Table 1.2: social and community service managers | 231,000; +16,600; +7.2%; 18,500; $80,390; bachelor's | BLS EP Table 1.2 | OK |
| Table 1.2: training and development specialists | 472,500; +51,100; +10.8%; 46,000; $69,280 | same | OK |
| Table 1.2: educational, guidance and career counselors | 389,500; +11,400; +2.9%; 27,800; $64,330 | same | OK |
| Table 1.2: social and human service assistants | 463,400; +34,200; +7.4%; 48,900; $45,930; HS diploma, short-term OJT | same | OK |
| Table 1.2: tutors | 208,400; −500; −0.2%; 34,200; $43,350 | same | OK |
| Table 1.2: all jobs | 170,280,800 (170.3 million); +5,917,600; +3.5%; 17,461,800; $50,980 | same | OK |
| OOH SCSM: 10th/90th; industry medians; education; experience; growth reasons; no AI; modified | $53,150 / $132,260; local government $102,630, individual and family services $76,760; bachelor's, some master's; older adults, addiction treatment; 27 Aug 2026 | OOH | OK; experience jobs fixed |
| OOH training specialists: 10th/90th; degree fields; growth reason; no AI; modified | $38,760 / $123,250; HR, organizational development, education, psychology, communications; lifelong training and new technologies; 29 Oct 2026 | OOH | OK |
| OOH school and career counselors: 10th/90th; school medians; master's; credential; no AI; modified | $45,020 / $104,770; $77,800 local, $62,190 private; nearly all states and DC; internship or practicum and test; 27 Aug 2026 | OOH | OK |
| OOH SHSA: 10th/90th; growth reasons; no AI; modified | $34,200 / $63,290; older adults, substance use treatment; 27 Aug 2026 | OOH | OK |
| OOH tutors: 10th/90th; education; outlook; openings; SI statement; modified | $29,430 / $75,990; little or no change; 34,200 mostly replacement; 30 Nov 2026 | OOH | OK; education wording fixed |
| BLS SI exposure categories | four levels; relative; not a forecast; updated 30 Nov 2026 | BLS EP page | OK |
| *Who Mentored You?* methodology | 2,639 adults; Pacific Market Research; March to October 2022 | PDF p. 5 | OK |
| *Who Mentored You?* Figure 1 (image, read from the page render) | any mentor 56% overall; Gen Z 62/27/49; Millennials 69/25/56; Gen X 49/12/45; Boomers 45/9/41 | PDF p. 10 | OK |
| *Who Mentored You?* text | 56% at least one mentor ages 6 to 18; growth from programs; natural mentoring stable | PDF p. 11 | OK; paraphrase reworded |
| *Who Mentored You?* Table 2 | Gen Z 36%, Boomers 15% (4+ adverse experiences) | PDF p. 17 | OK |
| MENTOR gap post | 2014 one in three; 18–21 nine points below Millennials; 6% of Gen Z, about 2 million, no mentor or meaningful adult; 22 Mar 2024 | mentoring.org | OK; near-copy reworded |
| Raposa et al. 2019 | 70 studies; 25,286 youth; 1975–2017; one-on-one programs; significant across all outcomes; medium/moderate vs universal prevention programs; 48(3) 423–443; doi | UvA repository abstract | OK; heading and scale fixed |
| Tutor CoPilot | 900 tutors, 1,800 students, grades 3–8; end of March 2024, two months; +4 p.p., +9 p.p. lower-rated tutors; more guiding questions, fewer answers given away; ~$20 per tutor per year | arXiv 2410.03017v2 | OK |

## Fixes made
1. **Raposa effect size.** Heading "Programs help, modestly" undersold the source, which calls the effect medium/moderate, judged against universal youth prevention programs. Heading changed to "to a moderate degree" and the comparison basis added.
2. **Tutors' education.** The article said some employers "prefer" a bachelor's degree; the Handbook says some *require* one, and some prefer a state teaching certificate or license. Reworded to match.
3. **Social and community service managers' experience.** "social workers, counselors" generalized the Handbook's "substance abuse counselor". Changed to "substance abuse counselors".
4. **MENTOR 2014 sentence** was almost word for word from the gap post; reworded.
5. **"Almost all the growth in mentoring ... came from program mentoring"** closely followed the report's sentence; reworded.
6. **Tutors AI bullet**: "digital services that once needed a private tutor" was close to the Handbook's wording; reworded.

## Not verified
- EMCC Global EIA page: the fetch was refused (permission request not answered), not retried. The crosswalk bullet matches `ladder.yaml`, which is the article's claim; the level names were not rechecked against the issuer today.
- Note for the record: the Stanford NSSA summary page quotes the first version's abstract ("more than 700 tutors and 1,000 students"), while the article follows arXiv version 2 (900 tutors, 1,800 students; 782 tutors at launch per the methods). Both are cited; the numbers trace to version 2, which the article names. A maintainer may prefer to cite the figures to the arXiv paper alone.
- `npm test` not rerun (no code changed by the review).

Searches: 0. Fetches: 15 (1 refused, 14 answered); one direct curl of Table 1.2 was refused (403) before WebFetch was used. The MENTOR PDF was read from the local copy.
