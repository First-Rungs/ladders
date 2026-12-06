# Shipbuilding and Ship Repair: source dossier (1.0.0)

**Why this ladder.** The row for this id in `catalog/coverage/new-ladders.csv`: career coverage that closes four ESCO occupations and four apprenticeship or trade titles (for example boat rigger, shipwright and vessel assembly inspector) with no live or catalogued field ladder. It closes no O*NET occupation on its own, because O*NET files shipfitters under Structural Metal Fabricators and Fitters (51-2041.00) and shipwrights under Carpenters (47-2031.00). The catalog row uses six careers the field leads to: 51-2041.00, 51-4121.00, 47-2152.00, 47-2031.00, 49-3051.00 and 17-2121.00; CIP 47.0616 (Marine Maintenance/Fitter and Ship Repair Technology) and 48.0511 (Metal Fabricator).

**Scope.** Building, repairing and converting vessels in shipyards and boatyards: hull form and parts, lines and lofting, ship structure and drawings, fit-up, block construction, launching and docking, dry-dock and afloat repair, outfitting penetrations, rigging, shipyard safety under 29 CFR 1915, repair specifications and class surveys, and leading yard work. Boundaries, checked against the live ladders and the catalog on 6 Dec 2026:
- **Welding** (live field) holds welding processes, procedures and welder qualification. This ladder reuses its gates at 35 and places welding credentials only where a shipyard craft needs them. `builds_on: welding`.
- **Marine Engineering and Naval Architecture** (`marine-engineering`, catalogued, not yet drafted) holds hull design, hydrodynamics and ship systems. This ladder reads and checks design work; the engineering route to 100 is named as a label. `feeds: marine-engineering`.
- **Seamanship and Boating, Sailing, Motorboating** hold operating vessels; rung 25 points to their rules for launching a boat.
- **Carpentry, Woodworking Basics** hold general woodwork; `builds_on: woodworking-basics` for rung 15. **Occupational Safety** holds safety as a profession; `builds_on: occupational-safety` for rung 30. **Plumbing and Pipefitting, Electrical Trade, Sheet Metal** hold those trades ashore.
- **Small-boat building for hobbyists:** no ladder or catalog row exists. Its youth programs sit at 15 to 25 here; a skill ladder (for example "Small Boat Building") could later count toward rung 25.
- Marine engine and systems repair is touched only through ABYC credentials at 70 to 80.

**Top first: rung 100.** Two routes to one level, as the brief asks: a master shipwright or ship superintendent from long yard practice, or a naval architect with master's-degree depth (University of Michigan's MS and MSE in naval architecture and marine engineering, with marine systems design, used as the label) and real yard work. Both take charge of a whole block, conversion or docking, solve recurring structural problems from loads, materials and class rules, critique plans from software, AI tools or engineers, draft repairs that a class surveyor approves, and train apprentices to journeyworker.

**Anchors.** 80 = completed registered shipyard apprenticeship (journeyworker), matching Welding 80 and Electrical Trade 80 (the brief's base certification band of 70 to 80). The Apprentice School at Newport News Shipbuilding lists nineteen shipyard crafts (shipfitter, rigger, pipefitter, welder, coatings specialist, non-destructive tester and others) and about a thousand hours of course work beside the craft, which shaped 50 to 80. NCCER's maritime curricula (Maritime Industry Fundamentals with Core, Maritime Structural Fitter Levels 1 and 2, Maritime Pipefitting) sit at 50, 60 and 70. 50 = first work in a yard as an apprentice, pre-apprentice or trainee (the shipyard Safety Gate and the First job marker), like Electrical Trade's "ready for a jobsite". 0 = knows nothing; the first rungs use paper boats, model hulls and guided tours.

**The rungs below 50.** 0 to 10 are models, drawings and guided public tours (Center for Wooden Boats Young Mariners Initiative: model boats, carpentry basics; Scouting America Model Design and Building merit badge). 15 is hand-tool boat-shop woodwork with an adult (half-hull or model frames). 20 is lines plans, offsets, lofting and simple displacement and stability. 25 is a team build in a youth boatbuilding program (The Apprenticeshop's youth programs, CWB). 30 is shipyard hazards and the rules that control them, knowledge only. 35 is first welds and plasma cuts in a school shop (Welding 35 and 45 gates). 40 is a stiffened panel and structural drawings in a training shop, with rigging knots, tags and signals but no lifts.

**Who masters this field.** From the new row in `catalog/field-traits.csv` (O*NET 31.0, values 30.2, all six careers have data). `distinctive`: Cautiousness (+0.29), Attention to Detail (+0.04), Perseverance (+0.01), Dependability (+0.01). The block leads with Thinking before acting and Attention to detail, then Sticking with hard problems, Following through and Honesty in the work (Integrity, fifth in `styles`). Interests Realistic then Conventional then Investigative (Holland RCI, the `catalog/field-interests.csv` row); values Support, Independence, Working Conditions, used in the summary.

**Automation check.** Plate cutting from nesting programs and robotic panel-line welding do much routine work. Rung 80 asks the learner to judge machine-made parts and diagnose a bad program or fixture; rung 100 critiques plans from software, AI tools or engineers. Fitting inside a hull, repair and docking stay hands-on.

**Safety.**
- 15: hand tools only, a qualified adult in the shop, work clamped (Robotics 35 tool pattern; Woodworking Basics rules).
- 25: epoxy and solvents with gloves, eye protection, ventilation and the SDS (Chemistry 25 pattern); power tools only if the youth program allows them, after instructor sign-off, instructor always in the shop, stationary saws and planers stay with instructors (Robotics 35 and Carpentry 35 patterns); water rules from Seamanship and Boating.
- 30: knowledge only; no rung below 50 enters a shipyard work area, dry dock, tank or confined space or tests air.
- 35: the Welding 35 (first arc) and 45 (thermal cutting) gates, reused word for word in substance; no welding or cutting at home while a minor.
- 40: training-shop fitting and tacking under the 35 gates; machines only after sign-off and as youth-labor rules allow; rigging practice without lifts.
- 50: shipyard gate: work areas, dry docks, ships, tanks and confined spaces only as an enrolled apprentice, pre-apprentice or trainee in an authorised program, under 29 CFR 1915 and the yard's program, with a qualified instructor, supervisor or journeyworker responsible; the program, yard and law set any minimum ages; no confined-space entry yet.
- 60: confined and enclosed spaces only as an adult trained entrant with a posted test by a competent person or Marine Chemist, an attendant, ventilation and rescue plan; Marine Chemist certificate before hot work on spaces that held flammables; no unequipped rescue; lifts directed by the yard's qualified rigger and signal person.
- 70: work under a docked ship only when the dock is declared safe; lead paint and asbestos controlled before any grinding or cutting on old ships.
- Federal youth-labor rules (hoisting equipment, metal-forming machines, power saws; younger teens out of manufacturing and power-driven machinery) are named at 30, 35, 40, 50 and 60 without ages. No rung gives a technique for a hazardous operation.

**Calibration.** Against Welding (16 rungs; first arc 35, journeyperson 80, CWI and master at 100), Electrical Trade (ready for jobsite 50, apprentice 60, licensed journeyperson 80), Carpentry (power-tool gates at 15 and 35) and Textile and Apparel Manufacturing (wave-three field shape and dossier form).

## Sources opened
- OSHA, 29 CFR 1915 table of contents: subparts for confined and enclosed spaces, surface preparation, welding, cutting and heating, scaffolds, general working conditions, rigging, tools, PPE and fall protection, machinery and piping, fire protection, toxic substances.
- OSHA, 29 CFR 1915.12: testing order (oxygen, flammability, toxicity) by a competent person before entry; Marine Chemist or CIH re-testing when ventilation is not enough.
- The Apprentice School at Newport News Shipbuilding, shipbuilding disciplines page: nineteen crafts and the course work beside them.
- University of Michigan NAME graduate page: MS, MSE and PhD, marine systems design.
- The Center for Wooden Boats, Young Mariners Initiative: model boats, carpentry basics, internships and sailing.
- The Apprenticeshop, youth boatbuilding programs: workshops and a junior apprenticeship building small wooden boats beside instructors.
- NCCER newsroom, maritime curricula: Maritime Industry Fundamentals, Maritime Structural Fitter Levels 1 and 2, Maritime Pipefitting.
- ABYC for students: standards access, career network, school directory; ABYC technician certifications (Marine Systems, Marine Electrical, Marine Composites and others).
- Reused from live ladders (opened by their drafters): OSHA Outreach Maritime, OSHA Welding, Cutting and Brazing, DOL jobs off limits for minors and YouthRules, OSHA Young Workers, Apprenticeship Job Finder, AWS Certified Welder and SENSE, NCCER Crew Leadership, SkillsUSA, Scouting America merit badge pages, MIT OpenCourseWare 2.007, 8.01SC and 1.040, weldingtipsandtricks.
- Found in search but not opened (unverified, not linked): SeaPerch build guides (MIT Sea Grant, NAVSEA Carderock), a good youth ROV program to add at rungs 5 to 20 once opened; The Apprentice School shipfitter page.

Web use: 14 calls (6 searches, 8 page fetches). The agent proxy refused direct curl to every site, so links were checked through the fetch tool or reused from live ladders.

## Open questions
- RAPIDS codes: confirmed by the review from the Department of Labor shipbuilding apprenticeship occupation list (Shipfitter 0513, Shipwright Ship and Boat 0979, Rigger Ship and Boat Building 0473) and written into the catalog row.
- Whether a future "Small Boat Building" skill ladder should count toward rung 25, and a marine technology field for boatyard systems work.
- A maintainer with yard experience should confirm the 50/60 split (helper work first, confined-space entry second) against real yard practice.
