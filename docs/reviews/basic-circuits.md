# Review: Basic Circuits 1.0.0 (new skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #134, branch `parallel-07/basic-circuits`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (111 pass, 0 fail), `npm run check` (all pass, 66 ladders) and `node site/build.mjs` (66 ladders, 659 rung pages) pass before and after the fixes. `api/_ladders.js` is unchanged. The diff against origin/main touches only `ladders/basic-circuits/`, `docs/dossiers/basic-circuits.md` and this review. No icon file: `icon: electronics` shares the parent's icon, which fits a field's natural first step.
2. **Format.** Four named rungs (Closed Loop, Series and Parallel, Meter and Ohm's Law, Magnets, Motors and Faults), 21 can-dos (5/5/5/6). Every rung has head, hands and heart; every can-do starts with "Can" and has a mentor check. IDs use the rung order (`basic-circuits-<order>-<facet>-<n>`), as ruled for skill ladders. Version 1.0.0, status draft, `external_standard` null. All four body headings are present, plus How a mentor checks it and Safety. Each rung has three or more kinds of ways to learn.
3. **Sources.** The proxy refused curl to outside hosts (403), so key pages were opened with the web fetch tool:
   - National Capital Poison Center, button batteries: severe damage can occur in as little as two hours if a battery lodges in the esophagus; call the battery ingestion hotline or a poison center; do not induce vomiting. The draft's "within hours" was loose; rung 1's note now follows the page.
   - Scouting America, Electricity merit badge: emergencies, home inspection, electromagnet (attraction and repulsion), DC and AC and generation, battery and electric bell, overloads, fuses and breakers, room wiring diagram, meter and bill, terms, two projects from a list (switch circuit, motor, rheostat, switch, three-way switch, series and parallel), careers. Matches the dossier, except that the ladder does not cover the battery and bell drawing; the crosswalk note said it did and is now corrected.
   - Exploratorium, Stripped-Down Motor: C or D cell, ceramic magnets, enameled or insulated wire. Matches rung 4.
   - Open Library OL16067721W: Getting Started in Electronics, Forrest M. Mims (Radio Shack, 1983). Matches.
   - **Unverified in review:** SparkFun How to Use a Multimeter and SparkFun Learn, PhET Circuit Construction Kit: DC, Khan Academy Circuits, All About Circuits textbook, Snap Circuits, Tinkercad. All are reused from live Electrical Trade or Electronics pages; the drafter opened the SparkFun multimeter page. A curl-enabled link check should confirm them.
4. **Originality.** No institution text is copied or closely reworded; the badge appears only as a cited, partial-overlap credential and a program link, and no rung uses its title. Rung 3 shares much wording with Electronics rung 15. That is First Rungs' own text, deliberately aligned so the counts_toward claim is clear; acceptable.
5. **Voice.** No "kid" or "kids", no hype, no Patrol Family words (the only grep hit is "request"), no ages, points or percentages in rung text. "Younger child" and "younger cousin" state no age.

## Calibration
- **counts_toward Electronics 15: met.** Checked against main (Electronics now merged, with rung 35 added in its review; rungs 5 to 20 unchanged). Rung 5 is met by Closed Loop. Rung 10 is met by Series and Parallel once the LED-resistor reason is asked (fixed below). Rung 15's five can-dos (Ohm's law, colour bands and symbols, meter voltage/resistance/continuity, schematic both ways, meter on batteries only) are met one for one by Meter and Ohm's Law. Rung 20 is soldering and is not met, so 15 is right.
- **counts_toward Electrical Trade 20: met.** Rung 10 (closed loop, conductors, series and parallel, unhook when warm, coin cells) is met by rungs 1 and 2. Rung 20: Ohm's law with a water or traffic picture (3 head-1), DC and AC at home and the phone charger (4 head-1), meter voltage and continuity (3 hands-1), electromagnet or motor with an explanation (4 hands-1 and 2, both built), tidy bench (4 heart-1). Rung 30 needs soldering, fuses and breakers, a breaker map and the home meter, none of which is here, so 20 is right. The DC and AC can-do is as strong as the parent's, so the drafter's worry that it is thin does not hold.
- **Steps.** Each rung is a fair taster-sized step; the two-switch either/both circuits at rung 2 are a modest stretch beyond both parents' rung 10 and are fine there. The ladder matches the Electronics scope note ("Basic Circuits about rungs 10 to 15").
- **Automation check.** Rung 4 hands-3 asks the learner to check a plan from a book or an AI helper for a short or missing resistor before building, then fix faults by measurement. Good.

## Findings, ranked
1. **Electronics rung 10 head-2 was not fully met (fixed).** The draft had the learner fit an LED with its resistor the right way round but never explain why the resistor is needed. Rung 2 hands-2 and its mentor check now ask for the reason, so the claim of Electronics 15 holds without gaps.
2. **Coin-cell safety note was looser than its source (fixed).** "Severe internal burns within hours" is now "severe damage in as little as two hours" if a battery sticks in the throat, with "do not make the person vomit", following Poison Control's page.
3. **Merit badge overlap note overstated (fixed).** The crosswalk claimed the badge's battery and electric bell requirement was covered; it is not. The note, the source line and the dossier now say rungs 1 to 4 overlap and the bell drawing is not covered.
4. **Seven ways-to-learn links unverified (not blocking).** See Sources; all already live on parent ladders.

## Fixes made
- `rungs/series-and-parallel.md`: hands-2 text, mentor check and mentor-check list ask why the LED needs its resistor.
- `rungs/closed-loop.md`: coin-cell safety note reworded to match the Poison Control page.
- `ladder.yaml`: crosswalk note and source `used_for` corrected for the badge overlap.
- `docs/dossiers/basic-circuits.md`: badge overlap corrected, Electronics now on main, review confirmations recorded.
- `CHANGELOG.md`: review fixes listed. No can-do ID changed.

## Safety Gate
**Agree with the drafter: no Safety Gate is needed.** Everything is battery-powered with alkaline AA, AAA, C or D cells; lithium packs wait for the Electronics rung 25 gate and mains for the rung 45 gates on Electronics and Electrical Trade. The remaining hazards (shorts and warm wires, electromagnet and coil-motor heat, coin cells and strong magnets near small children) are ordinary home and classroom supervision, handled by notes at the same level as Electrical Trade 10 and 20 and Electronics 0 to 15, none of which carries a gate. The notes are accurate and placed on the right can-dos.

## Ready to merge
Yes, as a Draft.
