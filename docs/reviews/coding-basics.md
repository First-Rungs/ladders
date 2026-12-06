# Review: Coding Basics 1.0.0 (skill ladder)

Reviewed by the Independent Review (a separate agent that did not write the draft). Pull request #120, branch `parallel-08/coding-basics`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (111 pass, 0 fail), `node tools/check.mjs` (64 ladders, all checks passed) and `node site/build.mjs` (64 ladders, 651 rung pages) pass before and after the fixes.
2. **Format.** Four named rungs, 19 can-dos (4, 4, 5, 6). Head, hands and heart on every rung. IDs follow `coding-basics-<order>-<facet>-<n>`, numbered in file order. Every can-do starts with "Can", is observable and has a mentor check that matches the "How a mentor checks it" list. No ages, points, percentages, "kid"/"kids", hype or Patrol Family words. "The learner" in every summary. No dates outside the changelog version line.
3. **Sources and links.** Five load-bearing URLs opened (see below). Every URL in the draft is already used on another live ladder; none is new.
4. **Originality.** Rung text is First Rungs' own. Rungs 3 and 4 reuse Software Development rungs 20 and 30 almost word for word, which is First Rungs' own text and is disclosed in the dossier as deliberate, so that the top rung fully meets the field rung. The merit badge is cited as a source and a credential, never used as ours.
5. **Safety.** No physical risk. Online sharing is left to parents and caregivers at every rung, and private details are kept out of shared projects. No can-do needs a qualified adult. No Safety Gate.
6. **Automation check.** Rung 4 head-2 asks the learner to read and explain AI-suggested code line by line before using it. That is judging the work, not only typing it. Good.

## Points checked hardest
- **counts_toward software-development 30: holds after one fix.** Rungs 1 to 3 track field rungs 0 to 20, and rung 4 carries every field rung 30 can-do. The one gap: field rung 30 asks for version control, while the draft asked only for "version history", which any editor's undo history could satisfy. Now "version control, such as Git", with a commit-history mentor check. With that, the top rung fully meets field rung 30.
- **Calibration of the bottom.** Exact Steps is a small, fair first step (unplugged directions, block puzzles, steady debugging habits). Field rung 0's password and logging-out can-do is not repeated; that is acceptable for a taster, and every rung's Safety section covers online accounts.
- **Programming merit badge as the youth bar.** Opened: three languages or environments, programs that take input, decide and give output, debugged, demonstrated and explained; Safety and Intellectual Property are requirement headings. Supports the dossier's use. Mapped "about" rung 4 as a proposal.

## URLs
- Verified (opened): scouting.org Programming merit badge; code.org CS Discoveries; scratch.mit.edu; docs.python.org Python Tutorial (control flow, lists, functions, errors); Colorado 4-H Computer Science project (Scratch levels, then Python).
- Unverified (not opened this review, all already live on Software Development or other ladders): CSTA standards PDF, CS Unplugged, ScratchJr, Hello Ruby, Hour of Code, MakeCode, Raspberry Pi projects, Khan Academy, Common Sense Education, Automate the Boring Stuff, Exercism, firstrungs.org Software Development page.

## Findings, ranked
1. **Top rung did not fully meet field rung 30 (fixed).** "Version history" became "version control, such as Git"; mentor check, Evidence and Summary follow.
2. **Top rung had no next step (fixed).** `next` now points to Software Development rung 40.
3. **Code.org source note overstated (fixed).** The CS Discoveries page describes building websites, apps, animations and games; it does not describe testing. The note now says only that.
4. **Scratch credited to MIT Media Lab (fixed).** Now "Scratch (Scratch Foundation)", as on Software Development.
5. **Near-duplicate of field rungs 20 and 30 (not changed).** Deliberate and disclosed. An expert reviewer may want rung 3 and rung 4 to differ more from the field pages in a minor version.

## Fixes made
- `ladders/coding-basics/rungs/first-text-program.md`: hands-3 text and mentor check (version control), Summary, What it looks like, Evidence; `next` to Software Development 40.
- `ladders/coding-basics/rungs/blocks-that-respond.md`: Scratch title.
- `ladders/coding-basics/ladder.yaml`: scope says version control; Code.org source note.
- `docs/dossiers/coding-basics.md`: version control wording.

## Safety Gate for Jordan
None.

## Ready to merge
Yes, as a Draft. Follow-up for shared files: Software Development should list Coding Basics as a skill that counts toward its rung 30 (back-link), and the icon map should note that Coding Basics shares the Software Development icon.
