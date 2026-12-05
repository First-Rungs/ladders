# Review: Songwriting 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #162, branch `parallel-06/songwriting`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** The branch was behind main (check 4 on CI failed only for ladders it lacked), so `origin/main` was merged in first. Then `npm ci`, `npm test` (0 failures), `npm run check` (104 ladders, all pass) and `node site/build.mjs` (104 ladders, 921 rung pages) pass, before and after the fixes. The draft changes only `ladders/songwriting/` and `docs/dossiers/songwriting.md`; this review adds `docs/reviews/songwriting.md`. `api/_ladders.js` did not change. No icon; `icon: music-composition` points at the parent, which is right for the field's natural first step.
2. **Sources.** Opened with WebFetch (curl is refused by the sandbox proxy). Country Music Hall of Fame and Museum songwriting programs: confirmed (Words and Music for Schools, Journey of a Song, Songwriting Camp, Songwriting Tune-Up; grades 3 to 12; students write lyrics and a professional songwriter works with the class to turn them into finished songs; the page does not say the songwriter writes the music, so that wording was softened). U.S. Copyright Office, What Musicians Should Know about Copyright: confirmed (protection from fixation in notation or a recording; musical work with lyrics separate from the sound recording; registration optional with added benefits). Penguin Random House listing of Writing Better Lyrics: confirmed (Pat Pattison, Berklee professor, Writer's Digest Books; topic list matches the dossier: ideas and titles, sense-bound imagery, clichés, meter, matching lyrics to music, form, co-writing). Coursera Writing the Lyrics: confirmed (Berklee, Pat Pattison), but "free to audit" is not shown; the page offers "Enroll for free" with a paid certificate (fixed). Hookpad: confirmed (melody over chords in a browser; seven-day free trial, then paid). BMI article: claims confirmed (Cliff Goldmacher; settle splits in advance; rough recordings capture lyric, melody and chords), but both fetches returned a stored copy, so that the page is live is **unverified**. NSAI video library: a stored copy; members-only confirmed ("Members receive unlimited access"); now labelled members-only in the rung 5 way to learn and in sources. Reused links already checked on live ladders (Chrome Music Lab, musictheory.net, Open Music Theory, MuseScore, Noteflight, Berklee Songwriting major, Copyright Office AI page, Scouting America Music merit badge) were not refetched this time.
3. **Originality.** Can-dos are First Rungs' own wording; several follow the parent field ladder's own can-dos closely, which is intended (same standard). Nothing from the BMI, Copyright Office, Berklee or Pattison pages is copied; the Pattison book is used for its topic list only. The merit badge is named only as Scouting America's, as a sign of readiness, never as a First Rungs title.
4. **Template and voice.** Five named rungs; 4, 5, 5, 5 and 6 can-dos; head, hands and heart on every rung; every can-do starts with "Can", is observable and has a mentor check. IDs use the rung order. No kid or kids, hype, exclamation marks, ages, percentages, dates or Patrol Family words. The dossier described the ladder as "sized like a merit badge", which brand/VOICE.md asks to avoid (fixed).
5. **Calibration.** See below. Rung 30 is right. Neighbours: Music Reading counts toward Music Performance 10 and Choir Singing toward Music Performance 20; a songwriting ladder that ends with a finished, notated, performed, revised and credited song sits sensibly one step above both on its own field.
6. **Safety.** No physical hazard; no Safety Gate needed, which matches the parent's rungs 30 and 40. Safety lines cover sharing a demo or performance of a minor online, co-writing with adults in a supervised setting with a parent informed, and a parent or guardian signing any agreement. Headphone volume and app sharing settings are noted in body text. Nothing unsafe is suggested.
7. **Automation check.** Sound. The ladder never makes a generic song the end product; rung 5 asks the learner to direct a generative tool, compare, rewrite what is kept and name their own choices and one rejection, and to know what changes in ownership when a tool makes part of a song.

## Points checked hardest
- **counts_toward `music-composition` 30: verified can-do by can-do, holds.** Against `ladders/music-composition/rungs/015.md` to `030.md`:
  - 15-head-1 melodic shape, step and leap: 3-head-2 (step, leap, highest note). Met.
  - 15-hands-1 own melody in staff notation another can play: 4-hands-2 (melody in staff notation, played by another player from the print). Met.
  - 15-hands-2 ends on the home note: 3-hands-2. Met.
  - 15-heart-1 play written tune back, find and fix: 3-heart-1 with 4-hands-2 (playback, correct a bar). Met.
  - 20-head-1 question and answer; AB versus ABA: 3-head-2 and 4-head-1. Met.
  - 20-hands-1 short piece in AB or ABA with question and answer, one key, notated: 4-hands-1 (one key, verses and distinct chorus, a question phrase and its answer) with 4-hands-2. Met.
  - 20-hands-2 tempo, dynamics and instrument or voice to fit the mood, marked: 4-hands-2 (markings for tempo, style, dynamics, voice or instrument) with 4-heart-1 (chosen for the mood). Met.
  - 20-heart-1 sketchbook of musical ideas, returned to: 1-heart-1 (titles, lines and bits of tune, returned to). Met.
  - 25-head-1 I, IV, V and fitting notes: 3-head-1 (in two keys). Met.
  - 25-hands-1 melody over a given progression, chord notes on strong beats: 3-hands-2. Met.
  - 25-hands-2 verse and chorus, stresses on strong beats: 2-hands-1 and 3-hands-2 (and 4-hands-1 for the chorus that stands apart, as the parent's mentor check expects). Met.
  - 25-heart-1 sources of ideas, no copying: 5-heart-3. Met.
  - 30-head-1 song as property; generative tools: 5-head-1. Met.
  - 30-hands-1 finished piece or song in notation or lead sheet, performed: 5-hands-1. Met.
  - 30-hands-2 notation software, playback, clean printed part: 4-hands-2. Met.
  - 30-heart-1 feedback, choose, revise: 5-heart-1. Met.
  - 30-heart-2 compare a tool's output, name own choices: 5-heart-2. Met.
  Rung 40 is not met: there is no writing for three or four players with score and parts, no instrument ranges, no minor keys, no reading session. The table in the dossier is accurate.
- **Rung 40 described inaccurately (fixed).** Scope and dossier said rung 40 asks for "chords beyond I, IV, V and vi in minor keys"; the parent asks for minor keys and chords beyond I, IV and V (such as ii and vi) with their effect explained. Both corrected; the dossier now notes that rung 3's use of vi touches 40-head-2 only in part.
- **BMI page: live status unverified.** Two fetches both returned a stored copy. Its claims are confirmed from that copy. If a link check finds it dead, replace the rung 5 way to learn with another co-writing article; rung 5 still has five ways to learn in four kinds without it.
- **NSAI: members-only, now labelled.**

## Findings, ranked
1. **Rung 40 misdescribed in scope and dossier (fixed).**
2. **Coursera labelled "free to audit" without support (fixed):** now "enrol for free, certificate paid".
3. **Words and Music for Schools overstated (fixed):** the page says the professional songwriter helps turn the class's lyrics into finished songs, not that the songwriter sets them to music; rung 2 way to learn and dossier corrected.
4. **NSAI members-only label (fixed):** rung 5 way to learn and source note now say "the video library is members-only".
5. **"Sized like a merit badge" in the dossier (fixed):** now "about the size of a single badge or course", per brand/VOICE.md.
6. **BMI page live status unverified (open, minor).** Content confirmed from a stored copy.
7. **Parent rung 10 heart (kind, specific comment on another person's piece) is not written into a can-do here (open, minor, not blocking).** counts_toward is judged on rung 30, which this ladder meets whole, and rung 5's songwriting group implies it; an expert may add a peer-feedback can-do in a minor version.

## Fixes made
- `ladders/songwriting/ladder.yaml`: scope's rung 40 description corrected; NSAI source labelled members-only.
- `ladders/songwriting/rungs/lyric-craft.md`: Coursera and Words and Music for Schools titles corrected.
- `ladders/songwriting/rungs/finished-song.md`: NSAI way to learn labelled members-only.
- `docs/dossiers/songwriting.md`: badge-size wording, Words and Music wording, rung 40 description, BMI and NSAI notes.

## Follow-ups for shared files
- Add `songwriting` to the `feeds` (or a children list) of `ladders/music-composition/ladder.yaml` in the consolidation pass.

## Ready to merge
Yes, as a Draft. No Safety Gate.
