# Review: Mining Engineering 1.0.0 (field ladder)

Written by the Independent Review (did not write the draft), on branch `ladder/mining-engineering`, 16 Dec 2026. Queue item C18.

**Verdict: PASS WITH FIXES** (small fixes made in the tree: seven redirected links replaced with their verified targets, the rung 50 mathematics can-do brought back to "ready for engineering school", the ABET credential note made accurate, and three dossier corrections; one new Safety Gate held for Jordan; the licence placement noted for Jordan's attention)

## Checks
1. **Build and checks.** `npm test`: 390 tests, 390 pass, 0 fail. `npm run check`: 661 ladders, all checks passed (notice: 48 field ladders without a first-job marker, none of them this one). `node site/build.mjs`: 661 ladders, 5323 rung pages. `node tools/internal-links.mjs`: 386,602 links on 8,505 pages, none broken. `node tools/outbound.mjs`: no third-party requests. All were run again after the fixes, and all still pass.
2. **Scope of the change.** The changes are:
   - the ladder (11 rungs, 49 can-dos), its CHANGELOG and the dossier
   - a new `mining-engineering` row in field-interests (IRC, six careers) and field-riasec
   - a rebuilt `mining-engineering` row in field-traits (six careers in place of one)
   - the catalog row note
   - coverage moves: 2 SOC rows (17-2151.00 to `mining-engineering`; 17-2171.00, left planned under this ladder, to the live `petroleum-engineering`) and 23 ESCO rows (17 to this ladder, 6 to Mining, Quarrying, Oil and Gas Operations or Petroleum Engineering, which fit them better)
   - Earth Science and Geology 1.0.1: `feeds: [mining-engineering]`, with a CHANGELOG entry (a patch bump, no can-do changed)
   - one new FOR-JORDAN item

   Every coverage row that changed had `mining-engineering` as its planned ladder, and partial rows keep their existing live ladders. Carriage-return counts in every changed catalog and coverage CSV match HEAD. The field-riasec row was recomputed from the six careers' rows in career-interests.csv and matches (R 5.12, I 5.4, A 1.97 to 1.98 by rounding, S 2.03, E 3.09, C 4.62), so IRC is right. `catalog/breadth.csv` already has the row. `ops/LOG.md` was not touched. The icon is not part of this diff.
3. **Format.** Rungs 0 to 100 at every 10, 3 to 5 can-dos per rung, head, hands and heart on every rung, IDs follow the pattern, all 49 can-dos start with "Can", each has a one-line mentor check and the body lists match. No ages, points or percentages. "Kid" appears only in the proper names "Crash Course Kids" and "Energy Kids" (EIA), as the voice guide allows. Rung 0 is "Before the first mineral traced to its mine" and rung 10 traces everyday things to minerals. Rung 100 is "Engineers mines from deposit to closure" (six words, without "master level").
4. **First job.** `workforce_entry` is at 60 (mining engineering intern, co-op student, mine technician), method `rung-text`, with O*NET 17-2151.00 cited. See Calibration.
5. **who_masters.** The five habits use plain names from catalog/work-styles.csv (1.D.1.a, 1.D.1.i, 1.D.1.c, 1.D.3.a, 1.D.3.b) and lead with the three most distinctive styles in the rebuilt field-traits row (Innovation +1.07, Leadership Orientation +1, Intellectual Curiosity +0.96), then Cautiousness and the strongest style, Attention to Detail. The values in the summary (working conditions, independence, achievement) match the row. Each `how_it_grows` line names rungs that hold the step. No fixed-gift language.
6. **Icon.** `icons/mining-engineering.svg` (already on main) uses viewBox 0 0 48 48, ink `#14181F` at 2.25, round caps and joins, `fill="none"`, `<title>` Mining Engineering. One green idea (the ore heaped in the car), three shapes (rail, car, wheels). A contact sheet with Mining, Quarrying, Oil and Gas Operations, Petroleum Engineering, Earth Science and Geology and Civil Engineering reads at 24 px; the mine car is not confusable with Operations' portal and pick. Mapped in brand/ICON-MAP.csv as `mining-engineering,mining-engineering`, and `icon: mining-engineering` is set.
7. **Links.** All 52 unique URLs in the ladder were read with plain curl (`-sIL`). All end at 200. Seven redirected to a new path and were replaced with the target, each read again directly with no redirect (see Fixes). Two more redirect only by a trailing slash or `index.htm` (energy.utah.gov, nps.gov) and were left. abet.org answers 200 to a HEAD request but serves a bot-check page to a GET, as on Civil, Petroleum and Industrial Engineering, which use the same URL. One Open Library search timed out once and answered 200 on retry.

## Points checked hardest
- **Calibration of 100 and the licence.** At 100 the learner brings geology, rock mechanics, ventilation, processing, economics and environment into a life-of-mine design and briefs its risks to a board or regulator, judges planning software, geostatistics and AI output, leads original work defended before experts, designs a costed closure with the regulator and community, and develops younger engineers. This matches a master's graduate in mining engineering (Colorado School of Mines graduate catalog and the Camborne School of Mines MSc, both read with curl) who has led real engineering work, as on Civil and Petroleum Engineering. It does not restate Mining, Quarrying, Oil and Gas Operations 100 (running a mine as superintendent).

  The PE (Mining and Mineral Processing), CEng, P.Eng and CPEng sit beyond 100, and the accredited bachelor's and the FE exam (engineer in training) at 70. ops/PACKET.md says the base licence sits around 70 to 80 in licensed fields. NCEES's PE Mining and Mineral Processing page, read with curl today, says the exam is designed for engineers with at least four years of post-college work experience, so a 24-year-old cannot hold it. The placement matches every engineering ladder on main: Civil (degree and FE at 70, master's at 100), Petroleum (the same) and Industrial (the same, PE beyond 100). It is consistent and is accepted. **For Jordan's attention:** across engineering, the licence "a graduate can hold" at 70 is the FE/EIT, not the PE; if the licensed-fields ruling is meant to bring the PE inside the scale, that is one ruling for every engineering ladder together, not a change to this one.

  The step sizes are even:

  | Rung | What it holds |
  |---|---|
  | 0 | rocks sorted, things come from the ground, keeps back from holes |
  | 10 | products traced to minerals; rock, mineral, ore; a labelled collection |
  | 20 | surface and underground in outline, cookie mining with cost and reclamation, ore minerals by simple tests, both sides of a mine |
  | 30 | a public tour, the profession, hazards and their engineered controls, plan and section of a mine |
  | 40 | grade, tonnage and cutoff; a spreadsheet block model checked by hand; sand slopes; reclamation plan presented; observe-only site visit |
  | 50 | ready for mining engineering school: mathematics and physics applied to hoisting, mine air, a CAD or GIS design project |
  | 60 | core subjects in calculation, new miner training, a paid internship or co-op, field tasks under an engineer |
  | 70 | graduate: method selection, resource and reserve reporting, capstone design, directing and checking an optimizer, ethics, degree and FE |
  | 80 | first years on a mine: ground support or slope design with monitoring, reconciliation, short-range plan and blast design, ventilation survey |
  | 90 | leading the mining part of a pre-feasibility study, economics, permits, tailings and closure, automation with people in control, community |
  | 100 | master |

- **Rung 50 (fixed).** 50-head-1 asked for calculus, physics and chemistry "at the level of a first engineering year", which is past "ready for engineering school". Petroleum Engineering 50 asks for "a strong final year of secondary school". Changed to match; hoisting power is a secondary-school physics problem, so the example still fits.
- **First job at 60 (defensible, for an expert).** FIRST-JOB.md asks for the lowest rung at which an employer pays the learner for the field's core work under supervision, and in licensed professions the first paid role before the licence. Paid mining engineering internships and co-op terms (which the field and its programmes expect, and which pay) and mine technician posts for diploma holders meet that, and the rung 60 text names them. Industrial Design and Public Administration already list an intern as an entry role. Civil and Petroleum Engineering put the first job at 70; Petroleum has paid internships at its 60 too but chose the graduate post. The difference is a judgment, not a contradiction, and the note says the engineering post opens at 70. The dossier asks a mining engineer to confirm 60 and whether mine technician belongs at 50. Agreed.
- **Other placements.** New miner training at 60 (50 on Operations, where the learner is a new miner), experienced miner status at 80 (twelve months after new miner training; 70 on Operations), mine foreman at 90 (as on Operations) and the three master's programmes at 100 are consistent with the neighbour. Earth Science and Geology places its bachelor's at 80 and master's at 100, so geology here stops at what an engineer needs.
- **ABET (fixed note).** abet.org serves a bot-check page to curl, as the drafter found; it was not read. From the reviewer's own knowledge of the Program Criteria for Mining and Similarly Named Engineering Programs (SME as lead society): they require the geological sciences, surface and underground mining methods, planning and design, ground control and rock mechanics, health and safety, environmental issues and ventilation, and list rock fragmentation, materials handling, mineral or coal processing, mine surveying and valuation and resource estimation as additional topics a program covers as appropriate. The draft note listed mineral processing and mine economics as required. It now names them as topics a program chooses. The `used_for` line says the criteria are described from the drafter's and reviewer's knowledge and asks an expert to confirm. Nothing on the rungs overstates ABET.
- **Can-do quality.** The can-dos are concrete and observable, and each mentor check is something a parent or mentor can do. Head can-dos are knowledge and judgment (rock, mineral and ore; methods and deposit shape; hazards and their controls; grade and cutoff; mine air; core subjects in calculation; method choice; reserves; ground support; reconciliation; economics; permits and closure; life-of-mine; judging tools). Heart can-dos are genuine: keeping back from holes, keeping looking for a reliable answer, hearing both sides of a mine, following a briefing at once, changing a plan after hearing an audience, reaching out to the field and acting on advice, stopping before untrained work and reporting hazards, ethics over schedule, keeping a concern open under production pressure, changing a plan for a community's real problem, developing others. The bottom rungs use pebbles, posters, cookies, classroom mineral sets, sand and spreadsheets, which a young learner can really do.
- **Automation.** No can-do asks only for a calculation a tool now does. At 40 the learner checks a spreadsheet block model by hand; at 70 directs a planning optimizer, checks its inputs, tests sensitivity and finds where the plan cannot be mined; at 80 checks the ventilation model against measurements and explains reconciliation gaps; at 90 plans how autonomous and remote systems come in with human checks, overrides and retraining; at 100 judges planning software, geostatistical estimates and AI output and says when a result must not be trusted. Passes.
- **Safety.**
  - Reused gates: 30-hands-1, 40-hands-3 and 60-hands-1 were compared by script with `mining-and-extraction-25-hands-1`, `-45-hands-1` and `-50-hands-1` without their closing attribution sentence: verbatim in all three. Their ratification is recorded in ops/ratified/held-safety-gates-2026-12-06.csv ("Site access and explosives (rungs 25, 45, 50, 70, 80)", recommendation approved). The 30 and 60 copies say "rung 45" and "rungs 50 and above" from the source ladder; each closing sentence says where the step falls on this ladder, which keeps the wording word for word.
  - New gate on 60-hands-2 (engineering field work on a site), applied at 80-hands-1, 80-hands-2, 90-hands-1 and 100-hands-1. It is adults only, after new miner and task training, under a named engineer; it bars travelling alone underground, old workings, uncleared blast areas, confined spaces without permit and attendant; leaves area-clearing readings to the certified examiner; and keeps explosives and shot-firing with certified blasters, with every design reviewed before use. It is stricter than the source gates where an engineer's own work adds risk. The FOR-JORDAN item asks a concrete question with three options and a recommendation, in the form of the existing entries, and its counts are right (1 new gate on 1 can-do, 4 more apply it, 3 reused). I agree with recommendation (a).
  - No head or heart can-do is gated and there are no parent notes, which is right: rungs 0 to 20 are pebbles, products, cookies and mineral sets, and the sand-slope test at 40 has no hazard. 70-hands-1 (capstone) is desk work and rightly ungated.
  - Minor, not changed: 90-hands-1 (leading the mining part of a pre-feasibility study) is gated although its text is desk work; site visits are a normal part of such a study, and PACKET says to choose the gate when unsure, so over-gating here is the safe side. A maintainer may remove it if the gate is approved.
- **Originality.** I compared the ladder and the dossier with sources by 6-word overlap, after downloading them with curl:
  - Mining in Society merit badge page: 4 shared runs, all the badge's name. Its requirements (ten minerals and products, a regional map of five mines, miners' hazards and PPE, abandoned mines) are covered at 10 to 30 in different words and different tasks.
  - Colorado School of Mines graduate catalog: 2 in the ladder (the catalog's name); 11 more in the dossier, which lists the catalog's subject areas nearly as the catalog writes them. The dossier is internal source notes and credits the catalog; the ladder summarises them in its own words. Not changed; a maintainer may reword the dossier list.
  - Camborne School of Mines (Exeter) MSc: 9, all the school's, university's and IOM3's names.
  - NCEES PE Mining and Mineral Processing: 1, the exam's name.
  - TeachEngineering Cookie Mining: 0.

  The can-dos and summaries are in First Rungs' own words. Institutions are credited as issuers and sources, and no credit is claimed.
- **Neutrality.** None of "patrol", "troop", "expedition", "adventure", "quest", "mission" or "bold agency" appears in the ladder, dossier, catalog rows, Earth Science and Geology change or FOR-JORDAN item. Credits name only "First Rungs, founding maintainer (drafted with AI)".

## Findings, ranked
1. **50-head-1 asked for first-year university level at "ready for engineering school" (fixed).** Now "a strong final year of secondary school", as on Petroleum Engineering 50.
2. **ABET note listed mineral processing and mine economics as required topics (fixed).** They are additional topics a program chooses; reworded.
3. **Seven links redirected to new paths (fixed).** Replaced with the verified targets.
4. **Dossier errors (fixed).** It named RWTH Aachen in the scope (the scope names only TU Bergakademie Freiberg), placed the Coursera course at 50 (it is at 40), and credited it to the University of Queensland (Coursera's page does not say so; the UQ short course is a separate entry at 60).
5. **PE, CEng, P.Eng and CPEng beyond 100, against PACKET's "base licence around 70 to 80" (accepted, for Jordan's attention).** Consistent with Civil, Petroleum and Industrial Engineering.
6. **First job at 60 where Civil and Petroleum use 70 (defensible, for an expert).**
7. **90-hands-1 gated though its text is desk work (minor, not changed).**
8. **Dossier lists the Colorado School of Mines subject areas close to the catalog's wording (minor, not changed).**

## Fixes made
- `ladders/mining-engineering/ladder.yaml`:
  - ABET credential note: mineral processing, surveying and valuation named as topics the program chooses; planning and design, and ground control, added as the criteria put them.
  - ABET source `used_for`: says the criteria are described from the drafter's and reviewer's knowledge, for an expert to confirm.
  - Links: minesafety.wv.gov (credential and source), engc.org.uk CEng, icmm.com tailings standard, osmre.gov blasting.
- `ladders/mining-engineering/rungs/020.md`: TeachEngineering Cookie Mining link (the `/view/` path redirects).
- `ladders/mining-engineering/rungs/050.md`: 50-head-1 wording ("a strong final year of secondary school"); Colorado School of Mines outreach link (now sites.mines.edu/k14partnerships/).
- `ladders/mining-engineering/rungs/070.md`: NSPE Code of Ethics link.
- `ladders/mining-engineering/rungs/080.md`: OSMRE blasting link.
- `ladders/mining-engineering/rungs/090.md`: West Virginia miner applications link; ICMM tailings standard link.
- `ladders/mining-engineering/rungs/100.md`: Engineering Council CEng link.
- `docs/dossiers/mining-engineering.md`: the rung 50 line, the RWTH Aachen line, the Coursera attribution, and the ABET note on rung 60.

No can-do ID, rung, gate or catalog row was changed. The one can-do text change (50-head-1) is in version 1.0.0 before merge.

## Safety Gates for Jordan
One new gate (60-hands-2, engineering field work on a site), applied by four more can-dos; three entries reuse ratified Mining, Quarrying, Oil and Gas Operations wording word for word. Held in ops/FOR-JORDAN.md. I agree with recommendation (a). Gates ratify with the ladder and do not block a Draft.

## Ready to merge
Yes, as a Draft, once the `checks` run passes. Follow-ups, not part of this change:
- **Jordan:** note that engineering ladders put the FE/EIT at 70 and the PE beyond 100; if the licensed-fields ruling should bring the PE inside the scale, rule once for all engineering ladders.
- **A mining engineer, a ventilation or geotechnical engineer and a mining engineering educator** should confirm:
  - the first job at 60, and whether mine technician belongs at 50
  - experienced miner status at 80 and a foreman certificate at 90 for an engineer
  - the ABET note at 70 against the current mining program criteria (abet.org refuses automated reading)
- **A maintainer:** decide whether 90-hands-1 needs the field work gate; optionally reword the dossier's Colorado School of Mines subject list.

## Web use
- 0 web searches, 0 WebFetch.
- curl page reads, 7: Mining in Society merit badge, Colorado School of Mines graduate catalog, NCEES PE Mining and Mineral Processing, Exeter MSc, ABET criteria (bot-check page only), TeachEngineering Cookie Mining, Coursera Foundations of Modern Mining (issuer check); plus title checks on three redirect targets (ICMM, Colorado School of Mines K14, OSMRE).
- Link checks with plain curl, not counted: all 52 URLs in the ladder, and the 7 replacement URLs read again directly.
