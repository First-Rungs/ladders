# Review: Home Recording 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #171, branch `parallel-06/home-recording`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** CI's `checks` job failed on the draft commit because the branch was behind main (the can-do ID comparison with the base saw ladders the branch lacked). `origin/main` was merged in first. Then `npm ci`, `npm test` (117 pass, 0 failures), `npm run check` (111 ladders, all pass, also with `BASE_REF=origin/main`) and `node site/build.mjs` (111 ladders) pass, before and after the fixes. The draft changes only `ladders/home-recording/` and `docs/dossiers/home-recording.md`; this review adds `docs/reviews/home-recording.md`. `api/_ladders.js` did not change. No icon file; `icon: audio-production` points at the parent field, which is right for its natural first step.
2. **Sources.** Opened with WebFetch (curl is refused by the sandbox proxy). Shure, How to Record and Mix Vocals: confirmed (keep the distance constant, pop filter for plosives, a duvet or thick blanket behind the singer, portable reflection filters). Audacity Manual, Noise Reduction: confirmed (a noise profile from a noise-only region, the lowest value that reduces the noise to an acceptable level, artifacts that can be more objectionable than the noise). Scouting America, Radio merit badge: confirmed (Radio Broadcasting option: a 30-minute schedule for a fictional station with music, news, commercials and station identification, recorded; broadcast terms such as segue and fade; streaming, satellite and podcasts; the equipment safety item is the general requirement, not part of the option, which is how the dossier treats it). NIDCD Noisy Planet: loads; loud, long sound from headphones turned too high damages hearing for good: confirmed. Reporters Committee, Reporter's Recording Guide: a state-by-state guide to recording laws, confirmed; that some places require everyone's consent is not stated in the text the fetch returned, so the source note was narrowed (the rung 1 safety wording stays, as a widely known fact). Oral History Association best practices: confirmed (informed consent and the planned uses discussed and recorded before recording begins). BandLab Technologies, BandLab for Education 2.0: confirmed (nothing to install; runs on Chromebooks, Macs and Windows). Apple GarageBand Support (not opened by the drafter): confirmed as Apple's official GarageBand support page with user guides for Mac, iPad and iPhone; the dossier now says so. Reused links already checked on live ladders (BandLab for Education, GarageBand, Chrome Music Lab, Audacity, Berklee courses on Coursera, Mixing Secrets on O'Reilly, NAfME standards, 4-H Performing Arts, NIOSH) were not refetched.
3. **Originality.** Can-dos are First Rungs' own wording. Many follow Audio and Music Production rungs 10 to 30 closely, on purpose (same standard, so the counts_toward claim can be checked can-do by can-do). Nothing from Shure, Audacity or Scouting America is copied; the Radio merit badge is named only as Scouting America's, cited as a program, and not mapped as a credential here.
4. **Template and voice.** Five named rungs with 6, 5, 5, 6 and 6 can-dos; head, hands and heart on every rung; every can-do starts with "Can", is observable and has a mentor check. IDs use the rung order. "The learner" throughout. No kid or kids (only inside a Noisy Planet URL), hype, exclamation marks, ages, percentages or Patrol Family words. The CHANGELOG heading carried a date (fixed).
5. **Calibration.** See below. Both counts_toward rungs hold.
6. **Safety.** No Safety Gate needed: nothing here runs sound for an audience, and live sound is scoped out to Audio and Music Production rung 35. Safe listening on rungs 1 to 5; the mains-powered gear adult check on rungs 3 and 5, copied from the parent's rung 25, and now also on rung 4 where the same interface rig is used for overdubs (fixed). Consent before recording and before sharing, with parent or guardian approval of posting and no full names, school or home location, on rungs 1 and 5. Nothing unsafe is suggested without supervision.
7. **Automation check.** Sound. Rung 5 hands-3 has the learner try noise reduction, AI mastering or stem separation, compare at matched loudness and keep, adjust or reject it, naming damage, which follows the Audacity Manual's own warning. Placement, gain, performance and consent stay human work.

## Points checked hardest
- **counts_toward `audio-production` 30: holds.** Every can-do of field rungs 10, 15, 20, 25 and 30 was checked against the five rungs. Rung 10 (nearby noise, loops piece, trimming, headphone volume): rung 1. Rung 15 (clipping, quiet place and steady distance without clipping or noise, cutting and naming files, redoing a take): rung 2, each slightly stronger (original kept, off-axis, pops). Rung 20 (frequency and amplitude, track controls, two or more tracks balanced, panned and faded, a listener's suggestion, permitted and credited material): rung 4, plus click track, leakage-free overdubs and punch-in. Rung 25: signal flow, connect and fault-find, gear care on rung 3; equalizer and the problem words, and the podcast segment or song demo with an intro and a clearer voice, on rung 5. Rung 30: microphone types and patterns for voice, guitar and drum on rung 3; compressor and reverb, the mixed and exported piece with a live performer at a sensible loudness, the reference comparison (now with the change made) and the organized session with a backup on rung 5. Nothing is missing, and gain staging, two-position microphone choice and overdubbing go beyond the field's wording.
- **Is rung 5 overloaded? Heavy but acceptable.** It carries the field's rung 25 equalizer and segment can-dos merged into its rung 30 ones, in six can-dos (the maximum). The merges are coherent: one head can-do on equalizer, compression and reverb, and one hands can-do producing one finished piece that uses all three. The finished piece is a single observable deliverable, which a mentor can check in one sitting. Splitting would need a sixth rung or dropping the automation or peer-comment can-do, both of which earn their place. Not lowered. If an expert reviewer finds rung 5 hands-1 too much for one step, the clean fix in a minor version is to move the equalizer half into rung 4 (as the field does at 25), not to lower the count.
- **counts_toward `music-composition` 10: holds.** Same and different parts (rung 1 head-2), a short piece with a clear beginning, middle and ending (rung 1 hands-1), kept as a recording to play later (rung 1 hands-1), and a kind and specific comment on another person's work (rung 5 heart-2). Rung 15 (staff notation of a melody) is not taught, so 10 is the honest ceiling.
- **Rung 5 `next` to audio-production 35 (the live sound Safety Gate): fine, now worded.** The scope already said live sound starts there; the rung 5 summary now says the next step is a Safety Gate that needs a qualified adult present and in charge (fixed).
- **GarageBand support link: live and right** (see source checks).

## Findings, ranked
1. **CI check 4 failed only because the branch was behind main (fixed by merging `origin/main`).**
2. **Mains-powered gear check missing on rung 4 (fixed).** The overdub rung uses the same interface rig as rung 3; the safety entry now carries the same adult check.
3. **Rung 5 next step not explained in the rung (fixed).** The summary now names the rung 35 Safety Gate.
4. **Reporters Committee source note claimed more than the fetched page showed (fixed).** Narrowed to a state-by-state guide; the dossier matches.
5. **GarageBand support link recorded as not opened (fixed).** Opened and confirmed; dossier updated.
6. **Date in CHANGELOG heading (fixed).**
7. **Rung 5 is dense (open, minor).** Six can-dos with two merged from the field's rung 25; acceptable, with the minor-version fix noted above.
8. **Songwriting is now live (open, minor).** It is a natural neighbour (song demos); either ladder could list the other under `related_ladders` in a later minor version.

## Fixes made
- `ladders/home-recording/rungs/multitrack-and-overdubs.md`: mains-powered gear check added to the hands-1 safety entry (front matter and body).
- `ladders/home-recording/rungs/mix-and-export.md`: summary names the next step as the rung 35 Safety Gate.
- `ladders/home-recording/ladder.yaml`: Reporters Committee source note narrowed.
- `ladders/home-recording/CHANGELOG.md`: date removed from the heading.
- `docs/dossiers/home-recording.md`: Reporters Committee wording and GarageBand support status corrected.

## Follow-ups for shared files
- `ops/parallel-200/batch-06.md`: mark `home-recording` with this verdict when merged (Coordinator).
- No Safety Gate to add to `ops/FOR-JORDAN.md`.

## Ready to merge
Yes, as a Draft.
