# Review: Game Modding 1.0.0 (skill ladder)

Reviewed by the Independent Review (a separate agent that did not write the draft). Pull request #337, branch `parallel-08/game-modding`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `node tools/check.mjs` (266 ladders, all pass), `node site/build.mjs` (266 ladders, 2119 rung pages) pass before and after fixes.
2. **Format.** 4 named rungs (Level Editor, Safe Mods, First Mod, Scripted Game Mode), 17 can-dos (4, 4, 4, 5). Head, hands and heart on every rung. IDs use the rung order (`game-modding-2-hands-1`). Every can-do starts with "Can" and is observable; mentor-check lists match the front matter. No ages, points, percentages, "kid", hype, exclamation marks or Patrol Family words. Summaries use "the learner". Only the changelog carries a date.
3. **Brand names.** Luanti and Minecraft appear only in sources and ways to learn, labelled as examples. Rung text says "a game", "a racing game's track editor" and "an open source block game". The Minecraft source says "an example, not an endorsement". The subject is modding in general.
4. **Sources and links.** Opened: Luanti Modding Book (introduction only: a Lua modding course, chapter by chapter through the API), Minecraft getting-started page, Luanti creator docs, Luanti Lua API reference, Piskel. Unverified: Game Design merit badge, Scratch, Khan Academy (two pages), Pro Git, Be Internet Awesome (all already live on other ladders). The modding book's chapter list (folders, nodes, items, testing) was not opened beyond the introduction.
5. **Originality.** Can-dos are First Rungs' own wording. Rung 4 head-1, hands-2 and hands-3 reuse Game Development rung 25's own text on purpose, to show the match. The merit badge is cited, never used as ours.
6. **Automation check.** AI can write mod scripts; the top rung asks for difficulty design, triage of player bug reports, accessibility choices and crediting, which need judgment.

## Points checked hardest
- **Calibration against Game Development 25: met.** Rung 4 covers every can-do of rung 25: rising difficulty (head-1), several levels with score, sound and a start and end (hands-1), fixing reported bugs with a list (hands-2) and accessibility (hands-3, a heart can-do on the field rung). A full game mode built in a game's modding interface is a digital game with levels. The one gap was "start and end screen"; hands-1 now says "a start and end screen or message". counts_toward stays at 25.
- **Downloads and malware.** Rung 2 flags installing (hands-1) and refusing security-weakening mods (heart-1): parent approves every source and new download, official hubs or reviewed community sites only, never links from videos or chats, never with security software off, saves backed up first. Sound.
- **Sharing and communities.** Rung 4 heart-1 is flagged and follows the approved Game Development and Esports online pattern word for word: platform sign-up rules, parent-managed account under the minimum age, parent sets privacy, contact and spending controls, no personal details, comments read with a parent. Rungs 1 and 3 mention sharing and now point to the same pattern.
- **Publisher policies and end-user agreements.** Rung 3 heart-1 asks the learner to read and follow a game's modding policy; scope excludes cheats that harm other players and anything that gets around copy protection or paid content.

## Findings, ranked
1. **Minecraft source overstated (fixed).** The getting-started page covers installing add-ons and setting up an editor, not scripting or download safety. The source note and both ways-to-learn titles now say what it holds, as one example.
2. **Luanti creator docs on the wrong rung (fixed).** The page covers creating mods and texture packs, not installing mods; moved from Safe Mods to First Mod. Safe Mods keeps 3 kinds (website, course, program).
3. **Sharing gaps at rungs 1 and 3 (fixed).** Rung 1 said the online pattern was "in the rungs below" (it is on later rungs) and named no tester rule; rung 3 shows a learner checking whether to share a texture pack with no sharing line. Both Safety sections now state the pattern.
4. **Rung 2 heart-1 not cleanly observable (fixed).** "never turn off security software" became "refuse any mod that asks them to turn off security software or run an unknown program", matching its mentor check.
5. **Top rung "start and end" (fixed).** See calibration.
6. **Minor, not changed.** `feeds: pixel-art` is a sibling skill not yet merged; pixel art arguably builds into modding (textures) rather than the other way. `builds_on: python-basics` is loose, since Luanti uses Lua; it fits as general text-coding groundwork.

## Fixes made
- `ladders/game-modding/rungs/level-editor.md`: Safety section (testers, sharing pattern, corrected rung reference).
- `ladders/game-modding/rungs/safe-mods.md`: heart-1 wording; Minecraft title; Luanti docs removed.
- `ladders/game-modding/rungs/first-mod.md`: Minecraft title; Luanti creator docs added; sharing line in Safety.
- `ladders/game-modding/rungs/scripted-game-mode.md`: hands-1 "start and end screen or message".
- `ladders/game-modding/ladder.yaml`: Minecraft source note.
- `docs/dossiers/game-modding.md`: pages opened in review.

## Safety Gate for Jordan
None. Sharing follows the approved Game Development and Esports online pattern. Downloads are a household risk handled by parent approval of each source and mod, with no physical hazard, money or contact with strangers involved.

## Ready to merge
Yes, as a Draft. Follow-up: when Pixel Art and Sandbox World Building land, check their related_ladders link back.
