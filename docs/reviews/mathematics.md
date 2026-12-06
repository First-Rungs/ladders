# Review: Mathematics 1.0.0 (field ladder, new draft)

Reviewed 4 Dec 2026 by the Independent Review thread (did not write the draft). Pull request #54, branch `ladder/mathematics`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (42 pass, 0 fail), `node tools/check.mjs` (25 ladders, all pass), `node site/build.mjs` (25 ladders, 245 rung pages) and `npm run calibration` (no drift) pass before and after fixes.
2. **Format.** Eleven rungs (0 to 100 by tens), 65 can-dos, 5 or 6 per rung (within 3 to 6), head, hands and heart on every rung. IDs follow `mathematics-<rung>-<facet>-<n>` (plain id; no skill ladder holds the name). New ladder, so no base-branch IDs to protect; 1.0.0 is right. Every can-do starts with "Can" and has a mentor check. No ages, percentages, points, "children" or borrowed brand words; no kid data. Founding maintainer credit matches the other ladders. No conflict markers. Safety: none needed (no special physical risk), and each rung says so plainly.
3. **Icon.** `icons/mathematics.svg` checked against `brand/ICONS.md` and rendered at 64 px and 24 px beside Personal Finance, Software Development, Artificial Intelligence and the Sciences & math family flask. 48 canvas, ink stroke 2.25, round caps, no fills, `<title>` set, one green idea (the equals sign). It is four small glyphs, one more than the "two or three shapes" guide, but they read as one familiar picture (the four operations) and stay clear at 24 px; not confusable with any existing icon or the family flask. ICON-MAP row added. Pass.
4. **Links.** Every URL returns 200 to curl except seven that return 403 to scripts (MAA AMC, Putnam and CUPM pages, Math for Love, Julia Robinson Festival, youcubed, Princeton University Press): bot blocks on live sites, not dead links. MAA's site answered through the fetch tool.
5. **Sources spot-checked.**
   - College Board (fetched): AP Calculus AB and BC are each "an introductory college-level calculus course"; AP Precalculus prepares students for other college-level mathematics and science courses; AP Statistics was revised for 2026-27 to align with current introductory college statistics. All placement notes are accurate.
   - MAA AMC policies page (fetched): students are invited to the AIME by cutoff index and qualify for the USAMO and USAJMO by index; it names honor roll and honor roll of distinction. MAA's AMC 8 result files include Honor Roll, Distinction and Achievement lists. AMC 8 Honor Roll, AIME and USAMO/USAJMO credentials confirmed.
   - COMAP contest page (curl): papers are rated Meritorious, Finalist or Outstanding. "Meritorious Winner or higher" confirmed.
   - Putnam: not confirmed in this run (MAA's Putnam page blocked to scripts and the fetch tool was unavailable for it). See finding 3.
   - Common Core taken from the CCSSO-hosted official PDF: acceptable, as with Writing's California stand-in.
6. **Originality.** Can-dos, summaries and pages are First Rungs' own wording, written as observable actions. No Common Core, NCTM, CUPM, College Board or program-outcome text is reused beyond course and credential names.
7. **Automation check.** Sound and well spread: estimate before trusting a calculator (20), check a tool's or AI's answer (50), find the flaw in an AI-written proof (80), formal or independent checks (90), direct computing tools and judge the result (100).

## Points checked hardest
- **End of high school at 50 with AP Precalculus.** Sound. College Board's own words put AP Precalculus as preparation for college-level mathematics, so it marks a strong school program finished, and the can-dos at 50 (function families, geometry proof, the modeling cycle, simulation-based inference, counting) match the Common Core high school categories.
- **AP Calculus AB/BC and AP Statistics 4–5 at 60.** Sound, and consistent with AP English Literature on Reading and AP English Language on Writing (one introductory college course, with a major and a master's above). Calibration shows no drift.
- **BC "60 to 65" (fixed).** PACKET and the schema give each crosswalk entry one integer rung. Notes spanning two real rungs ("about rungs 80 to 90") have precedent on merged ladders, but 65 is not a rung on this ladder, so the note pointed nowhere. BC now sits at 60 with a note on why it does not sit higher.
- **Contest credentials.** AIME at 60 and USAMO/USAJMO at 70 are high bars for their strands (both are small, selective groups), and each note limits them to problem solving or proof, saying they do not show calculus, linear algebra or university content. Putnam and MCM/ICM at 80 are fair for undergraduate contests. Strand-only notes keep a contest result from standing in for the whole rung. Sound.
- **Rung 100.** Credible master's level: two core areas at comprehensive-exam depth, posing and settling a conjecture, a defended thesis or an expository paper, applied work for people from another field, teaching a college section, mentoring. Matches UC Davis and SFSU requirements; doctoral research is rightly in the Beyond 100 note. Teaching a whole section is more than some master's students do, but many do and it fits "highly capable". One wording fix (finding 2).

## Findings, ranked
1. **AP Calculus BC note "60 to 65" (fixed).** Note now "About this rung", with the reason. Dossier updated.
2. **Rung 100 thesis wording (fixed).** `mathematics-100-hands-1` said an expository paper "adds a new theorem, algorithm, application or approach". At SFSU that is the thesis; the expository paper goes with the two-exam track and explains rather than adds. Can-do split into the two routes; mentor check updated. ID unchanged (new ladder).
3. **Putnam credential name (fixed by generic wording).** "Ranked individual result" meant nothing: every Putnam participant is ranked. Renamed "individual result recognized by MAA"; the note says recognition tiers were not confirmed and should be named once checked.
4. **AIME and AMC 8 notes (fixed).** AIME credential now reads "invited to the AIME" (MAA's word); the "to be confirmed" note on AMC 8 Honor Roll replaced with what was confirmed. Dossier "Not done" updated.
5. **Icon has four glyphs (minor, no change).** See check 3.
6. **Rung 60 summary says "their first formal proofs" (minor, no change).** Rung 50 already asks for a geometry proof; read as "first proofs in a formal, non-geometric style". An expert reviewer may want a word changed.

## Fixes made
- `ladders/mathematics/ladder.yaml`: BC note; AMC 8 note; AIME credential name; Putnam credential name and note.
- `ladders/mathematics/rungs/060.md`: AIME credential name.
- `ladders/mathematics/rungs/080.md`: Putnam credential name.
- `ladders/mathematics/rungs/100.md`: `mathematics-100-hands-1` text and mentor check.
- `docs/dossiers/mathematics.md`: BC placement; contest-name confirmations.
- `ops/LOG.md`, `ops/QUEUE.md`: review status replaced with this verdict.

## Ready to merge
Yes, as a Draft. No Safety Gates and no rulings for Jordan. Naming the Putnam recognition tier (Putnam Fellow, prize winner, Honorable Mention or the published top group) is a follow-up for a maintainer who can read MAA's Putnam pages.
