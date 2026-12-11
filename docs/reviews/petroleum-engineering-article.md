# Review: What reaching Petroleum Engineering 100 opens up (article, draft)

Reviewed 11 Dec 2026 by the Independent Review thread (did not write the article). Pull request #931, branch `articles/petroleum-engineering`. Files: `articles/petroleum-engineering.md`, `articles/data/petroleum-engineering/*` (`pay.csv`, `growth.csv`, `employers.csv`, `charts.json`, `pay.svg`, `growth.svg`, `employers.svg`).

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and checks.** `node tools/check.mjs` and `node site/build.mjs` pass after the fixes. The fixes touch only article text, so the full `npm test` was not rerun (CI runs it).
2. **Charts against data.** `node tools/article-charts.mjs` reproduced all three committed SVGs byte for byte (`git status` clean for the folder and elsewhere). Every bar matches its CSV row and the article: pay $171,270, $144,910, $125,040, $106,220, $101,920, $53,350, $50,980 (all jobs, gray); growth +6%, +5%, +5%, +4%, +4%, +3.5% (all jobs, gray), +2%; employers 33, 18, 9, 8, 7 (75 in all; the caption's "other 25" is right). The columns not drawn (`low10`, `high10`, jobs, numeric change, openings) match their sources. The `charts.json` notes are accurate. The geological technicians' openings are left blank in `growth.csv` and the table says the 1,400 covers the whole group, as BLS gives it.
3. **Sources.** Each figure below was checked on the cited page on 11 Dec 2026 (the web tool served copies retrieved 9–11 Dec 2026). None of the six Handbook pages mentions AI, as the article says.
4. **Exposure bands.** `pay.csv` carries `soc` and `onet_soc`. In `catalog/automation-exposure.csv` (`overall_band`), 17-2171.00 and 17-2151.00 are "higher"; 11-9041.00, 17-2041.00, 19-2042.00 and 19-4043.00 are "some", as the bullet says. The `<!-- automation-exposure -->` marker sits on its own line after the exposure bullets.
5. **Crosswalk and rungs.** All crosswalk rungs match `ladders/petroleum-engineering/ladder.yaml`: Energy merit badge 20; Geology merit badge 25; SPE PetroBowl team member 60; ABET-accredited bachelor's 70; FE exam 70; master's 100; PE license past 100 (crosswalk note and scope "Beyond 100"). `workforce_entry` is rung 70 with roles field engineer and engineer in training, as the article says. The rung 100 summary matches `rungs/100.md` and the scope. "Judge such models against physics at rungs 80 to 100" matches `rungs/080.md` (check a machine-learning forecast against physics and material balance) and `rungs/100.md` (sign off only on what the physics supports). Carbon storage, geothermal and hydrogen storage are in the ladder scope and rungs 90 and 100, so "the ladder's top rungs include this work" holds.
6. **Wording.** Formal and plain. "Kid" and "kids" do not appear; no exclamation marks or hype. No career advice; the article says so at the top and the end. BLS hedges are kept ("may rise and fall", "some employers prefer", "may advance", "may replace the need for some", "employers may prefer"). One unsupported comparison and one imprecise summary of the BLS outlooks were fixed (see below).
7. **Originality.** No sentence is copied from BLS or the review; facts are paraphrased. Shared wording with `articles/civil-engineering.md`, `articles/chemistry.md` and `articles/education-administration.md` is the house template (opening note, table captions, AI section lead and exposure bullets) and the factual list of licensing steps, which is acceptable. One table description followed the BLS summary for mining and geological engineers closely and is reworded.

## Numbers checked

BLS Occupational Outlook Handbook (May 2025 wages, 2025–35 projections):

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| Petroleum engineers: median / 10th / 90th | $144,910 / $81,440 / $253,200 | same | OK |
| Petroleum engineers: jobs, change, openings | 18,500; +2% (+400); about 1,000, mostly replacement | same | OK |
| Petroleum engineers: industry medians | $180,080 / $165,030 / $126,600 / $96,040 | same; also management of companies $171,710 | Fixed (missing industry added) |
| Petroleum engineers: largest employers | 33 / 18 / 9 / 8 / 7 | same | OK |
| Petroleum engineers: offices, well sites, travel offshore, remote, abroad | yes | same | OK |
| Petroleum engineers: bachelor's in PE or mechanical, civil, chemical; internships; some prefer master's; 5-year programs | yes | same | OK |
| Petroleum engineers: no license for entry; PE steps; several states continuing education | yes | same | OK |
| Petroleum engineers: may advance to engineering manager | yes | same | OK |
| Petroleum engineers: outlook (existing operations; production may fluctuate) | yes | same | OK |
| Petroleum engineers: specialties in CCS, geothermal, hydrogen storage | yes | same | OK |
| Group page: architecture and engineering median; all jobs | $99,520; $50,980 | same | OK |
| Engineering managers: median / 10th / 90th | $171,270 / $120,810 / $262,760 | same | OK |
| Engineering managers: jobs, change, openings | 220,900; +6%; about 14,900 | same | OK |
| Engineering managers: bachelor's; 5 years or more | yes | Quick Facts | OK |
| Chemical engineers: median / 10th / 90th | $125,040 / $79,420 / $182,880 | same | OK |
| Chemical engineers: jobs, change, openings | 21,900; +5% (+1,000); about 1,100 | same | OK |
| Mining and geological engineers: median / 10th / 90th | $106,220 / $67,490 / $169,990 | same | OK |
| Mining and geological engineers: jobs, change, openings | 6,200; +4% (+200); about 300 | same | OK |
| Mining and geological engineers: accredited bachelor's; coal, metals, minerals; automation offsets some growth | yes | same | OK |
| Geoscientists: median / 10th / 90th | $101,920 / $59,330 / $200,230 | same | OK |
| Geoscientists: jobs, change, openings | 25,400; +5%; about 1,800 | same (+1,300) | OK |
| Geoscientists: master's or doctoral for some positions; most states license geologists | yes | same | OK |
| Geological technicians, except hydrologic: median / 10th / 90th | $53,350 / $35,770 / $99,560 | same | OK |
| Geological technicians: jobs, change; group openings | 7,300; +4% (+300); about 1,400 for the group | same | OK |
| Geological technicians: associate's; drones may replace need for some; help locate wells | yes | same | OK |
| No AI mention on the six pages | yes | none | OK |
| Outlook drivers summarised in the AI section | "production, demand for minerals and the energy outlook" | chemical engineers: demand for products; managers: demand for engineering workers | Fixed |

Other sources:

| Item | Article | Source | Result |
|---|---|---|---|
| All-jobs median and growth; release date; exposure page | $50,980; +3.5%; 27 Aug 2026; 30 Nov 2026 | shared numbers checked in earlier reviews | OK, not refetched |
| Review: ML across exploration, reservoir description, drilling, production, fracturing | yes | same | OK |
| Review: limitations | "fit limited data too closely, carry over poorly to new fields, hard to interpret; physical understanding should guide how they are built" | overfitting "the most common problem"; hard to use in circumstances different from those of the original model; results hard or impossible to interpret; analytical-model information should be used in the inputs where possible | Fixed (closer to the source) |
| Review citation (Tariq, Aljawad, Hasan and others; JPEPT 11, 4339–4374, 2021) | yes | the fetched text lacked the header; DOI resolves to the paper | OK, citation details not seen on the page |
| ABET, NCEES, SPE links | yes | ladder sources and crosswalk | OK, not refetched |

## Fixes made
- `articles/petroleum-engineering.md`:
  - "It is a small job: far fewer people do it than civil or chemical engineering" was uncited and overstated for chemical engineering (18,500 against 21,900 jobs). It now says it is a small occupation with fewer jobs than chemical engineering, pointing to the table.
  - The AI section said the Handbook explains the forecasts for all four engineering jobs by production, demand for minerals and the energy outlook. Chemical engineers depend on demand for their products and managers on demand for engineering work; the sentence now names all four drivers.
  - The Springer review sentence went beyond the source ("limited data", "new fields", "physical understanding should guide"). It now follows what the review says: overfitting is the most common problem, many models work poorly outside the conditions they were built on, results can be hard to interpret, and physics-based model information should be fed in where possible.
  - Added the management of companies and enterprises median ($171,710) to the industry pay sentence, so it covers all five industries in the employers chart.
  - Reworded the mining and geological engineers table description, which followed the BLS summary closely.

## Follow-ups (not blocking)
1. The data links in the captions point to `github.com/.../blob/main/...` and will 404 until the PR merges (as with other articles).
2. `charts.json` `note` fields are still not drawn in the SVGs (open since the Leadership review).

## Web use
11 web calls: 1 search and 10 page fetches (the six BLS Handbook pages, with the managers page read twice for Quick Facts; the architecture and engineering group page; and the Springer review, read in two parts). The news release and the AI exposure page were not refetched; their numbers are shared and confirmed in earlier reviews.

## Ready to merge
Yes, as a Draft, once the `checks` run succeeds.
