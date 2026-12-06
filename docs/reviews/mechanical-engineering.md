# Review: Mechanical Engineering 1.0.0 (new field ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #300, branch `parallel-07/mechanical-engineering`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and scope.** `npm test` (0 failures), `npm run check` (all pass, 225 ladders) and `node site/build.mjs` (225 ladders, 1816 rung pages) pass before and after the fixes. `api/_ladders.js` is unchanged. The diff against origin/main touches only `ladders/mechanical-engineering/`, `docs/dossiers/mechanical-engineering.md`, `icons/mechanical-engineering.svg` and this review.
2. **Format.** Fifteen rungs (0 to 100 by tens, plus 5, 15, 25 and 35), 73 can-dos. Every rung has 4 to 6 can-dos with head, hands and heart present; every can-do starts with "Can", is yes/no observable and has a mentor check. IDs follow `mechanical-engineering-<rung>-<facet>-<n>` with two-digit rungs. Version 1.0.0, status draft, credits "First Rungs". Required headings present. Each rung has three or more kinds of ways to learn. Own icon drawn (a gear).
3. **Sources.** The proxy refused curl for every outside host (403), so key pages were opened with the web fetch tool:
   - **NCEES FE exam (asked to confirm).** The FE exam page's discipline menu is shared with the PE and lists only "Mechanical: HVAC and Refrigeration", "Mechanical: Machine Design and Materials" and "Mechanical: Thermal and Fluids Systems", which are PE options. NCEES's own specification, "Fundamentals of Engineering (FE) MECHANICAL CBT Exam Specifications" (effective with the July 2020 exams), confirms the FE discipline is named **Mechanical** (one exam, fourteen knowledge areas from mathematics to mechanical design and analysis). The crosswalk name "Fundamentals of Engineering (FE) exam, Mechanical" is correct. The dossier now records this.
   - **ABET 2025-2026 criteria.** Seven student outcomes; the mechanical program criteria ask for multivariate calculus and differential equations, modeling, analysis, design and realization of physical systems, both thermal and mechanical systems, and depth in one. Matches rung 70 and the dossier.
   - **Georgia Tech M.S.M.E.** Major area, a minor and a mathematics area, with a thesis option of faculty-mentored research. Matches rungs 90 and 100.
   - **O*NET 17-2141.00.** Title and tasks (reading drawings, designing and evaluating systems, specifying components, investigating failures) match the dossier.
   - **Scouting America Engineering merit badge.** The page is an article on badge programs that names the requirement areas (engineering fields and principles, motion and properties, design, an engineering achievement, iterative testing). Matches the rung 30 placement.
   - **Formula SAE.** Student teams design, build and race small formula-style cars, judged in static and dynamic events. Matches 70 and 80.
   - **FIRST Tech Challenge.** Grades 7 to 12, teams design and build robots for a yearly game. Matches rung 40 (the page does not mention the engineering notebook; it is ordinary team practice and is not attributed to FIRST).
   - **MIT OCW 2.007.** Design and Manufacturing I, centered on a yearly robot design challenge. Matches 60 to 80.
   - **WPI Battery Safety.** Fire-safe bag, non-flammable surface, the maker's charger, never charge unattended or overnight, bulging packs set aside. Matches rungs 25 and 35.
   - **Colorado 4-H Woodworking.** Live; tool safety, measuring, joinery and finishing.
   - **RECF article.** Live, but its title is now "RECF Competition Programs" and it lists the foundation's renamed programs; the ways-to-learn title is corrected.
   - **Unverified** (not opened in review): 4-H STEM programs, TeachEngineering, PhET Balancing Act, Crash Course Kids, OpenStax Physics and University Physics Volume 1, MIT OCW 8.01SC and 18.03SC, Onshape Learning Center and Onshape education, Tinkercad, OSHA Outreach Training, SkillsUSA contest descriptions, FIRST Robotics Competition, Modern Robotics. Most are reused from live ladders (Robotics, Aerospace Engineering) and none carries a specific factual claim in rung text.
4. **Originality.** Can-dos are written fresh. ABET, O*NET and the merit badge are summarized by topic, not reworded. No rung title uses a badge title.
5. **Calibration.** The spine matches Aerospace Engineering rung for rung (fair test 5, first principles 10, documented original design 30, shop gate 35, team competition 40, design reviews 50, degree core 60, bachelor's and FE 70, subsystem lead 80, specialty 90, master's 100) and Robotics (gate 35, FTC 40, FRC 50, bachelor's 70). The 0 to 30 steps are small and concrete: name moving parts (0), fair test (5), six simple machines and force for distance (10), mechanisms and chain reactions (15), energy and a measured throwing machine with hand tools (20), gear ratios and repair (25), the design process with a notebook and CAD (30). Each planned skill ladder (Simple Machines 10, Brick Building 10 to 15, Chain-Reaction Machines 15, Catapults and Trebuchets 20, RC Cars 25, Engineering Design Process 30) has a rung it can fully meet. 100 is a strong master's graduate leading design with evidence, with the PE license beyond 100, which is right for a mostly unlicensed field.
6. **Safety.** Hazards are gated throughout: unplugged mechanical take-aparts only, no mains appliances (0); small loads never over anyone (10); choking parts away from younger children (15); soft projectiles only, a clear lane, never aimed at anyone, hand tools shown and watched by an adult (20); an adult charges lithium packs until 35 and RC vehicles stay off streets (25); the gate at 35; shop training for 3D printers and laser cutters (40); lathes and mills only after a shop's own training, never alone (60); approved test plans for powered and pressurized tests (70, 80).
7. **Voice.** No "kid" or "kids" outside the title of the Crash Course Kids channel (a proper name, allowed). No hype words, Patrol Family words, ages, percentages or dates in rung text.

## Rung 35 against the Robotics 35 pattern (asked)
It matches. The structure is the same: a finer rung between a merit-badge-level design rung (30) and team competition machines (40); a mentor or qualified adult watches each tool several times, with eye protection and clamped work, before the learner uses it without an adult in the room; lithium packs charged and stored several times under a parent or mentor with a fire-safe bag or box ready; and a heart can-do to disable a machine before reaching in and call a stop for others. The safety lines reuse Robotics' wording almost word for word, which keeps the gates rulable as a group. The differences are sound: soldering is left to Electronics and Robotics, a hot glue gun and rotary tool are added (an adult present until a mentor signs off, the same structure as Robotics' soldering line), a drill press is named, and table saws, band saws, lathes and mills are explicitly held for a shop's own training (rung 60). One inconsistency was found and fixed: the rung's "What it looks like" had the learner using a band saw, a machine its own safety entry holds for later.

## Findings, ranked
1. **Band saw at rung 35 contradicted its own gate (fixed).** "What it looks like" now has the learner unplug the drill press, not a band saw, before clearing a jammed offcut.
2. **FE discipline name (confirmed, dossier updated).** The FE page's menu shows only the PE's three "Mechanical:" options, which could mislead a later reader; NCEES's FE Mechanical specification confirms the single "Mechanical" discipline. The dossier now cites it.
3. **RECF article retitled (fixed).** The page is now "RECF Competition Programs" and names the foundation's renamed competitions. Rung 40's ways-to-learn title is corrected. Robot Building cites the same page under the old title (follow-up for that ladder's owner; not changed here). Rung 40's "a VEX competition" is still accurate as a plain example.
4. **Links unverified by curl (not blocking).** The proxy refused every outside host; a session that allows curl should confirm the unverified list above.
5. **Feeds back-links (not blocking).** Robotics, Aerospace Engineering, Automotive Technology, Industrial Design and 3D Fabrication do not yet list this ladder; that belongs to the consolidation pass.

## Fixes made
- `rungs/035.md`: band saw replaced with the drill press in "What it looks like".
- `rungs/040.md`: RECF ways-to-learn title corrected.
- `docs/dossiers/mechanical-engineering.md`: FE discipline name confirmed, with the NCEES specification cited.

## Safety Gate
Agree with the drafter: rung 35 on the Robotics 35 pattern, recommendation (a) approve as written, so it can be ruled with the Robotics and Aerospace Engineering 35 gates. The rung pages match the dossier's safety summary.

## Ready to merge
Yes, as a Draft, with the rung 35 gate pending as with earlier drafts.
