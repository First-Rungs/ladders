# Review: Crosswords and Word Games 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #445, branch `parallel-10/word-games`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (0 failures), `npm run check` (360 ladders, all checks passed) and `node site/build.mjs` (360 ladders, 2740 rung pages) all pass. `api/_ladders.js` is unchanged.
2. **Format.** Four named rungs (Word Play, Word Puzzles, Crossword Solving, Making and Competing), four can-dos each, with head, hands and heart on every rung. IDs use the rung order (`word-games-3-hands-2`). Every can-do starts with "Can", is yes/no observable and has a mentor check. No ages, percentages, points, "kid(s)", Patrol Family idiom or hype words. Required headings present. Version 1.0.0, status draft, credit "First Rungs". `icon: reading` shares the Reading icon.
3. **Rung logic.** Sound, rhyme and letter games, then word ladders, anagrams, easy crosswords and a scored tile game, then newspaper crosswords, clue types and tile-game strategy, then construction, test-solving and competing or running an event. Each is a real step up, and the top is a fair finished-skill bar for a taster in the Explore zone.
4. **Sources opened (6 pages).** Planet Word: a language museum in Washington, D.C., with a word-puzzle gallery; the title is accurate. Wikipedia, Crossword: confirms 180-degree rotational symmetry, every letter checked and no two-letter words for American-style grids, and the clue types named on rung 3 (straight definitions, fill-in-the-blank, "Abbr." clues, question-mark wordplay, themes). Adafruit Learning System, "How to Construct Crosswords & Word Searches": real, but it builds puzzles with online and desktop puzzle builders rather than by hand (see finding 3). NASPA Youth (NASPAWiki, branded NASPA Games): youth clubs, tournaments, a school championship and youth awards, for one tile word game. American Crossword Puzzle Tournament: the oldest and largest crossword competition, scored on accuracy and speed, with solving by mail and online; its home page names no youth division. Reading Rockets, Six Games for Reading: loads, title matches. **Unverified:** Reading Rockets Rhyming Games and the phonological and phonemic awareness page (both confirmed by the drafter's searches only), Merriam-Webster (already live on Journalism).
5. **Word examples.** COLD to WARM works one letter at a time (COLD, CORD, CARD, WARD, WARM). "Qi" and "za" are accepted two-letter words in the main North American tile-game word list, and playing "za" on a triple-letter square is a standard strategy example (reviewer knowledge). The grid rules and clue types match the Wikipedia article.
6. **Brands.** No game brand is a subject: the ladder says "tile word game" and "crossword-style tile game" throughout. The brand appears only in the NASPA URL, which is the organisation's own page. Resource titles name organisations (NASPA Games, Adafruit, Reading Rockets), which is fine.
7. **Originality.** Can-dos and bodies are First Rungs' own words; nothing is copied or closely reworded.
8. **Automation check.** Sound. Generators and solvers can fill grids and answer clues; rung 3 asks for solving without help and saying when help was used, rung 4 asks for the learner's own clues and fixes after a test-solve, and Not yet names using a generator's output unchanged.
9. **Safety.** None needed, and none claimed. Clubs and tournaments run under their organisers' supervision. No Safety Gate.

## Points checked hardest
- **counts_toward left empty, Reading under feeds: right.** Reading 0 asks for picture-book can-dos (pointing to pictures, holding a book, sitting through a read-aloud) that this ladder does not teach; rung 1 meets only its rhyme can-do. Reading 10 asks for retelling a story, sitting through a chapter read aloud and asking about new words in a story; rung 1 meets only its letter-sound and blending can-dos. Reading 20 and 30 ask for reading and finishing books, which no rung here asks for. No Reading rung is fully met, so counts_toward stays empty, as the schema allows for skill ladders. If the pending partial-claim ruling allows partial claims, Reading 10 is the natural target.
- **Rung 4 `next` points to Reading 30.** A reasonable onward pointer for a learner who has not yet reached it; not changed.

## Findings, ranked
1. **Grid rules stated as universal (fixed).** Rung 4 head-1 said "the usual rules" with "symmetry" and "every letter in two words"; those are American-style rules, and British grids are freer. Now says "American-style" and states the symmetry and checking rules in plain words.
2. **NASPA Youth title blurred what the program is (fixed).** "Word game clubs and tournaments" now reads "youth clubs, tournaments and a school championship (NASPA Games)", matching the page without naming the game.
3. **Adafruit guide title (fixed).** It teaches building puzzles with online puzzle builders, not by hand; the title now says so, which fits rung 4's rule that the learner's own clues and fixes go on top of any builder.
4. **Tournament source note (fixed).** `ladder.yaml` now notes that the tournament's home page names no youth division and that it offers solving by mail or online.
5. **Dossier sources (fixed).** The pages opened in review and the word-example check are recorded.

## Fixes made
- `ladders/word-games/rungs/making-and-competing.md`: head-1 wording; Adafruit and NASPA titles; "What it looks like" wording.
- `ladders/word-games/rungs/crossword-solving.md`: NASPA title.
- `ladders/word-games/ladder.yaml`: NASPA source title; tournament source note.
- `docs/dossiers/word-games.md`: sources opened in review and word examples checked.

## Follow-ups
- `feeds` back-links from Reading and Spelling to `word-games`, if wanted.
- ICON-MAP row `word-games,reading`.
- Add to the pending partial-claim ruling: the batch file asked for counts toward Reading, which this ladder meets only in part (Reading 10 would be the target if partial claims are allowed).

## Ready to merge
Yes, as a Draft. No Safety Gate.
