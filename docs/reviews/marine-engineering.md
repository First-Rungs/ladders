# Review: Marine Engineering and Naval Architecture 1.0.0 (field ladder)

Written by the Independent Review (did not write the draft), on branch `ladder/marine-engineering`, 17 Dec 2026. Queue item C21 (catalog priority 3).

**Verdict: PASS WITH FIXES** (small fixes made in the tree: rungs 90 and 100 brought back to what a strong master's graduate can do, the Third Assistant Engineer endorsement left to Maritime Operations, one redirected link replaced; two new Safety Gates held for Jordan)

## Checks
1. **Build and checks.** After the fixes, run one after another: `npm run check` (664 ladders, all checks passed; notice: 48 field ladders without a first-job marker, not this one), `node site/build.mjs` (664 ladders, 5356 rung pages), `node tools/internal-links.mjs` (388,609 links on 8,549 pages, none broken), `node tools/outbound.mjs` (no third-party requests), then `npm test` (390 tests, 390 pass, 0 fail). A first `npm test` on the draft ran to test 369 with no failure before it was stopped for the fixes.
2. **Scope of the change.** The changes are:
   - the ladder (11 rungs, 51 can-dos), its CHANGELOG and the dossier
   - a new `marine-engineering` row in field-interests (RCI, six careers) and field-riasec
   - the `marine-engineering` row of field-traits rebuilt for the six careers (five with Work Styles data; Wind Energy Engineers 17-2199.10 has none, noted in the row)
   - the catalog row note
   - coverage moves: 2 SOC rows (17-2121.00 direct here; 53-5031.00 Ship Engineers with maritime-operations first), 14 ESCO rows (naval architect and marine engineer direct here, five partial here, the shipboard engine roles to maritime-operations, marine fitter to shipbuilding-and-ship-repair, marine mechanic to small-engine-repair), 3 apprenticeship rows and 1 trade-schools row (Shipbuilding to its live ladder)
   - Mechanical Engineering 1.0.1: `feeds` adds `marine-engineering`, with a CHANGELOG entry (patch bump, no can-do changed)
   - the C21 queue claim and one new FOR-JORDAN item

   Every ladder the coverage rows now name exists. The field-riasec row (R 5.57, C 4.58, I 4.54) gives RCI, as written. `icons/marine-engineering.svg` and its ICON-MAP row already exist on the base branch.
3. **Line endings.** The four changed coverage CSVs are CRLF on every line at HEAD and still are (apprenticeship 1482/1482, ESCO 3044/3044, SOC 1017/1017, trade schools 152/152). catalog.csv, field-interests, field-riasec and field-traits are LF before and after. No unrelated row changed.
4. **Format.** Rungs 0 to 100 at every 10, 3 to 5 can-dos per rung, head, hands and heart on every rung, IDs follow the pattern, every can-do starts with "Can", one mentor check per can-do, and the body lists match the front matter. No ages, points or percentages; "kid" appears only in the channel name "Crash Course Kids", as the voice guide allows. Rung 0 is "Before the first boat that carries a load" (rung 10 builds that boat); rung 100 is "Designs ships from concept to trials" (five words, without "master level").
5. **First job.** `workforce_entry` at 70 (junior naval architect, junior marine engineer, engineer in training), method `job-data` with O*NET 17-2121.00. Same rung and roles as Mechanical, Civil and Aerospace Engineering; paid internships sit at 60, as the note says.
6. **who_masters.** The habits lead with the three most distinctive styles in the rebuilt row (Innovation +1, Leadership Orientation +0.83, Intellectual Curiosity +0.72), then Attention to Detail (the strongest style) and Cautiousness (+0.49). The values in the summary (independence, achievement, working conditions) match the row. Each habit names rungs where it is practised; no fixed-gift words.
7. **Icon.** `icons/marine-engineering.svg`: viewBox 0 0 48 48, ink `#14181F` at 2.25, round caps and joins, `fill="none"`, `<title>Marine Engineering and Naval Architecture</title>`, one green idea (the propeller), a hull stern and a faded wave line. Rendered at 64 and 24 px beside Maritime Operations, Shipbuilding and Ship Repair, Seamanship and Boating and Mechanical Engineering: the stern and propeller read at 24 px and are not confusable with the cargo ship, the hull under a crane hook or the small boat. `icon: marine-engineering` is set.
8. **Links (17 Dec 2026).** All 57 distinct URLs in the ladder checked with `curl -sIL`. 200 with no redirect: 37, two of the 13 Open Library searches among them. The other 11 Open Library searches timed out under the bulk HEAD check; each was read again (3 by page, 8 through Open Library's search API) and returns matching books. The IMO SOLAS page redirects only by letter case (left). TeachEngineering's Clay Boats link redirects from `/activities/view/` to `/activities/` (fixed). Known bot blocks with correct URLs: name.engin.umich.edu (2 URLs), ucl.ac.uk, scouting.org (403, as on every engineering ladder) and eCFR (federalregister bot-check page; that URL is now gone from this ladder). firstrungs.org answers 403 to curl, as for the 132 other ladders that cite First Rungs ladders the same way.
9. **Neutrality.** `grep -i` for "patrol", "troop", "expedition", "adventure", "quest", "mission" and "bold agency" over the ladder, the dossier and the icon: empty. Credits name "First Rungs, founding maintainer (drafted with AI)" only. No other brand's words or missions.

## Points checked hardest
- **Calibration of 100.** The draft had 100-hands-1 lead a concept design "to a costed design that a class society accepts in principle", and the 100 example took a master's team design "to approval in principle with a class society". Approval in principle is a design office's or owner's submission, led by senior naval architects; it is past a strong 24-year-old master's graduate. MIT 2N (read with curl) ends its design sequence in an original concept design and a thesis; UCL's MSc ends in a group ship design exercise and a project. **Fixed:** the design is now accepted by "reviewers from industry or a class society", and the example has it reviewed by engineers from industry and a class society. The rest of 100 (joining hydrodynamics, structures, power and low-emission design at master's depth and briefing an owner on risks; setting checks on software, optimization and AI; original work defended before experts; refusing to sign off what they cannot stand behind) matches Mechanical, Civil and Aerospace 100.
- **Rung 90 (fixed).** 90-hands-1 led a discipline "on a concept or contract design" and 90-hands-2 led "a sea trial or inclining experiment"; the example led the hydrodynamics of a contract design and the speed and manoeuvring trials. Leading a discipline through contract design and directing a full sea trial are years past a master's graduate, and 90 must sit below 100. Mining Engineering 90 (leading the mining part of a pre-feasibility study) is the accepted precedent for a concept-stage discipline lead. **Fixed:** 90-hands-1 now says "on a concept design"; 90-hands-2 now leads "an inclining experiment, or one part of a sea trial such as the speed and power runs"; the summary and example follow (concept design of the ferry; the speed and power runs of a sister ship's trial led under the trials director). The gate still applies. Dossier and FOR-JORDAN wording updated to match.
- **Placements.** Accredited bachelor's and FE at 70, first job at 70, master's at 100, PE beyond 100: the same as Mechanical, Civil and Aerospace (all read today) and Mining. NCEES's PE Naval Architecture and Marine Engineering page, read with curl today: still offered, "Once a Year", next test date 29 September 2027, computer-based, one day a year, meant for engineers with at least four years of post-college experience. So no 24-year-old can hold it, and beyond 100 is right. **For Jordan's attention** (as in the Mining review): across engineering the license a graduate can hold at 70 is the FE/EIT, not the PE.
- **Step sizes.** Even after the fixes:

  | Rung | What it holds |
  |---|---|
  | 0 | floats or sinks, tested in a tub; keeps back from deep water |
  | 10 | a foil or clay boat that carries coins, why boats float, parts of a boat |
  | 20 | a model hull to a drawing with hand tools, why a boat rights itself, a fair towing comparison |
  | 30 | a SeaPerch-type underwater robot, buoyancy and trim, pool piloting |
  | 40 | displacement and draft by hand, a lines plan, hull software checked by hand, a cardboard boat regatta |
  | 50 | ready for the degree: stability with secondary-school mathematics, a towing test with a resistance curve, buildable drawings |
  | 60 | core subjects in calculation, the rules that shape a ship, a paid internship, supervised tasks aboard or in a yard |
  | 70 | graduate: the design spiral, software checked against hand calculation, capstone, an inclining experiment, ethics, degree and FE |
  | 80 | first years: structure to class rules, intact and damage stability, a system through class approval with a senior engineer, sea trial data against predictions |
  | 90 | a discipline lead on a concept design, goal-based design for new fuels and uncrewed craft, judging CFD and FE models, an inclining or part of a trial, mentoring |
  | 100 | master: concept to trials at master's depth |

- **Third Assistant Engineer at 70 (fixed).** The drafter asked whether it belongs here. It does not: the endorsement certifies standing an engineering watch and running a ship's machinery, no can-do at 70 (or anywhere on this ladder, as its scope says) asks for that, and Maritime Operations already maps it at 70 with a can-do that does. The accredited degree already carries the design content for maritime academy graduates. Removed from the crosswalk and rung 70's credentials; the scope, the Maritime Operations source line, the CHANGELOG and the dossier now say it is mapped there.
- **MATE ROV classes.** The MATE classes page (read with curl) names five classes, SCOUT, NAVIGATOR, RANGER, PIONEER and EXPLORER, beginner to advanced, open from K-12 to four-year university students. The draft's names are right. The page does not tie classes to school levels, so the mapping (NAVIGATOR or RANGER at 40, PIONEER at 50, EXPLORER at 60) stays the drafter's estimate, as the dossier says. Note: the page footer is now the Marine Technology Society's; a maintainer may want the issuer written as "MATE (Marine Technology Society)".
- **Can-do quality.** Concrete and observable, each with a workable mentor check. Head can-dos are knowledge and judgment (floating, displacement, stability, lines plans, propulsion and emissions, class and flag rules, the design spiral, damage stability, goal-based design, judging tools). Hands can-dos make, test or design something. Heart can-dos are genuine: staying back from water, keeping going after a boat sinks, recording results honestly, sharing the work, stopping a test when something is wrong, seeking out the field, asking before untrained work, ethics under schedule pressure, owning an error after it reaches the yard, mentoring, refusing to sign off. The bottom rungs use tubs, foil, clay, gutters and kits a young learner can really use.
- **Automation.** No can-do asks only for a calculation a tool now does: 40-hands-1 checks a software value by hand, 70-head-2 finds a planted input error in a stability run, 90-head-2 checks mesh, settings and convergence against model tests, 100-head-2 sets the checks a team uses on software, optimization and AI. Minor, not changed: 80-head-1 ("size a ship's structure with a classification society's rules") is routinely done in class rule software; its second half (where direct calculation is needed) carries the judgment. An expert may reframe it toward checking the rule software's scantlings.
- **Safety.**
  - Reused gates compared by script with their sources, without the closing sentence: 20-hands-1 = Shipbuilding and Ship Repair 15-hands-1, 30-hands-1 = Robotics 35-hands-3, 40-hands-2 = Shipbuilding 25-hands-2, 60-hands-1 = Shipbuilding 50-hands-1. All four verbatim. All four are ratified (ops/ratified/held-safety-gates-2026-12-06.csv: Robotics rung 35; Shipbuilding "Boat shop and hot work (rungs 15, 25, 35)" and "First shipyard entry (rung 50)").
  - New gate on 30-hands-2 (pool and tank tests, applied at 50-hands-1): water, propellers, low-voltage power and tethers, a lifeguard whenever anyone is in the water, and towing tanks and wave basins run by lab staff. Real water risk, rightly a gate.
  - New gate on 60-hands-2 (engineering work aboard ships and in yards, applied at 70-hands-2, 80-hands-2, 90-hands-2): adults only, under a named engineer or test director, the master's briefing and muster station, confined spaces only under the Shipbuilding rung 60 rules, the crew runs machinery and ballast, tests only to an approved plan. Sound.
  - Parent note on 50-heart-1 (an arranged interview) uses the wording already on Dentistry, Chiropractic and other ladders. No head or heart can-do is gated. Desk work (70-hands-1 capstone, 80-hands-1, 90-hands-1, 100-hands-1) is rightly ungated; 20-hands-2 (towing a model in a gutter) rightly has no entry.
  - The FOR-JORDAN item is a concrete question with three options and a recommendation; its counts are right (2 new gates on 2 can-dos, 4 more apply them, 4 reused). `git diff ops/FOR-JORDAN.md` adds only this one line; no existing item changed. I agree with recommendation (a).
- **Originality.** Downloaded MIT 2N (about), Webb Institute's Summer Engineering Academy, RoboNation SeaPerch, O*NET 17-2121.00 and the NCEES PE NAME page and ran a six-word overlap against the ladder and the dossier. Shared runs: MIT 8 (program and degree names), O*NET 10 (the occupation title and society names), NCEES 3 (the exam name), SeaPerch 0, Webb 1 (a short phrase, "hand and power tools under supervision", in the dossier's internal source note on what the Webb page says). The can-dos and summaries are in First Rungs' own words. Institutions are credited as issuers and sources; no credit is claimed.

## Findings, ranked
1. **Rung 100 asked for class approval in principle (fixed).** Senior design-office work, past a master's graduate. Now accepted by industry or class society reviewers.
2. **Rung 90 led a contract-design discipline and a whole sea trial (fixed).** Narrowed to a concept-design discipline and an inclining or one part of a sea trial.
3. **Third Assistant Engineer at 70 (fixed).** Watchkeeping credential with no matching can-do; left to Maritime Operations.
4. **TeachEngineering Clay Boats link redirected (fixed).** Rungs 0 and 10 now link `https://www.teachengineering.org/activities/duk_float_mary_act`.
5. **PE beyond 100, against PACKET's "base license around 70 to 80" (accepted, for Jordan's attention).** Consistent with every engineering ladder.
6. **80-head-1 sizes structure to class rules, which rule software does (minor, not changed).** For an expert.
7. **MATE issuer name (minor, not changed).** The site is now the Marine Technology Society's.

## Fixes made
- `ladders/marine-engineering/rungs/090.md`: 90-hands-1 ("on a concept design"), 90-hands-2 (an inclining or one part of a sea trial), summary and "What it looks like".
- `ladders/marine-engineering/rungs/100.md`: 100-hands-1 (reviewers from industry or a class society accept); "What it looks like" (reviewed by engineers from industry and a class society).
- `ladders/marine-engineering/rungs/070.md`: Third Assistant Engineer removed from credentials (front matter and body).
- `ladders/marine-engineering/ladder.yaml`: Third Assistant Engineer crosswalk entry removed; scope and the Maritime Operations `used_for` say it is mapped there.
- `ladders/marine-engineering/rungs/000.md`, `010.md`: TeachEngineering Clay Boats URL.
- `ladders/marine-engineering/CHANGELOG.md`: credentials line.
- `docs/dossiers/marine-engineering.md`: neighbours paragraph, rung 100 and 90 lines, the Maritime Operations calibration line, and the open question (answered).
- `ops/FOR-JORDAN.md`: the new Marine Engineering item only (90-hands-2 described as an inclining or one part of a sea trial).

No can-do ID, rung, gate wording or catalog row was changed. The three can-do text changes (90-hands-1, 90-hands-2, 100-hands-1) are in version 1.0.0 before merge.

## Safety Gates for Jordan
Two new gates (30-hands-2 pool and tank tests; 60-hands-2 engineering work aboard ships and in yards) applied by four more can-dos; four entries reuse ratified wording word for word. Held in ops/FOR-JORDAN.md. I agree with recommendation (a). Gates ratify with the ladder and do not block a Draft.

## Ready to merge
Yes, as a Draft, once the `checks` run passes. Follow-ups, not part of this change:
- **Jordan:** engineering ladders put the FE/EIT at 70 and the PE beyond 100; if the licensed-fields ruling should bring the PE inside the scale, rule once for all engineering ladders.
- **A naval architect, a marine engineer and a naval architecture educator** should confirm:
  - rungs 80 and 90 against what a strong graduate does in the first years in a design office (the review narrowed 90 and 100; check it is not now too low)
  - the first job at 70, and whether a design technician or naval architecture drafter role belongs at 60
  - which FE discipline naval architecture graduates take, and the ABET program criteria for naval architecture and marine engineering (abet.org not read)
  - the MATE class mapping (drafter's estimate)
  - whether 80-head-1 should be reframed toward checking class rule software
- **A maintainer:** the MATE issuer name; whether a separate ocean and offshore engineering ladder is wanted later.

## Web use
- 0 web searches, 0 WebFetch.
- curl page reads, 7: NCEES PE Naval Architecture and Marine Engineering, MATE classes, MIT 2N about, Webb Summer Engineering Academy, RoboNation SeaPerch, O*NET 17-2121.00, and the TeachEngineering redirect target (title check).
- Link checks with curl, not counted: all 57 URLs in the ladder, the IMO page by GET, and the 11 Open Library searches that timed out, read again.
