# Review: Plumbing Basics 1.0.0 (skill ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Branch `parallel-09/plumbing-basics`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `npm run check` (all 153 ladders pass), `node site/build.mjs` (153 ladders, 1267 rung pages), before and after fixes. `api/_ladders.js` unchanged. Only `ladders/plumbing-basics/`, `docs/dossiers/plumbing-basics.md` and this review are touched.
2. **Format.** Five named rungs, 28 can-dos (5 or 6 per rung), head, hands and heart on every rung. IDs follow `plumbing-basics-<order>-<facet>-<n>`. Every can-do starts with "Can" and has a mentor check; required headings present. Prerequisites and `next` chain is valid, and the top rung's `next` points to Plumbing and Pipefitting rung 35. `icon: plumbing` shares the parent's icon (natural first step). Version 1.0.0, status draft.
3. **Sources.** Opened with the fetch tool: Scouting America Plumbing merit badge page (topics and a requirement list visible: a drawing of the hot- and cold-water supply, terms including trap and water meter); US EPA Fix a Leak Week (meter read before and after a quiet period of no use, food-coloring toilet test: confirmed); O*NET 47-2152.00 (shutting off sections with valve keys or wrenches, cutting and assembling pipe, filling pipe and watching pressure gauges for leaks, reviewing codes, CADPIPE and Plumbing Bid Manager among the software: confirmed); American Backflow Prevention Association (education body for cross-connection control and backflow prevention: confirmed); DOL "What jobs are off-limits" (power-driven circular and band saws and abrasive cutting discs listed; exemptions on a linked fact sheet: consistent with the wording reused from Plumbing and Pipefitting rung 25). Not opened in this review, marked unverified: US EPA lead page, IAPMO, ICC, This Old House, Fine Homebuilding, Open Library book IDs (all reused unchanged from reviewed live ladders).
4. **Originality.** The merit badge is cited as a program and as a proposed credential at the top rung, never as First Rungs' own title. Its requirement "make a drawing and explain how a home hot- and cold-water supply system works" and the rung 3 sketch can-do share an idea that is the field's common ground (and the wording already passed review on Plumbing 20); the can-do is First Rungs' own wording and is broader (drain-waste-vent side, pressure-reducing valve, cleanouts). No other badge text reused.
5. **Calibration.** Rung 1 at Plumbing 0 to 10, rung 2 at 10 to 20, rung 3 at 20 plus codes and pressure, rung 4 = Plumbing 25, rung 5 = Plumbing 30. Matches the batch brief (skills land at field rungs 10 to 30) and the merit badge's finishing level.
6. **Safety.** See below. Gate follows the approved Carpentry 15/35 pattern (qualified adult beside the learner until a mentor has watched several times), as Plumbing 25 already does.
7. **Voice.** "The learner" throughout; "a young person" only in why_it_matters (allowed there). No kid/kids, Patrol Family words, ages, percentages or points. One unsourced growth claim in why_it_matters removed (fix 4).
8. **Automation check.** Sound: rung 3 heart-1 judges video and AI advice against product instructions, the code idea and an adult, and names licensed work; O*NET software list supports the dossier note.

## Points checked hardest
- **Counts toward Plumbing and Pipefitting 30.** Each can-do at Plumbing 0, 10, 20, 25 and 30 was matched against this ladder:
  - 0: two systems (1-head-1), never down drains (1-heart-1), gas smell (1-head-2), cold first (1-hands-2), reporting drips (1-heart-1) met. Hand washing after "a plunger, cleaning a toilet or touching a drain" was only met for plunging: **fixed** (1-hands-3).
  - 10: tools (2-head-1, a superset), drain parts and trap seal (2-head-2), fixture shut-offs (1-hands-1), plunger and aerator (1-hands-3, 1-hands-2), tidy work area (2-heart-1) met.
  - 20: sketch (3-head-1), materials and lead (2-head-3), vents, dry trap, freezing (3-head-2), meter and dye test (3-hands-1), AI and video advice (3-heart-1) met. "Measure pipe sizes and distances with a tape" was only met for pipe sizes: **fixed** (2-hands-1 now measures a run between two points). Fittings: 2-hands-1 names and sorts every fitting Plumbing 20 lists.
  - 25: all five can-dos mirrored in rung 4 (4-hands-2 adds a hose fill and "redo", 4-heart-1 adds "redo it"; both supersets).
  - 30: all five can-dos mirrored in rung 5, word for word apart from "at the fixture" on the shut-off.
  After the two fixes, every can-do is fully met. Rung 30 placement is honest; rung 35 (torch) is not met and is not claimed.
- **Rung 4 gate vs Plumbing 25.** Both safety entries (`4-hands-1`, `4-hands-2`) match Plumbing 25's entries word for word, including the youth-labor sentence. Evidence accepts a Plumbing 25 sign-off. Rung 5's rig entry matches Plumbing 30's, with "the rung 25 gate" renamed to this skill's rung.
- **Out of scope.** No torch soldering anywhere (only named as out of scope and as Plumbing 35). Gas (leave-and-call only), water heaters (studied from a step away, never touched or adjusted), mains electricity (appliances under the sink unplugged or switched off by an adult), pipe inside walls, the main shut-off when stiff or hard to reach, sewers, trenches and confined spaces are all out of scope in `scope` and in the rung safety entries.
- **Rung 3 meter and gauge.** Meter pits are opened by an adult, away from traffic (same entry as Plumbing 20). The pressure gauge entry already barred the water heater, its relief valve and the pressure-reducing valve, but allowed "a laundry faucet" while the can-do said an outdoor hose bib only; a laundry valve can be the hot side and sits beside a plugged-in washer. **Fixed:** the entry now says an outdoor cold-water hose bib only, by hand (rung and dossier). Safe as written now.
- **Distinct from Home Repairs rung 3 (Water at the Fixture).** Home Repairs 3 covers fixture valves, the main shut-off's location, flapper, dye test, plunger, aerator and showerhead, and sends supply lines, valves and cut pipe to Plumbing Basics. This skill overlaps only on valves, plunger, aerator (rung 1, where Evidence accepts Home Repairs 3) and the dye test (rung 3, paired with the meter check), and goes on to drain-waste-vent design, materials, codes, pressure, cutting and joining, a rig and supply-line, trap and fill-valve repairs. Distinct; `builds_on: home-repairs` is right.

## Findings, ranked
1. **Pressure gauge on a laundry faucet (fixed).** Inconsistent with the can-do and a hot-water and electrical risk; narrowed to an outdoor cold-water hose bib.
2. **Plumbing 20 "distances" not met (fixed).** 2-hands-1 and its mentor check now include measuring a run between two points.
3. **Plumbing 0 hand washing only partly met (fixed).** 1-hands-3 and its mentor check now cover cleaning a toilet and touching a drain.
4. **Unsourced claim in why_it_matters (fixed).** "A licensed trade that needs more people every year" replaced with "a licensed trade that every home, school and hospital depends on" (the parent's own framing).
5. **Practice board filled from a hose at rung 4 without naming a vacuum breaker (minor, open).** The board holds only clean water and is never connected to the home, and backflow is taught at rung 5, so not blocking; left unchanged to keep the gate entries identical to Plumbing 25. A maintainer may add "through a vacuum breaker" to the rung 4 can-do text in a minor version.
6. **Several reused links not re-opened (minor).** Listed above as unverified; the nightly link check will cover them.

## Fixes made
- `ladders/plumbing-basics/ladder.yaml`: why_it_matters claim.
- `ladders/plumbing-basics/rungs/water-in-water-out.md`: 1-hands-3 text and mentor check (both places).
- `ladders/plumbing-basics/rungs/tools-pipes-and-fittings.md`: 2-hands-1 text and mentor check (both places).
- `ladders/plumbing-basics/rungs/mapping-the-system.md`: 3-hands-2 safety entry (both places).
- `docs/dossiers/plumbing-basics.md`: pressure gauge wording in the Safety paragraph.

## Ready to merge
Yes, as a Draft. The gate is the same as Plumbing and Pipefitting rung 25 (Carpentry 15/35 pattern); the drafter's gate option (a), ruled together with Plumbing 25, is the right Held-for-Jordan entry. Pending gates do not block a Draft merge.
