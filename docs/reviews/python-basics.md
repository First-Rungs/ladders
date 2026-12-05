# Review: Python Basics 1.0.0 (skill ladder)

Reviewed by the Independent Review (a separate agent that did not write the draft). Pull request #319, branch `parallel-08/python-basics`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `node tools/check.mjs` (244 ladders, all pass), `node site/build.mjs` (244 ladders, 1973 rung pages) pass before and after the fixes.
2. **Format.** 4 named rungs, 18 can-dos (4, 4, 4, 6). Head, hands and heart on every rung. IDs use the rung order (`python-basics-4-hands-2`). Every can-do starts with "Can", is observable and has a matching line under "How a mentor checks it". No ages, points, percentages, "kid/kids", hype or Patrol Family words. No dates outside the changelog version line.
3. **Sources and links.** Opened: PCEP certification page (Python Institute; entry level, no prerequisites, no stated minimum age), PCEP exam syllabus (five sections: fundamentals, control flow, data collections, functions and exceptions, files and modules), Thonny (Python IDE for beginners), CS50's Introduction to Programming with Python (functions, conditionals, loops, exceptions, debugging, files). Unverified: Raspberry Pi Foundation Python pathway (page needs JavaScript; did not render). Rung 1 keeps three distinct kinds without it, so it stays. The Python Tutorial, Automate the Boring Stuff, Exercism, Pro Git, Khan Academy, Invent Your Own Computer Games and the CSTA standards were not opened in this review (the CSTA PDF is already cited on four live ladders).
4. **Originality.** Can-dos and summaries are First Rungs' own wording. The rung order follows the Python Tutorial and PCEP syllabus topics without copying either. The top rung reused the field rungs' own (First Rungs) text almost word for word; see below.
5. **Safety.** Rung 4 flags the AI-tool and code-sharing can-do under the approved online-activity pattern (each site's sign-up rules, a parent chooses the tools, nothing private in prompts, code or repositories). No physical risk. No new Safety Gate.
6. **Automation check.** AI writes small Python programs routinely. Rung 4 asks the learner to explain every borrowed or AI-suggested line, check its license and check results by hand. Sound.

## Points checked hardest
- **Calibration to Computer Science 30 and Software Development 30: met.** Rung 4 (with rung 3 below it) covers every can-do of both: list, loop and function to replace copy-and-paste (head-1); a text-language program with input, decisions, output, lists and functions (hands-1); reading an error to the line and cause (hands-2, and rung 3 hands-2); processing a small data set and checking by hand (hands-3); version control with clear messages and rollback (hands-4); explaining AI or website code line by line, and checking and following its license (heart-1). The draft's heart-1 said "check its license" but not "follow what it asks" (SD 30); now added. `counts_toward` stays at 30 for both.
- **Overlap with Coding Basics: was too close; now has a clear boundary.** Coding Basics' top rung (First Text Program) also counts toward SD 30, and four of the draft's six rung 4 can-dos were the same sentences as Coding Basics rung 4. Rung 4 is now written in Python's own terms: functions across a program, dictionaries, imported modules, text and CSV files, errors that run through several functions and wrong answers with no error. The boundary is now stated in scope and in the dossier: Coding Basics goes from exact steps and blocks to a first text program in any language; Python Basics starts in text at rung 1 and goes deeper in one language. Overlap at SD 30 remains by design.
- **Rung 3 and rung 4 repeated one can-do word for word** ("Can read an error message and find the line and the cause"). Rung 3 now names and locates common Python errors; rung 4 traces crashes through several functions and finds wrong answers with no error.

## Findings, ranked
1. **Top rung near-duplicate of Coding Basics' top rung (fixed).**
2. **Same can-do at rung 3 and rung 4 (fixed).**
3. **License can-do short of SD 30's "follow what it asks" (fixed).**
4. **Raspberry Pi pathway link unverified (open, not blocking).** The link check should confirm it; if it fails, rung 1 still has three kinds.
5. **No own icon (minor).** Shares the Software Development icon, as the changelog says; an ICON-MAP row may be wanted.

## Fixes made
- `ladders/python-basics/rungs/small-real-programs.md`: rewrote head-1, hands-1, hands-2, hands-3, hands-4 and heart-1 in Python terms; updated two mentor checks in front matter and body.
- `ladders/python-basics/rungs/lists-and-functions.md`: hands-2 and its mentor check made distinct from rung 4.
- `ladders/python-basics/ladder.yaml`: scope names the boundary with Coding Basics.
- `docs/dossiers/python-basics.md`: boundary paragraph extended.
- `ladders/python-basics/CHANGELOG.md`: notes the review changes under 1.0.0.

## Safety Gate for Jordan
None. Online tools follow the approved Esports and Game Development pattern.

## Ready to merge
Yes, as a Draft. Follow-ups for shared files: Computer Science and Software Development should list python-basics in `related_ladders` (Block Coding already feeds it); Coding Basics could point to Python Basics as the deeper one-language ladder.
