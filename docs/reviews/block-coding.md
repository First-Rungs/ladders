# Review: Block Coding 1.0.0 (skill ladder)

Reviewed by the Independent Review (a separate agent that did not write the draft). Pull request #310, branch `parallel-08/block-coding`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `node tools/check.mjs` (235 ladders, all pass), `node site/build.mjs` (235 ladders, 1887 rung pages) pass before and after fixes.
2. **Format.** 4 named rungs, 18 can-dos (4, 4, 4, 5), head, hands and heart on every rung. IDs use the rung order (`block-coding-2-hands-1`), numbered in file order per facet. Every can-do starts with "Can", is observable and has a matching line under "How a mentor checks it". No ages, points, percentages, "kid/kids", hype or Patrol Family words. "The learner" in every summary. Version line is the only date.
3. **Sources and links.** Opened: Scratch For Parents (privacy, community guidelines, reporting: confirmed; it does not cover remixing), Snap! about page (UC Berkeley block language for building your own blocks: confirmed; inputs not stated), micro:bit projects (MakeCode, Python and Scratch projects for the board: confirmed), Scratch Ideas (page exists; content loads by script, so its tutorials were not seen). Unverified: snap.berkeley.edu home and firstrungs.org/ladders/computer-science/. The other URLs are reused from live ladders and were not reopened.
4. **Originality.** Rung text is First Rungs' own wording. Rungs 2 and 4 reuse the Computer Science rung 10 and 15 can-dos word for word; that is First Rungs' own text and is deliberate for calibration, not copying from a source. No merit badge is cited or used.
5. **Automation check.** A learning step, not paid work; every can-do is about planning, testing and improving the learner's own program. No change needed.

## Points checked hardest
- **counts_toward computer-science 15: correct.** Rung 2 holds every can-do of Computer Science 10; rung 4 holds every can-do of Computer Science 15 (hands-2 adds the example of custom blocks or separate scripts) plus safe sharing. Computer Science 20 (bits, binary, packets) is not covered, so 15 is the right ceiling.
- **Boundary with Coding Basics.** Coding Basics rung 2 (Blocks That Respond) overlaps rungs 2 and 4 here (events, loops, if, variables, remix credit), and its Plan, Test and Share rung shares the tester and private-details heart can-dos. The two part ways after that: Coding Basics moves to a first text program and counts toward Software Development 30; Block Coding stays in blocks, adds a small board (rung 3) and custom blocks, and counts toward Computer Science 15. The scope said only "text languages belong to Coding Basics", which hid the shared block rung; it now states the overlap and the split.
- **Safety.** Online sharing (rung 2 heart-1, rung 4 heart-2) is flagged and follows the approved online-activity pattern (Esports and Game Development): accounts within each site's sign-up rules, a parent or caregiver sets privacy, contact and comment controls, no personal details, worrying comments reported. Rung 3 boards run on USB or the board's own low-voltage pack; the Safety section covers it and no can-do needs a qualified adult. No new Safety Gate.

## Findings, ranked
1. **Scope hid the overlap with Coding Basics (fixed).** Scope now names the shared block rung and the split.
2. **Source notes claimed more than the pages show (fixed).** Scratch For Parents does not cover remixing; Snap! about does not mention block inputs. Both used_for notes now match what the pages say.
3. **Rung 1 heart-1 mentor check counted tries (fixed).** "Count how many tries" invited a number; it now asks whether the learner changes a block and tries again before asking for help.
4. **Verbatim reuse of Computer Science 10 and 15 (minor, not changed).** Acceptable for calibration; an expert may give rungs 2 and 4 more block-specific wording in a minor version.
5. **python-basics in feeds (note).** No ladder folder yet; it is in the catalog and wave plan. Checks pass.

## Fixes made
- `ladders/block-coding/ladder.yaml`: scope states the Coding Basics boundary; used_for notes for Scratch For Parents and Snap! match the pages.
- `ladders/block-coding/rungs/picture-blocks.md`: heart-1 mentor check reworded in the front matter and the body list.

## Safety Gate for Jordan
None. Online sharing follows the approved Esports and Game Development pattern.

## Ready to merge
Yes, as a Draft. Follow-ups for shared files: add `block-coding` to `related_ladders.builds_on` of Computer Science (and, if wanted, a related link from Coding Basics); `brand/ICON-MAP.csv` row for block-coding sharing the Software Development icon; python-basics must land for the feeds link to resolve.
