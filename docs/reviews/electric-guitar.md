# Review: Electric Guitar 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #369, branch `parallel-06/electric-guitar`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (117 pass, 0 fail), `npm run check` (289 ladders, all pass) and `node site/build.mjs` (289 ladders, 2258 rung pages) pass before and after the fixes. The branch changes only `ladders/electric-guitar/` and `docs/dossiers/electric-guitar.md`, plus this review. CI on the pull request passed, so no merge from main was needed.
2. **Sources.** Opened by fetch in review: Trinity Rock & Pop Guitar Grade 1 (three songs to backing tracks, one a technical-focus song; session skills of playback or improvising; named skills single-note riff, power-chord riff, articulation, picking precision): confirmed. Trinity Grade 2 (same shape; named skills left-hand damping, switching between single notes and chords, palm muting, open strings with fretted notes): confirmed. RSL Learn Electric Guitar (Grade 1: pieces; C major, A natural minor, A and E minor pentatonic and G major pentatonic scales; power, major and minor chords; a riff to a backing track; sight reading or improvisation; melodic and rhythmic recall; five musicianship questions): confirmed, page read to Grade 1 only. Berklee Online Classic Rock Guitar: 12 weeks, credit or non-credit, paid tuition, intermediate; pentatonic positions, bends, vibrato and slides as phrasing, original solos and recreated tones: confirmed, and labeled paid on every listing. JustinGuitar: over a thousand free lessons, optional donations, rock and blues songs named; no electric technique lessons named on the home page (fixed, see findings). Not reopened (reused from live ladders): Trinity Grade 3, Coursera Berklee course, Fender Play, Music Will, Noisy Planet, NIOSH and WHO pages.
3. **Originality.** Can-dos, summaries and bodies are First Rungs' own words. Exam boards appear by level name and skill headings only; no syllabus text copied. No merit badge title used.
4. **Template and voice.** Five named rungs, 27 can-dos (5, 5, 6, 5, 6), head, hands and heart on each, IDs by rung order, every can-do starts with "Can" with a mentor check. "The learner" throughout; no ages, percentages, kid words, hype, exclamation marks or Patrol Family words. One season reference in the rung 5 example ("spring concert", "a month later") removed.
5. **Calibration.** See below. The steps are real: gear and tone, then right-hand control, then lead techniques and playing by ear, then improvising and effects, then a band.
6. **Safety.** Hearing on every rung, mains gear with Audio and Music Production rung 25 wording (checked word for word, plus a line on never opening an amp), lifting with help or a cart, audience play under the AP35 pattern. No new gate; held entry confirmed with one alignment fix (below).
7. **Automation check.** Sound: tab apps, amp modelling and generated backing tracks are tools; 3-heart-1 corrects a tab or app transcription by ear and 4-heart-1 judges a solo over a generated track; playing by ear, improvising and playing live with others stay human.

## Points checked hardest
- **counts_toward Guitar 20 through the Trinity Rock & Pop route: kept.** Guitar 20's summary (chord changes in time, simple picking patterns and short melodies, from tablature or along to a backing track) is met. Under the one-route reading accepted in the Guitar Chords review (a skill may count toward a reference rung through one of its parallel mapped routes when the rung summary is met, not read as readiness for every mapped exam), Trinity is the route: every Grade 1 and Grade 2 named skill was checked against an opened page and maps to a can-do (picking precision 2-hands-1; power-chord riff, palm muting and damping 2-hands-2; switching and open with fretted notes 2-hands-3; articulation 3-hands-1 and 3-hands-2; single-note riff 3-hands-3; playback 3-hands-4; improvising 4-hands-2). Songs to backing tracks are practised on rungs 2 and 3. RSL Grade 1 is listed only as "about" rung 5, read with a mentor's check, because it also asks for major, natural minor and major pentatonic scales and musicianship questions the ladder does not teach; RCM and ABRSM are classical and not prepared for. Rung 30 is rightly not claimed. Music Performance is rightly not claimed (rung 20 needs staff reading).
- **Entry prerequisite and overlap with Guitar Chords: right.** Rung 1 requires Guitar Chords rung 3 (`strumming-and-songs`), matching `entry_prerequisites`. Open chords, strumming, capo, singing while strumming, barre chords and restringing are not repeated. Guitar Chords rung 4 introduces power-chord shapes with muting, a chord phrase played back by ear and two songs for others; this ladder adds palm muting, alternate picking, note-and-chord riffs, a single-note riff by ear and a full band with drums and bass. The overlap is a short step, not duplication, and the dossier says so.
- **Safety: no new gate; held entry confirmed, revised.** Hearing text matches AP25 and DJing; band rehearsal adds earplugs for the whole rehearsal. Mains text matches AP25 word for word. Lifting covered at 5-hands-3. The audience entry (5-heart-1) matched DJing on venues and the adult in charge but left out three lines of the DJing entry: plugging into the mains only where the adult approves, running a sound system only after the learner's own AP35 sign-off, and paid bookings needing a parent's or guardian's agreement. Added (fixed), with earplugs on stage and near the speakers.

## Findings, ranked
1. **Audience-play safety entry looser than DJing (fixed).** 5-heart-1 safety text (front matter and body), ladder scope and dossier now carry the DJing held entry's lines.
2. **JustinGuitar listing claimed electric guitar technique (fixed).** The home page confirms free lessons from the basics to rock and blues songs but names no electric technique lessons; the four listings now say only that.
3. **Exam evidence note slightly overstated (fixed).** Trinity Grade 2's second song may have live accompaniment; "played alone" became "played mostly alone".
4. **Season and time words in the rung 5 example (fixed).**
5. **Trinity credential links (minor, not changed).** The rung 5 credential links Trinity Grade 1 only while naming Grade 1 or 2; the Grade 2 page is in ways to learn. Acceptable.

## Fixes made
- `ladders/electric-guitar/rungs/playing-in-a-band.md`: 5-heart-1 safety (both places), example, evidence note.
- `ladders/electric-guitar/rungs/*.md` (rungs 1 to 4): JustinGuitar listing.
- `ladders/electric-guitar/ladder.yaml`: scope safety sentence.
- `ladders/electric-guitar/CHANGELOG.md`: review line.
- `docs/dossiers/electric-guitar.md`: safety, ways to learn, sources opened in review.

## Ready to merge
Yes, as a Draft, once the Coordinator records the held entry for Jordan (no new gate; ruled with AP35, as DJing). Follow-ups for the Coordinator: add `electric-guitar` to Guitar's `feeds`; the house note on one-route counting toward reference rungs, asked for in the Guitar Chords review, applies here too.
