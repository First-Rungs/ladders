# Review: Spelling and Spelling Bees 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #434, branch `parallel-10/spelling`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (138 pass, 0 fail), `npm run check` (349 ladders, all pass) and `node site/build.mjs` (349 ladders, 2651 rung pages) pass after the fixes. `api/_ladders.js` is unchanged. The branch changes only `ladders/spelling/`, `docs/dossiers/spelling.md` and this review.
2. **Format.** 5 named rungs, 20 can-dos (4 on each rung), head, hands and heart on every rung. IDs use the rung order (`spelling-4-hands-1`). Every can-do starts with "Can", is yes/no observable and has a mentor check. The four required headings are present on every rung. `icon: writing` shares the parent's icon. Every rung has 3 or more kinds of ways to learn.
3. **Sources.** Opened at review (six pages): Scripps, Spelling Bee 101 (what a speller may ask, the start-over rule, the levels of bees and which list serves which level: confirmed, see fixes); spellingbee.com (classroom, school, regional qualifier, regional and national levels; current study lists: confirmed); Words of the Champions printable PDF (loads; an older edition, words drawn from Merriam-Webster Unabridged: see fixes); Reading Rockets, Invented Spelling and Spelling Development (stages from sound to pattern to correct spelling: confirmed); Reading Rockets, How Spelling Supports Reading (patterns, meaning and word origin shape English spelling: confirmed); Reading Rockets, Reading 101 spelling module (developmental stages and invented spelling: confirmed). Already live in other ladders and not reopened: Merriam-Webster (Journalism), Online Etymology Dictionary (Latin and Greek Word Roots), Anki (English Conversation, Mandarin Chinese) (unverified at this review; left to the nightly link check).
4. **Originality.** Can-dos are First Rungs' own wording. Rung 1 repeats the Writing 10 can-dos nearly word for word on purpose, so the counts_toward claim can be checked line by line; that is First Rungs' own text. Nothing is copied or closely reworded from Scripps or Reading Rockets. Scripps names (School Spelling Bee Study List, Words of the Champions) appear only as cited Scripps resources.
5. **Voice.** "The learner" throughout; no "kid"/"kids", ages, percentages, points, hype, exclamation marks, Patrol Family words or dates.
6. **Safety.** None needed, and none claimed. Bees run under schools and sponsors. No Safety Gate.
7. **Automation check.** Sound. Spell-checkers fix most typing now; rung 3 asks the learner to judge their suggestions and catch the homophones they miss, and rungs 4 and 5 rest on spelling aloud without help, which no tool does for the learner.

## Points checked hardest
- **counts_toward Writing 10: correct, all five can-dos met.** `writing-10-head-1` (starting sound and letter) = `spelling-1-head-1`; `writing-10-hands-1` (own name and known words without copying) and the sound-spelling half of `writing-10-hands-2` sit in `spelling-1-hands-1`; the sentence with spaces (`writing-10-hands-2`) and the list or note someone can use (`writing-10-hands-3`) sit in `spelling-1-hands-2`; `writing-10-heart-1` = `spelling-1-heart-1`. Writing 20 asks for a short story, how-to steps and sentence punctuation, which this ladder does not teach, so not claiming it is right.
- **Reading under feeds only: right.** Reading 10 asks for retelling a story and listening through a chapter book; spelling does not teach those. Listing Reading under `feeds` and claiming nothing there is the honest choice.
- **Spelling bee rules: now match Scripps.** Spelling Bee 101 lets a speller ask for the definition, pronunciations, part of speech, language of origin and a sentence; a speller may start over but may not change the letters or their order from the first attempt; saying the word before and after is encouraged, not required. Rung 4 head-1 said only "the rules on restarting a word"; it now states the rule. Rung 4 hands-2 asks the learner to say the word before and after as good practice; that is fair for a can-do and is not presented as a Scripps rule.
- **Which list at which level: now match Scripps.** The School Spelling Bee Study List serves classroom and school bees; Words of the Champions serves regional qualifier (county or district) and regional bees. Rung 4 now names the school list; rung 5's "harder lists" fit Words of the Champions.
- **Examples and language-of-origin patterns: accurate.** Silent e (hop, hope), vowel teams (rain, boat), digraphs (sh, ch, th), doubling (running; hoping and hopping); irregular said, because, friend; homophones their, there, they're; sign, signal, signature; Greek ph and ch (as /k/), French -eau and -ette, German sch, Italian -etti (spaghetti, confetti); rhododendron from Greek rhodon and dendron. All are standard and correct.
- **Calibration across the five rungs: real steps.** Sound → pattern → meaning and origin → classroom and school bee → district, county or regional bee with origin reasoning. A regional-level bee at the top of a short skill ladder is a fair, reachable bar for a strong school speller and sits well below a national finalist.

## Findings, ranked
1. **Start-over rule vague (fixed).** Rung 4 head-1 now says a speller who starts over may not change the letters already said, as Spelling Bee 101 states.
2. **Words of the Champions link is an older edition (fixed).** The PDF loads but is a past year's edition; the title now says "older printable edition". Current lists come from Scripps directly, as spellingbee.com says.
3. **"Official school-level word list" unnamed (fixed).** Rung 4 hands-1 now names the Scripps School Spelling Bee Study List as an example.
4. **Rung 5 bee level (fixed).** "Regional or district" becomes "district, county or regional", matching Scripps' regional qualifier and regional levels.
5. **Rung 4 Not yet unclear (fixed).** "Spells without asking for help with hard words" now says what is missing: asking for the definition or origin, and changing letters after starting over.
6. **Bundled can-dos (minor, not changed).** Rung 1 hands-1 and hands-2 each join two Writing 10 can-dos so the claim fits four can-dos; both halves are observable and a mentor can check them in one sitting.

## Fixes made
- `ladders/spelling/rungs/spelling-bees.md`: head-1 start-over rule; hands-1 names the School Spelling Bee Study List; Not yet reworded; Words of the Champions title labelled as an older edition.
- `ladders/spelling/rungs/language-of-origin.md`: hands-2 bee levels; Words of the Champions title labelled as an older edition.
- `docs/dossiers/spelling.md`: "Checked at review" section with what each source confirmed.
- `ladders/spelling/CHANGELOG.md`: review fixes noted under 1.0.0.

## Follow-ups
- Writing and Reading do not yet link back to Spelling (`feeds` or `related_ladders` back-links). For the Coordinator's consolidation pass; not changed here.
- When Scripps publishes a stable printable link for the current Words of the Champions, swap it in (patch version).

## Ready to merge
Yes, as a Draft. No Safety Gate and no ruling needed.
