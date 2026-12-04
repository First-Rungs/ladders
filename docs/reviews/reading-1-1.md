# Review: Reading 1.1.0 (phonemic awareness and vocabulary)

Reviewed 4 Dec 2026 by the Independent Review thread (did not write the draft). Pull request #20, branch `ladder/reading-1-1`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (0 failures), `node tools/check.mjs` (all pass, 5 ladders) and `node site/build.mjs` (5 ladders, 46 rung pages) all pass.
2. **Nothing existing changed.** Diffed every Reading rung file against `origin/main`: no can-do `id`, `facet`, `text` or `mentor_check` line was removed or altered. Only four can-dos were added (`reading-00-head-2`, `reading-10-hands-2`, `reading-10-heart-2`, `reading-20-head-3`), and the prose sections on rungs 0, 10 and 20 were extended. Semver is right: new can-dos, no ID changes, so 1.1.0 is a minor version.
3. **Format.** All four start with "Can", are yes/no observable and have a mentor check that also appears under "How a mentor checks it". No ages, percentages, points or "children" in rung text. Counts per rung: 0 has 4, 10 has 5, 20 has 6 (the cap). Head, hands and heart are present on every rung.
4. **Sources.** Reading Rockets "Phonological and phonemic awareness" and "Vocabulary" pages both resolve with the cited titles. The phonological page defines phonological awareness as working with the spoken parts of words and phonemic awareness as working with individual sounds in spoken words, and lists rhyming games under phonological awareness. That supports the dossier's wording. It does not itself use the words "segmenting" and "blending". The dossier only claims "working with the spoken parts of words", so this is accurate. No wording is copied from either page.
5. **Fluency rule.** `reading-10-hands-2` is correctly left unmarked and done by ear, and rung 10 says so under the fluency rule.

## The four questions the Coordinator asked
1. **Context-clue vocabulary at 20 rather than 30–40: correct.** Using sentence-level context as a clue to a word's meaning is a first-grade language standard in common US early-literacy frameworks. That matches rung 20 ("Reads first books"). The worked example ("shivered" next to "the water was cold") is pitched right. Rungs 30 and 40 are also already full at six. A harder, later version (using context across a passage, roots and affixes, judging when context is not enough) could belong at 40–50 in a future version. That is an optional addition, not a fix. I could not open the Common Core site to check the standard's wording directly (the fetch was blocked), so this placement rests on the standard as commonly published and on the ladder's own rung logic.
2. **Rhyme at 0: belongs there.** Rhyme is the earliest, coarsest layer of phonological awareness and comes before letter-sound work (rung 10) and phoneme segmenting (rung 10). It is the only rung-0 can-do that asks for production, so it is the hardest item on rung 0. That fits, because rung 0 is the "met books and likes them" pre-reading rung, not literally nothing. Recognising a rhyme comes earlier than making one. If expert reviewers find 0 too demanding, the fix is to split recognition (0) from production (10), not to move it.
3. **Heart facet for the vocabulary can-do at 10: fits.** The can-do is word curiosity (reading scholars call it word consciousness): stopping a story to ask what a word means is a disposition, and using the word later is the observable proof of that interest. The mentor check starts from a word the kid asked about, so it tests the disposition, not just recall. It does give rung 10 two heart can-dos and one head, which is fine.
4. **No existing ID or wording changed.** Confirmed by the diff (check 2).

## Findings, ranked
1. **A not-yet sign was dropped (fixed).** Rung 10's "Not yet" lost "loses interest before a chapter ends", which is the not-yet sign for the existing `reading-10-heart-1`. Restored, with the new signs kept.
2. **Rhyme can-do bundles recognising and producing a rhyme (minor, not fixed).** It is one short spoken game with one mentor check, so it was not split. See question 2.
3. **Optional later addition:** a harder context-and-word-parts vocabulary can-do at 40–50, so vocabulary does not stop at rung 20.

## Fixes made
- `ladders/reading/rungs/010.md`: restored the dropped not-yet sign.

## Ready to merge
Yes, as a Draft. No rulings needed from Jordan.
