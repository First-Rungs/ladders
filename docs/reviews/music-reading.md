# Review: Music Reading 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #121, branch `parallel-06/music-reading`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (0 failures), `npm run check` (all ladders pass) and `node site/build.mjs` pass before and after the fixes. The branch changes only `ladders/music-reading/`, `docs/dossiers/music-reading.md`, `icons/music-reading.svg` and this review. `api/_ladders.js` unchanged.
2. **Format.** Four named rungs (Beat and Rhythm, Notes on the Staff, Keys, Time and Markings, Sight-Reading), 22 can-dos (5, 5, 5, 6), head, hands and heart on every rung. IDs use the rung order (`music-reading-3-hands-1`). Every can-do starts with "Can", is yes/no observable and has a mentor check. No ages, percentages, points, "kid" or Patrol Family words. Version 1.0.0, status draft, credit "First Rungs". Own icon to brand/ICONS.md (a page, a faint staff, one green note).
3. **Sources.** Curl to outside hosts is refused by the sandbox proxy, so every link was opened by fetch. Confirmed: scouting.org Music merit badge, the ABRSM theory qualification specification (the encoded PDF URL opens as given), abrsm.org/en-gb/music-theory, the RCM Celebrate Theory FAQs, open.umn.edu (Edinburgh open textbook), musictheory.net, teoria.com, nafme.org standards, the Coursera Edinburgh course, musescore.org, imslp.org. Unverified: musiclab.chromeexperiments.com (robots.txt unreachable to the fetcher; already linked from Music Performance and Technical Theater; kept). Added and opened: RCM's published Theory Learning Objectives, Preparatory to Level 4.
4. **Originality.** Can-dos, summaries and bodies are First Rungs' own wording. No ABRSM, RCM or Scouting America text is reproduced; the merit badge is cited as theirs and used as a way to learn, not as a title of this ladder.
5. **Safety.** None needed. Reading music carries no physical risk; no Safety Gate proposed.
6. **Automation check.** Sound. Scanning apps and engraving software are real; rung 4 asks the learner to check and correct a machine's reading (4-hands-3) and to read in real time, which stays human.

## Points checked hardest
- **counts_toward Music Performance 20 and Piano 20 was too high; changed to Music Performance 10 only (fixed).** The house rule, used by every live skill ladder (Skiing 40, Swimming 30, Smoothie Making 10, RC Airplane Flying 40, Oral History 30 after its review), is the highest field rung the finished ladder meets whole. Music Performance 20 asks for a made-up musical answer (20-hands-2), holding a part in a round (20-hands-3) and a practice plan (20-heart-1); this ladder teaches none of them, so the site's line "Finishing it counts toward Music Performance rung 20" would overstate it to parents. The top rung does meet every reading can-do of rungs 10, 20 and 30 (10-head-2, 20-head-1, 20-hands-1, 30-head-1); that match is kept as a statement in the scope, not a mapping. Rung 10 is met in substance by anyone who sight-reads an eight-bar melody on an instrument or voice with steady beat and dynamics; only 10-head-1 (naming the instrument's parts or how the voice makes sound) is not tested. A strand mapping would be a schema change across all skill ladders.
- **Piano removed from counts_toward (fixed).** Piano is a reference ladder that places the boards' practical exams on its rungs and maps no theory grades; its scope says theory and playing are placed separately. This ladder can be finished on the voice or any instrument, so finishing it says nothing about piano playing. Piano 20 stays as a `next` from the top rung, and Piano already lists `music-reading` under its `feeds`.
- **ABRSM placements checked against the specification (fixed).** Grade 1 (clefs, C, G, D, F majors, 2/4 to 4/4, whole to sixteenth notes, ties, single dots) fits rung 3: kept. Grade 2 adds A, B flat and E flat majors, three minor keys, 2/2, 3/2, 4/2, 3/8, triplets and two ledger lines; this ladder teaches no minor keys, triplets or half-note time, and rung 4 adds no theory, so Grade 2 at rung 4 was removed.
- **RCM theory placement, made by name only, now checked (fixed).** RCM's learning objectives put C major and A minor, one ledger line and basic dynamics at Preparatory; G and F major, two ledger lines, ties and tempo words at Level 1; D.C. al Fine and more minor keys at Level 2; D and B flat major, sixteenth notes and D.S. at Level 3. Preparatory and Level 1 match rung 3 (keys, time and markings), not the top rung; moved to rung 3 with a note that RCM's minor keys are not taught here. The RCM Online Theory Tool (rung 4 way to learn) covers Levels 5 to 8 and was removed.
- **Merit badge described accurately (fixed in the dossier).** Requirement 1 does ask for reading the signs and terms of a performed score, but the dossier said nothing else concerns notation; a later requirement asks for writing out the score of an original piece. Noted, with composition left to a future Music Composition ladder.

## Findings, ranked
1. **counts_toward overstated (fixed).** Music Performance 20 and Piano 20 replaced by Music Performance 10; scope, dossier, CHANGELOG and the top rung's `next` (now Music Performance 20 and Piano 20) updated.
2. **ABRSM Grade 2 at rung 4 overstated (fixed).** Removed; Grade 1 at rung 3 kept and its note now states the content checked.
3. **RCM levels placed by name at the wrong rung (fixed).** Moved to rung 3 after checking RCM's learning objectives; source added.
4. **RCM Online Theory Tool wrong level (fixed).** Removed from rung 4; three kinds of ways to learn remain (tool, website, program).
5. **Dossier misdescribed the merit badge and Grade 2 content (fixed).**
6. **Chrome Music Lab unverified (open).** Robots.txt unreachable to the fetcher; the link is long-standing and used on two live ladders.
7. **Bundled heart can-dos (minor, not changed).** 2-heart-1 and 4-heart-1 each join a habit (daily practice) with a behaviour; both halves are observable. An expert may split them in a minor version.
8. **Music Composition parent (open, follow-up).** The catalog lists it as a parent; add it to counts_toward or feeds when that field ladder is drafted.

## Fixes made
- `ladders/music-reading/ladder.yaml`: counts_toward, scope, credential_crosswalk, sources (RCM learning objectives added; merit badge, Music Performance and Piano notes corrected).
- `ladders/music-reading/rungs/keys-time-and-markings.md`: RCM Preparatory and Level 1 added beside ABRSM Grade 1; evidence names the exams.
- `ladders/music-reading/rungs/sight-reading.md`: credentials cleared, RCM Online Theory Tool removed, `next` set to Music Performance 20 and Piano 20, evidence reworded.
- `ladders/music-reading/CHANGELOG.md` and `docs/dossiers/music-reading.md`: brought in line.

## Ready to merge
Yes, as a Draft. No Safety Gate, no ruling. Follow-ups for the Coordinator: Music Performance's `feeds` does not yet list `music-reading`; add Music Composition as a parent when it lands; the batch 06 line's "counts toward: music-performance, piano" now reads Music Performance 10 only.
