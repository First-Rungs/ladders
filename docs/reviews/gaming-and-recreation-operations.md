# Review: Gaming, Amusement and Recreation Operations 1.0.0 (field ladder)

Reviewed by the Independent Review (a separate agent that did not write the draft). Pull request #567, branch `parallel-08/gaming-and-recreation-operations`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (216 pass, 0 fail), `node tools/check.mjs` (440 ladders, all pass), `node site/build.mjs` (440 ladders, 3388 rung pages) pass before and after fixes. The build notes no `catalog/field-interests.csv` row for this field (shared file; follow-up).
2. **Format.** Rungs 0 to 100 by tens, 4 or 5 can-dos each, head, hands and heart on every rung. IDs follow `gaming-and-recreation-operations-<NN>-<facet>-<n>`; mentor-check lists match the can-dos. No ages, points, percentages, "kid", hype or Patrol Family words. "The learner" in summaries.
3. **Sources and links.** Opened: U.S. Access Board, Chapter 10: Amusement Rides (exists; covers accessible routes, queue signage, wheelchair spaces and transfer seats, as rung 40 uses it). Khan Academy money unit (page served, but the fetcher saw no unit content: unverified in substance). Refused the fetcher (client error, likely bot blocking, not clearly broken), so unverified: CPSC sports, fitness and recreation guides, ASTM Committee F24, KidsHealth playground. Not opened (unverified): Khan probability and random-variables units, PhET Plinko, IAAPA certification, NCPG resources, NRPA CPRP, UNLV hospitality, Sesame Street channel, O*NET pages. Red Cross and YouthRules! are already used on other live ladders.
4. **Originality.** Can-dos and summaries are First Rungs' own wording; no copied or closely reworded source text.
5. **Calibration.** Against Tourism, Recreation and Sport Management: its 30 is volunteering at an event and its 40 is a junior counselor under a supervisor; this ladder's 30 (volunteer or work at a recreation desk under a supervisor) and 40 (attendant within youth labor rules) sit at the same height. The Red Cross certificate at 30 matches the other field ladders that place it at 20 to 30. Steps 0 to 30 are small. The CPRP at 70 fits the licensed-field rule (base credential around 70 to 80). 100 is a master's-level executive who designs and defends operating and responsible gaming programs and governs automated tools: master level. No counts_toward (field ladder).
6. **Automation.** Rung 70 judges scheduling, pricing and fraud software against the floor; rung 100 sets AI tool policy. Sound.

## Points checked hardest
- **Gambling and minors.** The draft keeps gambling to mathematics (fairness tests at 20, expected value and house edge at 30) and harm awareness (30) and puts dealer school and gaming licenses at 50, behind the threshold in state gaming law, with no ages written. Gaps fixed: rung 20 let the learner run any fair booth, which could be a raffle or paid prize wheel; booths are now games of skill, and paid games of chance stay with adults. The "no gambling, including paid chance items in games" rule sat only in rung 30's body; it is now a safety entry on 30-head-1, with matching entries at 20-head-1 (tally, never pay to play).
- **Youth labor for ride attendants.** Rung 40 limits the learner to tasks the law and training allow (heights, restraints under an operator, queues, cleaning). Its safety note said ride operation stays with "adult" staff, which is not what the law says (older minors may do some of it). Reworded to "trained staff whom federal and state youth labor law allow", and the body notes that state law may be stricter.
- **Rung 50 guest welfare.** "Refusing service to a guest who is underage or intoxicated" implied alcohol service on a rung that a non-gaming shift lead who is a minor can reach. Now: help information for a guest worried about losses and, in gaming, keeping out anyone below the legal threshold or visibly intoxicated.
- **Who masters.** Basis onet-careers 31.0 with 39-1014.00 and 39-1013.00; the five habits (Taking the lead, Reaching out to people, Working well with others, Steady under pressure, Honesty in the work) come from the O*NET OnLine list given and use the plain names in `catalog/work-styles.csv`. No gift words. Two rung claims did not match can-dos: "builds relationships with regular guests" at 80 (the can-do is the community and regulators) and "hands over cleanly at rung 40" (handover is at 50). Both fixed; the honesty habit now names its rungs in the learner's voice. The field has no row in `catalog/field-traits.csv`, so the `distinctive` lift could not be checked.

## Findings, ranked
1. Rung 20 booth could be a paid game of chance run by minors (fixed).
2. No safety entry for the gambling rule or for money at fair tables (fixed: 10-hands-1, 20-head-1, 20-hands-1, 30-head-1).
3. Rung 40 "adult staff" overstated the law (fixed).
4. Rung 50 alcohol-style refusal on a rung minors can reach (fixed).
5. Who-masters rung claims at 40 and 80 did not match can-dos (fixed).
6. Rung 10 link titled "Saferparks" on a CPSC page; Saferparks is a separate group (fixed: retitled). The CPSC page is still unverified.
7. Scope named "Planning an Event" (a skill ladder) for event planning and no sibling for parks programming (fixed: Event Planning, Coaching, Tourism, Recreation and Sport Management; related ladders now build on first-aid and feed tourism-recreation-and-sport-management).
8. Missing rows in shared catalog files (open; follow-up).

## Fixes made
- `ladders/gaming-and-recreation-operations/ladder.yaml`: scope names, related ladders, who-masters habit lines.
- `rungs/010.md`, `020.md`, `030.md`: safety entries and Safety sections on money and games of chance; CPSC link title.
- `rungs/040.md`: youth labor safety wording. `rungs/050.md`: heart-1 wording.
- `CHANGELOG.md`, `docs/dossiers/gaming-and-recreation-operations.md`: review notes.

## Safety Gate for Jordan
Gaming, Amusement and Recreation Operations: gambling and minors. The ladder covers casino careers. Learners who are minors meet gambling only as mathematics (testing fair games at 20, expected value and the house edge at 30) and harm awareness (30); they never gamble, including online or through paid chance items in games, and the fair booths they run are games of skill. Gaming floor work, dealer school and gaming licenses begin at 50, only once the learner meets the threshold in state gaming law; no ages are written. Ride and attraction work follows federal and state youth labor law and the venue's training. Question: how should the ladder treat gambling for minors?
(a) Keep it as drafted: gambling as mathematics and harm awareness only until the state gaming law threshold, gaming work from 50, with the amusement and recreation strand carrying rungs 0 to 40. (b) Remove casino and gambling work and keep only amusement and recreation operations. (c) Split gaming into its own ladder that starts at the legal threshold.
Recommendation: (a). It follows the approved Esports and Game Development pattern for platform age rules and spending controls (no paid chance items), adds the legal threshold as the gate, and keeps harm awareness, which protects learners, in the open.

## Ready to merge
Yes, as a Draft, once the Safety Gate is added to the batch for Jordan. Follow-ups for shared files: add rows to `catalog/field-interests.csv` and `catalog/field-traits.csv`; add a back-link from `tourism-recreation-and-sport-management` and `first-aid` (feeds) if wanted; an ICON-MAP row once the ladder has its own icon (it shares the Tourism, Recreation and Sport Management icon).
