# Review: Digital Fabrication 1.0.0 (field ladder)

Reviewed by the Independent Review (a separate agent that did not write the draft). Pull request #220, branch `parallel-08/3d-fabrication`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `node tools/check.mjs` (151 ladders, all pass) and `node site/build.mjs` (151 ladders, 1258 rung pages) pass before and after the fixes.
2. **Format.** Rungs 0, 5, 10, 15, 20, 25, 30, then every multiple of 10 to 100, each with a file. Every rung has 3 to 5 can-dos with Head, Hands and Heart, each starting with "Can" and observable. IDs follow `3d-fabrication-<NN>-<facet>-<n>`, numbered in file order per facet; every "How a mentor checks it" list matches its can-dos. No ages, points, percentages, retired words, hype, exclamation marks or idiom barred by `brand/VOICE.md`. Summaries use "the learner". The only date is the changelog version line.
3. **Sources and links.** Opened: Penn State Master of Engineering in Additive Manufacturing and Design (design for additive manufacturing, processes, metallic materials, metal lab, independent project with a scholarly paper; confirmed, but the page does not name part qualification); MIT How to Make (Almost) Anything 2024 (CAD, cutting, scanning and printing, moulding and casting, machining, machine design; confirmed); Prusa Academy (a course library; beginner courses free only with some assembled printers, others paid); O*NET 51-9162.00 (CNC tool programmer tasks: operation order, tool choice, feeds and speeds, test runs; confirmed). NIMS machining-credentials page: the fetch failed at the site, so it is **unverified**, not shown broken. **Unverified** (not opened by this review): Fab Academy home and 2027 schedule, SME amcert, NIOSH 2024-103, NIOSH additive page, MIT EHS laser cutter safety, Scouting America Model Design and Building, Hachette book page, Tinkercad, Onshape education (Onshape is already used on Industrial Design and Robotics).
4. **Originality.** Can-dos, summaries and examples are First Rungs' own wording; source topics are restated, not copied. The Model Design and Building merit badge is cited as a source and a credential with its issuer, never used as a rung title.

## Points checked hardest
- **Calibration of 0 to 30: sound.** Notice how things are made (0), sketch and model (5), first CAD at real sizes (10), slice with an adult while an adult runs the printer (15), design to measured fit with versions (20), file prep across printer, laser and vinyl cutter with forbidden materials (25), run machines under supervision (30). Each step is small. Rung 30 matches Industrial and Product Design rung 30, which runs the same two machines behind the same kind of gate.
- **100 at master level: sound,** with one caveat. Material and process science, an applied study others can repeat and qualifying a demanding part are master's depth. Penn State's page supports the first two; qualification is the drafter's judgement of the professional bar, now said plainly in the source note and dossier for expert review.
- **Credential placement.** Merit badge 20, CAMF 50, CAMT 70, Fab Academy diploma 80, master's degree 100 are defensible. NIMS CNC Mill Operations (Level I) was at 60, a technician rung with no CNC milling can-do; it is an entry operating credential, so it now sits at 50 beside the CNC router, still marked a partial match.
- **Automation check.** Rung 70 asked for "optimised shapes", which generative design and topology optimisation software now produce. Reframed: the learner directs that software, checks the result can be made and works, and the mentor asks which suggestions were rejected and why.
- **Related ladders.** The draft listed Industrial and Product Design in both `builds_on` and `feeds`; that ladder already lists 3d-fabrication in its own `feeds`, so `feeds: industrial-design` was removed.

## Findings, ranked
1. **Missing safety entries (fixed).** Rung 50 casting (hands-3, resins that heat as they cure), rung 60 machine repair (hands-1: unplugged, laser alignment and open covers only by trained people, interlocks), rung 70 industrial resin, powder and metal printers (hands-1: metal powder fire, explosion and breathing hazard), rung 80 home-built machines (hands-1: mains wiring and checks by a qualified person, guards, emergency stop), rung 30 clearing clogs (hands-2).
2. **Gate wording weaker than the matching Industrial Design gate (fixed).** Rung 30 and 50 now add "after a supervisor has watched the learner run it several times" and name the Robotics rung 35 and Carpentry rung 35 gates; the CNC router entry adds eye and hearing protection and a stopped spindle.
3. **NIMS credential at 60 (fixed, moved to 50).**
4. **Automation check at 70 (fixed).**
5. **Penn State source overstated (fixed).** It was said to cover qualification; the note and dossier now say what the page covers.
6. **Prusa Academy labelled as a free beginner course (fixed).** Title now says beginner courses are free with some printers, others paid. An expert may swap it for a neutral beginner printing course.
7. **Circular related ladder (fixed).**
8. **Grammar (fixed).** Rung 30 head-1 said "each machine it is trained on".
9. **Fab Academy 2027 schedule (open, minor).** Unverified; if it does not resolve, point the link at the current year's schedule.

## Fixes made
- `ladders/3d-fabrication/ladder.yaml`: removed `feeds: industrial-design`; NIMS crosswalk moved to rung 50 with a clearer note; Penn State `used_for` corrected.
- `ladders/3d-fabrication/rungs/010.md`, `015.md`, `020.md`, `030.md`: Prusa Academy title.
- `rungs/030.md`: gate wording, new safety entry for hands-2, grammar, Carpentry rung 35 pointer.
- `rungs/050.md`: gate extension wording, new safety entry for hands-3, NIMS credential added.
- `rungs/060.md`: new safety entry for hands-1, NIMS credential removed, Safety section sharpened.
- `rungs/070.md`: hands-1 reframed for the automation check with its mentor check; new safety entry.
- `rungs/080.md`: new safety entry for hands-1; Safety section names mains wiring.
- `docs/dossiers/3d-fabrication.md`: matches the above.

## Safety Gate for Jordan
- **Digital Fabrication (draft, PR #220): rung 30 Safety Gate, 3D printers and laser cutters, extended at rung 50 to the CNC router and resins.** Rung 30 is the first rung where the learner runs machines. A 3D printer or laser cutter is used only after the makerspace's or shop's own induction and after a supervisor has watched the learner run each one several times; while the learner is a minor a supervisor is present every time. Laser cutters are never left running, cut only approved materials (never PVC or vinyl, which give off toxic gas), run with ventilation on and an extinguisher nearby, and interlocks are never bypassed; clogs are cleared only with the printer stopped and the nozzle cool. Rung 50 names the CNC router and casting resins in the same gate: the router runs only after training and several watched runs, with a supervisor present every time while a minor, guards and dust extraction in place, eye and hearing protection on and hands clear until the spindle stops; resins and mould rubbers are handled with gloves, eye protection and ventilation as their safety data sheets require. Rungs 15 to 25 keep every machine in an adult's or trained staff member's hands. Later rungs add safety entries: repairs unplugged, laser alignment only by trained people (60); industrial resin, powder and metal printers only in facilities trained for them (70); home-built machines wired or checked by a qualified person, with guards and an emergency stop (80). Powered saws and blade machines follow the Carpentry rung 35 gate. Options: (a) approve as written, one gate at 30 with rung 50 named as its extension; (b) make rung 50 a separate gate with its own sign-off for the router and resins; (c) keep laser cutters with a supervisor operating them until rung 40, and let the learner run only 3D printers at 30. Recommendation: (a); it follows the Robotics rung 35 pattern (shown, watched several times, adult present while a minor), matches the Industrial and Product Design rung 30 gate, and naming rung 50 inside the same gate keeps one rule set for every machine. The resin part draws on the Chemistry rung 25 pattern (safety data sheets, protective equipment).

## Ready to merge
Yes, as a Draft. The Safety Gate is held for Jordan in the batch file; gates are ratified with the ladder, so this does not block merging a draft.
