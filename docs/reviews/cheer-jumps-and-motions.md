# Review: Cheer Jumps and Motions 1.0.0 (skill ladder)

Written by the Independent Review (did not write the draft), on branch `parallel-02/cheer-jumps-and-motions`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 fail), `npm run check` (all checks passed, 376 ladders) and `node site/build.mjs` (376 ladders, 2866 rung pages) pass before and after the fixes. `git diff --name-only origin/main...HEAD` shows only `ladders/cheer-jumps-and-motions/`, `docs/dossiers/cheer-jumps-and-motions.md` and this review. No own icon: `icon: cheerleading` exists and is shared the same way by Cheer Stunting.
2. **Format.** Five named rungs with 5, 5, 4, 5 and 6 can-dos (25). Head, hands and heart on every rung. Every can-do starts with "Can", is observable and has a mentor check repeated in the body. IDs use the rung order (`cheer-jumps-and-motions-3-hands-2`). Required headings present, plus "Counts toward" on the last rung as on Cheer Stunting. Ways to learn use website, article, program and course kinds. Version 1.0.0, status draft, credit to First Rungs. No "kid(s)", Patrol Family idiom, hype, exclamation marks or named advisers. The only date-like text is the season in the USASF age-grid file name, already on the live Cheerleading and Cheer Stunting ladders and flagged in the dossier.
3. **Sources.** Opened with WebFetch:
   - USA Cheer, History of cheerleading: sideline yell leaders leading the crowd; megaphones, arm motions to keep time, signs and poms as tools. Confirmed.
   - USA Cheer, Sideline inclusion: an adult advisor who attends practices and games; mats and spotting for any stunting or tumbling. It does not name chants, motions or crowd leading, so the `used_for` line claimed slightly more than the page says (narrowed).
   - Nemours KidsHealth, Stretching (teens): warm up first; moving stretches before, held stretches after; no bouncing; ease back to tension, not pain. Confirmed.
   - NIDCD, Taking care of your voice: water, avoid screaming and talking over noise, vocal rest, amplification, hoarseness as a reason to see a doctor. Confirmed (also cited by live Choir Singing).
   - Already cited on live ladders, so previously checked: USA Cheer high school, safety training and school rules courses; NFHS spirit coaches responsibilities; USASF age grid; AAP HealthyChildren.org; NATA handout (Cheerleading, Cheer Stunting); CDC physical activity guidelines (Parkour); Scouting America Personal Fitness (Karate, Martial Arts).
4. **Originality.** Bodies and new can-dos are First Rungs' own words. Field-mapped can-dos repeat the Cheerleading ladder's own text on purpose. Motion and jump names are the sport's common words; NFHS, USA Cheer and USASF names are labels only. The Personal Fitness merit badge is listed as Scouting America's program, not as First Rungs' own.

## Points checked hardest
- **Counts toward Cheerleading 30, every listed ID.** The last rung maps all 18 IDs the Cheerleading dossier requires for this strand (10 head-1, hands-1, hands-2, heart-1; 15 head-2, hands-2, heart-1; 20 head-1, hands-1, hands-2, heart-1; 25 head-2, hands-2, heart-1; 30 head-1, hands-2, heart-1, heart-2), each to the right can-do. Compared each pair:
  - Word for word or wider: 10 hands-1, hands-2; 15 head-2, hands-2; 20 hands-1, hands-2, heart-1; 25 head-2, hands-2 (adds named jumps); 30 head-1 (adds "or game" notes), heart-1 (adds stretching), heart-2. 15 heart-1 and 20 head-1 swap "stunt" for "jump" or "skill", which is the same standard for this strand.
  - **10 head-1 (stunt roles, spotters, coach, approved surface).** The field can-do is knowledge only, and the ladder asks exactly that knowledge plus where to stand while teammates stunt. Honest as knowledge: nothing claims the learner has stunted, and the strand split in the field dossier puts the stunt itself (10 hands-3) on Cheer Stunting. The mentor check needed a stunt group at practice, which a sideline-only team may not have; a photo or video is now accepted (fixed).
  - **10 heart-1 and 25 heart-1.** The field asks the learner to call "ready or down" and "down or stop"; the ladder said "ready or stop" and "stop". "Down" is the call a learner standing near stunts needs too; both now include it (fixed).
  - **30 hands-2.** The field asks the jump and motion sections of a full routine (its rung title: competes in a full routine). The draft also accepted a "sideline set" at a game, a looser string of cheers below that standard. Now a full routine at a competition, halftime or showcase, or a recorded run-through of it, which still lets non-competing school teams finish (fixed in the can-do, mentor check, summary, evidence, scope and dossier).
- **Shared safety lines on every rung.** Every rung carries the Cheerleading rung 0 coached-setting text in full, plus the jump lines (coach-chosen surface; home practice only as assigned, on flat, dry, cushioned ground, never concrete, a trampoline or a wet floor). The stretching caution sat only on rung 3 and voice care only in rung 1's can-do; neither was in the shared lines the hand-off described. Both are now in the shared safety paragraph on every rung (fixed).
- **No stunts, tumbling or tosses.** Every mention is an out-of-scope statement or knowledge of roles and where to stand. Rung 4 adds the coach choosing the sideline position clear of play; rung 5 sets jump repetitions by the coach.
- **Calibration.** Rung 1 is Cheerleading 5 in substance (concrete for a first clinic); rungs 2 to 5 match field 10, 15, 20 and 25 to 30, with real steps between them, inside wave-two note 3's 0 to 30 range. Same shape as the live sibling Cheer Stunting. Governing bodies named as labels and pathways (note 5); counts toward a field only.
- **Automation check.** Sound: reading a score sheet, choosing the chant for the moment and leading a live crowd stay human work.

## Findings, ranked
1. **30 hands-2 accepted a sideline set**, below the field's full routine (fixed).
2. **Stretching and voice-care cautions missing from the shared safety lines** on most rungs (fixed on all five).
3. **"Down" call missing** from the can-dos mapped to 10 heart-1 and 25 heart-1 (fixed).
4. **10 head-1 mentor check assumed a stunting team** (fixed with a photo or video alternative).
5. **Sideline inclusion source over-claimed** chants and crowd leading (narrowed in `ladder.yaml` and the dossier).
6. **Season in the USASF file name.** Shared with live ladders; follow-up.

## Fixes made
- `ladders/cheer-jumps-and-motions/rungs/*.md`: stretching and voice-care lines in the shared safety paragraph on every rung; `2-heart-1` and `4-heart-2` include "down"; `2-head-1` mentor check; `5-hands-2` to a full routine with its mentor check, summary and evidence (IDs unchanged).
- `ladders/cheer-jumps-and-motions/ladder.yaml`: summary and scope drop "sideline set"; sideline inclusion `used_for` narrowed.
- `docs/dossiers/cheer-jumps-and-motions.md`: top-rung note, safety note, sources opened in review, open question wording.

## Safety Gate
None. Agree with the drafter: ground jumps on a coach-chosen surface fall within the Cheerleading rung 0 coached-setting pattern, and nothing here reaches the Cheerleading rung 25 gate.

## Ready to merge
Yes, after the fixes, as a draft. Follow-ups for shared files: add `cheer-jumps-and-motions` to `feeds` on `cheerleading`; replace the season-named USASF age-grid link on this and the Cheerleading and Cheer Stunting ladders with a stable USASF page when available.
