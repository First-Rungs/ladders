# Review: Bike Repair 1.0.0 (skill ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Branch `parallel-09/bike-repair`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `npm run check` (187 ladders, all checks passed), `node site/build.mjs` (187 ladders, 1511 rung pages), before and after fixes. `api/_ladders.js` unchanged. Only `ladders/bike-repair/`, `docs/dossiers/bike-repair.md` and this review are new; no tracked file changed.
2. **Format.** Five named rungs, 27 can-dos, 5 or 6 per rung, head, hands and heart on every rung. IDs follow `bike-repair-<order>-<facet>-<n>`. Every can-do starts with "Can" and has a mentor check that matches the "How a mentor checks it" list. Prerequisites and `next` chain 1 to 5, and the top rung points to Bicycle Mechanics 35. Shares the `bicycle-mechanics` icon, which exists. Version 1.0.0, status draft, founding-maintainer credit as on other ladders.
3. **Sources.** Opened with the fetch tool: Scouting America Cycling merit badge (requirement 4: clean and adjust a bike using a safety checklist and present it for inspection; sub-items load dynamically and were not visible), the NHTSA-hosted ABC Quick Check card (air, brakes, cranks/chain/cogs, quick releases, a check ride in a lot; content credited to the League of American Bicyclists), Bike New York Earn-A-Bike (Youth) (six-week course, brakes, gears, cables, overhaul, wheel truing; "all students keep the bike they completed"), Bike Works youth programs (eight-week after-school Earn-a-Bike and Saturday drop-ins), Park Tool School (clinics written by Park Tool and taught in local shops, based on the Big Blue Book). All match what the ladder cites them for. Unverified in this review: Park Tool Repair Help, Park Tool YouTube, Open Library Big Blue Book, League Basic Bike Check page (the drafter reports the last opened).
4. **Originality.** Can-dos, summaries and pages are First Rungs' own wording. The ABC check is described in our own words, not the card's. The merit badge is cited as a program and a proposed credential at rung 3 only; no requirement text is copied and its title is never used as a First Rungs name.
5. **Calibration.** Rung 1 = Bicycle Mechanics 0 and 5 plus chain care from 10; rung 2 = 10 and 15; rung 3 = 20; rung 4 = 25; rung 5 = 30. Can-dos at 3, 4 and 5 are close copies of the parent's, which is the right way for a skill ladder that counts toward it. Earn-a-Bike as evidence at the top rung matches Bicycle Mechanics 30.
6. **Safety.** No new Safety Gate; the rules repeat Bicycle Mechanics 0 to 30 (see below). Youth-labor note in the dossier: home and program work, not paid; paid shop work starts at Bicycle Mechanics 35, which carries the federal notes. No rung invites an unsupervised hazardous procedure: hydraulic brakes are never opened, no e-bike battery work, solvents and degreasers stay with an adult.
7. **Voice.** "The learner" throughout; "a young person" only in `why_it_matters`, as VOICE.md allows. No kid/kids, ages, percentages, points, Patrol Family words, hype, child data or dated plans.
8. **Automation check.** Sound: videos and AI give instructions, the hands and the judgment (reporting a fault, holding a bike back, one change at a time, planning) stay with the learner.

## Points checked hardest
- **Counts toward Bicycle Mechanics 30.** Read every can-do of Bicycle Mechanics 0, 5, 10, 15, 20, 25 and 30 against this ladder.
  - 0: parts (1-head-1), squeeze brakes and press tires and report (1-hands-1), fingers clear (1-heart-1). "Hand an adult the tool asked for and hold the bike steady" was not met: naming tools is not handing them, and the dossier's "covered at rung 2 onward" argument does not hold. Fixed by adding it to 1-heart-1, with "without picking up tools unasked" for the parent's "wait to be asked", and a matching mentor check.
  - 5: all five met (1-head-2, 1-hands-2, 1-hands-3, 1-hands-1, 1-heart-1).
  - 10: all five met (2-head-1, 2-hands-1, 2-hands-3, 1-hands-3, 2-heart-1).
  - 15: the heart can-do asks the learner to keep going "when a tire is tight or a patch does not hold, and try again calmly or ask for help"; 2-heart-1 covered only the tight tire. Fixed.
  - 20 and 25: met one for one (3-head-1 adds worn pads; 3-hands-3 "a family member's bike" is someone else's bike).
  - 30: 5-hands-1 asked for "a brake or gear cable", weaker than the parent's "brake and gear cables and housing". Fixed, with the mentor check, summary and example changed to match. 5-hands-3 now reads "a basic tune-up of the whole bike", listing new cables and housing and every bolt torqued, so it equals the parent's full tune-up while the rung title stays "A Basic Tune-Up". Family or practice bike against the parent's donated or family bike: equivalent.
  - After the fixes every can-do of rungs 0 to 30 is fully met. Rung 30 is honest.
- **Cycling left out.** Agree. Read Cycling 0 to 100: every rung has riding can-dos (0 glide and stop and helmet fit; 10 start, steer, park loop; 20 emergency stop, trail, look back; 30 bike laws, half-day ride; 35 traffic; 40 night riding and races). The maintenance can-dos at 10, 20, 30 and 40 are met here, but no Cycling rung is met in full, so no `counts_toward` is possible.
- **Safety entries.** Every rung repeats: home, family and practice bikes only; an adult checks every brake, wheel, seatpost and torque job before anyone rides; test rides in a car-free lot in a fitted helmet; road riding per the Cycling rung 35 gate; no other people's bikes (Bicycle Mechanics 35); no e-bike battery work. Degreasers, solvents and spray lubricants with an adult (rung 1, "at every rung"). Pump to the printed range, cloth inside the tire, bead before full pressure, seatpost line, hot rotors, torque and capped cable ends match the parent's wording. The e-bike line (an adult removes the battery; packs and motors never opened, charged or tested) is a little stricter than the parent, which only gates batteries at 50: fine. Bicycle Mechanics' ladder text says "brake, steering and wheel"; this ladder's "brake, wheel, seatpost and torque" covers steering through the stem and headset torque jobs. Matches.
- **Merit badge.** Cited, not copied; credential at rung 3 for the checklist requirement only, same place as Bicycle Mechanics 20, marked as a proposal.

## Findings, ranked
1. **Rung 0 tool-handing and holding the bike not met (fixed).** 1-heart-1 wording and mentor check; dossier.
2. **Rung 30 re-cabling weaker than the parent (fixed).** 5-hands-1 (brake and gear cables), 5-hands-3 (whole bike), summary, example, mentor check, ladder scope, dossier.
3. **Rung 15 "patch does not hold, ask for help" missing (fixed).** 2-heart-1; dossier.
4. **Earn-a-Bike scope (minor, open).** Bike New York's course includes bleeding hydraulic brakes, which this skill keeps out of scope. It is named as evidence and a program, not a requirement, and work there is under the program's mechanics, so no change; a maintainer may add "under the program's own mechanics" in a later minor version.
5. **Four reused sources not reopened (minor).** Marked unverified; the nightly link check covers them.

## Fixes made
- `ladders/bike-repair/rungs/check-pump-and-clean.md`: 1-heart-1 text and mentor check.
- `ladders/bike-repair/rungs/wheels-and-flats.md`: 2-heart-1 text.
- `ladders/bike-repair/rungs/basic-tune-up.md`: 5-hands-1 and 5-hands-3 text, mentor check, summary, example.
- `ladders/bike-repair/ladder.yaml`: scope says "re-cabling brakes and gears".
- `docs/dossiers/bike-repair.md`: top-rung description and the rung 0 and 15 lines of the counts_toward check.

## Ready to merge
Yes, as a Draft. No new Safety Gate; nothing for Jordan's Safety Gate list beyond the existing Bicycle Mechanics and Cycling rung 35 entries, which this ladder follows.
