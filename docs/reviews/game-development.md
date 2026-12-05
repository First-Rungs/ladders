# Review: Game Development 1.0.0 (field ladder)

Reviewed by the Independent Review (a separate agent that did not write the draft). Pull request #158, branch `parallel-08/game-development`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `node tools/check.mjs` (93 ladders, all pass), `node site/build.mjs` (93 ladders, 854 rung pages) all pass after fixes.
2. **Format.** Rungs 0, 5, 10, 15, 20, 25, 30, then every ten to 100; 14 rung files. Each rung has 3 to 5 can-dos with head, hands and heart; IDs follow `game-development-<2-digit rung>-<facet>-<n>`, numbered in file order per facet; mentor-check lists match the can-dos. Every can-do starts with "Can". No ages, points, percentages, "kid", hype or Patrol Family words. "The learner" in every summary. Only date is the changelog version line.
3. **Sources.** Opened: NYU Game Center MFA (two years, studio courses making original games, game studies and critique, thesis): supports rung 100 design side. USC M.S. CS (Game Development) (3D graphics and rendering, game engine development, two-part advanced game project): supports rung 100 engineering side; the `used_for` line and the dossier now say exactly that. O*NET 15-1255.01 (balancing, design reviews, folding in team feedback): supports rungs 60 to 90. Unity Certified Professional Programmer (two or more years of Unity and C# work): fits rung 70. Schell Games page for The Art of Game Design: confirmed. Games for Change Student Challenge: fetch blocked, **unverified**. Unverified (not opened by this review): Scouting America Game Design and Competitive Gaming merit badges (the drafter opened the first), Unity Certifications overview (drafter opened), MIT Press Rules of Play, Game Accessibility Guidelines, Godot and its docs, Unity Learn, Global Game Jam, itch.io, MakeCode Arcade, Scratch, Khan Academy, Raspberry Pi projects, CS Unplugged (used on two live ladders), Common Sense Media.
4. **Originality.** Can-dos are First Rungs' own wording. The merit badge's steps (rule changes with predictions, design notebook, repeated playtests, blind test, intellectual property) are restated in different structure and cited as a source and credential, never used as our title.

## Points checked hardest
- **Calibration against Software Development and Web Development: sound.** Rung 30 (a small engine game with scripts and version control) sits beside Software Development 30 (text language, version control) and Web Development 30. Rung 40 (a shipped team game at a jam, released to players) matches Software Development 40 (a release other people use). Rung 50 (portfolio and specialty, ready for entry work or study) is level with Software Development 50 and Web Development 50. Rung 100 (leads original games to a recognized release, judges all work including AI-made, grows developers who lead) matches the senior-lead bar of Software Development 100 and is reachable by a highly capable 24-year-old leading a small team; the earlier "team of twenty" and "mentees direct games" were too high and were already softened.
- **Rungs 0 to 30: small steps.** Play by the rules (0), change one rule and predict (5), a first complete simple game (10), a design notebook (15), repeated and blind playtests (20), a digital game with levels (25), an engine game (30). The 25 to 30 step (block tools to engine scripting) is the largest; it mirrors Coding Basics feeding Software Development 30 and is fair.
- **Safety Gate at rung 40: needed, written up below.** It is the first rung that asks for contact with adults the learner does not know (online jams, game communities) and publishing with possible money. The entries follow the Software Development rung 50 pattern.
- **Automation check.** Rung 50 judges AI-made code, art and audio for quality, originality and licence; rung 80 directs AI tools in a pipeline; rung 100 judges every part whoever made it. Rung 30 now names pasting in scripts one cannot explain as a Not yet sign.

## Findings, ranked
1. **Rung 40 needs a Safety Gate decision from Jordan (open, below).**
2. **Blind tests with outsiders at rung 20 had no safety entry (fixed by the earlier reviewer, kept).** Group setting with a known adult.
3. **Publishing at rung 30 had no safety entry (fixed, kept and extended).** Parent's choice, site sign-up rules, no personal details.
4. **Photosensitive seizure risk not named (fixed).** Rung 25 heart-1 now includes "no rapid flashing"; its Safety section says why.
5. **Rung 100 and 90 over-calibrated (fixed by the earlier reviewer, kept).** Team size and mentee outcomes brought to a 24-year-old master.
6. **USC source described as team production (fixed).** Now matches the page.
7. **Feeds lists `animation`, which is not yet a ladder (open, not blocking).** Game Design Basics and Esports, named in scope, are also not yet drafted.

## Fixes made
- Kept the earlier reviewer's edits: `ladder.yaml` (USC used_for), rungs 000 (Common Sense Media title), 020 (blind-test safety entry), 030 (publishing safety entry), 040 (safety wording, Global Game Jam title), 090 and 100 (calibration).
- `rungs/025.md`: no rapid flashing in heart-1; seizure note in Safety.
- `rungs/030.md`: AI-pasted scripts in Not yet; no personal details in Safety.
- `docs/dossiers/game-development.md`: USC description; safety paragraph names rungs 20, 25 and 30.

## Safety Gate for Jordan
**Game Development (draft, PR #158): rung 40, online game jams, publishing and money.** Rung 40 asks the learner to make a game with a team in a game jam (`game-development-40-hands-1`) and to release it on a game-sharing site (`game-development-40-hands-2`). As written: jams are joined through an organized site with known adults, or online with a parent's agreement; talk with other developers stays on the jam's or site's public channels, with no private messages or off-platform chats; publishing is the parent's or caregiver's choice, on an account set up within the site's own sign-up rules with no personal details; any sales or donations go through a parent. Earlier rungs: blind tests with people outside the family happen in a group setting with a known adult (20); sharing a game online is the parent's choice with no personal details (25, 30). Options: (a) approve as written; (b) also require a parent or mentor to read the learner's public posts in an online jam until their first jam is finished; (c) allow only in-person jams at an organized site while a minor, with online jams waiting until adulthood. Recommendation: (a); it follows the Software Development rung 50 pattern, the real risk is contact with strangers and money, and both are kept public and parent-held. (b) is a fine stricter choice; (c) would close rung 40 to learners with no local jam site.

## Ready to merge
Yes, as a Draft. The Safety Gate goes to `ops/FOR-JORDAN.md` through the batch file; gates are ratified with the ladder, so this does not block merging a draft.
