# Review: Book Reviewing 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #423, branch `parallel-10/book-reviewing`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (134 pass, 0 fail), `npm run check` (346 ladders, all pass) and `node site/build.mjs` (346 ladders, 2638 rung pages) pass after the fixes. `api/_ladders.js` is unchanged. The branch changes only `ladders/book-reviewing/`, `docs/dossiers/book-reviewing.md` and this review.
2. **Format.** 4 named rungs, 15 can-dos (3, 4, 4, 4), head, hands and heart on every rung. IDs use the rung order (`book-reviewing-3-hands-2`). Every can-do starts with "Can", is yes/no observable and has a mentor check. The four required headings are present on every rung. `icon: reading` shares the parent's icon.
3. **Sources.** Opened at review: Spaghetti Book Club (a long-running site of book reviews written and illustrated by children, with memberships for schools, afterschool programs, libraries and homeschool groups: confirmed); ReadWriteThink, "Two Thumbs Up! Get Students Writing and Publishing Book Reviews" (a lesson for early grades: students study reviews by other children, write one and publish it: confirmed, but see fixes); ReadWriteThink, "So What Do You Think? Writing a Review" (a high school lesson on the review genre that ends by comparing students' reviews with published ones: confirmed, but see fixes); Purdue OWL, Book Reviews (summary, critical evaluation, the reviewer's view: confirmed). Already live in the Reading and Research and Citation ladders and not reopened: Newbery Medal (ALA), Libby, Open Library, Reading merit badge (Scouting America) (unverified at this review; left to the nightly link check).
4. **Originality.** Can-dos are First Rungs' own wording. Five of them repeat Reading 40 can-dos nearly word for word on purpose, so the counts_toward claim can be checked line by line; that is First Rungs' own text. Nothing is copied or closely reworded from the ReadWriteThink lessons or Purdue OWL. The merit badge title appears only as a cited Scouting America program.
5. **Voice.** "The learner" throughout; no "kid"/"kids", ages, percentages, points, hype, exclamation marks, Patrol Family words or dates.
6. **Safety.** No new Safety Gate. Rung 4 publishing points to the Digital Content Creation rung 20 gate, already held for a ruling in the batch file; the text now matches those rules in full (see fixes).
7. **Automation check.** AI can now write a plausible review of any book. Every rung ties the review to the learner's own reading and a mentor asks about the book; rung 4 has the learner judge their own review against published ones. Sound.

## Points checked hardest
- **Counts toward Reading 40 (kept, two fixes).** Each of the six Reading 40 can-dos was checked against the mapping in the dossier. A character's key choice (`-3-head-1`), a long book of three hundred pages or more (`-3-hands-1`), a one-page review backed by an example (`-2-hands-1`) and a recommendation the friend finishes (`-3-heart-1`) match fully. Nonfiction read for the learner's own question (`-3-hands-2`) asked the learner to review how well the book answered it but not to say what they learned; it now does. `reading-40-heart-2` asks the learner to describe fairly the views of a book they disagree with; the draft's `-2-heart-1` asked only what others like about a book the learner disliked, which is about taste, not views. It now covers both. Field rungs are cumulative (the RC Cars, Fly Fishing and Book Discussion reviews read "fully meets" this way), and nothing here teaches Reading 30 (reading aloud with expression, a contents page or index, stopping a book that is not right). Following the RC Cars fix, rung 3 now lists Reading 30 as a prerequisite; rungs 1 and 2 stay open to any learner. Reading 40 is a high landing for a skill ladder, but it is honest: the ladder's top rungs ask for exactly what Reading 40 asks, and rung 4 goes beyond it toward Reading 50.
- **Writing only under feeds (agreed).** Writing 30 asks for an opinion piece, which a review is, but also a report from sources, a story with dialogue, a letter to a real person and a revision after feedback. This ladder teaches none of the last four, so a counts_toward claim on Writing would be false. Listing it under feeds is right, as in the Fan Fiction review, and is one more case for the pending partial-claim ruling.
- **Rung 4 publishing safety (fixed).** The draft's text named the main Digital Content Creation rung 20 rules but left out that a parent sets privacy, comment and message controls, what counts as personal details, off-site chats, and never meeting anyone from online in person, and it let comments be "moderated" rather than off or going to an adult. It now matches the rung 20 rules (spending controls and other minors on camera do not arise in a written review). Spaghetti Book Club, a ways-to-learn link here, shows each reviewer's first name, last initial and age; families using it should know that.

## Findings, ranked
1. Reading 40 claim not cumulative: Reading 30 is not taught. Fixed (Reading 30 prerequisite on rung 3; scope, summary and dossier say why).
2. `-2-heart-1` did not meet `reading-40-heart-2` (disagreeing with a book's view). Fixed.
3. Rung 4 safety text short of the Digital Content Creation rung 20 rules it cites. Fixed.
4. The two ReadWriteThink lessons sat on the wrong rungs: the high school lesson was the main resource for rung 1, and the early-grades lesson was on rung 4. Fixed: "Two Thumbs Up" now on rungs 1 and 2, "So What Do You Think?" on rung 4, whose head can-do (compare with published reviews) is that lesson's last step; source notes updated.
5. `-3-hands-2` did not ask what the learner learned (`reading-40-head-2`). Fixed.
6. `-4-heart-1` ("honest and kind together") was hard to observe. Fixed: an honest review of a mixed book without mocking the author, with disclosure of a free copy or knowing the author in the review; mentor check reads such a review.
7. `-1-heart-1` mentor check said "book talk", which rung 4 uses for a formal talk. Fixed.

## Fixes made
- `ladders/book-reviewing/rungs/tell-about-a-book.md`: "Two Thumbs Up" replaces "So What Do You Think?"; `-1-heart-1` mentor check reworded.
- `ladders/book-reviewing/rungs/reviews-with-reasons.md`: `-2-heart-1` covers a book's view as well as its appeal; "Two Thumbs Up" replaces "So What Do You Think?".
- `ladders/book-reviewing/rungs/reading-like-a-critic.md`: Reading 30 prerequisite and a summary sentence; `-3-hands-2` and its mentor check ask what was learned.
- `ladders/book-reviewing/rungs/publishing-reviews.md`: safety entry and body match Digital Content Creation rung 20; `-4-heart-1` and its check made observable; "So What Do You Think?" replaces "Two Thumbs Up".
- `ladders/book-reviewing/ladder.yaml`: scope notes the Reading 30 prerequisite; source notes match the lessons' rungs.
- `docs/dossiers/book-reviewing.md` and `CHANGELOG.md`: the above recorded.

## Follow-ups
- Back-links to `book-reviewing` on the Reading and Writing ladders, and an ICON-MAP row `book-reviewing,reading`, in the consolidation pass (shared files, not touched here).
- Rung 4 publishing goes with the Digital Content Creation publishing ruling already held in the batch file; no new question.

## Ready to merge
Yes, as a Draft, once checks pass on the pull request.
