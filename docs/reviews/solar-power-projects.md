# Review: Solar Power Projects 1.0.0 (new skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #367, branch `parallel-07/solar-power-projects`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117/117), `npm run check` (all pass, 285 ladders) and `node site/build.mjs` (285 ladders, 2239 rung pages) pass after the fixes. `api/_ladders.js` is unchanged. The diff against main touches only `ladders/solar-power-projects/`, `docs/dossiers/solar-power-projects.md`, `docs/reviews/solar-power-projects.md` and `icons/solar-power-projects.svg`. An earlier review run failed its checks only because the disk was full; that is fixed and the checks were rerun clean.
2. **Sources.** The proxy refuses curl to outside hosts, so key pages were opened with the web fetch tool.
   - Confirmed: AAS Eye Safety (never look at the sun directly or through unfiltered optics; ordinary sunglasses are not safe), the Scouting America Energy merit badge page, KidWind Challenges (wind turbine and solar home challenges, at events and online), the U.S. Department of Energy "How Does Solar Energy Work?", The NEED Project, 4-H STEM and ESFI.
   - The DOE page covers solar cells (photovoltaics) and solar heat but not panel angle or shade, so its `used_for` claimed too much (fixed).
   - PhET Circuit Construction Kit: DC loaded only its title: **partly verified**. Khan Academy Circuits, OpenStax Physics, TryEngineering, Crash Course Kids and SciShow Kids on YouTube: **unverified** this review (all reused from live ladders).
3. **Originality.** Rung text is written fresh. The Energy merit badge appears only in the credential crosswalk as a partial-overlap proposal, never as our own title, and no requirement wording is reused. KidWind and DOE are cited, not copied.
4. **Template and format.** Four named rungs, 18 can-dos (4/5/4/5), head, hands and heart on every rung, each can-do starts with "Can" and has a matching mentor check. IDs follow `solar-power-projects-<n>-<facet>-<k>`. Version 1.0.0, status draft, `external_standard: null` as an authored skill ladder. Required headings are present.
5. **Calibration.** Counts toward Electrical Engineering rung 20 ("Harvests energy from the sun and the wind"). Each of that rung's six can-dos is matched here: solar cell and angle/shade (3 head-2), series and parallel (4 head-1), tilt test with graph (3 hands-1), device on its own panel with storage (4 hands-1), wind turbine with one blade change (4 hands-2), and the eye rule (1 heart-1). Rung 4 names Electrical Engineering rung 15 as a prerequisite rather than repeating magnets, motors and household energy, matching the RC Cars and Robot Building fix. Rungs 1 and 2 are weekend projects with a small kit, which fits wave two's breadth on rungs 0 to 30.
6. **Safety.** Eye safety and focused sunlight on rung 1 as a standing rule; hot solar oven and uncooked-safe food only (Culinary Arts 15 pattern); multimeter on panels and cells only (Electrical Engineering 15 pattern); batteries gated at rung 4 (Robotics 35 pattern, lithium and lead-acid wait for Electrical Engineering 35); home wiring gated at rung 4 (Electrical Trade 45 pattern, with back-feed named); wind turbine blades and an adult-set box fan.
7. **Voice.** No kid or kids (other than the two YouTube channel names), no hype, no Patrol Family words, no ages or percentages, no dates in plans.

## Findings, ranked
1. **Home-wiring gate too narrow (fixed).** Rung 4 heart-1 and its safety note said home and rooftop systems are installed by licensed electricians. In practice they are designed and installed by licensed professionals (not only electricians), need a permit and inspection, and need the utility's approval before connection. Both now say so.
2. **Solar oven control was unfair (fixed).** Rung 1 hands-2 compared the oven with an empty box in the shade, which tests sun against shade, not the oven's design. The control is now a plain closed box set beside it in the sun.
3. **DOE source over-claimed (fixed).** "How Does Solar Energy Work?" does not cover angle or shade. Its `used_for` and the dossier line now say "solar cells and solar heat (rungs 1 to 3)". Angle and shade rest on the learner's own tests.
4. **Capacitor storage had no short-circuit note (fixed).** A charged capacitor can dump its energy fast through a short. Rung 4 hands-1's safety note now reads "a small capacitor, kept from short circuits".
5. **Organization name (fixed).** "Electrical Safety Foundation" is now "Electrical Safety Foundation International, ESFI".
6. **Several links unverified (not blocking).** PhET loaded only its title; Khan Academy, OpenStax, TryEngineering and the two YouTube channels were not opened. A session that allows curl should confirm them.

## Fixes made
- `ladders/solar-power-projects/ladder.yaml`: DOE `used_for` narrowed to solar cells and solar heat.
- `rungs/sunlight-and-safety.md`: solar oven control is a plain closed box set beside it in the sun.
- `rungs/solar-and-wind-builds.md`: heart-1 text, its safety note (front matter and body) and the "What it looks like" line now say licensed professionals, permit and inspection under the local electrical code, and the utility's approval; capacitor kept from short circuits (front matter and body); ESFI named in full.
- `docs/dossiers/solar-power-projects.md`: DOE line, battery line, home-wiring line and ESFI name updated to match.

## Safety Gate
Agree with the drafter: the two Safety Gates sit at rung 4. Batteries (capacitor or nickel-metal-hydride cells through a ready-made charging circuit only; lithium, lead-acid and soldering wait for Electrical Engineering 35) and home wiring (nothing connects to an outlet or building wiring, no grid-tie or plug-in inverter). Never looking at the sun stays a standing rule from rung 1 rather than a separate gate, as Electrical Engineering 20 treats it.

## Ready to merge
Yes, as a Draft, once the rung 4 Safety Gates are ruled on (or merged with the gates pending, as with other ladders).
