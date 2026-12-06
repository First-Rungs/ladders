# Review: Roller and Inline Skating 1.0.0 (skill ladder)

Written by the Independent Review (did not write the draft), on branch `parallel-02/roller-skating`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (156 pass, 0 fail), `npm run check` (359 ladders, all pass) and `node site/build.mjs` (359 ladders, 2735 rung pages) pass before and after the fixes. `git diff --name-only origin/main...HEAD` shows only `ladders/roller-skating/` and `docs/dossiers/roller-skating.md`, plus this review. No icon file: the ladder shares `icon: skateboarding`, which exists and fits, since the ladder counts toward that field.
2. **Format.** Four named rungs, six can-dos each (24), head, hands and heart on every rung; IDs use the rung order (`roller-skating-<order>-<facet>-<n>`); every can-do starts with "Can" and has a mentor check, repeated in the body; required headings present; three or more kinds of ways to learn on every rung; version 1.0.0, status draft, `external_standard: null`; `counts_toward` names a field only (`skateboarding` 20).
3. **Voice.** "The learner" throughout; no "kid(s)", exclamation marks, emoji, hype, Patrol Family idiom, ages, points or percentages; no dates, months or years (days of the week in scenes only, as on live ladders); no named adviser.
4. **Sources opened in review (4 fetches).**
   - **CPSC, Which helmet for which activity (PDF): opened.** A CPSC-compliant bicycle helmet may be worn for recreational in-line or roller skating; the table row "Roller and In-line Skating, Aggressive/Trick" names a skateboard helmet (ASTM F1492, Snell N-94); fit level, comfortable and snug; a single-impact (bicycle) helmet is replaced after an impact even with no visible damage; a skateboard helmet is replaced if visibly damaged. The draft said "trick and skatepark skating"; the brochure says aggressive or trick. Applying it to all park skating is a sound First Rungs choice and is now labelled as such (fixed). The damage rule for skateboard helmets was added.
   - **AAP HealthyChildren, In-line skates safety: opened.** Helmet, knee and elbow pads and wrist guards as standard equipment, always worn; comfortable boot with a snug, supported ankle; learn on flat, open paved surfaces free from traffic; avoid heavy traffic; right side of paths and sidewalks, pass on the left; yield to pedestrians; technique and speed progress together; parents set rules for when and where. It does not explain why wrist guards matter and does not say "stay out of streets" (finding 1).
   - **Roller Skating Association International, Learn to Skate program: opened.** Led by certified Learn to Skate instructors; posters, skills set, evaluation sheets and certificates for each level; levels not named. Matches the dossier and the rung 1 credentials note.
   - **USA Roller Sports, Sport disciplines: opened.** Figure skating, culture roll, slalom and freestyle, inline hockey, rink hockey, roller derby, speed skating. Used as labels only, correctly.
   - **Previously checked:** USA Roller Sports certification requirements and USA Skateboarding coaches certification are cited on the live Skateboarding and Wheel Sports ladder; not reopened.

## Points checked hardest
- **Mapping to field rungs 0 to 20, can-do by can-do.** Field 0 (gear, helmet fit, stand on wheels, stop on call): rung 1. Field 5 (why fall low, short roll, practice fall, one stop, get up calmly): rung 1, stop at rung 2. Field 10 (pre-ride check, where to ride, cone weave to a chosen stop, hazards): rung 2; but `10-heart-1` (warn walkers before passing, pass on the left) was met only as an explanation at rung 3 (fixed: added to `roller-skating-2-heart-1`). Field 15 (posted rules, park parts, tight turn-around, speed control on a slope, wait for a gap): rungs 3 and 4. Field 20 (etiquette, roll up and pump a low feature, two-footed hop, a part changed with a tool, encourage and share): rung 4; the draft's etiquette dropped "signal before rolling in" (fixed). With these two fixes the ladder fully meets field rung 20, and `next` correctly points to field 25.
- **Rung 4 against the rung 25 gate.** The roll-up is from the flat only, the hop is on flat ground over a chalk line, and "Not yet" names heading for the bowl or rails and trying a drop-in without a coach. One gap: rolling up a small quarter pipe and pumping it can carry a skater to the coping, where stalls and fakie re-entries begin. Fixed: the safety entry now says turned back below the coping. No drop-in, air, grind or rail is taught or described. No creep.
- **Helmets and wrist guards.** See sources. The draft credited the skatepark helmet line to CPSC more broadly than the brochure says, and `1-head-1` claimed wrist guards "matter most", which neither source says (fixed to "matter when a skater falls forward onto the hands"). AAP's always-wear rule supports "every session".
- **Where to skate.** The draft's no-street rule was credited to AAP by juxtaposition, the same issue the Skateboarding review fixed, and it left out the quiet sidewalk and set-back driveway that field rung 10 allows. Fixed: field wording adopted, the rule labelled as First Rungs' own, AAP cited for what it says.
- **Calibration.** Same shape as Ice Skating (four rungs, first steps, glide and stop, backward and crossovers, capstone); one finer rung higher because the capstone reaches the park. Low rungs are concrete and welcoming, with real steps between them. Breadth at field 0 to 20 fits WAVE-2 note 3. USA Roller Sports and USA Skateboarding named as pathways, not copied (note 5).
- **Safety Gate.** Agree none is needed: rink and trail work sits under adult supervision and lessons, and every first drop-in, air and grind is left to the field's approved rung 25 gate, which rung 4 points to.
- **Originality and automation.** No text copied from AAP, CPSC, RSA or USARS; skating vocabulary only. Nothing here is done by software.

## Findings, ranked
1. **No-street rule attributed to AAP, and stricter than the field (fixed).** Rung 2 can-do, safety entry, ladder.yaml and dossier.
2. **Field 10 passing courtesy not met as a doing (fixed).** `roller-skating-2-heart-1`.
3. **Park helmet line overstated the CPSC brochure; skateboard-helmet replacement rule missing (fixed).** Rungs 1 and 4, ladder.yaml.
4. **Coping boundary at rung 4 unstated (fixed).**
5. **"Signal before rolling in" missing from etiquette (fixed).**
6. **"Wrist guards matter most" unsourced (fixed).**
7. **T-stop at rung 3 for quad skaters and RSA Learn to Skate levels (open, for expert review).** Dossier lists both.

## Fixes made
- `rungs/first-rolls.md`: `1-head-1` wording; `1-hands-1` safety entry and body (CPSC wording, both helmet replacement rules).
- `rungs/glide-steer-stop.md`: `2-head-2` adds quiet sidewalk and set-back driveway, stop and walk across; safety entry labelled First Rungs' own and AAP cited accurately; `2-heart-1` adds calling out and passing on the left; mentor checks updated.
- `rungs/first-skatepark-sessions.md`: `4-head-1` adds signal; `4-hands-1` safety turned back below the coping, helmet line reworded.
- `ladder.yaml` sources `used_for` (AAP, CPSC) and dossier AAP line aligned.

## Ready to merge
Yes, as Draft. No Safety Gate for Jordan: the ladder stops below the approved Skateboarding and Wheel Sports rung 25 gate. Follow-ups for the consolidation pass: ICON-MAP row `roller-skating,skateboarding`; add `roller-skating` to `feeds` on `skateboarding`; institutions.csv candidate Roller Skating Association International. Status stays draft until a certified Learn to Skate instructor or USA Roller Sports coach reviews it.
