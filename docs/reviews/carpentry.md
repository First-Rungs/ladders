# Review: Carpentry 1.0.0 (field ladder, new draft)

Reviewed 4 Dec 2026 by the Independent Review thread (did not write the draft). Pull request #44, branch `ladder/carpentry`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (0 failures), `node tools/check.mjs` (all ladders pass), `node site/build.mjs` all pass, before and after fixes.
2. **Format.** Thirteen rungs (every multiple of 10 plus Safety Gates 15 and 35), 69 can-dos, 5 or 6 per rung (within the 3 to 6 limit), head, hands and heart on every rung. IDs follow `carpentry-<rung>-<facet>-<n>` (plain id; no skill ladder holds the name). New ladder, so no base-branch IDs to protect; version 1.0.0 is right for a first release. Every can-do starts with "Can" and has a mentor check. No ages, percentages, points, "children" or borrowed brand words; no kid data. Founding maintainer credit matches the other ladders. No conflict markers.
3. **Links.** 13 non-government URLs return 200 to curl (4-H Colorado, CITF, Oregon BOLI standard, Home Depot, Stop Construction Falls, Habitat, NCCER Crew Leadership, O*NET, SketchUp, Fine Homebuilding, Apprenticeship.gov, Red Cross, Essential Craftsman). NCCER Carpentry, DOL jobs-off-limits, DOL Fact Sheet #55, BLS and 4-H opened through the fetch tool. Open Library was unreachable from this run (proxy closed the tunnel), so the seven book IDs were not re-checked; the drafter's run reports them opened.
4. **Sources spot-checked.**
   - NCCER Carpentry: confirmed three tiers, no level numbers, 6th edition (2022): General Carpentry (247.5 hours with Core; orientation, materials and fasteners, plans, layout, floors, walls, roof framing, basic stairs, building envelope), Advanced Carpentry: Frame & Finish (297.5 hours; steel framing, drywall, interior finish and cabinets, doors, ceilings, finished stairs, exterior trim, mass timber, introduction to leadership) and Form Carpentry (165 hours; concrete, reinforcing, trenching safety, foundations, vertical and horizontal formwork, tilt-up). The page also says shorter programs can take a finish or form path instead of the full sequence. Module names only are used; no descriptor text copied.
   - DOL jobs off limits for minors: woodworking machines and power saws (student-learner exemptions), roofing (exemptions), trenching, most power-driven hoisting including lifts (no exemption), demolition (no exemption). Confirmed; see finding 1.
   - DOL Fact Sheet #55: it is about exempt youth in wood-processing businesses, but it does define power-driven woodworking machines, which is all it is cited for. Fine; a hazardous-orders fact sheet would be a better future source.
   - BLS Occupational Outlook Handbook: "all carpenters must pass" OSHA 10 and advancement to lead carpenter and first-line supervisor: confirmed.
   - Colorado 4-H Woodworking units: Measuring Up (hand saw, hand drill, square, butt joint), Making the Cut (wood choice, miter and curved cuts, sander), Nailing It Together (powered circular saw, radial arm saw, hardware, stains), Finishing Up (router, jointer, planer, dovetails): confirmed, matching the 10, 20, 35 and 40 crosswalk.
5. **Originality.** Can-dos, summaries and pages are First Rungs' own wording; no merit badge, 4-H, NCCER, SkillsUSA or apprenticeship text is reused.
6. **Automation check.** Sound: rung 80 judges laser layout, software takeoffs and prefab panels; rung 100 judges schedules and estimates from a builder, software or AI. Teaching, leading and safety stay human.

## Points checked hardest
- **Top of the scale.** 80 = completed apprenticeship (journeyperson, about 8,000 hours over four years), 90 = lead carpenter running one phase (OSHA 30, NCCER Crew Leadership), 100 = running the carpentry on a whole house and growing apprentices into leaders. Carpentry has no master license in most states, so "journey level plus proven crew leadership" is a fair reading of the master-craftsperson anchor, and reachable by a highly capable 24-year-old who started an apprenticeship at the end of high school. Sound.
- **Consistency with Electrical Trade (PR #43, in review in parallel): open, for the Coordinator.** Electrical puts the completed apprenticeship and journeyman licence at 90 and a licensed journeyperson leading installs at 100; Carpentry puts the completed apprenticeship at 80 and lead carpenter at 90. Both apprenticeships are about four years and 8,000 hours, so the same milestone sits ten points apart across two trades. There is a case for each: electricians pass a state licence exam after the apprenticeship, and the electrical master licence needs years past journey level, which pushes Electrical's top down; carpentry has no licence, and its 100 asks for more leadership (a whole house, not one install). Culinary Arts also puts a completed (three-year) apprenticeship at 90, under a sous-chef anchor at 100. Suggest the Coordinator pick one rule for the trades (for example "completed apprenticeship = 80, leading one phase = 90, leading the whole job and growing apprentices = 100", or the reverse with completion at 90) and apply it in a minor version of whichever ladders move. This reviewer leans to 80 for carpentry, because its 100 asks for years of crew leadership on top of journey level. Not blocking this draft.
- **Rung 50.** A high school or pre-apprenticeship carpentry graduate with OSHA 10: plans, hazards, floor and wall framing with openings, common rafters and sheathing on a practice structure, takeoffs. Matches Arizona's NCCER-based CTE standards and BLS's OSHA 10 rule, and Culinary Arts (ProStart at 50). Sound.
- **NCCER tiers at 60, 70, 80.** General at 60 and Advanced at 70 fit. Form Carpentry at 80 holds only as the last tier of the full sequence; NCCER also sells it as a standalone form path. Fixed by note (finding 3).
- **Power-tool gates.** Rung 15 (drill/driver, sander) and 35 (circular, miter, jigsaw beside a qualified adult; table saw, router, jointer, planer always with a qualified adult at that rung) are clear and framed well in `ops/FOR-JORDAN.md` with options and a recommendation. One gap for Jordan's ruling, already covered by his option (b): nothing says when the always-supervised machines (table saw, router, jointer, planer) loosen, and rung 40's 4-H Finishing Up crosswalk uses router, jointer and planer.
- **SkillsUSA medal at 70 (fixed).** The contest frames walls, cuts rafters, fascia, soffit, sheathing or siding and shows stair knowledge on a practice structure: rung 50 content. Rung 70 asks stairs to code, hips and valleys or trusses, steel framing and finish work the contest does not test. Moved to 60 for skill only (it shows accuracy and pace, not site work), which also sits closer to Electrical's SkillsUSA placement at 50.
- **Max can-dos per rung.** 5 or 6 on every rung; total 69. Respected.

## Findings, ranked
1. **Youth-labor exemptions overstated (fixed).** Every youth-labor line said the bans on woodworking machines, saws, roofs, trenches and lifts come "with narrow student-learner exemptions". DOL lists no exemption for power-driven hoisting (lifts) or demolition, and the federal exemptions cover registered apprentices as well as student-learners, which matters at rung 60 (first-year apprentice). Reworded on rungs 35, 40, 50, 60 and 80, in the FOR-JORDAN Safety Gate entry and in the dossier: exemptions for registered apprentices and student-learners on some of them, none for lifts.
2. **SkillsUSA medal placed at 70 (fixed: moved to 60, skill only).** ladder.yaml crosswalk and source note, rungs 60 and 70 credentials, CHANGELOG, dossier, LOG.
3. **NCCER Form Carpentry at 80 read as a standalone credential (fixed by note).**
4. **Journeyperson placement differs from Electrical Trade (open, Coordinator).** See above.
5. **When the always-supervised machines loosen (open, for Jordan's Safety Gate ruling).** Covered by option (b) in FOR-JORDAN; no new entry needed.
6. **Open Library IDs not re-checked here (minor).** Network failure in this run; the site's nightly link check will cover them.

## Fixes made
- `ladders/carpentry/rungs/035.md`, `040.md`, `050.md`, `060.md`, `080.md`: youth-labor exemption wording.
- `ladders/carpentry/ladder.yaml`: SkillsUSA crosswalk to 60 with note (reordered by rung); SkillsUSA source used_for; Form Carpentry note.
- `ladders/carpentry/rungs/060.md`, `070.md`: SkillsUSA credential moved.
- `ladders/carpentry/CHANGELOG.md`, `docs/dossiers/carpentry.md`: SkillsUSA placement; exemption wording.
- `ops/FOR-JORDAN.md`: exemption wording in the Carpentry Safety Gate entry (entry kept; all other entries untouched).
- `ops/LOG.md`, `ops/QUEUE.md`: "review pending" replaced with this verdict.

## Ready to merge
Yes, as a Draft. The Safety Gates at 15 and 35 wait on Jordan in `ops/FOR-JORDAN.md`; as with Culinary Arts and Swimming, gates are ratified with the ladder and do not block merging a draft. Finding 4 goes to the Coordinator.
