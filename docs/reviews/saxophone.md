# Review: Saxophone 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #686, branch `skills-wave/saxophone`, skills wave batch 03, line 1. Same five-rung shape as the batch 01 instruments (Violin, Cello, Flute, Clarinet, Trumpet).

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `origin/main` merged into the branch with a normal merge. `npm run check` passes locally (all checks passed). Local `npm test` and `node site/build.mjs` runs were killed (SIGKILL) by memory pressure from many parallel jobs on this machine, so the GitHub `checks` run (npm test, check, build) is the record and must be green before landing.
2. **Format.** Five named rungs, 25 can-dos (5 on each), Head, Hands and Heart on every rung, IDs by rung order, every can-do starts with "Can" and is yes/no observable. Required headings and three or more kinds of ways to learn on every rung.
3. **Calibration and step sizes.** Assembly and first sounds, left-hand notes and tunes by ear, reading and the octave key, tone and the low notes, a band or jazz ensemble seat: the batch 01 steps. **Top rung fully meets Wind and Brass rung 20** (short pieces from notation in written G, C and D majors, modest range, articulation, a beginning ensemble seat, about Grade 1 to 2) **and Music Performance rung 20**; rung 30 not claimed.
4. **Accuracy.** Alto in E flat, written C sounding the E flat a major sixth lower; written G major as concert B flat and written D major as concert F; octave key from the fourth-line D; low D to fourth-line D and low E to top-space E on one fingering; mouthpiece further onto the cork raises pitch. All correct.
5. **Voice.** "The learner" throughout; "kids" only inside a Noisy Planet URL. No ages, percentages, hype or Patrol Family words.
6. **Originality.** Spot-checked against the RCM Saxophone Syllabus page and the ABRSM woodwind specification link (PDF refused by the proxy, unverified): no shared seven-word run.
7. **Links.** Every URL curled. The RCM shop product page returned 404 (fixed below). 403 from bot blocks on ldh.la.gov, nafme.org and musicforall.org, and no answer from noisyplanet.nidcd.nih.gov; all reused from live ladders, marked unverified.
8. **Icon.** `icon: wind-and-brass`, the parent's icon (it reads as a saxophone).
9. **Safety.** Mouthpiece and reed hygiene, strap and posture, lip fatigue, recordings kept in the family, adult-run performances: all `tier: note`, the batch 01 pattern. No Safety Gate; nothing for Jordan.

## Fixes made
- Dead link: `https://shop.rcmusic.com/products/saxophone-syllabus-2014-edition` (404) replaced with the RCM Teacher Portal page for the same syllabus, `https://teacherportal.rcmusic.com/Resources/Syllabus-Saxophone` (200, "Saxophone Syllabus: 2014 Edition & Errata"), in `ladder.yaml`, rungs 3 and 5 and the dossier; titles updated.

## Held for Jordan
None.

## Follow-ups (consolidation pass)
- `feeds` back-links on Wind and Brass and Music Performance; ICON-MAP row `saxophone,wind-and-brass`.
