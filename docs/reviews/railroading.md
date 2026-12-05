# Review: Railroading 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #265, branch `parallel-10/railroading`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `npm run check` (200 ladders, all pass) and `node site/build.mjs` (200 ladders, 1617 rung pages) pass before and after the fixes. `api/_ladders.js` is unchanged.
2. **Format.** Four named rungs (Trains and Track Safety, How Railroads Work, Railroads in History, A Railroading Project), each with a file and `order`. Four to five can-dos per rung after the fixes, with head, hands and heart on every rung. IDs follow `railroading-<order>-<facet>-<n>`. Every can-do starts with "Can", is observable and has a mentor check. No ages, percentages, points, "kid(s)", Patrol Family idiom or hype words. Required headings present; three or more kinds of ways to learn on every rung.
3. **Rung logic.** Naming trains and crossing safely, then how signals, crews, timetables and freight work, then railroad history from primary sources, then a substantial layout or history project with careers and a safety talk. Each is a real step.
4. **Calibration against neighbours.** `counts_toward` History 30. Before the fixes, History 30's causes can-do (history-30-head-2) was only partly met (rung 3 asked who gained and who paid, which is effects, not causes) and its source-list can-do asked for less than History 30 does; the dossier relied on a pending ruling. A skill counts toward a rung its top rung fully meets, so the review added rung 3 head-2 (more than one reason a line was built, and which mattered most) and sharpened rung 3 hands-1 (a question history can answer, several primary sources, a list someone else could follow). History 30 is now met whole (mapping in the dossier). The project at rung 4 does not test History 40's causation or steelman can-dos, so `next` to History 40 is right. Beside Local History (History 40, a full argued project plus public contribution) and Record Research (History 30), History 30 is fair.
5. **Sources.** Opened by the review (6 pages):
   - Railroading merit badge (Scouting America): live; covers operations, careers, passenger rail and timetables, crossing safety, signals, emergency stop methods, model railroading, museums and history. Cited as a program; the ladder's plain name "Railroading" is the everyday name of the field, not a borrowed title, and the catalog uses it.
   - Operation Lifesaver young people's page: live; rail safety for young people.
   - Operation Lifesaver, Are You a Risk Taker?: live; trains can come at any time on any track in either direction; what to do when a vehicle stalls on a crossing. Supports rung 1.
   - NMRA Beginners Guide Part 1: live; scales, power supplies, small first layouts, clubs.
   - Library of Congress, The Beginnings of American Railroads and Mapping: live, in the Railroad Maps, 1828 to 1900 collection. The collection landing page itself was not opened (unverified).
   - National Archives Railroad Map Index: live.
   - Not opened, already live in other ladders: Chronicling America, Crash Course Navigating Digital Information. Unverified by this review.
   The drafting dossier listed search results only, with no source opened; the review opened every new URL except the LOC collection landing page.
6. **Originality.** Can-dos and bodies are First Rungs' own wording. One phrase in rung 1 head-2 echoed a rail safety slogan ("any time is train time"); it is now plain description.
7. **Automation check.** Rung 4 head-1 asks the learner to describe automation in signalling and operations. Research, crossing judgment and teaching stay with the learner. No change needed.
8. **Safety.** No Safety Gate needed. Every safety entry names a can-do that exists on its own rung (checked): `railroading-1-hands-1` (crossing), `railroading-1-heart-1` (added: trespass on tracks, bridges, tunnels and yards), `railroading-4-hands-1` (model wiring and hand tools). Track advice checked against Operation Lifesaver: cross only at marked crossings; wait until lights stop and gates are fully up; never go around a lowered gate; expect a train on any track, from either direction, and a second train after the first; if a car stalls on a crossing, everyone out and away, then call the number on the blue emergency sign or emergency services. Model wiring now follows the Electronics and Basic Circuits pattern: low-voltage output of a commercial power pack only, never mains (Electronics 45 holds the mains voltage gate).
9. **Icon.** New `icons/railroading.svg`. The first version (a track running into the distance beside a signal) met the style (48 viewBox, ink `#14181F`, stroke 2.25, one Rung Green idea, `<title>Railroading</title>`) but at 24 px the converging rails and ties read as a ladder, too close to `icons/ladder.svg` and the brand's own picture. Redrawn as the front of a train on its rails beside a signal with a Rung Green light; same style rules, two shapes, distinct from History, Automotive Technology and every other icon on a contact sheet.

## Findings, ranked
1. **Counts-toward overclaim (fixed).** History 30 causes and source-list can-dos not fully met. Added `railroading-3-head-2`; rewrote `railroading-3-hands-1` and its mentor check; summary and Not yet updated.
2. **Icon confusable with the ladder icon (fixed).** Redrawn as above.
3. **Track safety incomplete (fixed).** Rung 1 hands-1 now names waiting for the gates to rise fully and never going around a lowered gate; heart-1 adds climbing on rail cars; new `railroading-1-head-3` covers a car stalled on a crossing and the blue emergency sign; Safety section rewritten; second safety entry on heart-1.
4. **Model wiring note too loose (fixed).** "Low-voltage power packs only" now says the learner wires only to the pack's low-voltage output, never opens it and never wires to a wall outlet, with tool care for knives and soldering irons.
5. **Slogan echo (fixed).** Rung 1 head-2 reworded.
6. **Off-topic ways to learn (fixed).** The railroad maps collection removed from rung 1 and the Operation Lifesaver risk article removed from rung 2; each still has three kinds.
7. **Wording (minor, fixed).** "level crossing" now "railroad crossing"; "round" now "around"; "railway property" now "railroad property" in rung 1. Other "railway" uses (heritage railway, railway staff) kept as natural terms.

## Fixes made
- `ladders/railroading/rungs/trains-and-track-safety.md`: head-2 reworded, new head-3, hands-1 and heart-1 and their mentor checks, second safety entry, ways to learn, summary, What it looks like, Not yet, Safety.
- `ladders/railroading/rungs/how-railroads-work.md`: ways to learn, Not yet wording.
- `ladders/railroading/rungs/railroads-in-history.md`: new head-2, hands-1 and its mentor check, summary, Not yet.
- `ladders/railroading/rungs/a-railroading-project.md`: safety entry and Safety section.
- `icons/railroading.svg`: redrawn.
- `docs/dossiers/railroading.md`: counts-toward mapping, safety notes, icon note, sources opened by the review.
- `ladders/railroading/CHANGELOG.md`: icon description and review fixes.

## Follow-ups
- Consolidation pass: add `railroading` to `related_ladders.feeds` on History; Local History may list it as related when next edited.
- ICON-MAP row `railroading,railroading`.

## Ready to merge
Yes, as a Draft. No Safety Gate or ruling.
