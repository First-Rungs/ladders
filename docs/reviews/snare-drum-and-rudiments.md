# Review: Snare Drum and Rudiments 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #680, branch `skills-wave/snare-drum-and-rudiments`, skills wave batch 04, line 1.

**Verdict: PASS**

## Checks
1. **Build and tests.** `origin/main` merged into the branch with a normal merge. CI checks passed; local run killed for memory (`npm test`, `npm run check` and `node site/build.mjs` were not completed locally). Corrected 6 Dec 2026. Against main the branch changes only `ladders/snare-drum-and-rudiments/`, its dossier and this review.
2. **Format.** Five named rungs (within 3 to 5), 30 can-dos (6 on each), Head, Hands and Heart on every rung, IDs by rung order, every can-do starts with "Can" and is a yes/no observation with its own mentor check. Required headings present; three or more kinds of ways to learn on every rung.
3. **Calibration and step sizes.** Pad and grip, then strokes and the first rudiments, then rolls, flams and drags, then reading with dynamics, then a seat in the section: even steps, each a few months of weekly lessons. **Top rung fully meets Drums and Percussion rung 20** on its classical snare drum route (graded snare drum at about Grade 1 to 2, a short study from notation, a beginning ensemble seat) **and Music Performance rung 20** (steady part in an ensemble, a prepared performance with recovery after a slip, practice planning, listening back). Rung 30 is not claimed.
4. **Accuracy.** PAS's four rudiment families (rolls, diddles, flams, drags), closed (multiple-bounce) against open double-stroke roll, roll slashes on the stem, matched grip and its fulcrum, the snare throw-off: correct.
5. **Voice.** "The learner" throughout; no "kid"/"kids", ages, percentages, hype or Patrol Family words.
6. **Originality.** Spot-checked against PAS International Drum Rudiments (pas.org/resources/rudiments) and Vic Firth Percussion 101: no shared seven-word run. The rudiment sheet is named and linked, never reproduced.
7. **Links.** Every URL curled. 200 for all but: musicforall.org, nafme.org PDF (403, bot block; both reused from live ladders) and noisyplanet.nidcd.nih.gov (no answer through this proxy; reused from live ladders). Marked unverified here, not broken.
8. **Icon.** `icon: drums-and-percussion`, the parent field's icon, as `brand/ICONS.md` allows for a skill that is the field's natural first step.
9. **Safety.** Hearing, wrist strain, cracked sticks, heavy cases, audience play at adult-run events: all `tier: note`, as on Drum Kit Basics, Marching Band and the batch 01 instruments. No Safety Gate needed; nothing for Jordan.

## Findings
- Minor, not fixed: four rungs repeat a parent note in the body Safety list against a second can-do (for example 4-hands-2) that has no matching front-matter entry. The build shows these as prose under Safety, as on Futsal; harmless.

## Fixes made
None.

## Held for Jordan
None.

## Follow-ups (consolidation pass)
- `feeds` back-links on Drums and Percussion and Music Performance; ICON-MAP row `snare-drum-and-rudiments,drums-and-percussion`.
