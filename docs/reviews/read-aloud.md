# Review: Reading Aloud 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #135, branch `parallel-10/read-aloud`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 failures), `npm run check` (77 ladders, all pass) and `node site/build.mjs` (77 ladders, 747 rung pages) pass before and after the fixes. `api/_ladders.js` is unchanged.
2. **Format.** Four named rungs, 20 can-dos (4 to 5 per rung). Head, hands and heart on every rung. IDs use the rung order (`read-aloud-3-hands-1`). Every can-do starts with "Can", is yes/no observable and has a mentor check. No ages, percentages, points, "kid(s)", Patrol Family idiom or hype. Required headings present. `icon: reading` shares the parent's icon, which fits a natural first step of Reading.
3. **Rung logic.** Reading Together (accurate, followable reading to one listener) → Reading with Expression (phrasing, punctuation, voices, practice) → Reading to Younger Children (book choice, open questions, adapting) → Reading for an Audience (preparing, public reading, poem, recording). Each is a real step, and the order matches how fluency is usually built: accuracy, then phrasing and expression, then reading for others.
4. **Calibration.** Rung 1 sits on Reading 20 (`reading-20-hands-1`, a simple book read aloud alone), its stated prerequisite. Rung 4 fully meets `reading-30-hands-2` (a page read aloud smoothly and with expression) and `public-speaking-20-hands-2` (clear, followable pace, looking up). It does not test the rest of Reading 30 (three kinds of books, using an index); the dossier says so openly. Counting toward 30 and 20 is right for a taster in the Explore zone; the top rung (a public reading to strangers and a clean recording) is not inflated beyond the youth programs it draws on.
5. **Sources opened (5 pages).** Reading Rockets dialogic reading article: confirmed (questions, building on the child's answers, the child talking about the book). Poetry Out Loud home page: confirmed as a national recitation program for high school students, but run by the National Endowment for the Arts with state and jurisdictional arts agencies and administered by Mid Atlantic Arts; the Poetry Foundation is not named (fixed). Poetry Out Loud judging page: points to criteria documents, does not list them. Poetry Out Loud tips on reciting: confirmed that it warns against melodrama and acting out every line and favours clarity, which supports `read-aloud-4-hands-2` (source URL now points to this page). Storyline Online: confirmed, actors reading children's books, a SAG-AFTRA Foundation program.
6. **Unverified (not opened by this review; already live in other ladders):** Reading Rockets fluency and early literacy pages, CSLP, LibriVox, Audacity, Poetry Foundation, Scouting America Reading merit badge.
7. **Originality.** Can-dos, summaries and bodies are First Rungs' own wording. Dialogic reading's PEER and CROWD terms are not borrowed; the rung describes the practice in plain words.
8. **Merit badge.** The Reading merit badge is cited only as a related program in `sources`; its title is not used as a First Rungs rung or ladder name.
9. **Safety.** Rung 3 carries a supervision note (reading to children outside the family only where the responsible adult is present and in charge). That is ordinary care, not a Safety Gate, which matches the Reading ladder's own safety line. No gate is needed.
10. **Automation check.** Sound. Synthetic voices read text well, so `read-aloud-4-hands-3` asks the learner to judge their own recording against one and say what a human reader adds. Reading with young children, asking questions and adapting stay human.

## Findings, ranked
1. **Poetry Out Loud publisher misstated (fixed).** The draft credited the National Endowment for the Arts and Poetry Foundation; the program's own site names the NEA with state and jurisdictional arts agencies, administered by Mid Atlantic Arts. Source title and URL now point to the tips on reciting page that supports the claim; dossier corrected.
2. **Ambiguous wording at rung 1 (fixed).** `read-aloud-1-hands-1` said "word by word correctly", which reads as if word-by-word reading were the goal, while rung 2 asks for reading "in phrases rather than word by word". Now "reading every word correctly".
3. **Unsupported link title (fixed).** Rung 3 described CSLP as "volunteer readers at public libraries"; CSLP supplies summer reading programs to libraries. Title now matches the Reading ladder's.
4. **Partial fit to Reading 30 (open, not blocking).** The ladder meets the read-aloud can-do of Reading 30 but not its range and index can-dos. This is stated in the dossier and is the nearest honest placement.
5. **Spelling (minor, not changed).** "favourite", "practise", "full stops" alongside the Reading ladder's "favorite" and "practiced". No house rule yet; leave for Brand.

## Fixes made
- `ladders/read-aloud/ladder.yaml`: Poetry Out Loud source title, publisher and URL corrected.
- `ladders/read-aloud/rungs/reading-together.md`: `read-aloud-1-hands-1` wording clarified (ID unchanged).
- `ladders/read-aloud/rungs/reading-to-younger-children.md`: CSLP link title corrected.
- `docs/dossiers/read-aloud.md`: Poetry Out Loud description and sources-opened list corrected.

## Follow-ups
- Reading and Public Speaking ladders: add `read-aloud` to `related_ladders.feeds` in the consolidation pass (shared files; not touched here).

## Ready to merge
Yes, as a Draft. No Safety Gate or ruling is needed.
