# Review: Game Design Basics 1.0.0 (skill ladder)

Reviewed by the Independent Review (a separate agent that did not write the draft). Pull request #173, branch `parallel-08/game-design-basics`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `node tools/check.mjs` (111 ladders, all pass), `node site/build.mjs` (111 ladders, 961 rung pages) all pass after fixes.
2. **Format.** 4 named rungs, 16 can-dos (4 each). Head, hands and heart on every rung. IDs use the rung order (`game-design-basics-2-hands-1`), numbered in file order per facet. Every can-do starts with "Can" and has a mentor check; each "How a mentor checks it" list matches its can-dos. No ages, points, percentages, "kid/kids", hype, exclamation marks or Patrol Family words. No dates outside the changelog version line.
3. **Sources and links.** Two opened: Scouting America Game Design merit badge page (supports every item cited: goals, rules, resources and theme; design terms; intellectual property; rule changes with predictions; design notebook with vision statement; three or more test rounds; blind test with written instructions) and Schell Games, The Art of Game Design (lenses as design questions confirmed; iteration supported only as "iterative prototyping", so the source note was narrowed). Unverified this review: Rules of Play (MIT Press), CS Unplugged, Games for Change Student Challenge, Scratch. All four are already used on live ladders (3 to 5 each). Every rung has 3 distinct kinds of ways to learn.
4. **Originality.** Can-dos are First Rungs wording. The merit badge is cited as a source and a credential, never used as if it were ours. The top rung repeats Game Development rung 20 can-dos word for word on purpose; that is First Rungs' own text.
5. **Automation check.** AI can suggest rules and themes; the ladder trains watching players, judging feedback and keeping a design coherent. Sound.

## Points checked hardest
- **counts_toward game-development 20: confirmed.** Rung 4 matches all four can-dos of field rung 20. Rungs 1 to 3 cover field rungs 5 and 15 (goals and rules comparison, rule change with prediction, design words, intellectual property, design notebook, persistence). Field rung 10's "make a first simple game" and "use only pictures and sounds you may use" are covered in substance by the notebook, intellectual property and prototype rungs. No change.
- **Online contact.** Rung 1 includes video games, which can bring chat with strangers. A note was added to the rung 1 Safety section; no can-do requires online play, so no `safety` entry is needed.
- **Blind tests with outside players.** Flagged in `safety` on rung 4 hands-2; wording now matches the field ladder ("never alone with adults the learner does not know").

## Findings, ranked
1. **Rung 2 hands-1 allowed "one or more rule changes"** while Not yet faults changing many rules at once and the field rung 5 tests one rule (fixed: "one rule changed").
2. **Rung 1 Safety did not mention online chat in video games** (fixed: note added).
3. **Rung 4 safety wording weaker than the field ladder's** (fixed: aligned).
4. **Rung 2 and rung 3 summaries were one sentence** against the 2 to 3 sentence rule (fixed: one sentence added to each).
5. **Schell source note overclaimed playtesting** (fixed: "iterative prototyping").

## Fixes made
- `ladders/game-design-basics/rungs/change-the-rules.md`: hands-1 wording; summary extended.
- `ladders/game-design-basics/rungs/design-notebook.md`: summary extended.
- `ladders/game-design-basics/rungs/play-like-a-designer.md`: online chat note in Safety.
- `ladders/game-design-basics/rungs/prototype-and-test.md`: safety `why` and Safety section aligned with Game Development rung 20.
- `ladders/game-design-basics/ladder.yaml`: Schell source `used_for` narrowed.

## Safety Gate for Jordan
None. The blind-test adult-present rule follows Game Development rung 20, already live.

## Ready to merge
Yes, as a Draft. Can-do IDs are unchanged. Follow-up for shared files: Game Development's `related_ladders` could list `game-design-basics` (back-link, not done here); `brand/ICON-MAP.csv` and `catalog/catalog.csv` already carry the ladder.
