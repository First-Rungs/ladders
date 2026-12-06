# Review: Flag Football 1.0.0 (skill ladder, new draft)

Independent Review (did not write the draft). Pull request #746, branch `parallel-01/flag-football`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `node tools/check.mjs` passes locally. The full test suite and site build are left to the green `checks` run on the branch (the shared machine is short on memory).
2. **Format and rung logic.** Five named rungs (first flags; carrying the ball and pulling flags; routes and coverage; two positions and the rush; plays and assignments), three or four can-dos each, head, hands and heart on every rung; IDs `flag-football-<order>-<facet>-<n>`; every can-do starts with "Can" and has a mentor check. Each rung adds one new part of the game.
3. **counts_toward: Football (flag and tackle) 20, flag play strand.** Checked against the field ladder's actual rungs 0 to 20 on main: rung 1 meets 00-hands-2 (flag belt, pull a partner's flag without grabbing, here from a jogging rather than walking partner); rung 2 meets 05-hands-2 and 05-hands-3 (same text); rung 3 meets 10-hands-3 (same text) and 10-hands-2 after the fix below; rung 4 meets 15-hands-2 (same text); rung 5 meets 20-hands-2. The hands-1 throwing and catching strand is rightly left to Throwing and Catching. Several can-dos repeat the field ladder's own text word for word; that is First Rungs' own text and keeps the mapping exact.
4. **Sources and links.** Every URL resolves (curl, 200) except CDC HEADS UP (403 to this proxy; cited by live ladders, marked unverified in the dossier).
5. **Originality.** Six-word overlap against the cited NFL FLAG pages (how to play, positions, drills) and USA Football's flag page: none. NFL FLAG position and drill names appear only as labels and link titles.
6. **Safety tiers.** Every entry has a tier; all are parent notes (collisions and concussion, heat and lightning), matching the field ladder's ungated flag rungs 0 to 20. No new Safety Gate; tackle and full-speed competitive contact stay on the field ladder inside its gate.
7. **Voice and icon.** "The learner" throughout; no "kid"/"kids", ages, percentages, points, borrowed idiom or hype. `icon: flag-football` matches the ICON-MAP row and icons/flag-football.svg on main.

## Findings and fixes
1. **Rung 3 mapping.** `flag-football-3-hands-1` ended "be at the right spot when the ball arrives", so it did not meet the catch in `american-football-10-hands-2` that the scope claims. Fixed: the can-do now ends "and catch it at the end of the route", with the mentor check updated.

Nothing blocks merging as Draft.
