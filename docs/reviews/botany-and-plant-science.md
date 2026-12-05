# Review: Botany and Plant Science 1.0.0 (field ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Uncommitted worktree changes: `ladders/botany-and-plant-science/`, `docs/dossiers/botany-and-plant-science.md`, `icons/botany-and-plant-science.svg`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `npm run check` (108 ladders, all checks pass), `node site/build.mjs` (108 ladders, 948 rung pages) all pass before and after fixes. `npm run calibration` reports nothing for this ladder.
2. **Format.** Fifteen rungs (0, 5, 10, 15, 20, 25, 30, 35, then every multiple of 10), 72 can-dos after fixes (71 drafted), 4 to 6 per rung, head, hands and heart on every rung. IDs follow `botany-and-plant-science-<rung>-<facet>-<n>`; new ladder, so no IDs on main to protect. Every can-do starts with "Can" and has a mentor check. No ages, percentages or points; "child" used correctly; "Kids" only in proper names (Crash Course Kids, KidsGardening, the NPS kids URL). No Patrol Family idiom, no hype.
3. **Calibration.** Credentials match the live neighbours exactly: Science Olympiad Division B at 40 and Division C at 50, ISEF-affiliated award at 50 and finalist at 70, AP Biology at 60 (all as Biology); Envirothon state at 50 and annual competition at 60 (as Ecology and Wildlife Biology); a 4-H plant exhibit at 30 (as Horticulture and Gardening's 4-H exhibit); bachelor's with research at 80 and thesis master's at 100 (as all science ladders). Keeping the Plant Science merit badge off the crosswalk is right: Horticulture and Gardening already maps it at 40 and most of it is growing work. Bottom rungs are fine-grained (0, 5, 10, 15, 20, 25, 30) with even steps; 40's hard-group keying with a technical flora is a real step up but sits fairly beside Biology 40 and a vegetation survey to protocol.
4. **Rung 20 as the Plant Identification target.** Sensible. Rung 20 is a little above Biology 20 (guide or app, check the app) and parallel to Ecology and Wildlife Biology 20 (one group, field guide, community science, field ethics), adding a dichotomous key and common families, which is the natural content of a short identification skill. The dossier spells out the six can-dos the skill's top rung must cover. Nothing at 20 needs lab, chemicals or eating anything, so a skill ladder can reach it safely.
5. **Originality.** Spot-checked against the Rutgers goals, OPM 0430, the Poison Center page, the 4-H page and the Plant Science merit badge scope in the dossier. Wording is First Rungs' own; no merit badge title is used as a ladder or rung name.
6. **Automation check.** Sound: app suggestions checked against a guide at 15 and 20, AI identifications flagged at 40, AI code and identifications checked line by line at 70, AI output judged at 100. Keying, field work, permits and explanation stay human.
7. **Safety.** No tasting at any rung and no wild plant ever eaten on an identification; poison center line wherever ingestion comes up; plants that harm on touch (including phototoxic sap) avoided; collecting only with permission and never rare or protected plants; no pesticide or herbicide mixing or application at any rung (stricter than Horticulture 35, correctly, since pesticide work belongs there); gloves with potting mix; flammable solvents in a fume hood at 60; molecular work under Biology 35 rules at 70. No hazardous instructions anywhere. The Safety Gate at 35 follows Biology 35 (qualified adult watches several sessions and signs off; an adult always in the lab or greenhouse; field crews never alone).
8. **Icon.** A herbarium sheet with a pressed sprig (green, the one accent) and a label box in ink. 48 viewBox, stroke 2.25, round caps and joins, no fills, title set. Reads at 24 px on the contact sheet and is not confusable with Horticulture and Gardening (pot and sprout), Biology (lens and leaf) or Journalism (newspaper).
9. **Sources and links (8 fetches).** Rutgers Plant Biology learning goals (MS thesis track with a public defense: confirmed). OPM Botany Series 0430 (degree in botany or plant science with at least 24 semester hours of botany: confirmed). National Capital Poison Center (hemlock mistaken for wild carrot, poison ivy, oak and sumac rashes, 1-800-222-1222: confirmed). UMN Extension 4-H Plant Science (plant and soil science, weeds and pests, fair exhibits and judging: confirmed). Ways to learn sampled and live: Crash Course Botany topic page, NC State Junior Master Gardener, EPA pesticide label page (live; it covers precautionary statements and directions for use but does not itself mention re-entry intervals), BSA outreach page (PlantingScience with scientist mentors: confirmed). Everything else is unverified in this review (most are already live on other ladders).

## Points checked hardest
- Rung 20 as the skill target (sound, see 4).
- Rung 35 gate and pesticide line (sound; one bundled can-do split, below).
- Bachelor's at 80 without a professional certification (acceptable: OPM 0430 sets the degree as the entry to the profession, and every science ladder puts the bachelor's at 80).

## Findings, ranked
1. `botany-and-plant-science-35-hands-1` bundled bench setup and cleanup with blade use and disposal, where Biology 35 gates them separately and a mentor may sign off one before the other. Split (fixed).
2. `icons/botany-and-plant-science.svg` is not yet listed in `brand/ICON-MAP.csv` (outside this review's files; open for whoever merges).
3. The Safety Gate question is in the dossier but not yet in `ops/FOR-JORDAN.md` (outside this review's files; open for whoever merges).
4. Minor, left to an expert reviewer: `-20-head-1` and `-25-head-2` each hold several ideas; both stay observable as written.

## Fixes made
- `ladders/botany-and-plant-science/rungs/035.md`: `-35-hands-1` is now bench setup and cleanup only; new `-35-hands-2` for razor blades and scalpels with its own mentor check and safety entry (as Biology 35); the field safety plan can-do renumbered to `-35-hands-3` (new ladder, no IDs on main). Mentor-check and safety sections updated.
- `ladders/botany-and-plant-science/CHANGELOG.md`: 72 can-dos.

## Safety Gate
This review agrees with option (a): sign-off after several watched sessions, an adult always in the lab or greenhouse and present with any field crew, no pesticide mixing or application at any rung, no wild plant eaten. It matches Biology 35, and `-35-head-1` already requires the learner to know how long to stay out of a treated area. Option (b) is a reasonable tighter choice for adopters.

## Ready to merge
Yes, as a Draft, once the icon is added to `brand/ICON-MAP.csv` and the Safety Gate question is added to `ops/FOR-JORDAN.md`.
