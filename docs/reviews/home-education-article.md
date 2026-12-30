# Review: What reaching Home Education 100 opens up (article, draft)

Reviewed 24 Dec 2026 by the Independent Review thread (did not write the article). Pull request #1035, branch `articles/home-education`. Files: `articles/home-education.md`, `articles/data/home-education/*` (`homeschooled.csv`, `pay.csv`, `openings.csv`, `charts.json`, `homeschooled.svg`, `pay.svg`, `openings.svg`), and the one-line `share1` format added to `tools/article-charts.mjs`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and checks.** `node tools/check.mjs` reports "All checks passed" after the fixes (one standing notice about field ladders without `workforce_entry`, unrelated). `npm test` was not rerun; the fixes touch only article text.
2. **Charts against data.** `node tools/article-charts.mjs` reproduced every committed SVG byte for byte, for this article and all others (`git status` showed no SVG changes). The new `share1` format only applies when a chart asks for it, so existing charts are untouched; it prints one decimal with no sign (1.7%, 2.2%, 3.0%, 3.4%, 3.3%, 2.8%, 3.4%). Every bar label and its order match the CSV rows, and every CSV value matches the article text and table. Openings sum to 297,000 as stated; teacher assistants 1,463,000 − 4,900 = about 1,458,000 in 2035, as stated.
3. **Format.** Follows the house article shape: draft banner, rung 100 summary, nearest job groups, big picture, a data section (how many children are homeschooled), jobs table with footnote, openings, how people get there, credentials, AI and robots (with the `<!-- automation-exposure -->` marker on its own line), closing line, dated sources.
4. **Ladder.** Rung 100 summary matches `rungs/100.md` and the calibration in `ladder.yaml` (master practitioner who trains home-educating parents and co-op leaders; master's-level depth in curriculum, instruction and the science of learning). `workforce_entry` is rung 70 (co-op or hybrid program instructor, tutor), and the unpaid/paid framing follows its note. The rung 70 paraphrase matches `home-education-70-head-1` and `-hands-2`; the rung 100 AI paraphrase matches `home-education-100-head-2`. Crosswalk bullets match `credential_crosswalk` (AP scores at 60; master's in education at 100; both proposals). The ED state index link matches the ladder's rung 50 source, and the article does not summarize state law.
5. **Exposure bands.** `catalog/automation-exposure.csv` `overall_band`: 25-3041.00 tutors higher, 25-9031.00 instructional coordinators higher, 25-2031.00 high school teachers some, 25-9042.00 teacher assistants some; driver `ai` for all four. Matches the bullet.
6. **Wording.** Formal and plain. "Kid" and "kids" do not appear; no exclamation marks, no hype, no career advice (said at the top and the end), and the article does not say whether a family should home educate. Every number is cited. One general statement is not cited: rules for home education "vary from state to state and change" (Degrees and credentials). It is the ladder's own scope note and reads as such; left as is.
7. **Originality.** No sentence is copied from a source after the fixes. The tutors AI bullet followed the Handbook's two sentences closely and was reworded (see fixes). The BLS exposure bullet and the First Rungs bands bullet are shared house text, as in other articles.

## Numbers checked

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| NCES press release | 17 Sep 2024; 3.4% homeschooled, 5.2% instruction at home (incl. full-time virtual), 3.7% in 2018–19; ages 5–17, K–12; PFI 2023, 19,562 students; reasons 83% environment (28% most important), 75% moral, 72% family life, 72% academic dissatisfaction | ies.ed.gov press release | OK |
| Digest Table 206.10 (d19) | 1999 850k 1.7%; 2003 1,096k 2.2%; 2007 1,520k 3.0%; 2012 1,773k 3.4% (adjusted); 2016 1,690k 3.3%; telephone before 2012, mail 2012/2016; 25-hour cutoff; prepared Feb 2018 | NCES table | OK |
| *Condition of Education*, tgk | 2019 2.8% (1,457,000); rural 4.7, city 2.5, suburb 2.4, town 2.2; 3+ children 3.9% (two 2.3, one 2.2); 24-hour cutoff in 2019; HPS 2020–21 5.4%, not comparable; updated May 2022 | NCES indicator | OK |
| OOH tutors | $43,350; $29,430 / $75,990; 208,400; 0% (−500); 34,200; industry shares 31/14/12; medians $49,380 local, $41,490 other schools and instruction (private); education; generative SI statement; modified 30 Nov 2026 | OOH | OK; industry label fixed; AI bullet reworded |
| OOH instructional coordinators | $77,440; $47,980 / $121,670; 248,700; +2% (+4,100); 23,100; master's; several years' experience; possible license; no AI; modified 27 Aug 2026 | OOH | OK |
| OOH high school teachers | $72,040; $48,780 / $107,600; 1,087,500; 0% (−2,500); 63,500; local $74,190, private $61,810; bachelor's and license for public; private typically unlicensed; no AI; modified 27 Aug 2026 | OOH | OK |
| OOH teacher assistants | $36,780; $27,150 / $50,040; 1,463,000 → 1,458,000; 0% (−4,900); 176,200; public 2 years college or associate's; Title I rule; no AI; modified 27 Aug 2026 | OOH | OK |
| OOH Educational Instruction and Library home | all occupations $50,980 (May 2025); four group medians | OOH | OK |
| EP news release | 27 Aug 2026; USDL-26-1422; 170.3 million; +3.5% | bls.gov ecopro | OK; does not mention the four groups, citation in Growth bullet fixed |
| BLS SI exposure categories | four levels (low, moderate, high, very high); relative; not a forecast; updated 30 Nov 2026 | BLS EP page | OK |
| Gallup | title "Three in 10 Teachers Use AI Weekly, Saving Six Weeks a Year" (correct as listed); 24 Jun 2025; 2,232 public K–12 teachers, RAND ATP, 18 Mar–11 Apr 2025; six in 10 used; 32% weekly; 5.9 hours (self-estimated); 37 / 33 / 28% monthly uses; 6% weekly tutoring; *Teaching for Tomorrow* with Walton Family Foundation | news.gallup.com | OK |

## Fixes made
1. **Growth bullet citation.** The no-change and +2% forecasts for the four groups were cited only to the BLS news release, which does not mention them. Now cited to the Handbook pages in the table, with the news release kept for the all-jobs 3.5%.
2. **Tutors' employers.** "Private schools and instruction businesses" stood for the Handbook's "other schools and instruction; private", which excludes private K–12 schools. Reworded to "private instruction businesses other than regular schools" (31%, median $41,490).
3. **Tutors AI bullet.** Followed the Handbook's wording closely ("many of their regular activities can be completed by online software"; "large inventories of practice tests ... previously only available with a personal or private tutor"). Reworded, keeping the Handbook's term "generative Super Intelligence".

## Not verified
- College Board AP Students and the U.S. Department of Education state index were not opened; no number rests on them, and the links match `ladder.yaml`.
- The 2023 PFI homeschool estimate's enrollment-hours cutoff is not stated in the press release; the chart note's method caveats cover 1999 to 2019 only. A maintainer may want a note that 2023 is from a newer survey round.
- `npm test` not rerun (no code changed by the review).

Searches: 12. Fetches: 12 (all answered).
