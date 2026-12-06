# Independent Review: link and wording fixes (fix/links-6dec)

Reviewed by the Independent Review (did not write the change). Pull request #744, 6 Dec 2026.

**Verdict: PASS WITH FIXES**

## Checks
1. **Scope.** Seven ladders at patch 1.0.1, each with a dated CHANGELOG line: Fitness and Strength Training, Strength Training, Emergency Management, Violin, Cello, String Orchestra Playing, Baseball and Softball. Plus the Fitness and Strength dossier, the Snare Drum review note and one ops/LOG.md line. Patch bumps are correct: link and wording changes only, no can-do added, removed or renumbered.
2. **Links (curled 6 Dec 2026).** Every new URL returns 200 and every old one 404:
   - `usaweightlifting.org/usaw-coach-development` 200 (USAW Coach Development), replacing `/coaching-education` 404. Same kind of page.
   - `iaem.org/get-certified/` 200 (IAEM Certification), replacing `/certification/intro` 404. Same kind of page.
   - Suzuki `journalarticle/one-size-fits-all-navigating-the-physical-and-psychological-intricacies-of-violin-sizing/` 200, replacing `news/one-size-fits-all-navigating-physical-psychological` 404. The same article; the new title matches the page.
   - `astastrings.org/` 200 (ASTA Home), replacing `site/learn-strings` 404. Broader than the old student page (no camp directory named any more); titles and `used_for` were reworded honestly to say so, matching Viola and Double Bass. `site/astacap` still 200.
3. **Pitching gate (Baseball and Softball rungs 10, 15, 20).** Diffed: only the clause "pitches thrown for other teams, showcases and lessons count toward the same total" changed, in both the front matter and the Safety section of each rung, to the sentence used on Pitching, word for word ("Pitch Smart asks the parent and the learner to follow its guidelines across every league, team and showcase over the whole year, so the parent keeps one record of all pitching, lessons and extra throwing included"). This matches the Pitching review's reading of Pitch Smart. Nothing newly allowed: coach still decides and counts every pitch, no count or rest day restated, arm pain still a stop, tier still `gate`.
4. **Snare Drum review note.** Corrected to "CI checks passed; local run killed for memory", dated. Accurate and honest.
5. **Build.** `npm ci`, `npm test` (253 pass), `node tools/check.mjs` (all checks passed) and `node site/build.mjs` (532 ladders) pass locally.

## Fixes made
- Three dossiers still carried the dead links: Emergency Management (IAEM), String Orchestra Playing (ASTA Learn Strings) and Violin (Suzuki article). Updated to the new URLs, with a note where the page changed. Older review files that quote the dead links are historical records and were left as written.

## Notes
- CDC HEADS UP stays marked unverified by opening (bot block), as the PR says; it was already cited and is unchanged.
- The Baseball and Softball gate wording is a live wording change but adopts the Pitching gate text already settled; it adds no new gate.
