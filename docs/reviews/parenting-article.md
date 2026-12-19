# Review: What reaching Parenting 100 opens up (article, draft)

Reviewed 19 Dec 2026 by the Independent Review thread (did not write the article). Branch `articles/parenting`, PR #991. Files: `articles/parenting.md`, `articles/data/parenting/*`.

**Verdict: PASS WITH FIXES**

No number in the article was wrong. The fixes cover an outdated law citation, two study summaries, one job description its source does not support, two claims without a source, and labels.

## Checks
1. **Build and checks.** `npm run check` passes after the fixes. `npm test` and `node site/build.mjs` were not rerun (CI runs them).
2. **Charts against data.** `node tools/article-charts.mjs` reproduced the three committed SVGs before any change. Bars match the CSVs, the table and the sources. The childcare minutes are the Table 9 hours times 60, rounded (169.2, 102.0, 61.2, 31.8).
3. **Sources.** Each figure below was read afresh. BLS and KU pages came through the web tool, mostly as stored copies dated 10 to 19 Dec 2026.
4. **Ladder.** First paid job at rung 70, the crosswalk placements (20, 80, 90, 100) and the summaries of rungs 70, 90 and 100 match `ladder.yaml` and the rung pages.
5. **Exposure bands.** All six jobs match `catalog/automation-exposure.csv`: 21-1093, 21-1091 and 25-9021 "higher"; 21-1094, 21-1021 and 11-9151 "some"; driver `ai` for all.
6. **Voice, advice, originality.** Plain, no hype, no career advice. The job descriptions were compared with the Handbook text in excerpts; none follows its wording. Both neighbouring articles exist.

## Numbers against sources

| Job | Median / 10th / 90th | Jobs 2025 | Change | Openings | Result |
|---|---|---|---|---|---|
| Social and community service managers | $80,390 / $53,150 / $132,260 | 231,000 | +7.2% (16,600) | 18,500 | OK |
| Health education specialists | $64,070 / $42,990 / $118,200 | 70,400 | +5.6% (3,900) | 6,900 | OK |
| Farm and home management educators | $60,220 / not given | 9,700 | −3.2% (−300) | 800 | OK |
| Child, family and school social workers | $59,550 / group only: $42,790 / $100,090 | 405,100 | +4.4% (17,800) | 33,900 | OK |
| Community health workers | $51,850 / $38,810 / $77,180 | 64,700 | +12.7% (8,200) | 7,000 | OK |
| Social and human service assistants | $45,930 / $34,200 / $63,290 | 463,400 | +7.4% (34,200) | 48,900 | OK |
| All U.S. jobs | $50,980 | 170,280.8k | +3.5% (5,917.6k) | — | OK |

| Item | Source | Result |
|---|---|---|
| ATUS 2025: 2.3 hours; 2.82, 1.70, 1.02, 0.53 | Release text and Table 9, same | OK |
| ATUS: who is counted; secondary care left out; cooking example | People 18 and over living with children under 18, whether or not they gave care; cooking dinner is the source's own example | Fixed (population stated in full) |
| HRSA: 158,000 children and parents, FY 2025, more than 5,000 staff | same | OK |
| NCFR: bachelor's, 150 questions, ten areas, provisional; 3,200, 1,600 and 4,800 hours; five years | same on both pages | OK |
| Minnesota Rules 8710.3100 | same; the current version says the same | OK |
| Minnesota Statutes 124D.13, subd. 11 | Wording right, but the section is now 142D.10 | Fixed |
| PLOS trial: 21 classes, 541 caregivers, rule-based chatbot, trained facilitators, reminders, waitlist, 0.71, 0.96, 60.3%, self-report | same (full text at PLOS) | Numbers OK; total violence (0.87) was left out; fixed |
| *Journal of Pediatric Psychology*: 116 parents, ChatGPT under expert supervision | same, but parents rated texts; they were not tested on telling them apart | Fixed |
| Five Handbook pages do not name AI | No mention of AI or automation found on any of the five | OK |
| BLS entry education, experience, "some states" certification, budget limits | same, hedges kept | OK |
| BLS exposure categories: four levels, relative, not job loss, 30 Nov 2026 | same | OK |

## Fixes made
- `articles/parenting.md`:
  - Minnesota law: the cited section (2023 version) has been renumbered. The article now cites section 142D.10, where subdivision 11 has the same wording.
  - Trial: adds the overall result (0.87) beside the physical violence result (0.71), and says what a rate ratio of 1 means.
  - ChatGPT study: "many could not tell" became what was measured: ratings differed little. "Accurate" added, and the closing caution corrected, because the study rated more than trust.
  - Managers row: "parent education among them" removed; the Handbook page does not mention parents.
  - Farm and home educators row: the description had no source. O*NET is now cited, including its mention of child development, and added to Sources.
  - Community health workers row: BLS says close community ties are ideal, not universal; softened.
  - Section heading "Jobs where supporting parents is part of the work" became "Jobs near parent education". The article itself says many people in these groups do not work with parents.
  - "Most people who climb this ladder do so at home" and "Most of this work is unpaid" had no source; replaced with what the ladder and the survey support.
  - The sentence introducing the two studies claimed more than the second one shows; reworded.
- `articles/data/parenting/charts.json` and `childcare-time.svg`: the title said "children at home", which could be read as a place. It now says "children in the household" and "average". The note says who is counted. No value changed.

## Not verified and follow-ups (not blocking)
1. The web tool summarizes pages and caps quotations, so BLS and NCFR wording was compared in excerpts. The Table 1.2 footnotes and the "modified 27 August 2026" dates on the Handbook pages were not seen.
2. For the *Journal of Pediatric Psychology* study, only the abstract (Crossref) and the University of Kansas page were read.
3. The sentence that entry-level tasks change first, and the list of research behind the bands, are shared wording in every article and were not checked here.
4. The trial also gave children small rewards tied to caregivers' use of the chatbot, which may have helped the completion rate. The article does not mention this.
5. `ladder.yaml` was not in scope. The data links in the captions will 404 until the branch merges.
6. The crosswalk placements remain proposals, as the article and ladder say.

## Web use
31 web tool calls: 11 searches and 20 page fetches. A further 8 `curl` requests covered Crossref, PLOS, the Minnesota Revisor and O*NET.
