# Review: Creative Writing 1.0.0 (field ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #168, branch `parallel-10/creative-writing`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 failures), `npm run check` (all checks pass), `node site/build.mjs` (all ladders built). `api/_ladders.js` unchanged.
2. **Format.** Field ladder with rungs 0, 5, 10, 15, 20, 25, 30, then every ten to 100; a file for each. Every rung has 4 to 5 can-dos with head, hands and heart present, IDs `creative-writing-<NN>-<facet>-<n>`, each starting "Can" with a mentor check. Required headings present. No ages, percentages, points, "kid(s)", Patrol Family idiom or hype words. Credit is First Rungs. Uses the existing `icons/creative-writing.svg`.
3. **Calibration against Writing (all rungs) and Reading 50.** The top half sits well: Creative Writing 50 (two-genre portfolio, juried submission) sits beside Writing 50 and Reading 50; 70 (publishing beyond school) matches Writing 70; 90 and 100 match Writing 90 and 100 within the creative genres. The bottom half ran about ten points ahead of Writing in the draft (see finding 1); fixed at rungs 10, 20 and 25.
4. **Sources.** Opened: YoungArts writing page (categories and eligibility; see finding 3), AWP hallmarks page (see finding 2), and Open Library for the replacement book. Reused links already checked at the Writing, Reading and Essay Writing reviews (SJSU and Wyoming outcomes, Iowa Writers' Workshop, Iowa Young Writers' Studio, Scholastic Awards, 4-H Minnesota, Reading Rockets, CDE anchor standards, Poetry Foundation, Pixar in a Box, Storyline Online, National Writing Project, Coursera, Sanderson lectures, Open Library books) were not reopened: unverified in this review.
5. **Originality.** Can-dos and bodies are First Rungs' own wording; nothing copied from the MFA outcomes or youth program pages.
6. **Automation check.** Sound. Rung 50 judges a machine-written piece; rung 80 directs tools without letting them write and discloses use. Voice, lived detail, revision judgment, critique and teaching stay human.
7. **Safety.** No Safety Gate needed. Rung 60 covers the privacy and dignity of real people written about; sharing happens through programs, contests and publications.

## Findings, ranked
1. **Rungs 10 to 25 sat about ten points above Writing (fixed).** Writing 10 is writing one's own sentences by sound; draft Creative Writing 10 asked for a full beginning-middle-end story, which is Writing 20. Draft Creative Writing 20 asked for a story with punctuated dialogue and a resolved ending, which is Writing 30's story can-do. Fixes: rung 10 now asks for a made-up story of a few sentences, spelled by sound; rung 15 now carries beginning, middle and end with the character's want (about Writing 20); rung 20 asks for some dialogue and an ending that solves the problem, without the punctuation demand; a new can-do `creative-writing-25-hands-3` puts dialogue punctuation at 25. Rung 30 (a complete story with a turning point, a writing group, a judged exhibit) remains about five points ahead of Writing 30 in the narrative strand only; acceptable for the deeper sibling, and named for expert review.
2. **AWP hallmarks page is a title list (fixed).** The page names "AWP Hallmarks of a Successful MFA Program in Creative Writing" but its text is for members only. The dossier's account of its content is unverified. Removed from ways to learn at rungs 70, 80, 90 and 100 (each still has three or more kinds); kept as a source with an honest note, and the credential note now says "full text for members". The SJSU and Wyoming outcomes carry the concrete bar for 100.
3. **YoungArts categories incomplete (fixed).** The writing discipline covers fiction, nonfiction, play or script, poetry and spoken word (grades 10 to 12, or the equivalent age range). Rung 60 credential and the source note corrected.
4. **Bird by Bird too low (fixed).** An adult memoir on writing, placed at Writing 80, was a ways-to-learn book at rungs 25, 30 and 40. Replaced there by Spilling Ink, a young writer's handbook (Anne Mazer and Ellen Potter, Roaring Brook Press); kept at rung 70.
5. **Small wording (fixed).** Rung 15 mentor check said "help you see" (now "help a reader see"); British spellings (favourite, organising, analyses, organiser) changed to match the Writing ladder.
6. **Rung 0 heart can-do (minor, not changed).** "Ask to hear a favorite story again and join in" is observable and fits the bottom of the scale; an expert may prefer a sharing can-do.

## Fixes made
- `ladders/creative-writing/rungs/010.md`, `015.md`, `020.md`, `025.md`: recalibrated as in finding 1 (one can-do added at 25).
- `ladders/creative-writing/rungs/025.md`, `030.md`, `040.md`: Spilling Ink replaces Bird by Bird.
- `ladders/creative-writing/rungs/070.md` to `100.md`: AWP link removed from ways to learn; spellings.
- `ladders/creative-writing/rungs/060.md` and `ladder.yaml`: YoungArts categories; AWP source and credential notes.
- `ladders/creative-writing/CHANGELOG.md` and `docs/dossiers/creative-writing.md`: review changes noted.

## Follow-ups
- Writing ladder: add nothing; it already lists `creative-writing` under `feeds`. Reading may list `creative-writing` under `feeds` in the consolidation pass.
- When Storytelling and Poetry are drafted, their `counts_toward` rungs should be set against the recalibrated rungs 10 to 30 here.

## Ready to merge
Yes, as a Draft. No Safety Gate and no ruling needed.
