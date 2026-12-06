# Review: Soccer Ball Skills 1.0.0 (skill ladder, new draft)

Independent Review (did not write the draft). Pull request #466, branch `parallel-01/soccer-skills`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test`, `npm run check` and `node site/build.mjs` pass before and after the fixes, and again after merging the newest main. The build prints one warning that is not this ladder's: `soccer` has no interest profile in `catalog/field-interests.csv` (logged as a Follow-up in the batch file). `git diff --name-only origin/main...HEAD` touches only `ladders/soccer-skills/`, `docs/dossiers/soccer-skills.md`, `docs/reviews/soccer-skills.md` and `ops/parallel-200/wave2-batch-01.md`.
2. **Format.** Five named rungs (skill 3 to 5). 26 can-dos: six at rung 1, five at rungs 2 to 5, head, hands and heart on every rung. IDs follow `soccer-skills-<rung>-<facet>-<n>`. Every can-do starts with "Can", is yes/no observable and has a mentor check matching the body. Prerequisites and next chain from rung 1 to 5, and rung 5 points on to Soccer 20. Every risky rung has a safety line. ways_to_learn uses six kinds (program, video, book, article, website, course) and at least three distinct kinds on every rung. Body headings present.
3. **Sources.** Opened with WebFetch in this review (the proxy refuses curl to outside hosts, so status codes were not seen directly):
   - U.S. Soccer, Sessions: loads without sign-in; recorded sessions with transcripts on dribbling, 1v1, passing and small-sided games. Supports the video way to learn at rungs 1 to 4.
   - U.S. Soccer, coaching guide for 7v7 play (the `u9-u10` page): loads; 7v7, both feet, short passing and receiving, 1v1 take-ons with changes of speed and direction. Supports rungs 2, 3 and 5.
   - U.S. Soccer, Key qualities: loads; six qualities, technical execution lists ball mastery, 1v1, passing, dribbling, finishing. Supports rung 5.
   - U.S. Soccer, Game formats: loads; lists 4v4, 7v7, 9v9 and 11v11 and **not** 3v3 (finding 7).
   - FIFA Training Centre, Grassroots: loads; articles on ball control, dribbling and shooting open without a paywall; the session library showed no results and the site offers an optional login.
   - Not reopened (reused unchanged from the live, reviewed Soccer ladder): US Youth Soccer programs, U.S. Soccer coaching, The IFAB Laws of the Game, Recognize to Recover (environmental; head and brain), CDC HEADS UP to Youth Sports.
   - Free: none of the pages opened shows a price or a required account. Unverified: whether the session videos stay free without an account (dossier open question).
4. **Originality.** No text copied from U.S. Soccer, US Youth Soccer, FIFA, The IFAB or CDC; their names appear as labels and pointers only. difflib on every can-do text and mentor check against all rungs of `soccer`, `ice-hockey` and `hockey-skills`: highest after fixes 0.56 (it was 0.85 for the strengthened rung 5 position can-do before rewording, and 0.59 for four mentor checks in the draft, all reworded). Safety lines repeat the approved shared wording by design.
5. **Calibration.** counts_toward Soccer 15. Checked line by line against Soccer rungs 0, 5, 10 and 15 (cumulative); after the fixes in findings 1 to 5 every can-do of those four rungs is fully met (goalkeeper routes at 10 and 15 are alternatives, met by the field-player route). Soccer 20 (offside and fouls, shielding, lofted passes, legal tackle) is not met, so 15 is the honest top, inside the 10 to 30 band of wave-two note 3.
6. **Safety.** No heading anywhere: every mention of heading is a prohibition or a pointer to the Soccer 25 gate; juggling is feet and thighs, high balls are taken on the chest or let fall. No tackling or contact technique; one-against-one is from the attacker's side. Sports pattern followed: shin guards and the gear the league's rules require (pointed to, not restated), anchored goals and no climbing (1), shooting-drill positions (1, 3, 4), heat, hydration and lightning per Recognize to Recover (2, 5), CDC HEADS UP concussion recognition with "when in doubt, sit them out" and licensed clearance (4), home practice only where a parent agrees, never in the street (2, 4). No new Safety Gate; heading stays with the held Soccer 25 gate.
7. **Voice.** "The learner" throughout; no kids, percentages, points, mission words or hype; no dates. Age-group labels removed from titles (finding 6).
8. **Automation check and icon.** Juggle and touch counters are mentioned but not operated; choosing to dribble, pass or shoot and helping a newer teammate stay human. Icon: shares `icons/soccer.svg` (exists, from the merged Soccer ladder), as Hockey Stickhandling and Shooting shares Ice Hockey's.

## Points checked hardest
- **Soccer 15, strictly.** Soccer 15 head-1 asks the learner to explain what each position does and how the team spreads out with the ball and gets compact without it. The draft's 5-head-1 matched ball skills to areas of the field and asked why a team stretches and tucks in, but never asked what each position does, so it fell short. Rewritten: the learner points to where goalkeeper, defenders, midfielders and forwards play, describes each one's job and the ball skills it calls on most, and shows the team stretching with the ball and squeezing together without it; mentor check updated. Soccer 15 head-2 names confusion among the signs; 4-head-1 lacked it and now includes "confused". Soccer 15 heart-1 asks for drinking before, during and after; 5-heart-1 now says so. Soccer 10 head-1 includes ball in and out of play and a goal; 3-head-1 now asks when the ball is in or out of play and when a goal counts. Soccer 10 heart-1 asks the learner to warm up with the team, play by the rules without reminders and accept a call without arguing; 3-heart-1 asked only to arrive in time for the warm-up and was rewritten. With these, 15 holds; it was not lowered to 10.
- **5-hands-1 throw-in wording.** "Throw-ins the referee does not give against the learner" was a double negative and read as if any call against the learner's team counted. Now "throw-ins that the referee lets stand", which meets Soccer 15's "legal throw-in" without restating the throw-in rule; the mentor check now notes whether the referee let each throw-in stand. The safety line still points to the Laws and the league's rules.
- **Rung 1's six can-dos.** Each is observable at a first practice (bag check, goal rule, kit on by the start, touches and freeze, kicks at a small goal, waiting and staying). Kicking is split from dribbling so a first-timer can show them separately; kept at six.
- **Rules as fact.** 2-head-1 stated the ball-out rule ("all of the ball has crossed a boundary line"); now "spot when the ball has left the field". Rung 3's example said a ball over the team's own end line "is a corner for the other team", which assumed the last touch; now the learner names the restart the referee gives.
- **No ages.** "U9-U10 coaching guide" and "age-group coaching guides" removed from ways_to_learn titles, a source title and the scope; the URL is unchanged.

## Findings, ranked
1. **5-head-1 did not ask what each position does (Soccer 15 head-1).** Fixed: rewritten and mentor check updated; difflib 0.47 against Soccer 15 head-1.
2. **3-heart-1 asked only for arriving at the warm-up (Soccer 10 heart-1).** Fixed: warm-up, rules without reminders and accepting a call without arguing.
3. **3-head-1 left out in and out of play and when a goal counts (Soccer 10 head-1).** Fixed; mentor check updated.
4. **4-head-1 left confusion out of the concussion signs (Soccer 15 head-2).** Fixed.
5. **5-heart-1 did not cover drinking before and after play (Soccer 15 heart-1).** Fixed.
6. **5-hands-1 throw-in double negative.** Fixed: "throw-ins that the referee lets stand"; mentor check and "Not yet" updated.
7. **Rules restated as fact (2-head-1, rung 3 example).** Fixed.
8. **Age-group labels in titles and scope.** Fixed.
9. **Game formats source cited for 3v3, which the page does not list.** Fixed: the used_for line now says 3v3 is a program choice.
10. **Four mentor checks at difflib 0.58 to 0.59 against Soccer and Ice Hockey.** Fixed: reworded to 0.56 or less; 2-heart-1 wording ("empty part of the water bottle") made plain.
11. **Whether U.S. Soccer's session videos stay free without an account; FIFA session library empty when opened.** Not blocking; unverified, left in the dossier's open questions.

Soccer Ball Skills is ready to merge with these fixes; no new Safety Gate.
