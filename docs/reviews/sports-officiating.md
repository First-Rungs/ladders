# Review: Sports Officiating 1.0.0 (skill ladder)

Written by the Independent Review for stream Parallel leftovers (did not write the draft), on branch `wave-left/sports-officiating`, 7 Dec 2026.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and checks.** `node tools/check.mjs` passes after the fixes; the full `npm test` and site build run in CI `checks`, which must be green before merge.
2. **Scope of the change.** `ladders/sports-officiating/`, one LOG line and the ticked batch line. Catalog row and own icon were already on main.
3. **Format.** Four named rungs with 3, 3, 3 and 4 can-dos (13); head, hands and heart on every rung; every can-do starts with "Can" and is yes/no observable; IDs use the rung order; required headings present; three kinds of ways to learn on every rung. Version 1.0.0, draft, credit to First Rungs. No ages, numeric targets, "kid(s)", borrowed idiom or hype words.
4. **Sources and links.** All seven URLs return 200 on 7 Dec 2026 (U.S. Soccer referees, USA Volleyball resources for officials, IFAB Laws of the Game, NFHS basketball rules, NASO, U.S. Center for SafeSport, NFHS Network on YouTube). Course content, minimum ages, license levels and fees are left to each governing body and never restated. The credential crosswalk names the Grassroots license and USA Volleyball region certifications as labels only.
5. **Originality.** Rung text is First Rungs' own.

## Points checked hardest
- **counts_toward Soccer 35, Basketball 30, Volleyball 30: agree, officiating route only.** Each of those rungs names officiating as one optional way to help (Soccer 35 hands-2: licensed Grassroots referee with an assignor and a mentor; Basketball 30: starting a local association's officials' training; Volleyball 30 hands-2: line judge or scorer after training). Skill rung 2 meets each of them.
- **Safety Gate on `sports-officiating-2-hands-1`: reuse, not new.** Officiating other people's children's games is "meeting people outside the family in person" with a real abuse risk, so a gate is right. The text is the Volleyball rung 30 helper and official gate (itself Basketball's helper text, accepted as reuse in docs/reviews/volleyball.md), with the soccer 35 lines on leaving the field if unsafe and safeguarding training, and the governing body's entry course and minimum age. No new kind of risk or permission, so nothing goes to Jordan. Rungs 3 and 4 repeat the same activity at higher levels and correctly carry no repeated entry. Informational: Soccer 35 carries refereeing as a parent note while Volleyball 30 and this ladder gate it; gate is the safer reading, and Catalog & Taxonomy may align Soccer later.
- **Abuse of young officials.** Covered at rung 2 (report at once; heart can-do), rung 3 (stop the conversation when it turns to abuse) and in the gate. Sound.

## Findings, ranked (all fixed on the branch)
1. **"Ratified" overstated.** The gate, scope and CHANGELOG called the Volleyball rung 30 gate "ratified"; the 6 Dec ratification record lists only Volleyball's rung 25 gate. Now "the Volleyball rung 30 helper and official Safety Gate merged on main" (the same correction docs/reviews/volleyball.md made).
2. why_it_matters said "many teens"; now "many young people", per brand/VOICE.md.
3. Mentor checks said "Ask them" or "Ask how they"; now name "the learner".

## Follow-up (not done here)
- Add `sports-officiating` to the `feeds` back-links on Soccer, Basketball and Volleyball in a later patch to those live ladders.

## Follow-up, 7 Dec 2026 (cleanup-7dec, version 1.1.0)
- Refereeing is now a gate on all three parent rungs (Soccer 35 moved from note to gate, applying the approved Volleyball rung 30 text); this ladder's rung 2 gate already applied it.
- New top rung 5 (instructor and assessor, ruling 8b). Its safeguarding entry is a note pointing to the governing body's own safeguarding rules and the Volleyball rung 30 gate; no new gate. Awaiting the Independent Review.
- Dead link: `ussoccer.com/referees` now serves "Page Not Found"; replaced with `ussoccer.com/refereeing/become-a-referee` (title "Become a Referee", checked 7 Dec 2026). `ussoccer.com/refereeing/referee-coach` ("Referee Coach Pathway") checked the same day.
