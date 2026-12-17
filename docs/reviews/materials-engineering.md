# Review: Materials Engineering 1.0.0 (field ladder)

Written by the Independent Review (did not write the draft), on branch `ladder/materials-engineering`, 17 Dec 2026. Queue item C22 (catalog priority 3).

**Verdict: PASS WITH FIXES** (small fixes made in the tree: the rung 100 example kept inside the master's year, one rung 100 can-do made unambiguous, and the FOR-JORDAN item and dossier corrected on which reused gates were ratified before; two new Safety Gates held for Jordan)

## Checks
1. **Build and checks.** After the fixes, run one after another: `npm run check` (665 ladders, all checks passed; notice: 48 field ladders without a first-job marker, not this one), `node site/build.mjs` (665 ladders, 5367 rung pages), `node tools/internal-links.mjs` (389,294 links on 8,564 pages, none broken), `node tools/outbound.mjs` (9,257 files, no third-party requests), then `npm test` (392 tests, 392 pass, 0 fail). `npm test` and the same four commands also passed on the draft before the fixes (392 of 392).
2. **Scope of the change.** The changes are:
   - the ladder (11 rungs, 52 can-dos), its CHANGELOG and the dossier
   - a new `materials-engineering` row in field-interests (RIC, six careers) and field-riasec (R 5.51, I 5.21, C 4.57, so RIC as written)
   - the `materials-engineering` row of field-traits rebuilt for the six careers
   - the catalog row note
   - coverage moves: 3 SOC rows (17-2131.00 and 19-2032.00 direct, 17-2199.09 partial), 13 ESCO rows and 3 apprenticeship rows (0328 direct; 0207 and 0621 partial with Metal Casting, Forming and Finishing)
   - Chemistry 1.0.2 and Physics 1.0.1: `feeds` replaces the placeholder `materials-science` with `materials-engineering`; Metal Casting, Forming and Finishing 1.0.1: `feeds` adds it. Patch bumps with CHANGELOG entries, no can-do changed.
   - the C22 queue line and one new FOR-JORDAN item

   Every ladder the coverage rows and `related_ladders` name exists. Chemical Engineering, Biomedical Engineering and Semiconductor Technology are named in the scope only as "(catalogued)", correctly, since they have no live ladder.
3. **Line endings.** The three changed coverage CSVs are CRLF on every line at HEAD and still are (apprenticeship 1482/1482, ESCO 3044/3044, SOC 1017/1017). catalog.csv, field-interests, field-riasec, field-traits, FOR-JORDAN and QUEUE are LF before and after. The diff touches only the rows named above; no whole-file rewrite.
4. **Format.** Rungs 0 to 100 at every 10, 3 to 5 can-dos per rung, head, hands and heart on every rung, IDs follow the pattern, every can-do starts with "Can", one mentor check per can-do, and the body lists match the front matter. No ages, points or percentages; "kid" appears only in the channel name "Crash Course Kids", as the voice guide allows; the person climbing is "the learner". Rung 0 is "Before the first fair material test" (rung 10 is "Tests materials fairly"); rung 100 is "Engineers materials from atoms to parts" (five words, without "master level").
5. **First job.** `workforce_entry` at 70 (junior materials engineer, junior metallurgist, materials test engineer), method `job-data` with O*NET 17-2131.00 and 19-2032.00. Same rung as Mechanical, Marine and Aerospace Engineering (checked in their ladder.yaml); Mining Engineering uses 60. Judged: 70 is defensible. Materials testing and metallurgical technician roles are paid work at 60, but they are the entry roles of Quality and Inspection and Metal Casting, Forming and Finishing (where the coverage rows send them); the field's own engineering hire needs the bachelor's degree, and docs/FIRST-JOB.md says not to borrow another ladder's career. Left as written; an expert should confirm (the drafter flagged the same question).
6. **who_masters.** The habits lead with the most distinctive styles in the rebuilt row (Innovation +1.18, Intellectual Curiosity +0.97, Cautiousness +0.55), then Attention to Detail (the strongest style, 2.67) and Integrity. The values in the summary (working conditions, achievement, independence) match the row. Every rung named in `how_it_grows` holds what it says. No fixed-gift words.
7. **Icon.** `icons/materials-engineering.svg` exists on the base branch and is mapped in brand/ICON-MAP.csv. viewBox 0 0 48 48, ink `#14181F` at 2.25, round caps and joins, `fill="none"`, `<title>Materials Engineering</title>`, a crystal cell with the inner bonds at opacity .45 and one green idea (the four lattice atoms). Two shapes; reads at small size; not the Chemistry flask or the Physics atom. `icon: materials-engineering` is set.
8. **Links (17 Dec 2026).** All 64 distinct URLs in the ladder checked with `curl -sL` and a browser user agent. 200 with no redirect: 61. The 13 Open Library searches were each read again through Open Library's search API and return the named book first (one timed out on the bulk check and answered on retry). scouting.org answers 403, as on every engineering ladder. westsystem.com redirects to its regional `/us/` page (left, as on Composite Layup). Page titles read for the TeachEngineering activities (Breaking the Mold, Breaking Beams, Alloy the Way to Mars, Under Pressure), NOVA "Making Stuff: Stronger", the Tech Interactive PDF (7-page lesson on material properties), Ansys Granta EduPack, the Tennessee and South Dakota Mines camps, MIT 3.35 and Cambridge Part III: each matches its title in the ladder. No dead link; nothing to fix.
9. **Neutrality.** Word-boundary `grep -i` for "patrol", "troop", "expedition", "adventure", "quest", "mission" and "bold agency" over the ladder, the dossier and the icon: empty. Credits name "First Rungs, founding maintainer (drafted with AI)" only.

## Points checked hardest
- **Calibration of 100.** Rung 100 joins thermodynamics, kinetics, structure, properties, processing and performance across more than one family of materials at master's depth; sets the checks a team uses on computational and AI tools; leads the development or selection of a material for a demanding use to test data that industry or academic reviewers accept; completes and defends original work such as a thesis; and answers for the safety and environmental cost of what they specify. That is a strong master's graduate (MIT's S.M. page, read with curl: graduate subjects, laboratory research and a thesis; Imperial's MSc: characterisation, theory and simulation, a research project), not a senior engineer, and it matches Mechanical, Marine and Aerospace 100. **Fixed:** the example placed the second piece of work "a year later", after the degree; it now sits in the same year on a project with an industry partner. **Fixed:** 100-heart-1 said "over their whole life", which can read as the learner's life; it now says "from production to disposal".
- **Placements.** Composite Materials merit badge at 30, ASM Materials Camp and an ISEF finalist at 50, ABET bachelor's and the FE at 70, master's at 100. NCEES's PE Metallurgical and Materials page (read with curl): one day a year, meant for engineers with at least four years of experience after college, so beyond 100 is right. Chartered Engineer (IOM3) beyond 100 likewise. **For Jordan's attention**, as in the Mining and Marine reviews: across engineering the license a graduate can hold at 70 is the FE/EIT, not the PE.
- **Step sizes.** Even:

  | Rung | What it holds |
  |---|---|
  | 0 | what things are made of; sorting by bend, stretch, break, float, magnet; tells an adult about sharp or hot |
  | 10 | a fair test of three materials, a paper beam loaded to failure, heat changes that go back or not |
  | 20 | properties and the four families, a reinforced papier-mâché or card composite, choosing a material by test |
  | 30 | bonding explains bend, shatter and stretch; safety data sheets; a fibreglass panel; looking at fractures and grains |
  | 40 | hardening, tempering and annealing steel; reading a stress-strain curve; polishing, etching and photographing grains |
  | 50 | ready for the degree: secondary-school mathematics, chemistry and physics on test data, dislocations and grain size, a planned test, an independent project, talking with people in the field |
  | 60 | core degree: phase diagrams and kinetics, checking software against raw data, standard characterisation, a paid internship or co-op |
  | 70 | graduate: material and process selection, failure mechanisms, capstone, a failure analysis, reporting a failing test |
  | 80 | first years: corrosion, checking models against tests, qualifying a change with statistics, a plant trial |
  | 90 | a master's-student study: models with experiments, judging AI results, a multi-method characterisation campaign, the materials lead at concept stage, mentoring |
  | 100 | master: materials from atoms to parts |

  50 is degree-ready, as the scale asks. 50-head-2 (dislocations) is at the top of what a strong secondary student or camp covers; the camp pages support it.
- **Can-do quality.** Every can-do is a yes/no observable act with a workable mentor check. Head can-dos are knowledge and judgment (properties, families, bonding, SDS reading, heat treatment, stress-strain curves, phase diagrams, checking software, selection, failure mechanisms, corrosion, models, AI limits). Hands can-dos make, test or lead something. Heart can-dos are genuine dispositions: telling an adult about sharp or hot things, recording a result that proved the guess wrong, listening to other groups' results, keeping to protective gear, keeping spoiled samples in the notebook, seeking out the field, asking before untrained use, reporting a failing test under pressure, owning earlier wrong advice, mentoring with credit, refusing to approve what they cannot stand behind. The bottom rungs use household objects, paper towels, card, straws, coins and washers.
- **Automation.** No can-do asks only for lookup or calculation a tool now does. 60-head-2 checks an automated phase match or database value against raw data; 80-head-2 checks a model against tests and says where it stops being trustworthy; 90-head-2 judges when an AI result is outside its data; 100-head-2 sets a team's checks. 70-head-1 (selection with property charts, which selection software ranks) carries the judgment in setting requirements and weighing cost, supply and environment. No change needed.
- **Safety.**
  - Reused gates compared by script with their sources, without the closing sentence: 30-hands-1 = Composite Layup `composite-layup-1-hands-1`, 40-hands-1 = Metal Casting, Forming and Finishing `metal-production-35-hands-3`, 40-hands-2 = Chemistry `chemistry-25-hands-2`, 50-hands-1 = Composite Layup `composite-layup-5-hands-2`, 50-hands-2 = Chemistry `chemistry-50-hands-2`. All five verbatim. Ratified (ops/ratified/held-safety-gates-2026-12-06.csv): Composite Layup "Rungs 1 to 5" and Chemistry "Rung 25". Not in the ratified list: the Metal Casting rung 35 heat-treating rule (it adapts the ratified Jewelry Making rung 25 torch rule and adds oil-quench and salt-bath limits; the ratified Metal Casting row covers only a minor's own pour) and the Chemistry rung 50 own-experiment gate. The draft's FOR-JORDAN item called the first "itself the ratified Jewelry Making rung 25 torch rule". **Fixed:** the FOR-JORDAN item and the dossier now say it is adapted from that rule with narrowing limits, and that the Chemistry rung 50 gate is not in ops/ratified, so approving (a) approves both here. Both only narrow ratified wording, so the risk is low.
  - The closing sentences on 40-hands-2 (the teacher prepares every etchant; nitric, hydrofluoric and other strong acids stay with adults while a minor) and 50-hands-1 (lab load frames run by staff or under their direct watch) only narrow the reused gates; the FOR-JORDAN item asks about them as option (c).
  - New gate on 60-hands-1 (university and industry materials labs, applied at 70-hands-2 and 90-hands-1): induction and instrument training, a named responsible person, radiation safety training for X-ray instruments with interlocks never bypassed, furnaces and melts to procedure, guarded wheels with no gloves at a spinning wheel, HF, cyanide and perchloric acid with trained adults only, powders in a hood or glovebox, shields on load frames, a qualified adult present while a minor. Sound.
  - New gate on 60-hands-2 (plants, mills, foundries and test houses, applied at 80-hands-2): the employer's training, a named engineer, the site's gear, out of pour areas unless escorted, operators run the equipment, trials only to an approved plan, youth-labor rules decide who may hold the job, no ages stated. Unlike the Marine yard gate it is not "adults only"; it defers to the Hazardous Occupations Orders as Metal Casting rung 50 does. Acceptable; noted for Jordan's reading.
  - Parent note on 50-heart-1 uses the arranged-interview wording found on six other rung entries. No head or heart can-do is gated. Rungs 10 and 20 (paper and card loaded with coins and washers, papier-mâché) rightly have no entry; 30-hands-2 (a magnifier or school microscope) needs none.
  - The FOR-JORDAN item is a concrete question with three options and a recommendation; its counts are right (2 new gates on 2 can-dos, 3 more apply them, 5 reused). `git diff ops/FOR-JORDAN.md` adds only this one line. I agree with recommendation (a).
- **Originality.** Downloaded MIT DMSE master's, Imperial's MSc, ABET's 2025-2026 criteria, Cambridge Part III, Drexel's ASM Materials Camp, O*NET 17-2131.00, NCEES PE Metallurgical and Materials and Stanford's M.S. bulletin, and ran a six-word overlap against the ladder and the dossier. Shared runs: MIT 10 (department and degree names, "a one to two year program" in a crosswalk note), Imperial 8 (the course name, IOM3's name and two module names in a crosswalk note), Stanford 7 (program names), ABET 3 (the document title), Drexel 2 (the department name and "rising high school juniors and seniors" in the dossier's source note), O*NET 1 (AMPP's name), NCEES 1 (the exam name), Cambridge 0. No can-do, summary or example shares a six-word run with a source. The ABET crosswalk note summarises the materials program criteria in shorter words of its own; the shared terms (structure, properties, processing and performance; selection and design) are the field's standard vocabulary. The Composite Materials merit badge page refuses automated requests and was not compared; 30-hands-1 and 30-head-2 are written in general terms (a fibreglass panel; reading safety data sheets) and do not follow any requirement's wording I can see. Institutions are credited as issuers and sources; no credit is claimed.

## Findings, ranked
1. **Reused gates described as ratified when two are not (fixed in FOR-JORDAN and the dossier).** The Metal Casting rung 35 heat-treating rule and the Chemistry rung 50 gate are not in ops/ratified; the item now says so.
2. **Rung 100 example placed work a year after the degree (fixed).** Now in the same year, on an industry-partner project.
3. **100-heart-1 "over their whole life" was ambiguous (fixed).** Now "from production to disposal".
4. **PE beyond 100, against PACKET's "base license around 70 to 80" (accepted, for Jordan's attention).** Consistent with every engineering ladder.
5. **First job at 70 rather than 60 (accepted).** Technician roles at 60 belong to neighbouring ladders; for an expert to confirm.
6. **70-hands-1 capstone "tests it" without a gate entry (minor, not changed).** The rung 60 lab gate already covers the learner's lab work and 70-hands-2 applies it at the same rung; the drafter or Coordinator may add an entry if they want every lab can-do marked.
7. **The plant gate defers to youth-labor law rather than "adults only" (minor, not changed).** Matches Metal Casting rung 50.

## Fixes made
- `ladders/materials-engineering/rungs/100.md`: 100-heart-1 ("from production to disposal"); "What it looks like" (the selection project now in the same year, with an industry partner).
- `ops/FOR-JORDAN.md`: the Materials Engineering item only: 40-hands-1 described as adapted from the Jewelry Making torch rule with narrowing limits, not ruled on separately; 50-hands-2 noted as not in ops/ratified.
- `docs/dossiers/materials-engineering.md`: the 40-hands-1 and 50-hands-2 safety lines, to match.
- `ops/QUEUE.md`: C22 now records this review.

No can-do ID, rung, gate wording or catalog row was changed. The one can-do text change (100-heart-1) is in version 1.0.0 before merge.

## Safety Gates for Jordan
Two new gates (60-hands-1 university and industry materials labs; 60-hands-2 plants, mills, foundries and test houses) applied by three more can-dos; five entries reuse existing wording word for word, three of them ratified and two (Metal Casting rung 35 heat-treating, Chemistry rung 50) not yet. Held in ops/FOR-JORDAN.md. I agree with recommendation (a). Gates ratify with the ladder and do not block a Draft.

## Ready to merge
Yes, as a Draft, once the `checks` run passes. Follow-ups, not part of this change:
- **Jordan:** engineering ladders put the FE/EIT at 70 and the PE beyond 100; if the licensed-fields ruling should bring the PE inside the scale, rule once for all engineering ladders.
- **A materials engineer, a metallurgist and a materials science educator** should confirm:
  - rungs 80 and 90 against a strong graduate's first years and a master's student's work
  - the first job at 70 rather than a materials testing technician role at 60
  - whether the RAPIDS 0328 Materials Engineer apprenticeship has any active program (the apprenticeship coverage row is now `direct` here, though no can-do or credential maps it)
  - the ISEF category name and whether a finalist sits at 50 or 60
  - the Composite Materials merit badge mapping at 30 (scouting.org not read)
- **A maintainer:** whether 70-hands-1 should apply the rung 60 lab gate; whether a separate electronic or nanoscale materials ladder is wanted later.

## Web use
- 0 web searches, 0 WebFetch.
- curl page reads, 8: MIT DMSE master's, Imperial MSc, ABET criteria 2025-2026, Cambridge Part III, Drexel ASM Materials Camp, O*NET 17-2131.00, NCEES PE Metallurgical and Materials, Stanford M.S. bulletin.
- Link checks with curl, not counted: all 64 URLs in the ladder, title checks on 12 of them, and the 13 Open Library searches read again through the search API.
- The drafter's own count (dossier): 10 web searches and 11 curl page reads, 21 in all.
