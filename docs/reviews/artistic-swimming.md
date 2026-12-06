# Review: Artistic Swimming 1.0.0 (skill ladder)

Written by the Independent Review (did not write the draft), on branch `skills-wave/artistic-swimming` (PR #728), 6 Dec 2026.

**Verdict: PASS WITH FIXES** (merges as Draft; the deep-water gate repeats the ratified Swimming and Aquatics pattern; the new breath-holding gate stays held for Jordan in ops/FOR-JORDAN.md and ops/skills-wave/batch-05.md)

## Checks
1. **Build.** `node tools/check.mjs` passes after the fixes (510 ladders); the green CI `checks` run covers `npm test` and the site build.
2. **Format.** Four named rungs with 4, 5, 5 and 4 can-dos; head, hands and heart on every rung; every can-do starts with "Can" and is observable; IDs use the rung order; 3+ kinds of ways to learn per rung. No ages, depths in rung text, "kid(s)", Patrol Family idiom or hype words.
3. **counts_toward Aquatics 20 and prerequisite.** `entry_prerequisites` is Swimming: Deep-Water Swimmer (exists). That rung carries Aquatics 20's sizing up a swimming spot, the deep-water swim test and treading and floating rest; this ladder adds the program's swim test (1 hands-1), long eggbeater work (2 hands-1) and buddy checks (1 heart-1). Aquatics 20 is fully met together with the prerequisite, same as the Water Polo draft. Aquatics 30 (rescue, CPR) is correctly not claimed.
4. **Icon.** Shares `swimming` (exists).
5. **Links.** All cited URLs resolve: Canada Artistic Swimming's AquaGO! page returns 403 to a bare curl and 200 with a browser user agent (redirects to the AquaGO! page); the CDC HEADS UP page blocks curl and is already cited on live ladders.
6. **Sources.** Opened the USA Artistic Swimming "Starting a Club" guide (beginners benefit from a shallow end and hands-on in-water teaching; sculling, eggbeater, ballet leg and figures as early drills; a risk-management and concussion protocol) and the Red Cross, YMCA of the USA and USA Swimming joint statement (WebFetch and the PDF text). Confirmed as used, with the fix below.
7. **Originality.** Seven-word shingle comparison against the USAAS guide, the joint statement and Swim England's introduction: only organization names, titles and URLs match.
8. **Safety tiers.** Eight gate entries, each with a tier: four deep-water (the ratified water pattern word for word, with CDC HEADS UP added at rung 4) and four breath-holding.

## Breath-holding gate against the joint statement
The statement (November 2022) says hyperventilation before underwater swimming and extended breath-holding are dangerous and potentially deadly and can lead to unconsciousness; that instructors limit participants to a single inhalation when they ask them to hold their breath and submerge and set safety limits for underwater activities; and that lifeguards, instructors and coaches watch for and prevent these behaviours. It does not say a blackout comes "without warning", and it does not itself mention contests, counts or home practice.

**Fixed:** the gate text on all four rungs no longer attributes the whole rule list to the statement or claims "without warning". It now says what the statement says (both practices are dangerous; a single breath for each time under) and then gives the ladder's rules (no hyperventilating, one breath per skill, no contests or timed holds, up on the coach's count, every underwater skill watched by the coach or lifeguard, never alone or with only peers). The dossier, ops/FOR-JORDAN.md and batch-05 summaries now mark contests, counts and watching as First Rungs' own applications. The gate is stricter than the statement, never looser.

## Findings
1. Breath-holding gate over-attributed to the joint statement (fixed as above).
2. Rung 3 hands-2 (underwater partner pattern) is the riskiest can-do; option (b) for Jordan covers it. No change made.
