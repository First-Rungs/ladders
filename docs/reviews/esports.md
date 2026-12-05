# Review: Esports 1.0.0 (skill ladder)

Reviewed by the Independent Review (a separate agent that did not write the draft). Pull request #174, branch `parallel-08/esports`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `node tools/check.mjs` (112 ladders, all pass), `node site/build.mjs` (112 ladders, 975 rung pages) pass before and after fixes.
2. **Format.** 4 named rungs, 17 can-dos after fixes (4, 4, 4, 5). Head, hands and heart on every rung. IDs use the rung order (`esports-4-head-2`), numbered in file order per facet. Every can-do starts with "Can", is observable and has a matching mentor-check line in the body. No ages, points, percentages, "kid", hype or Patrol Family words. "The learner" in summaries.
3. **Sources opened (5).** Scouting America Competitive Gaming page: exists, but it is a **test-lab (pilot) badge** that Scouts complete to give feedback and vote on; its health details are not shown. NFHS esports: state championships, confirmed. NASEF parents: coached clubs, positive gaming culture, roles beyond playing, confirmed. ESRB parental controls: chat, spending and privacy controls by platform, confirmed. AAP Family Media Plan: the tool exists; the page text does not itself show sleep or activity content.
4. **Unverified (not opened).** On Scouting article (opened by the drafter), ESRB home page, NFHS article on new participants, Common Sense digital citizenship and O*NET 15-1255.01 (both already used on other ladders).
5. **Originality.** Can-dos and summaries are First Rungs' own wording; no requirement text from the badge page is copied or closely reworded. The badge is cited as a source, not used as a title.
6. **Icon.** `icons/esports.svg`: headset with a green microphone boom. Style matches `brand/ICONS.md` (48 canvas, ink 2.25 round strokes, one green idea, no fills or brand marks). Reads at 24 px; not confusable with Game Development (controller), Audio Production (sliders), Broadcasting and Podcasting (microphone) or IT and Networking (router).

## Points checked hardest
- **Counts toward Game Development rung 5: holds, after one fix.** Rung 5 asks for naming a game's parts and comparing games (head), changing one rule with a prediction tested against the result (hands), and asking players whether it was more fun or less fair (heart). The draft's top rung predicted an update's effect but never checked it. Head-1 now compares the prediction with what happened; the tournament can-do already changes a rule after hearing players. Esports teaches no game making, so it stays below rung 10.
- **Credential.** The draft listed the "Competitive Gaming merit badge" as a credential. The page opened is a test-lab pilot, not an official merit badge, so it is removed from credentials and relabelled in sources and ways to learn. If Scouting America adopts it, a minor version can add it back.
- **Heart at rung 4.** The heart can-do ("describe several jobs") was knowledge, not conduct. It moved to head-2; heart-1 is now keeping the code of conduct when a match goes badly and helping a newer player settle in.
- **Safety coverage.** Online contact with strangers, money and screen time are all named. Rung 3 team voice chat had a Safety body line but no entry; added.
- **Automation.** Replay analysis and bracket tools exist, but every can-do here rests on judgment, conduct or organizing. Rung 3 replay review could later name judging an analysis tool's advice; not changed.

## Findings, ranked
1. **Pilot badge listed as a credential (fixed).**
2. **Top rung did not fully meet Game Development 5 (fixed):** prediction now checked against the result.
3. **Rung 4 heart can-do was a head can-do (fixed).**
4. **Missing safety entry for rung 3 team voice chat (fixed).**
5. **Platform sign-up rules not named at rung 2 (fixed),** to match the Software Development rung 50 pattern.
6. **Source note overclaimed the badge's content (fixed):** it no longer says the badge asks for sleep and activity tracking.
7. **Catalog, icon map and back-links (open, shared files).** See Ready to merge.

## Fixes made
- `ladders/esports/rungs/competitor-and-organizer.md`: head-1 checks its prediction; new head-2 (careers); hands-1 trimmed; new heart-1 (conduct, helping newer players); credential removed; safety wording names league channels; mentor checks and Not yet updated.
- `ladders/esports/rungs/team-player.md`: safety entry for hands-1.
- `ladders/esports/rungs/safe-online-teammate.md`: platform sign-up rules in the safety entry and body.
- All rungs: badge link relabelled as test-lab requirements.
- `ladders/esports/ladder.yaml`: badge source note corrected; ESRB parental controls added as a source.
- `ladders/esports/CHANGELOG.md`, `docs/dossiers/esports.md`: badge status and review notes.

## Safety Gate for Jordan
**Esports (draft, skill ladder, PR #174): online contact with strangers, money and screen time, at rungs 2 and 4.** Rung 1: screen time, games and ratings are the parent's choice, on a schedule agreed with a parent. Rung 2 (Safe Online Teammate) is the gate: accounts are made within each platform's own sign-up rules; a parent sets privacy, voice chat, friend request and spending controls with the learner; talk with strangers stays in the game's public channels, with no private or off-platform chats, no personal details and no in-person meetings; purchases and trades go through a parent. Rung 3: team voice chat only in a club, a school team or with players the family knows. Rung 4: league play only through a school or club league with a coach and code of conduct, on the league's own channels; tournaments with people outside the family run under a club, school or known adult who handles any fees or prizes. Options: (a) approve as written; (b) also require a parent to approve each team or league chat server before the learner joins it (rungs 3 and 4); (c) no voice chat with anyone outside the family's known players until rung 4. Recommendation: (a); it follows the Software Development rung 50 pattern (public, watched contact rather than a mentor bottleneck), and coached school leagues already run their own conduct and safeguarding rules. (b) is the tighter choice if adopters want chat servers named.

## Ready to merge
Yes, as a Draft. The Safety Gate waits on Jordan. Follow-ups for shared files: add `esports,esports` to `brand/ICON-MAP.csv`; change the catalog display name for `esports` from "Competitive Gaming" to "Esports" in `catalog/catalog.csv`; add `esports` to `builds_on` in Game Development (and Game Design Basics and Leadership if the Coordinator keeps those feeds); add the gate to `ops/FOR-JORDAN.md`.
