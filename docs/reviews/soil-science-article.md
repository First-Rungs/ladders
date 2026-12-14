# Review: What reaching Soil Science 100 opens up (article, draft)

Reviewed 14 Dec 2026 by the Independent Review thread (did not write the article). Branch `articles/soil-science`, PR #952. Files: `articles/soil-science.md`, `articles/data/soil-science/*` (`pay.csv`, `growth.csv`, `employers.csv`, `charts.json`, `pay.svg`, `growth.svg`, `employers.svg`).

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and checks.** `npm run check` passes after the fixes. The full `npm test` was not rerun (CI runs it).
2. **Charts against data.** `node tools/article-charts.mjs` reproduces all three committed SVGs byte for byte. Every bar and label matches its CSV row, the table and the text: pay $82,220, $78,850, $73,010, $50,980 (all jobs, gray), $49,630; growth +7%, +6%, +5%, +5%, +3.5% (all jobs, gray); employers 23, 14, 14, 11, 7. The columns not drawn (`low10`, `high10`, `jobs_2025`, `change_2025_35`) match the Handbook pages. No CSV changed, so no SVG changed.
3. **Sources.** Each figure below was checked on the cited page (the web tool served copies retrieved 13 to 14 Dec 2026).
4. **Exposure bands.** `pay.csv` carries `soc` and `onet_soc`. In `catalog/automation-exposure.csv` (`overall_band`): 19-1013.00 and 19-2041.00 are "higher"; 19-1031.00 and 19-4012.00 are "some". The bullet says the same. The `<!-- automation-exposure -->` marker sits on its own line after the exposure bullets.
5. **Crosswalk and rungs.** Checked against `ladders/soil-science/ladder.yaml` and `rungs/*.md`. `workforce_entry` is rung 50 (soil technician, agricultural technician); entry professional at 70; CCA at 80; graduate research at 90; master's degree at 100 (`rungs/100.md` credentials). Rung 30: soil or land judging and the Envirothon soils part are in `rungs/030.md` (hands-1); the FFA Agronomy event is in its ways to learn and in the ladder's sources for rung 30. APSS at 70 matches the crosswalk. The rung 100 summary matches `rungs/100.md` (head-1, hands-1 to hands-3). AI rungs: 80 head-1 (judge digital maps and AI predictions against field data), 90 hands-2 ("build or test", fixed from "build and test"), 100 hands-3. The CPSS is placed "at or beyond" rung 100 in the crosswalk and in the scope's Beyond 100 note; the article said only "beyond" (fixed).
6. **Wording.** Formal and plain. "Kid" and "kids" do not appear; no exclamation marks or hype. No career advice; the article says so at the top and the end ("young person"). BLS hedges are kept ("may prefer or require", "may need a license").
7. **Originality.** Three of the four table descriptions followed BLS sentences closely (environmental scientists, soil and plant scientists, conservation scientists including the soil and water conservationist clause); all four are reworded. Two outlook lines closely followed BLS and are now short quotes. No other sentence is copied from BLS, OPM, SSSA or the papers.
8. **Structure.** Same sections as `articles/health-informatics.md`, plus "Where the first paid work is" with its own chart and caption.

## Numbers checked

BLS Occupational Outlook Handbook (May 2025 wages, 2025–35 projections):

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| Soil and plant scientists: median; all workers median | $78,850; $50,980 | same | OK |
| Agricultural and food scientists group: 10th / 90th; openings | $48,730 / $142,300; about 2,700 | same | OK |
| Soil and plant scientists: jobs, change | 19,900; +7% (1,300) | same | OK |
| Soil and plant scientists: what they do | close paraphrase of BLS; "some focus on soil conservation and land use" | crop yields and soil productivity through breeding, soil management, pest and weed control; land-use clause not found | Fixed (reworded, clause dropped) |
| Agricultural and food scientists: employers | food mfg 18%, R&D 10%, state colleges 10%, crop production 9% | also wholesale trade 9% | Fixed (added) |
| Agricultural and food scientists: education, Ph.D., licensing | bachelor's; master's/doctoral may be preferred; Ph.D. for some research; license varies by state | same; license needs years working under a licensed scientist | Fixed (wording) |
| Agricultural and food scientists: outlook reasons | pests, disease, climate and weather; demand for products | same (near-verbatim) | Fixed (now a quote) |
| Agricultural technicians: median / 10th / 90th | $49,630 / $35,980 / $76,480 | same | OK |
| Agricultural technicians: jobs, change; group openings | 19,500; +5% (1,100); about 5,900 | same | OK |
| Agricultural technicians: employers | 23, 14, 14, 11, 7 | same | OK |
| Agricultural technicians: what they do | "Help agricultural scientists with research and testing, including the analysis of soil" | study ways to increase productivity of crops and animals; soil analysis named in the outlook | Fixed |
| Agricultural technicians: education | associate's; some high school plus experience; some bachelor's | same | OK |
| Agricultural technicians: outlook | close paraphrase; "climate and weather, and biofuels" | research into water resources, pests and pathogens; "help analyze soil composition and soil improvement techniques" | Fixed (shortened; phrase quoted) |
| Conservation scientists: median / 10th / 90th | $73,010 / $47,550 / $110,410 | same | OK |
| Conservation scientists: jobs, change; group openings | 27,700; +5% (1,500); about 3,000 | same | OK |
| Conservation scientists: what they do | near-verbatim older BLS line | manage, improve and protect natural resources; conservationists give technical help on soil and water | Fixed (reworded) |
| Conservation scientists: employers | federal 27%, local 21%, state 19% | also social advocacy organizations 20% | Fixed (added) |
| Conservation scientists: education; technology; no AI | bachelor's in forestry, natural resources, agriculture or biology; GIS, remote sensing, modeling, drones, satellite images | same | OK |
| Environmental scientists: median / 10th / 90th | $82,220 / $52,520 / $140,010 | same | OK |
| Environmental scientists: jobs, change, openings | 93,400; +6% (5,700); about 7,300 | same | OK |
| Environmental scientists: employers | state 28%; consulting 19% | same | OK |
| Environmental scientists: what they do | near-verbatim BLS line | research or investigations to protect the environment or human health | Fixed (reworded) |
| Page dates | 29 Oct, 29 Oct, 14 Sep, 27 Aug 2026 | same | OK |
| AI or automation on the four pages | not mentioned | not mentioned | OK |

Other sources:

| Item | Article | Source | Result |
|---|---|---|---|
| BLS news release | 27 Aug 2026; all jobs +3.5%; AI effects built into projections | same | OK |
| BLS exposure page | four levels; "Super Intelligence"; exposure does not mean job loss; updated 30 Nov 2026 | same | OK |
| OPM 0470 | 30 semester hours in biological, physical or earth science, at least 15 "in soils" | at least 15 in soil subjects such as genesis, pedology, chemistry, physics, fertility; second route by coursework plus experience | Fixed (subjects named, second route added) |
| SSSA APSS and CPSS | bachelor's; 15 soils + 45 supporting credits; Fundamentals exam; CPSS 5 years (bachelor's) or 3 (master's or PhD); 30 CEU hours every two years; APSS needs no experience | same (APSS: experience "in progress") | OK |
| Padarian et al., SOIL 6, 35–52, 6 Feb 2020 | more than 100 models; about 24% reported or mentioned uncertainty | same | OK |
| Wadoux et al., ESR 210, 103359, 2020 | most studies focus on accuracy; few use soil knowledge or quantify uncertainty | same | OK |
| Thompson et al., Geoderma Regional 22, e00294, 2020 | DSM to become standard practice for all soil survey; most newly trained field soil scientists to build local-scale models | same | OK |

## Fixes made
- `articles/soil-science.md`:
  - All four "What they do" table cells reworded away from BLS sentences; the unsupported soil-and-plant clause on conservation and land use dropped; the technician cell now matches BLS (crop and animal productivity, including soil analysis).
  - Growth section: two outlook passages now quote BLS's short phrases instead of close paraphrase; the unverified "climate and weather, and biofuels" list removed.
  - Employers: social advocacy organizations (20% of conservation scientists) and wholesale trade (9% of agricultural and food scientists) added, so the lists do not skip a larger or equal share.
  - "the ladder's upper rungs" is now "paid rungs" (the technician job is rung 50).
  - OPM: the 15 hours are in named soil subjects; the coursework-plus-experience route added.
  - Licensing: "several years of supervised work" now "some years of work under a licensed scientist", as BLS says.
  - Crosswalk: CPSS "at or beyond rung 100", as `ladder.yaml` has it; rung 90 "build or test", as `rungs/090.md` has it.

## Follow-ups (not blocking)
1. `ladders/soil-science/ladder.yaml` (CPSS crosswalk note) says the CPSS asks for "a professional practice exam". The SSSA Become Certified page lists only the Fundamentals exam for both credentials. The ladder thread should check and correct the note.
2. The data links in the captions point to `github.com/.../blob/main/...` and will 404 until the branch merges (as with other articles).
3. `charts.json` `note` fields are still not drawn in the SVGs (open since the Leadership review).

## Web use
11 page fetches (four BLS Handbook pages, the news release, the exposure page, OPM 0470, SSSA Become Certified, Padarian, Wadoux via the JCU repository record, the Thompson PDF on the NRCS site) and 10 searches.

## Ready to merge
Yes, as a Draft, once the `checks` run succeeds.
