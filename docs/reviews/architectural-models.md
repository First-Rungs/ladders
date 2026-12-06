# Review: Architectural Models 1.0.0 (skill ladder)

Reviewed by the Independent Review (a separate agent that did not write the draft). Pull request #405, branch `parallel-08/architectural-models`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (130 pass, 0 fail), `node tools/check.mjs` (327 ladders, all checks passed) and `node site/build.mjs` (327 ladders, 2507 rung pages) pass after the fixes.
2. **Format.** Four named rungs (Card Rooms, Cutting and Joining, Study Models, Design Model for Someone), 17 can-dos (4, 4, 4, 5). Head, hands and heart on every rung. IDs use the rung order (`architectural-models-2-hands-1`), numbered in file order per facet. Every can-do starts with "Can" and is yes/no observable; mentor-check lists match the can-dos. No ages, points, percentages, "kid/kids", hype or Patrol Family words. "PBS Kids" appears only as a programme name.
3. **Sources.** Opened: Discover Design (exists; an online platform where students, teachers and mentors work on design challenges; the page does not mention physical models, so its source note was narrowed); Academy of Art University, Making Models at Home (hobby knife, cutting mat, metal ruler, board materials, basswood in repeated passes, foam-safe glue, fume protection when cutting foam: confirmed; added as a source and a rung 2 way to learn); University of Melbourne MSD hot-wire foam cutter safety page (induction first, work under exhaust, never touch the wire unless off: confirmed; added as a source). Unverified (not opened; each already used on the live Architecture, Industrial Design, CAD and Drafting or Technical Sketching ladders): Architecture merit badge, ACE Mentor Program, SketchUp for schools, Iggy Peck (Abrams), PBS Design Squad, WisTech Open Blueprint Reading, The Architecture of Happiness (Penguin Random House).
4. **Originality.** Can-dos and summaries are First Rungs' own wording. The merit badge is cited as a source only. Rung 4 reuses four can-do texts from Architecture rung 20 word for word; that is First Rungs' own text and makes the calibration explicit.
5. **Automation check.** Software renders buildings quickly; the ladder keeps physical study models as a thinking tool and ties the top rung to a real user's comments. Nothing to reframe.

## Points checked hardest
- **Calibration: counts toward Architecture 20, kept.** Rung 4 holds every can-do of Architecture 20 (client, site and budget; plan, elevation and simple model; present and change after comments; jobs and training) and adds a presentation model with its site and photographs. Rungs 1 to 3 sit below it in sensible steps: card room to scale, clean knife work at a stated scale, then study and massing models with a light study.
- **Overlap with Model Building.** Small. Model Building is kit models, glues, paint, airbrush and scratch-building; this ladder is scale, massing and design through models. Scope sends hobby kits there. Both share the hobby knife habits.
- **Hobby knife Safety Gate: not needed as a new gate.** The draft's knife entry copies the Model Building rung 1 pattern (adult present for the first sessions, mat, metal ruler, away from body and fingers, fresh blade, capped), which is already held for Jordan in batch 07, and matches the safety entries (not gates) on Architecture 20 and Industrial and Product Design 20. Whatever Jordan rules for Model Building rung 1 applies here unchanged.
- **Machines.** Laser cutters and 3D printers now defer to the Digital Fabrication rung 30 gate and the 3D Printing Run the Printer gate, word for word in substance, so the ladders cannot disagree.

## Findings, ranked
1. **Hot-wire foam cutters missing at rung 3 (fixed).** Foam massing models are often cut with a hot wire (burns, fumes). Added a safety entry on `architectural-models-3-hands-1`: a trained adult signs the learner off first, under extraction, wire never touched unless off; following Architecture rung 40.
2. **Hot glue had no safety entry (fixed).** Rung 2 body mentioned hot glue but no can-do was flagged; added an entry on `architectural-models-2-hands-2` (low-temperature gun shown by an adult, heat-safe surface, stand, ventilation for solvent and foam glues).
3. **Laser cutter and 3D printer wording looser than the live gates (fixed).** "A trained adult signs the learner off" now follows Digital Fabrication rung 30: induction, a supervisor who watched several runs and is present every time while a minor, never left running, never PVC or vinyl.
4. **Razor saw had no handling rule (fixed).** Work clamped or in a mitre box, hands behind the blade, adult present until signed off (Model Building rung 4).
5. **Rung 4 simple model unflagged (fixed).** `architectural-models-4-hands-1` now carries the knife and hot glue entry, as Architecture 20 does.
6. **Safety sections were prose (fixed).** Now one line per flagged can-do, as on Model Building and Architecture.
7. **Thin sourcing (fixed in part).** Every source was reused or a First Rungs ladder; two opened model-making sources added. Discover Design publisher corrected to Chicago Architecture Center, as on Architecture.
8. **The Architecture of Happiness at rung 3 (minor, not changed).** An adult essay on how buildings feel; acceptable as reading, an expert may swap in a model-making book.
9. **`builds_on: floor-plan-drawing`** names a batch-08 ladder not yet in `ladders/`; fine once it lands.

## Fixes made
- `ladders/architectural-models/ladder.yaml`: Discover Design publisher and note; two new sources (Academy of Art, University of Melbourne); safety source notes.
- `ladders/architectural-models/rungs/cutting-and-joining.md`: hot glue safety entry; Safety section per can-do; Academy of Art article added to ways to learn.
- `ladders/architectural-models/rungs/study-models.md`: hot-wire foam cutter safety entry and Safety section, lamp note.
- `ladders/architectural-models/rungs/design-model-for-someone.md`: safety entries for hands-1 and hands-2 (razor saw, Digital Fabrication rung 30 rule); Safety section per can-do.
- `docs/dossiers/architectural-models.md`: safety paragraph and sources opened.

## Safety Gate for Jordan
None. The hobby knife entry follows the Model Building rung 1 pattern already held for Jordan (batch 07); hot-wire cutters, laser cutters and 3D printers defer to the Architecture rung 40 entry and the Digital Fabrication rung 30 and 3D Printing gates.

## Ready to merge
Yes, as a Draft. Follow-ups for the consolidation pass: add an `architectural-models` back-link on Architecture (counts toward rung 20); ICON-MAP row `architectural-models,architecture`; optionally list it in Model Building's `feeds` or related ladders.
