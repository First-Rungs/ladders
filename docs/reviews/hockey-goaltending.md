# Review: Hockey Goaltending 1.0.0 (skill ladder)

Written by the Independent Review (did not write the draft), on branch `skills-wave/hockey-goaltending` (PR #725), 6 Dec 2026.

**Verdict: PASS WITH FIXES** (merges as Draft; the goaltending shots Safety Gate stays held for Jordan in ops/FOR-JORDAN.md and ops/skills-wave/batch-05.md)

## Checks
1. **Build.** `node tools/check.mjs` passes after the fixes (510 ladders); the green CI `checks` run covers `npm test` and the site build (the local test run was stopped for memory).
2. **Format.** Four named rungs with 5, 5, 5 and 5 can-dos; head, hands and heart on every rung; every can-do starts with "Can" and is observable; IDs use the rung order. Required headings and 4 kinds of ways to learn on every rung. No ages, numeric targets, "kid(s)", Patrol Family idiom or hype words.
3. **counts_toward Ice Hockey 30.** Real field rung. Its hands-3 goaltender route ("play a full game with the coach's checklist of positioning and rebound control") is met in full by rung 4 hands-1. Puck-skills strand only, stated in scope, same precedent as Hockey Stickhandling and Shooting. No prerequisite needed.
4. **Icon.** Shares `ice-hockey` (icons/ice-hockey.svg exists).
5. **Links.** All cited URLs return 200 with curl except the CDC HEADS UP page (403 to curl, bot block; already cited on live ladders).
6. **Sources.** Opened: USA Hockey "Why every 8U player should try goalie" (QuickChange gear worn over normal equipment, trying the position without commitment) and Minnesota Hockey goalie equipment (HECC-approved mask and helmet, throat protector, neck guard, goalie cup). Confirmed as used.
7. **Originality.** Seven-word shingle comparison against both opened sources: only the cited article title matches. Can-dos are First Rungs' own words.
8. **Safety tiers.** Five gate entries and three notes, each with a tier. Gates are on the can-dos that face shots or leave the crease; notes cover gear fitting, concussion and mask care.

## Findings and fixes
1. **Rung 1 gear contradicted QuickChange (fixed).** The rung 1 note required a goaltender helmet and mask every time shots are taken, and the gate required "full goaltending gear", while the can-do and USA Hockey's QuickChange model put quick-change pads over skater gear with the player's own helmet and cage. Rung 1 note, gate and the ladder scope now allow the program's quick-change gear over full skater gear with a HECC-certified helmet and full cage; the gate still bars shots at a goaltender in skater gear alone. The can-do 1-hands-1 no longer says full goaltending gear goes "over the skater gear". The FOR-JORDAN and batch-05 gate summaries were updated to match.
2. Coaches to confirm rung order (rebounds before post play in some programs): left as a batch follow-up.
