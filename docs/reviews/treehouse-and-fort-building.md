# Review: Treehouse and Fort Building 1.0.0 (skill ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Branch `parallel-09/treehouse-and-fort-building`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (225 pass, 0 fail), `npm run check` (all 469 ladders pass) and `node site/build.mjs`, run after the fixes. `api/_ladders.js` unchanged. Touched: `ladders/treehouse-and-fort-building/`, `docs/dossiers/treehouse-and-fort-building.md`, `icons/treehouse-and-fort-building.svg` and this review, plus the coordinator's intended two-line edit to `ladders/hand-tool-basics/ladder.yaml` (Construction Management 10 in `counts_toward` and `feeds`). That edit is outside the usual allowed files, but it was made on purpose and is left as it is.
2. **Format.** Five named rungs with 29 can-dos (5, 6, 6, 6, 6). Every rung has head, hands and heart. IDs follow `treehouse-and-fort-building-<order>-<facet>-<n>`. Every can-do starts with "Can" and has a Mentor Check. A script confirmed that each body "How a mentor checks it" and "Safety" list matches its front matter line for line. The prerequisite and next chains are unbroken, and the top rung's `next` is Carpentry 20 and Construction Management 20. `counts_toward` names live field ladders only.
3. **Sources (3 WebFetch fetches).**
   - CPSC Outdoor Home Playground Safety Handbook (Pub. 324). Confirmed: guardrails on platforms from 30 to 48 inches and protective barriers above that; no grass, dirt or hard surfaces underneath; loose fill extending well past the equipment, with its depth set by the fall height; openings that cannot trap a head; no loop-forming ropes, with ropes fixed at both ends and frayed ropes replaced; no bike helmets on play sets; hand grips on ladders; capped bolts; and a seasonal checklist. This led to finding 2.
   - ISA Find an Arborist (TreesAreGood). Confirmed: the public can find and verify ISA-credentialed professionals there.
   - Colorado 4-H Woodworking. Confirmed: four levels, from Measuring Up to Finishing Up. Level 1 covers measuring, marking, the square, the hand saw, the hand drill and nailing, which fits rung 3 and Carpentry 10.
   - **Unverified by this review:** the ISA Certified Arborist credential page and the Pioneering and Woodwork merit badge pages, the Abrams, Crash Course Kids, Home Depot Kids Workshops, Open Library, This Old House, Essential Craftsman, Red Cross and OSHA links. All are reused from reviewed live ladders.
4. **Originality.** The CPSC, ISA and 4-H material is described in First Rungs' own words with no figures copied. Merit badges appear only in ways to learn.
5. **Calibration.** Rungs 1 to 4 track Carpentry 0 to 15 and Construction Management 0 to 15 step by step. Rung 5 adds judgment about heights and trees but no Carpentry 20 or Construction Management 20 can-do. This follows WAVE-2 note 3 (breadth on rungs 0 to 30).
6. **Safety.** See "Points checked hardest" below.
7. **Voice.** The ladder says "the learner" throughout. "Kids" appears only in proper names (Crash Course Kids, Kids Workshops, Woodshop for Kids). The rung text has no ages, percentages, points, hype, Patrol Family words or dated plans. The voice script's "mission" hits are all inside "permission".
8. **Automation check.** Sound. The hazard walk, the plan, the tree check and the platform check ask the learner to judge a build before starting it.
9. **Wave-two notes 1 to 8.** Note 3 is met. Note 7 is met: no brand is the subject, and Home Depot appears only as a ways-to-learn program. Notes 4, 5, 6 and 8 do not apply.

## Points checked hardest
- **counts_toward (kept at Carpentry 15 and Construction Management 15, after one fix).** I checked against the strict rule in docs/reviews/lawn-care.md, can-do by can-do, using the parent rung files.
  - Carpentry 0, 10 and 15 are met whole: 2-head-1, 2-head-2, 2-hands-2, 2-hands-3 and 1-heart-1; then 3-hands-1, 3-hands-2, 3-hands-3 and 3-heart-1; then 4-head-1, 4-hands-1, 4-hands-2, 4-hands-3 and 4-heart-1.
  - Construction Management 0, 10 and 15 are met whole.
  - Construction Management 5 was not met whole as drafted. `construction-management-05-head-2` asks the learner to say what glasses, gloves and closed shoes protect against *and put them on before a job*, and 2-head-2 had only the first half. This is fixed (finding 1).
  - Carpentry 20 (cut lists, wood types, miters, finishing) and Construction Management 20 (materials list, pricing, schedule, cost) are not met, so 15 is the honest placement for both.
- **Carried gate quotes, checked word for word by script.** Ten parent entries were compared against both the front matter and the body of each rung, and all match exactly:
  - Carpentry 0 helper entry (rungs 1 and 2)
  - Construction Management 5 cutting entry (rung 2)
  - Carpentry 10 handsaw entry (rung 3)
  - Carpentry 15 drill/driver entry (rungs 3 and 4)
  - Carpentry 15 sander entry (rung 4)
  - Carpentry 35 blade power tool entry, with its youth-labor sentence (rung 4)
  - Carpentry 35 jigsaw entry (rung 4)
  - Carpentry 40 wall-raise entry (rung 3)
  - Carpentry 40 ladder entry, with its youth-labor sentence (rung 5)
  - Construction Management 25 ladder entry (rung 5)
- **Power tools only behind gates.** Rungs 1 and 2: an adult does all cutting. Rung 3: hand tools only; a drill/driver is used only by an adult or a learner who holds the Carpentry 15 sign-off, and a wall is raised only by an adult. Rung 4: the drill/driver and sander are under the Carpentry 15 gate, and power saws and jigsaws are used only by an adult or a learner with the Carpentry 35 sign-off. Rung 5 points back to those gates. The lower rungs stay low-risk:
  - light roofs, no cords at neck height, and no one shut in a box (rung 1)
  - ground level only, no snow or earth caves, and a site an adult agrees, away from roads, water, banks and power lines (rung 2)
  - the frame built flat (rung 3)
  - a knee-height platform, with 811 called before digging (rung 4)
- **Rung 5 Safety Gate.** Each required element is present:
  - Fall height: the floor stays no higher than an adult standing on the ground can reach.
  - Arborist: an ISA Certified Arborist or other qualified tree professional checks the tree.
  - Power lines: no line near the tree, and the utility is called if there is one.
  - Adult at height: an adult does or leads every step at height, the learner is up only with an adult present, and no one is alone at height.
  - Tree work: climbing with ropes, pruning and chainsaws are out (Landscaping 70 pattern).
  - Out of scope: rope swings, zip lines and slides.
  - CPSC: helmets off on the structure, and ropes fixed at both ends.

  The weak point was the guardrails. The handbook asks for protective barriers, not guardrails, above 48 inches, and a floor at an adult's reach is above that. The gate is fixed (finding 2). The held10 entry follows the FOR-JORDAN pattern: a bold head line, the gate, the carried pointers, options (a) to (c), a recommendation and the precedent patterns.

## Findings, ranked
1. **Construction Management 5 not met whole (fixed).** `2-head-2` now ends "and put them on before a job", and its Mentor Check watches the gear go on.
2. **Gate said "guardrails" where CPSC asks for barriers at that height (fixed).** These now read "guardrails or barriers, as the CPSC home playground handbook describes for that height": the `5-hands-1` gate, the adult's step list, the `5-head-2` can-do, and held10. The gate also now requires the ground cover to be down. `5-head-2` now names gaps that can trap a head, and ground cover deep enough for the height and spread past the edges. No figures were added.
3. **Rung 4 "well below" the guardrail height (fixed).** It now says "below". A knee-height deck is under the handbook's guardrail height, but not by a wide margin.
4. **Unverified links (open, minor).** These are listed above; the link check will cover them.

## Fixes made
- `ladders/treehouse-and-fort-building/rungs/ground-level-forts.md`: `2-head-2` and its Mentor Check (front matter and body).
- `ladders/treehouse-and-fort-building/rungs/a-raised-treehouse.md`: the `5-head-2` can-do and the `5-hands-1` gate (front matter and body).
- `ladders/treehouse-and-fort-building/rungs/low-platforms.md`: the `4-head-2` safety entry.
- `docs/dossiers/treehouse-and-fort-building.md`: the Construction Management 5 mapping and the gate summary.
- `/home/user/frtools/w2/held10.md`: the gate text now says "guardrails or barriers" and requires the ground cover to be down. `fol10.md` is unchanged.

## Ready to merge
Yes, as a Draft. The rung 5 gate goes to Jordan under "Held for Jordan"; it does not block merging a draft.
