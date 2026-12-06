# Review: Letter Writing and Pen Pals 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #453, branch `parallel-10/letter-writing`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (0 failures), `npm run check` (366 ladders, all checks passed) and `node site/build.mjs` (366 ladders, 2773 rung pages) pass before and after the fixes. `api/_ladders.js` is unchanged.
2. **Format.** Four named rungs (Notes and Cards, Friendly Letters, Pen Pals, Letters That Matter), four can-dos each, with head, hands and heart on every rung. IDs use the rung order (`letter-writing-3-hands-1`). Every can-do starts with "Can", is yes/no observable and has a mentor check. No ages, percentages, points, "kid(s)", Patrol Family idiom or hype words. Required headings present. Version 1.0.0, status draft, credit "First Rungs". `icon: writing` shares the Writing icon. Every rung has at least three kinds of ways to learn after the fixes.
3. **Rung logic.** A thank-you note and an addressed envelope, then planned friendly letters, how-to letters and replies, then a sustained pen pal exchange, then formal letters, emails and letters of feeling. Each is a real step up; the top is a fair finished-skill bar in the Explore zone.
4. **Sources opened (6 fetches, 5 pages).** Purdue OWL "The Basic Business Letter": parts of the letter, block formats, a clear purpose and a closing that restates it; supports rung 4. Letters of Note: `lettersofnote.com` redirects to the newsletter at `news.lettersofnote.com`, by Shaun Usher; free or paid access is not stated. USAGov: the page is titled "Find and contact elected officials" and covers federal, state and local officials (already live on Citizenship and Civics and Government). ReadWriteThink "E-pals Around the World": a grades 6 to 8 lesson; the teacher registers the class, finds a partner class and reviews messages before they go. Edutopia "A Pen Pal Project for Elementary School": a second-grade class writes to college students; the teacher reads every letter both ways, letters are mailed as a group between schools and the class lists private details to leave out. Both lessons support the rung 3 gate. **Unverified:** USPS addressing guide, Smithsonian National Postal Museum curriculum guides, USPS ZIP Code lookup, Purdue OWL email etiquette.
5. **Originality.** Can-dos and bodies are First Rungs' own words; nothing is copied or closely reworded. No merit badge title is used.
6. **Automation check.** Sound. AI can draft any letter; every can-do asks for letters to real people about the learner's own life or replies to letters received, read by a parent or mentor.

## Points checked hardest
- **counts_toward Writing 20: honest, all five can-dos met.** `writing-20-head-1` (first, next, last before writing) by rung 2 head-1; `writing-20-hands-1` (a short piece about a real or made-up event with beginning, middle and end) by rung 2 hands-1, a letter about a real event with all three; `writing-20-hands-2` (sentences that teach how to do something, in order) by rung 2 hands-2, checked the same way (follow the steps); `writing-20-hands-3` (capitals and end punctuation in their own writing) by rung 1 hands-1; `writing-20-heart-1` (adding a detail after a reader's question) by rung 2 heart-1. Writing 20 checks punctuation on uncorrected writing, so the rung 1 mentor check now says the note is read as written, with no corrections. Writing 30 is not met (no report from sources, no story with dialogue), so 20 is right and rung 4 `next` to Writing 30 is a fair onward pointer.
- **Pen pal Safety Gate: clear, now consistent with English Conversation.** The draft allowed phone numbers, social accounts and photos with a parent's agreement, did not rule out open pen pal sites and apps, said "adults checking" rather than a named adult in charge, and did not cover email. It now follows the English Conversation rung 4 conversation-partner gate (pending, in `ops/parallel-200/wave2-batch-10.md` under "Held for Jordan"): school, class or parent-approved program with a named adult in charge and conduct rules, never an open matching site or app, no personal details beyond what the school or program shares, email only through a school, program or parent-managed account, no private messages outside the program. People the family already knows are outside the address and reading rules, so rung 1 and 2 letters to relatives still work. One planned difference is kept and goes to the ruling: the learner never arranges a meeting, but a visit arranged by both schools or families with adults present is allowed, since class exchanges sometimes include visits.

## Findings, ranked
1. **Safety Gate looser than the English Conversation gate (fixed).** See above; the YAML `why` and the Safety section match word for word.
2. **Letters of Note link redirects (fixed).** Now `https://news.lettersofnote.com/`, described as a newsletter by Shaun Usher, with a note that a parent or mentor picks the letters, since some suit older readers. Removed from rung 2, which keeps three kinds without it.
3. **USAGov title (fixed).** "Find and contact elected officials (USAGov)".
4. **Off-topic resource on rung 4 (fixed).** The E-pals class exchange lesson did not teach formal letters; removed, and Purdue OWL email etiquette relabelled `article` to keep three kinds.
5. **Rung 1 mentor check (fixed).** Now matches the Writing 20 punctuation check.
6. **Letter to the editor (minor, not changed).** A published letter carries the writer's name; as on Writing 20, a parent agreeing on what is published is ordinary care, not a gate.
7. **Bundled can-do (minor, not changed).** Rung 4 heart-1 joins courteous disagreement with a polite follow-up; both are observable.

## Fixes made
- `ladders/letter-writing/rungs/pen-pals.md`: Safety Gate rewritten (YAML and Safety section).
- `ladders/letter-writing/rungs/notes-and-cards.md`: hands-1 mentor check.
- `ladders/letter-writing/rungs/friendly-letters.md`: Letters of Note removed.
- `ladders/letter-writing/rungs/letters-that-matter.md`: Letters of Note URL and title, USAGov title, E-pals removed, email etiquette kind.
- `ladders/letter-writing/ladder.yaml`: ReadWriteThink and Edutopia source notes.
- `ladders/letter-writing/CHANGELOG.md` and `docs/dossiers/letter-writing.md`: gate and sources opened in review.

## Held for Jordan
**Letter Writing and Pen Pals (#453): pen pals (rung 3).** May a learner write to pen pals outside the family, and may they ever meet? As written: people the family already knows, or pen pals only through a school or class exchange or a parent-approved program run by a school, library or established organisation with a named adult in charge, conduct rules and adults reading letters; never an open pen pal, chat or matching site or app; a parent or teacher reads letters both ways; school or program address only; no personal details beyond what the school or program shares; email only through a school, program or parent-managed account; no private messages; no meeting the learner arranges, only a visit arranged by both schools or families with adults present. Options: (a) approve as written (the English Conversation rung 4 pattern, plus supervised school or family visits); (b) as (a), but school or class exchanges only, with no outside programs; (c) as (a), but never meet in person, matching English Conversation exactly. Recommendation: (a); it is the English Conversation pattern and matches how the ReadWriteThink and Edutopia class exchanges run, and a visit both schools or families arrange is no riskier than any school trip. Rule it with the English Conversation gate.

## Follow-ups
- Add this gate to "Held for Jordan" in `ops/parallel-200/wave2-batch-10.md` (and later ops/FOR-JORDAN.md), next to the English Conversation gate.
- `feeds` back-link from Writing to `letter-writing`, if wanted.
- ICON-MAP row `letter-writing,writing`.

## Ready to merge
Yes, as a Draft. The pen pal Safety Gate is pending a ruling, which does not block merging a draft.
