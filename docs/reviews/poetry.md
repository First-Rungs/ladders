# Review: Poetry 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #184, branch `parallel-10/poetry`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 failures), `npm run check` (119 ladders, all pass) and `node site/build.mjs` (119 ladders, 1028 rung pages) all pass. `api/_ladders.js` is unchanged.
2. **Format.** Four named rungs, 17 can-dos (4, 4, 4, 5), head, hands and heart on every rung. IDs use the rung order (`poetry-3-hands-2`). Every can-do starts with "Can", is yes/no observable and has a mentor check. No ages, percentages, points, "kid(s)", Patrol Family idiom or hype words. Required headings present. Each rung has 3 or more kinds of ways to learn. Credit is "First Rungs".
3. **Rung logic.** Play with Sound and Picture → The Shapes of Poems → Craft and Revision → A Small Collection. Each is a real step: noticing and a first poem, then forms and line breaks, then devices, revision and recitation, then a fixed form, an ordered collection and sharing beyond family. The top is a solid youth finisher well below college-level poetry, which the scope rightly leaves to Creative Writing.
4. **Calibration.** `counts_toward: creative-writing 20` is conservative and right. Creative Writing 10 and 20 ask for a few lines of a list poem and poems in two simple forms; rungs 1 and 2 meet those. Rungs 3 and 4 also meet the poetry can-dos of Creative Writing 30 and 40 (feedback, entering a piece, revising through drafts, image, line breaks and sound), but those field rungs also ask for stories, so the claim stays at 20, and rung 4's `next` points to 40. Overlap with Read Aloud's "Reading for an Audience" (reciting a poem so its meaning comes through) is real but fair: this ladder asks for memorisation and pairs it with writing.
5. **Sources (4 pages opened).** Academy of American Poets glossary: confirmed; it defines imagery, metaphor, alliteration and assonance (no separate line-break entry; "line" and "enjambment" cover it). poets.org/poetic-forms: resolves, but currently opens the same glossary (it lists haiku, limerick, cinquain, acrostic, free verse, sonnet and villanelle); kept, with a note. Poetry Out Loud: confirmed as a National Endowment for the Arts program with state and jurisdictional arts agencies, administered by Mid Atlantic Arts, for high school students. Scholastic Art & Writing Awards: confirmed as run by the Alliance for Young Artists & Writers; the poetry category and grade range were not shown on the home page (unverified here). Poetry Foundation, Storyline Online, Merriam-Webster, Audacity and the University of Minnesota 4-H Creative Writing page are already live in other ladders (not reopened, unverified in this review).
6. **Originality.** Can-dos, summaries and bodies are First Rungs' own words; nothing is copied or closely reworded from the glossary or Poetry Out Loud. No merit badge title is used.
7. **Automation check.** Sound. Rung 4 asks the learner to judge a generated poem against their own; noticing from life, revision choices, recitation and sharing stay human.
8. **Safety.** None needed; no Safety Gate.
9. **Icon.** Checked against brand/ICONS.md on a 64 px and 24 px contact sheet beside Creative Writing, Writing, Storytelling and Reading. Style, palette and canvas were right, but the green was two separate curls (one ran past the bottom padding) that read as stray marks, a "(" and a "9", at 24 px, so the icon looked like an align-left text control. Redrawn (see fixes).

## Findings, ranked
1. **Icon did not read at 24 px and had two green ideas (fixed).** Now two stanzas of uneven verse lines in ink with one upright green feather inside the padding. It stays distinct from Creative Writing (inkpot with an angled quill, no lines) and Writing (pencil with a green wave).
2. **Rung 1 prerequisite was Creative Writing 10 (fixed).** Rung 1 itself sits at about that level, and it is the entry rung of a taster; it now has no prerequisite, like Storytelling and Songwriting.
3. **AI comparison can-do assumed the answer (fixed).** It asked the learner to name what the generated poem "lacks"; it now asks them to judge which is stronger and name the specific differences, with a mentor check pointing to particular lines.
4. **Poetry Out Loud publisher incomplete (fixed).** Now matches the program's own description and the Read Aloud ladder.
5. **"Stress" alone was vague for a young reader (fixed).** Now "stressed syllables".
6. **poets.org/poetic-forms opens the glossary page (noted, not changed).** The link works and shows the forms named; the source note says so.
7. **Spelling (minor, not changed).** "memorise", "centre", "favourite"; the repo mixes spellings and has no house rule.

## Fixes made
- `icons/poetry.svg`: redrawn, one green idea, reads at 24 px.
- `ladders/poetry/ladder.yaml`: Poetry Out Loud publisher; note on the poetic forms source.
- `ladders/poetry/rungs/play-with-words.md`: prerequisites now empty.
- `ladders/poetry/rungs/craft-and-revision.md`: "stressed syllables".
- `ladders/poetry/rungs/a-small-collection.md`: AI comparison can-do and its mentor check.
- `docs/dossiers/poetry.md`: Poetry Out Loud description, icon description, web use.

## Follow-ups
- `ladders/reading/ladder.yaml`: add `poetry` under `related_ladders` (consolidation pass). Creative Writing already lists `poetry` under `feeds`.
- `brand/ICON-MAP.csv`: add `poetry,poetry`.

## Ready to merge
Yes, as a Draft.
