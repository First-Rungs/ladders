# Review: Cheer Stunting 1.0.0 (skill ladder)

Written by the Independent Review (did not write the draft), on branch `parallel-02/cheer-stunting`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (156 pass, 0 fail), `npm run check` (all checks passed, 359 ladders) and `node site/build.mjs` (359 ladders, 2736 rung pages) pass before and after the fixes. `git diff --name-only origin/main...HEAD` shows only `ladders/cheer-stunting/`, `docs/dossiers/cheer-stunting.md` and this review. No own icon: the ladder uses `icon: cheerleading`, which exists, as the dossier explains.
2. **Format.** Five named rungs with 5, 4, 5, 5 and 6 can-dos (25 in the files; the hand-off said 26). Head, hands and heart on every rung. Every can-do starts with "Can", is observable and has a mentor check repeated in the body. IDs use the rung order (`cheer-stunting-3-hands-2`). Required headings present, plus a "Counts toward" section on the last rung. Ways to learn use website, article, program and course kinds. Version 1.0.0, status draft, credit to First Rungs. No "kid(s)", Patrol Family idiom, hype, exclamation marks, dates or named advisers in the text. Two USASF URLs carry a season in the file name; one is already on the live Cheerleading ladder, and the dossier flags both for a stable page later.
3. **Sources.** Opened with WebFetch:
   - NFHS, Spirit coaches responsibilities: new skills approved by the coach first; no partner stunt until each step of the progression is mastered; spotters focus on head, neck and shoulders and never give primary support; better to come down from a poorly built stunt than force it. Confirmed for rungs 1 to 4.
   - USASF cheer rules: definitions of prep level, extended stunt, cradle and spotter as the ladder uses them; stunts never on concrete, asphalt, wet or uneven surfaces. Stunt height row: Level 1 "Prep level two leg (may immediately pass through an extended position)"; Level 2 "Prep level single leg ...; Above prep level two leg"; spotters required above prep level; Level 1 pyramids allow a two-leg extended stunt only when braced. The draft's "two-leg extended stunts are not allowed at Level 1" missed the braced pyramid case (fixed).
   - Children's Hospital Colorado, Cheerleading safety tips: trained spotters, wet grass or turf named as a hazard, mats encouraged for new stunts. Confirmed.
   - Already on the live Cheerleading ladder, so previously checked: USA Cheer high school, safety training and school rules pages; NFHS Learn Cheer and Dance Safety Certification; USASF age grid; AAP HealthyChildren.org; NATA handout.
4. **Originality.** Can-dos and bodies are First Rungs' own words. The field-mapped can-dos repeat the Cheerleading ladder's own text on purpose. Stunt names (prep, elevator, liberty, cradle, pop-down) are the sport's common words; NFHS, USA Cheer and USASF names are labels only. Nothing from a rule book or merit badge is reproduced.

## Points checked hardest
- **Counts toward Cheerleading 30, every listed ID.** Compared each of the 16 IDs in the Cheerleading dossier (10 head-1, hands-3, heart-1; 15 head-1, hands-1, heart-1; 20 head-1, hands-3, heart-1; 25 head-1, hands-1, heart-1; 30 head-1, hands-1, heart-1, heart-2) with the mapped can-do. Rung 15 and most of 10, 20, 25 and 30 match word for word or ask more (rung 1's roles list adds the side base; rung 2 adds holding for the coach's counts; rung 5 asks the extended stunt where the field allows a braced pyramid instead, and asks the section at a competition or showcase). Two shared can-dos were narrower than the field: `cheerleading-20-heart-1` says "a skill falls" and the ladder said "a stunt falls"; `cheerleading-25-heart-1` says "a stunt or jump feels unsafe" and the ladder said "a stunt feels unsafe". Both now cover any skill (fixed), so every listed ID is fully met. The mapping list on the last rung page is correct.
- **Rung 25 gate word for word: confirmed.** The `cheer-stunting-5-hands-1` safety text was compared by script with `cheerleading-25-hands-1`: identical. The rung 30 competition line is carried on `cheer-stunting-5-hands-2`.
- **Rung 0 coached-mat lines on every rung: fixed.** Rung 1 carried them with one sentence dropped (USA Cheer training required by many school bodies). Rungs 2 to 5 only pointed back to rung 1, rung 2 with a shortened list missing the forms and health-condition line. Each rung page now carries the full text, as Tumbling does on every rung with the Gymnastics rung 0 text, so a parent reading any one rung sees all of it.
- **No tosses, flips in stunts or inversions: confirmed.** Every mention is an out-of-scope statement. Rung 4 says it stays at prep level or below. The scope line said pyramids "beyond a braced prep-level pyramid" were out, implying a braced pyramid was in, though no can-do teaches one; it now says pyramids belong to Cheerleading from rung 25 (fixed).
- **Calibration.** Rung 1 keeps the flyer's foot on the floor and is concrete for a first practice; rung 2 is the field's rung 10 first low stunt; rungs 3 and 4 match field 15 and 20; rung 5 meets 25 and 30. Real steps between rungs. Sits in wave-two note 3's range (0 to 30) and names governing-body pathways as labels (note 6).
- **Safety.** A coach trained in cheer safety is named on every rung, the safety-certified coach with sign-off at rung 5, a parent's word not enough. The load-in drill and cradle descriptions explain roles, not technique to try alone. Concussion stop and clearance at rung 4 and in the gate.
- **Automation check.** Sound; reading a score sheet and judging readiness stay human work.

## Findings, ranked
1. **Two shared can-dos narrower than the field IDs they map to** (`4-heart-1`, `4-heart-2`) (fixed).
2. **Rung 0 safety lines abbreviated or only referenced on rungs 2 to 5**, with one sentence missing on rung 1 (fixed).
3. **USASF Level 1 statement missed the braced pyramid case** (fixed on rung 5 Credentials and in the dossier).
4. **Scope implied a braced prep-level pyramid was in the ladder** (fixed).
5. **Can-do count is 25, not 26** as the hand-off said. Informational.
6. **Season in the USASF file names.** Same pattern as the live Cheerleading ladder; replace with stable pages at the next revision (follow-up).

## Fixes made
- `ladders/cheer-stunting/ladder.yaml`: scope line on pyramids, tosses, flips and inversions.
- `ladders/cheer-stunting/rungs/*.md`: full Cheerleading rung 0 safety text on every rung; `cheer-stunting-4-heart-1` and `cheer-stunting-4-heart-2` widened to any skill (IDs unchanged); rung 5 Credentials USASF level note.
- `docs/dossiers/cheer-stunting.md`: pyramids scope, USASF level note, sources opened again in review.

## Safety Gate
No separate entry. The rung 5 gate is the Cheerleading rung 25 gate word for word, as karate, taekwondo and judo were covered by the Martial Arts 25 gate. Agree with the drafter's option (c): rule it with the Cheerleading entry; if Jordan picks (b) there, this ladder takes the same line.

## Ready to merge
Yes, after the fixes, as a draft. Follow-ups for shared files: add `cheer-stunting` to `feeds` on `cheerleading`; replace the season-named USASF rule and age-grid links on both ladders with stable USASF pages when available.
