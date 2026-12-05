# Review: Horseback Riding 1.0.0 (skill ladder, new draft)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #277, branch `parallel-04/horseback-riding`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `origin/main` merged into the branch first so `icon: equestrian` resolves (icons/equestrian.svg arrived with PR #269). `npm ci`, `npm test` (117 pass, 0 fail), `npm run check` (210 ladders, all checks passed) and `node site/build.mjs` (210 ladders, 1701 rung pages) pass before and after fixes.
2. **Format.** Five named rungs (First Ride, Walk and Steer, Trot with Balance, Canter in Lessons, First Trail Ride), 28 can-dos (5, 6, 6, 6, 5), head, hands and heart on every rung, each with a mentor check. IDs use the rung order (`horseback-riding-4-hands-2`). Every can-do starts with "Can". No ages, percentages, points, dates, "kid(s)", Patrol Family idiom or hype words. Credits name First Rungs. Four kinds of ways to learn on every rung.
3. **Sources opened (11 web lookups).** O*NET record for the CHA Day Ride Trail Guide (entry-level, day rides, works under a CHA certified instructor trail guide or riding director): confirmed. CHA certifications page (Trail Guide levels, Level 1 day rides; Instructor Level 1 walk and trot with group control, Level 2 adds canter or lope with diagonals and leads): confirmed. Extension Horses trail etiquette (a horse length back, pass at the group's gait and announce it, lead rider calls stops and hazards, kickers at the back and marked, hikers, bikers and vehicles may not yield): confirmed. Extension Horses trail safety (best not to ride alone, leave route and return time, marked trails, heat stress, walk on mud, cross water only at designated places): confirmed. Rutgers fact sheet (girth checked before and after mounting, mount in an open area, group spacing, red ribbon on a kicker, after-ride care; no emergency dismount or helmet content): confirmed, one source note corrected. Penn State helmet article (ASTM/SEI seal, fit checks, replace after a hard impact): confirmed. Pennsylvania 4-H Horse Safety Program (checklist, emergency contacts card, four skill levels: Level 1 walk and trot, Level 2 adds lope or canter): confirmed. Nebraska 4-H Horsemanship Advancement (Levels I to IV, tested on a horse the youth owns, leases or manages): confirmed, note added. USPC chart of learning lists levels only; a USPC D-3 flat test sheet confirms rising trot on correct diagonals and correct canter leads, so D-3 at rung 4 holds.
4. **Originality.** Can-dos and pages are First Rungs' own wording. Trail etiquette points are restated in different words and structure, not copied. No CHA or USPC text is reproduced. "Horsemanship" (a Scouting America merit badge title) is not used as a ladder, rung or skill name; it appears only in issuer and program names (Certified Horsemanship Association, 4-H Horsemanship Advancement) and the cited merit badge source entry.
5. **Riding technique.** The aids (seat, legs, hands, voice), posting on the correct diagonal or sitting the jog, canter leads and correcting a wrong lead, half seat and short no-stirrup work, girth checked again after mounting, and passing left shoulder to left shoulder are accurate and named as outcomes, not taught. The one-rein stop and emergency dismount are named, never described step by step.
6. **Automation check.** Sound: nothing here is done routinely by AI or robots; simulators are not a substitute.

## Points checked hardest
- **counts_toward Equestrian 20 (agree).** Every Equestrian 20 can-do (digestion and feeding, healthy and warning signs, walk-trot-walk transitions on the correct diagonal, daily care with an adult, reliability) is met by rung 3, and 10 and 15 by rungs 1 and 2. Rung 4 meets Equestrian 25's two riding can-dos (canter on the correct lead, emergency dismount at the walk) but not its vital signs, farrier, dental and veterinary plans, or a month's care record. 25 is therefore not fully met; 20 is the honest placement. The parent's scope and rung 25 summary still say "about rung 25"; that change is a Follow-up for the Coordinator.
- **Rung 10 gate on every mounted can-do.** Rung 1 head-1 and hands-1 carry the gate (ASTM F1163/SEI helmet, boots with a heel, certified instructor, school horse, fenced arena, lead or longe line, walk only); rungs 2, 3 and 4 state that work beyond the walk is ridden only in lessons with a certified instructor in an enclosed arena; every page carries the same footer with the parent's fall rule. One gap fixed: rung 4 hands-3 (busy group lesson at all gaits) had no safety entry; it now cites the rung 10 gate.
- **Emergency dismount and one-rein stop (sound).** Practised only at the walk, on the instructor's word, on a calm school horse in an enclosed arena with soft footing, learned from the instructor and never from the page. This matches Equestrian 25's rule and goes slightly further.
- **Trail ride gate (sound, tightened).** Guided ride, certified instructor or certified trail guide leading, second adult at the back, school horses that know the route, known trail, walk only, route and return time left at the barn, never alone or ahead of the guide, faster trail gaits wait for Equestrian 40. This is stricter than the parent's rung 40 trail rule, as it should be for a rider at Equestrian 20. Fixes: "qualified adult" at the back is now defined (an experienced adult rider the guide approves); the gate notes that an entry-level CHA day-ride guide works under the program's certified instructor trail guide or riding director, as the O*NET record says; water crossings are only at crossings the guide has chosen (Extension: designated places).
- **Rung steps.** Lead line, then off the lead at the walk with tack and aids, then trot with barn care, then canter with emergency skills, then a trail ride at the walk. Each is a real step and lines up with Equestrian 10, 15, 20 and the riding half of 25. The trail rung is a lateral step rather than a faster one, which is right: it adds etiquette and hazards without new speed.

## Findings, ranked
1. **Rung 4 hands-3 (mounted group lesson at all gaits) had no gate entry (fixed).**
2. **Trail gate left "qualified adult" undefined and did not say an entry-level guide is supervised (fixed).**
3. **Rutgers source note claimed it backs "using a mounting block" (fixed).** The fact sheet treats a block as an aid, not a substitute for learning to mount; the note now lists what it does support.
4. **4-H advancement credential eligibility (fixed by note).** Nebraska tests on a horse the learner owns, leases or manages, which a school-horse rider may not have; the note says so and adds Pennsylvania's Level 1 walk-trot, Level 2 canter split.
5. **Parent scope says "about rung 25" (open, Follow-up).** Not changed here; the PR must not touch the parent.
6. **Water crossings on a first trail ride (fixed by wording).** Kept, but only at crossings the guide has chosen.

## Fixes made
- `ladders/horseback-riding/rungs/canter-in-lessons.md`: safety entry and Safety line for hands-3.
- `ladders/horseback-riding/rungs/first-trail-ride.md`: gate defines the qualified adult and the guide's supervision; crossings the guide has chosen (hands-2 and What it looks like).
- `ladders/horseback-riding/ladder.yaml`: Rutgers source note; 4-H credential note.
- `docs/dossiers/horseback-riding.md`: gate and Rutgers wording; URLs opened in review.
- Side file `horseback-riding.batch.md`: PR number, Independent Review agreement with (a), icon follow-up updated, reviewer-only follow-up removed.
- Merged `origin/main` (Equestrian icon).

## Unverified
Scouting America Horsemanship merit badge page (source only); horses.extension.org home page; firstrungs.org Equestrian page (live once the site deploys).

## Ready to merge
Yes, as a Draft. The rung 5 trail Safety Gate waits on Jordan in the side file; as with earlier drafts, a pending gate does not block merging a Draft. It is best ruled together with Equestrian 10 and 35 and Animal Training and Care 35.
