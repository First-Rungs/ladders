# Review: Recorder 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #496, branch `parallel-06/recorder`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `origin/main` (with Wind and Brass Instruments, #471) merged into the branch with a normal merge. `npm ci`, `npm test` (194 pass, 0 fail), `npm run check` (all pass, 400 ladders) and `node site/build.mjs` (400 ladders) pass after the fixes; `api/_ladders.js` unchanged. Against main the branch changes only `ladders/recorder/`, `docs/dossiers/recorder.md` and this review.
2. **Format.** Five named rungs, 24 can-dos (4, 5, 5, 5, 5), head, hands and heart on every rung, IDs by rung order (`recorder-4-hands-3`), every can-do starts with "Can", is yes/no observable and has a mentor check. Required headings present. 3 or more kinds of ways to learn on every rung.
3. **Voice.** "The learner" throughout; no kid or kids, ages, percentages, exclamation marks, hype, dates or Patrol Family words. The Music merit badge is cited as Scouting America's and never used as a title of this ladder.
4. **Sources.** Opened: ARS free beginner classes, ARS instructional videos, ARS learning resources and ARS plastic recorder care pages; ABRSM Woodwind Practical Grades specification from 2026; Trinity woodwind page and woodwind syllabus (resource 7385); Louisiana Department of Health infection control PDF; Cal Poly University Bands instrument hygiene page; musictheory.net; The Musician's Way; TonalEnergy; Coursera (Berklee, Developing Your Musicianship); Scouting America Music merit badge. All load. Claims checked against them below.
5. **Originality.** Can-dos, summaries and bodies are First Rungs' own wording; the ARS care advice is summarized, not copied; no exam syllabus text appears.
6. **Automation check.** Sound: tuner and fingering apps are tools the learner checks by ear (4-heart-1); holding a part, blending and tuning to a group stay human.
7. **Icon.** `icon: wind-and-brass`. The parent icon reads as a saxophone (Wind and Brass review), a woodwind, so sharing it for the natural first woodwind is acceptable. The dossier called it "a brass bell"; corrected. A recorder icon is a follow-up, not needed now.

## Points checked hardest
- **counts_toward Wind and Brass Instruments 20: kept (fallback 10).** Rung 20's summary asks for short pieces from notation in a few keys and a modest range, with clean tonguing and slurs, a steady pulse and a clear tone, and places ABRSM and Trinity Grades 1 and 2 there. The top rung meets each part (3-hands-2 and 4-hands-2 from notation; C, G and F majors across low C to the upper G; tonguing on rung 1, slurs on 4-hands-2; pulse and tone throughout; a school or family performance on 5-hands-2). Recorder is itself a mapped route: ABRSM examines descant recorder at Grades 1 to 5 (no Initial Grade for woodwind), and Trinity's syllabus lists Recorder Initial to Grade 8, with descant or treble allowed from Initial to Grade 5. This is the plain one-route case, as on Drum Kit Basics and Singing Basics. Placing ABRSM and Trinity Grade 1 at about rung 5 is honest, with the caveat already stated (Grade 1 also asks for scales from memory, sight-reading and aural tests). Rung 30 (Grade 3, longer pieces in more keys, wider range) is rightly not claimed. If a maintainer reads 20 strictly, Wind and Brass 10 (Trinity Initial) is met by rung 3.
- **Music Performance 20 met whole.** Every can-do of rungs 0, 10 and 20 maps to a recorder can-do, as the dossier lists, and still does after the rewording: 0 (2-head-1, 1-hands-2 and 2-hands-1, 2-hands-2, 2-heart-1); 10 (1-head-1, 2-head-1, 1-hands-1, 2-hands-1, 1-heart-1); 20 (3-head-1, 3-hands-2, 3-hands-3, 5-hands-1, 3-heart-1). Rung 30 not met: playing a melody back by ear, writing down one's own piece and getting music legally are not taught.
- **Music accuracy.** Baroque (English) fingering: B, A, G with the left thumb and first one, two, three fingers, left hand on top, pads of the fingers, right thumb behind: correct. "Blowing harder makes a recorder go sharp": correct for a fixed-windway instrument, and the ladder's teaching (show loud and soft by articulation and phrasing) is standard. Thumb-hole pinching (the thumb bent so the nail leaves a small gap) for the upper notes: correct; upper E is the first pinched note. Range claims had two errors (fixed, finding 1) and a tuning can-do asked for something not done at this level (fixed, finding 2). The mentor check for rung 3 asked for G and F major scales, which run into pinched notes taught only on rung 4 (fixed).
- **Overlap with Ukulele and Singing Basics.** Three recorder can-dos copied or closely followed Ukulele's wording for the shared Music Performance can-dos (fixed, finding 3). Singing Basics' wording was not duplicated.
- **Safety and the held entry.** Hygiene claims are supported: Louisiana asks for individual recorders or mouthpieces where possible, disinfection of any shared mouthpiece, and no playing with visibly active cold sores or upper respiratory infections; Cal Poly asks for one's own instrument and mouthpiece where possible and sanitizing between players; ARS says to wash the head joint in warm soapy water only if needed, rinse and air-dry, and never use solvents. Audience play is acoustic; the AP35 terms apply only if an event uses a microphone. The rung 5 safety text now matches Singing Basics (power, speaker and cable positions; the learner runs a system only after their own AP35 sign-off). No new Safety Gate.
- **ARS free classes.** The page says "Anyone is welcome" and does not mention children; the recorder (soprano, tenor or alto) varies by class. Labels now say the classes are open to anyone and not written for children, to check the class uses a soprano, and that a parent arranges registration and sits in.

## Findings, ranked
1. **Range errors (fixed).** Rung 3 head-1 and its summary said "middle C to the D above the staff"; the D the learner has is on the fourth line (the D above the staff would be above the upper G of rung 4). Rung 4 hands-1 said "from the E above the staff"; upper E is in the top space. Both corrected; the scope's order ("then low E and D") now matches the rungs (the C and D above B, A and G), and the scope notes that the descant sounds an octave above the written note.
2. **Rung 4 tuning can-do inaccurate (fixed).** It asked the learner to keep a tuned A steady at a stronger dynamic "by adjusting breath and shading a hole, not by blowing harder", which is self-contradictory and asks for shading, a later technique. Now: tune the A by moving the head joint, hold it on an even breath, and show how a firmer breath pulls it sharp and a weaker one flat.
3. **Wording duplicated from Ukulele (fixed).** 2-head-1 was word for word Ukulele's rhythm-and-contrast can-do; 2-heart-1 and 3-hands-3 closely followed Ukulele's; 3-heart-1 followed Bugling's. All four reworded, still meeting the Music Performance can-dos they map to; 3-hands-2 lightly reworded.
4. **ARS class labels overclaimed fit for young learners (fixed).** See above.
5. **Rung 3 mentor check beyond the rung (fixed).** Asked for G and F major scales, which need pinched upper notes; now asks for a G major tune with F sharp and an F major tune with B flat.
6. **Merit badge label (fixed).** "May work on with any instrument" is not stated on the page; now "whose requirements ask the learner to play or sing rather than naming an instrument".
7. **Dossier stale (fixed).** It described #471 as unmerged and the parent icon as a brass bell; updated, with a short review section.
8. **Not changed, recorded.** TonalEnergy's "(paid)" label is reused from live ladders; its page states no price. 1-heart-1 keeps Music Performance 10's "a few minutes most days with a reminder", as Bugling does.

## Fixes made
- `ladders/recorder/rungs/*.md`: findings 1 to 6; rung 5 safety aligned with Singing Basics.
- `ladders/recorder/ladder.yaml`: scope ranges and sounding octave; Trinity, ARS, Louisiana and Cal Poly `used_for` notes made exact.
- `docs/dossiers/recorder.md`, `ladders/recorder/CHANGELOG.md`: updated to match.

## Follow-ups
- Add `recorder` to `feeds` on Wind and Brass Instruments and Music Performance; ICON-MAP row `recorder,wind-and-brass`.
- Optional: draw `icons/recorder.svg` (a straight, plain tube) if the Coordinator wants it told apart from the saxophone-like parent icon.
- Optional: Society of Recorder Players (UK) as a ways-to-learn or institutions entry once opened.

## URLs unverified
- None among the ladder's links. TonalEnergy's price is not stated on its page.
