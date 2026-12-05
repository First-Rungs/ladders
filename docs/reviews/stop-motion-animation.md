# Review: Stop-motion Animation 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #268, branch `parallel-06/stop-motion-animation`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** CI `checks` passed on the draft commit, so no merge of `origin/main` was needed. Locally `npm ci`, `npm test`, `npm run check` (196 ladders, all pass) and `node site/build.mjs` (196 ladders, 1589 rung pages) pass before and after the fixes. The branch changes only `ladders/stop-motion-animation/`, `docs/dossiers/stop-motion-animation.md` and this review. `api/_ladders.js` is unchanged.
2. **Sources.** Opened: BFI "Learn how to animate at home" (stop-motion video tutorials with a phone or tablet, with primary-level workshop guides: confirmed); Open Library OL34595069M (Susannah Shaw, Stop Motion, Taylor & Francis, 2012 edition: confirmed, and the publisher note now names the edition); Scouting America Animation merit badge (five of the twelve principles, projects in two techniques chosen with a counselor, techniques not named on the page, animation in our world, three careers: confirmed as the dossier states); Common Sense Education digital citizenship (confirmed). `https://www.cateater.com/` returns 302 to `https://www.stopmotionstudio.com/`, which is the Stop Motion Studio site (onion skinning, frame timing, many platforms): the link was replaced on every rung. Not opened in this review, reused from live, reviewed ladders (Animation, Filmmaking): extension.umn.edu, co4h.colostate.edu, intofilm.org, Khan Academy Pixar in a Box, WorldCat (Williams), shotcut.org, creativecommons.org, freemusicarchive.org, copyright.gov/ai. These are unverified by this review.
3. **Originality.** Can-dos, summaries and bodies are First Rungs' own wording. Several can-dos repeat the Animation and Filmmaking field ladders' wording on purpose, to show the match; that is First Rungs' own text. Nothing is taken from the merit badge; it is cited as Scouting America's and listed only as a program.
4. **Template and voice.** Five named rungs, 4 to 6 can-dos each, head, hands and heart on every rung, IDs by rung order, each can-do starts with "Can" and has a mentor check. "The learner" throughout. No "kid", hype, exclamation marks, ages, percentages or Patrol Family words; "4-H club meeting" is the program's own term.
5. **Calibration.** See below. Rung logic (First Frames, Steady Rig, Puppets and Motion, Scenes and Sound, Finished Short) steps up cleanly; each rung adds one strand.
6. **Safety.** No Safety Gate is needed. Entries now copy Animation's exactly: rung 5 (device set up by a parent, nothing posted) at First Frames; rung 10 (screen time) and rung 20 (lamps) at Steady Rig, now as two entries; rung 25 (craft tools; private reference) at Puppets and Motion, with "Lamps follow rung 20" adapted to "Lamps follow the Steady Rig rung"; rung 30 (online sharing) at Finished Short. Animation 40's dialogue-permission entry was added to the lip-sync can-do. Nothing unsafe is suggested without supervision.
7. **Automation check.** Sound. 5-head-2 has the learner judge frame blending, generated music and AI image tools; 5-hands-3 credits any AI tool; posing, timing and set building stay handwork.

## Points checked hardest
- **counts_toward Animation 10: kept, with a follow-up.** `animation-15-hands-2` reads "Can make a short scene in Scratch or ScratchJr in which a character changes costumes and waits between them so its movement has a clear rhythm." The wording names the tools; it genuinely requires a coding tool. Adding a Scratch can-do here was considered (for example loading stop-motion photos into Scratch as costumes and changing the waits). It would be a forced detour from a stop-motion taster, and every rung is already near or at six can-dos. The honest choice is to claim 10 and state the gap, as the scope already does. Every other can-do of Animation 15, 20 and 25 was checked and is met (with the two wording fixes below). Follow-up for the Coordinator: widen `animation-15-hands-2` in a minor version of Animation to "in Scratch, ScratchJr or a stop-motion app, ... holds or waits between poses so its movement has a clear rhythm"; this ladder then meets Animation 25 whole and `counts_toward` should move to 25 (and rung 5 `next` to Animation 30).
- **Animation 0 to 25 mapping.** Every can-do of 0, 5 and 10 is met by the dossier's named can-do. Two gaps were found and fixed: Animation 20-head-2 covers "characters, music and pictures", and 4-head-3 left out pictures; Animation 25-hands-3 asks the learner to act out the movement, and 3-hands-3 had the learner film another person only. 3-hands-3 now has the learner act the hop or walk for a partner to record, then record the partner.
- **Filmmaking 0 to 20 mapping: met, counts_toward 20 confirmed.** Filmmaking 30 is rightly not claimed (rule of thirds and angles, tripod pan).
- **Braced-phone reference and Filmmaking 0/10 hands-1: met after the fix.** Filmmaking 10-hands-1 itself allows "holding still or bracing on something" and keeping the subject in frame; the reference can-do matches it. Filmmaking 0-hands-1 asks for a phone held in both hands; the reworded can-do says "held steady in both hands or braced" and records a partner, so it now meets both. The adult-beside condition at Filmmaking 0 is a safety condition for a first recording, not part of the skill.
- **4-heart-1 and Filmmaking 20-heart-1: met.** In stop-motion the performers are the animator who moves the puppet and the voice actor; "camera operator, animator and voice actor" with gear shared fairly is the stop-motion form of "camera operator and actor". A pair working on one scene is directly observable.
- **First-level lip sync on the top rung: reasonable, now bounded.** Swapping a few replacement mouths to one line is a common first stop-motion exercise and needs no acting. Animation 40-hands-1 asks for lip sync with head and body acting and breaking dialogue into a full set of mouth shapes, which is far more. The can-do now says "one recorded line" and "a small set of ... mouths, such as closed, open and round", the scope says this is a first taste below Animation 40, and Animation 40's permission entry for recorded voices was added.

## Findings, ranked
1. **3-hands-3 did not meet Animation 25-hands-3 (learner acts) or plainly Filmmaking 0-hands-1 (phone held in both hands) (fixed).** Reworded, with its mentor check and the rung's example.
2. **4-head-3 omitted "pictures" from Animation 20-head-2 (fixed).**
3. **Stop Motion Studio link redirects (fixed).** `cateater.com` replaced with `https://www.stopmotionstudio.com/` on every rung and in the dossier. The Animation ladder still uses the old link (follow-up).
4. **Lip-sync can-do unbounded against Animation 40 (fixed).** Narrowed, scope note added, voice-permission safety entry added from Animation 40.
5. **Rung 2 safety merged two Animation entries and dropped a sentence (fixed).** Split into the lamp entry (Animation 20) on 2-hands-1 and the screen-time entry (Animation 10) on 2-hands-2, word for word.
6. **Open Library publisher note (fixed).** Now names Focal Press (Taylor & Francis) and the 2012 edition.
7. **Animation 15-hands-2 caps the claim at 10 (open; follow-up above).**
8. **Animation `feeds` back-link and Filmmaking `feeds` back-link (open; consolidation pass).**

## Fixes made
- `ladders/stop-motion-animation/rungs/*.md`: Stop Motion Studio URL; 3-hands-3 and its example; 4-head-3; 5-hands-1 and a safety entry; rung 2 safety split.
- `ladders/stop-motion-animation/ladder.yaml`: scope note on lip sync; Open Library source note.
- `docs/dossiers/stop-motion-animation.md`: mapping notes for the reworded can-dos; Stop Motion Studio link.

## Ready to merge
Yes, as a Draft. No Safety Gate.
