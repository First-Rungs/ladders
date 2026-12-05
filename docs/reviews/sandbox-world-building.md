# Review: Sandbox World Building 1.0.0 (skill ladder)

Reviewed by the Independent Review (a separate agent that did not write the draft). Pull request #341, branch `parallel-08/sandbox-world-building`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `node tools/check.mjs` (273 ladders, all pass) and `node site/build.mjs` (273 ladders, 2156 rung pages) pass before and after the fixes.
2. **Format.** 4 named rungs, 17 can-dos (4, 4, 4, 5). Head, hands and heart on every rung. IDs use the rung order and are numbered in file order per facet. Every can-do starts with "Can", is observable and has a matching line under "How a mentor checks it". No ages, points, percentages, "kid", hype or banned idiom words. The only "age" wording ("the platform's minimum age") passed the check by punctuation alone; it now reads "the platform's own sign-up rules".
3. **Brand names.** Minecraft and Luanti appear only as examples in sources and ways to learn; the ladder text speaks of sandbox and block-building games.
4. **Sources and links (spot-checked by WebFetch).** Minecraft Education Boolean Logic lesson: opened, teaches logic gates with redstone. Minecraft Education lesson library: opened, includes build challenges. Luanti: opened (luanti.org/en/), open source block platform with private and online servers. Minecraft for parents (minecraft.net): opened, covers realm and multiplayer controls. A Theory of Fun: opened, the book's own site. Khan Academy Circuits, CS Unplugged, Common Sense digital citizenship, Be Internet Awesome and the Game Design merit badge are already live on other ladders; Khan Academy Geometry is unverified.
5. **Originality.** Can-dos are First Rungs' own wording. Rung 4 restates Game Development rung 20 on purpose, adapted to maps; the merit badge is cited only as a source and a way to learn.
6. **Automation check.** Building and circuit work are hands-on in the game; rung 4 head-1 (reading what play shows against what players say) is a judging skill. No change needed.

## Points checked hardest
- **Calibration: Game Development rung 20 holds.** Rung 4 meets every can-do of that field rung: three recorded playtests (hands-1), a blind test from written instructions (hands-2), comments versus play (head-1), taking criticism (heart-1). The field rung's blind-test safety entry was missing here; now added. Rungs 1 to 3 are fair steps below it.
- **Multiplayer safety: no new Safety Gate needed.** Rung 3 keeps shared worlds private, invite-only and parent-approved, with players the family knows, under the approved Esports and Game Development online pattern; open public servers are excluded in the Safety section, Not yet and now the scope. The one gap was hosting: the Luanti entry said it "can run a private server on a home computer" with nothing on who sets it up. A home-hosted world can expose the home network, so the rung now says a parent or caregiver sets it up, keeps an allow list and decides whether it can be reached from outside the home, and the learner does not change router or network settings. That keeps the network decision with the parent, which the approved pattern already covers.
- **Publishing (rung 4 heart-2).** Through a parent-managed account until the learner meets the platform's sign-up rules, with credits and no personal details; matches Game Development rung 30.

## Findings, ranked
1. **Broken link (fixed).** The Microsoft Learn "Minecraft 401" URL lands on the Minecraft 101 teacher module, not redstone. Replaced in rung 2 and sources by Khan Academy Circuits (course).
2. **Mislabelled source (fixed).** The privacy page at hopper.minecraft.net redirects to a volunteer fan site, not Mojang Studios. Replaced by Mojang's own Minecraft for parents page in rung 3 and sources.
3. **Blind-test safety missing at rung 4 (fixed).** Added a `safety` entry on `sandbox-world-building-4-hands-2` and a Safety line, matching Game Development rung 20.
4. **Home-hosted servers unaddressed (fixed).** See above.
5. **Wrong link for rungs 1 and 4 (fixed).** "Minecraft Education lessons" pointed at the Boolean Logic lesson; now the lesson library.
6. **Scope names commands and simple scripting (open, minor).** No can-do covers them; an expert may add one in a minor version or trim the scope.
7. **No dossier (open, minor).** `docs/dossiers/sandbox-world-building.md` does not exist.

## Fixes made
- `ladders/sandbox-world-building/ladder.yaml`: two sources replaced; scope says worlds are invite-only and public servers are outside the ladder.
- `rungs/planned-builds.md`, `rungs/maps-for-other-players.md`: lesson-library link.
- `rungs/working-machines.md`: Khan Academy Circuits in place of the broken course.
- `rungs/shared-worlds.md`: parent page link; home-hosting rule in the safety entry and Safety section; Luanti entry reworded.
- `rungs/maps-for-other-players.md`: blind-test safety entry and Safety line; "minimum age" wording removed.

## Safety Gate for Jordan
None. Shared worlds follow the approved Esports and Game Development online pattern; home hosting stays a parent's setup and network decision.

## Ready to merge
Yes, as a Draft.
