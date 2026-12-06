# Review: BMX Riding 1.0.0 (skill ladder)

Written by the Independent Review (did not write the draft), on branch `parallel-02/bmx-riding`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 fail), `npm run check` (376 ladders, all pass) and `node site/build.mjs` (376 ladders, 2866 rung pages) pass before and after the fixes. `git diff --name-only origin/main...HEAD` shows only `ladders/bmx-riding/`, `docs/dossiers/bmx-riding.md` and `icons/bmx-riding.svg`, plus this review.
2. **Format.** Five named rungs, six can-dos each (30), head, hands and heart on every rung; IDs use the rung order (`bmx-riding-<order>-<facet>-<n>`); every can-do starts with "Can" and has a mentor check, repeated in the body; required headings present; three or more kinds of ways to learn on every rung; version 1.0.0, status draft, `external_standard: null`; `counts_toward` names fields only (`cycling` 10, `skateboarding` 25).
3. **Icon.** Own icon, ink line at 2.25 with round caps and joins, one green idea (the track's rollers under the bike), matching brand/ICONS.md.
4. **Voice.** "The learner" throughout; no "kid(s)" (Safe Kids Worldwide is a proper name, as on Cycling); no exclamation marks, emoji, hype, Patrol Family idiom, ages, points or percentages; no dates, months or years; no named adviser.
5. **Sources opened in review (4 fetches, 1 search).**
   - **USA BMX, Gear: opened.** An approved helmet, a long-sleeved shirt and long pants are all a new rider needs; helmets should pass CPSC standards; a full-face helmet is highly recommended, not required; gloves recommended; flat-soled shoes for new riders; race pants with knee, hip and shin protection. Matches the draft, which correctly labels full-face as First Rungs' own rule on rung 1. Rung 5 now labels it too (fixed).
   - **USA Cycling, Try BMX: opened.** Open practice nights, clinics, beginner days and Try BMX events with coaches and volunteers; long sleeves, long pants and closed-toe shoes required; no clip-in pedals for beginners; full-face helmet essential for racing and elbow and knee pads as gear to add. Matches, with `used_for` wording tightened (fixed). It names no coach certification.
   - **UCI, "BMX: one sport, two amazing worlds": opened.** Racing as a sprint from a start hill over bumps, jumps and turns; one-gear, 20-inch, rear-brake race bikes; tougher, often brakeless freestyle bikes; Park and Flatland governed by the UCI. The page does not mention rollers; `used_for` and the dossier said it did (fixed). Labels only, correctly.
   - **USA BMX, Become a coach: opened.** USA BMX licenses "USA BMX Certified Coaches" (adult, background check, abuse-prevention training, CPR and first aid, concussion training, track operator recommendation). The dossier left this as an open question; the coach is now on the gate list and the page is a source (fixed).
   - **Previously checked (cited on live ladders):** CPSC helmet brochure (`roller-skating`), USA Cycling BMX Freestyle and USA Skateboarding coaches certification (`skateboarding`), Safe Kids Worldwide, Park Tool Repair Help, and the Park Tool and League of American Bicyclists channels (`cycling`, `bike-repair`).

## Points checked hardest
- **Skateboarding and Wheel Sports, rungs 0 to 25, can-do by can-do.** Field 0 (gear, helmet fit, stand astride and step off, stop on call): rung 1. Field 5 (why fall low, short roll, practice fall, a controlled stop, get up calmly): rung 2 (wrist guards in `05-head-1` are for boards and skates). Field 10 (pre-ride check, where to ride with no street, dark or skitching, cone weave to a chosen stop, hazards, stay in sight and pass on the left): rungs 1 and 2. Field 15 (posted rules, park parts and beginner areas, tight turn-around, slope speed control, wait for a gap): rung 3, all five. Field 20 (etiquette including signal before rolling in, roll up a low bank and pump, bunny hop, a part set with a tool, encourage and share): rungs 3 and 4. Field 25 (drop-in or roll-in explained, done, a small jump, a double-peg grind, honesty about size): rung 5; `25-head-1` names landing with all wheels on the ramp, which the draft left out (fixed in `bmx-riding-5-head-1`). The ladder does not meet field 30. `skateboarding 25` is honest.
- **Cycling, rungs 0 to 20.** Cycling 0 and 10 are fully met at rungs 1 and 2 (brake shown, helmet fit, straight line, stop on call; pre-ride check, helmet every ride and replaced after a crash, start without a push, cones, chosen stop, path loop calling before passing, waiting at agreed stops). Cycling 20 is not met: `cycling-20-hands-1` (shifting gears) cannot be shown on a one-gear bike, and the horse-and-trail rules and the easy dirt trail are not covered. `cycling 10` is honest, and `next` on rung 5 points to Cycling 20.
- **Full-face helmet.** Labelled as First Rungs' own rule on rung 1 (USA BMX strongly recommends, does not require); now also labelled at the gate.
- **Rungs below the gate.** Wheels stay on the ground at rung 3; hops, manuals and gate-start drills are flat-ground only at rung 4; the start hill, jumps, drop-ins and grinds wait for rung 5. No creep. Street, dark, skitching and home-built ramps are excluded on every rung.
- **Calibration and wave two.** Shape follows Roller and Inline Skating and Mountain Biking; low rungs are concrete and welcoming with real steps between them; breadth sits at field rungs 0 to 25 (note 3). USA BMX, USA Cycling and the UCI are named as pathways and level names, not copied (note 5). Counts toward fields only.
- **Originality and automation.** No text copied from USA BMX, USA Cycling, the UCI or CPSC; BMX vocabulary only. Nothing here is done routinely by software.

## Safety Gate
The drafter's rung 5 text is the Skateboarding and Wheel Sports rung 25 gate (held in wave2-batch-02) applied to BMX. That gate already names roll-ins, airs and grinds, bikes, a USA Cycling certified coach, and no inverts before rung 70. The BMX additions only tighten it (full-face helmet, long sleeves and pants, jumps only at a track, pump track or skatepark) or name coaches of the same kind (a USA BMX certified coach, a BMX track's trained coach, beside the field's skatepark program coach). Following the Karate and Cheer Stunting precedent, this is **covered by the Skateboarding 25 gate, no separate entry**; the consolidation pass should add one line to that entry saying it applies to BMX Riding rung 5 with these additions. Options (b) and (c) were real choices; (a) is sound, and (b) is now largely met by naming the USA BMX certified coach.

## Findings, ranked
1. **USA BMX certified coach missing from the gate (fixed).** Rung 5 safety (front matter and body), ladder.yaml source, dossier.
2. **Roll-in explanation short of field `25-head-1` (fixed).** `bmx-riding-5-head-1` now includes rolling down with both wheels on the ramp.
3. **Full-face rule not labelled at the gate (fixed).** Rung 5 now says it is First Rungs' own rule.
4. **Source wording (fixed).** UCI used for "rollers" it does not mention; Try BMX pad and helmet wording loosened. ladder.yaml and dossier.

## Fixes made
All four findings above, in `ladders/bmx-riding/ladder.yaml`, `ladders/bmx-riding/rungs/first-jumps-with-a-coach.md` and `docs/dossiers/bmx-riding.md`. No can-do IDs changed.

## Ready to merge
Yes, after the fixes. Follow-ups for the consolidation pass: add `bmx-riding` to `feeds` on `skateboarding` and `cycling`; ICON-MAP row `bmx-riding,bmx-riding`; institutions.csv rows for USA BMX and the UCI if missing; one line on the Skateboarding 25 gate entry noting it covers BMX Riding rung 5 (start-hill roll-in counts as a roll-in; USA BMX certified coach and BMX track coach added; full-face helmet as First Rungs' own rule). Expert check by a USA BMX certified coach on whether the first grind belongs on a ladder most race-track riders climb.
