# Review: Nuclear Science Basics 1.0.0 (skill ladder, 4 rungs)

Reviewed by the Independent Review (did not write the draft). Working tree in /home/user/ladders, uncommitted. The review ran in two passes: the first was cut short when the disk filled; the second finished the open checks and recorded both here.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** After the fixes: `npm test` (0 failures), `npm run check` (293 ladders, all checks pass), `node site/build.mjs` (293 ladders, 2281 rung pages). `npm run calibration` reports only warnings about other ladders (piano, reading, skiing-field, snowboarding-field, spanish, welding). It reports nothing for this ladder.
2. **Format.** Four named rungs with 5, 6, 6 and 6 can-dos. Each rung has head, hands and heart can-dos. Every can-do starts with "Can", has a yes/no outcome and comes with a mentor check. IDs follow `nuclear-science-basics-<rung>-<facet>-<n>`. Body headings (Summary, What it looks like, Evidence, Not yet, plus Safety at rung 3) are in place. No ages, points or percentages. The text says "the learner" and never "kid(s)". No Patrol-Family idiom, no hype, and nothing about any company or family app.
3. **Calibration.** `counts_toward: []` is right. The top rung meets Physics rung 30 head-3 (radiation, natural sources, time, distance and shielding) and heart-1 (checking a radiation claim). It does not meet that rung's motion-graph, waves and signals, model rocket or speed-measurement can-dos, and it meets no Physics 20 can-do. The two credentials (the Nuclear Science merit badge and the Get to Know Nuclear patch) are crosswalked at rung 4. That placement matches how the dossier reads their coverage of rungs 1 to 4.
4. **Originality.** The merit badge is cited and not copied. No rung or ladder name uses the merit badge title. "Nuclear Science Basics" is our own name, and the rung names are our own wording.
5. **Automation check.** Sound. At rung 4, hands-2 checks every fact against two sources, including facts drafted with an AI tool. Heart-1 checks chatbot answers about radiation risk.
6. **Safety.** No radioactive source is used at any rung. The learner never buys, collects, opens or handles smoke-detector parts, luminous dials, uranium glass, old orange glazes or ore (rung 3 heart-1, with its own safety entry). An adult handles the dry ice (insulated gloves, ventilated room, never sealed) and keeps the isopropyl alcohol away from flames, and goggles are worn. This is the same pattern as Physics rung 30. Geiger counter readings of everyday items are a demonstration by an adult or teacher. Sealed school sources stay behind the Physics rung 35 Safety Gate. No page gives build steps; the rung 3 page says the how belongs to the adult in charge. No new Safety Gate is written. The ladder relies on the existing Physics gate, and this review agrees with option (a) of the Physics entry in `ops/FOR-JORDAN.md`.
7. **Icon.** The first pass redrew `icons/nuclear-science-basics.svg`. The draft's atom with a green nucleus could not be told apart from `physics.svg` at 24 px. The new icon is a handheld radiation counter: a body with a handle, a dial with a needle, and green emission arcs as the one accent. The second pass rendered `physics`, `nuclear-science-basics`, `chemistry` and `amateur-radio` at 64 and 24 px. The new icon reads clearly at 24 px. It is distinct from Physics (orbits) and Chemistry (hexagon). It is also distinct from Amateur Radio (an upright handset with an antenna): ours is a wide box with a gauge and arcs. The style is right: 48 viewBox, ink at 2.25, round caps and joins, no fills, one green idea, and a `<title>`.
8. **Sources and links.** Eight pages were opened across the two passes.
   - First pass (six): ANS dose calculator, Science Friday "Build a cloud chamber", AACT half-life investigation simulation, ANS classroom page, Navigating Nuclear middle school, and RadiologyInfo "Professions in nuclear medicine". All work and match their use.
   - Second pass (two):
     - The NRC Student Corner loads. It links to the BWR and PWR pages, Uses of Radiation, Nuclear Reactors/Energy Generation, Careers and classroom activities, as cited at rung 4.
     - CERN's DIY Cloud Chamber page describes the dry ice and isopropyl alcohol chamber and lists gloves and goggles, as cited at rung 3.
   - Unverified (not opened in either pass): PhET Build an Atom, Navigating Nuclear elementary and high school pages, OpenStax Physics, NRC Radiation basics, EPA RadTown, HPS Ask the Experts, Scouting America Nuclear Science, and ANS Scouts page.

## Points checked hardest
- Whether any rung has the learner handle a source or a radioactive consumer item. None does, and the heart can-do at rung 3 forbids it outright.
- Whether the top rung meets a whole Physics field rung. It does not, so `counts_toward` stays empty.
- Whether the icon is confusable at 24 px. The draft's icon was, and it has been redrawn.

## Findings (ranked)
1. The draft's icon looked like Physics at 24 px (fixed in the first pass).
2. CHANGELOG still described the old atom icon (fixed).
3. `nuclear-science-basics-2-heart-1`: "some radiation is harmless, some needs care and none is ignored" was unclear and partly self-contradicting (fixed).
4. `nuclear-science-basics-3-hands-1`: "the adult's rules for both" had no clear referent (fixed).
5. `brand/ICON-MAP.csv` has no row for this ladder. That file is outside this review's remit. The icon still resolves by the `icons/<ladder-id>.svg` rule, but the row should be added when the batch is merged.

## Fixes made
- `icons/nuclear-science-basics.svg`: redrawn as a handheld radiation counter (first pass).
- `ladders/nuclear-science-basics/CHANGELOG.md`: icon description updated.
- `ladders/nuclear-science-basics/rungs/radiation-around-us.md`: heart-1 now reads "why everyday background radiation is no cause for fear, why some sources such as radon and medical scans call for care, and what a home radon test is for."
- `ladders/nuclear-science-basics/rungs/detecting-radiation-and-half-life.md`: hands-1 now reads "keep the adult's rules for the dry ice and the alcohol".

## Follow-ups
1. Add `nuclear-science-basics,nuclear-science-basics` to `brand/ICON-MAP.csv`.
2. The dossier's link notes still say the ways-to-learn pages were "not opened". Eight have now been opened (see Check 8).
3. A physics teacher or health physicist should review the ladder before it is promoted beyond Draft.

## Web use
Eight fetches in all: six in the first pass and two in the second.

## Ready to merge
Yes, as a Draft.
