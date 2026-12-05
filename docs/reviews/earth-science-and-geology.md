# Review: Earth Science and Geology 1.0.0 (field ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Uncommitted working-tree changes in /home/user/ladders (batch 03).

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `npm run check` (159 ladders, all checks pass), `node site/build.mjs` (159 ladders, 1313 rung pages) pass before and after fixes. `npm run calibration` reports no drift for this ladder.
2. **Format.** Fifteen rungs (0, 5, 10, 15, 20, 25, 30, 35, then every 10 to 100), 75 can-dos, 4 to 6 per rung, head, hands and heart on every rung. IDs follow `earth-science-and-geology-<rung>-<facet>-<n>` with two-digit rungs (00, 05). Plain id is right (no skill ladder holds the name). Every can-do starts with "Can", is observable, and has a one-line mentor check. Required headings present. No ages, percentages or points; "kids" appears only in proper names (Crash Course Kids, nps.gov/kids). No Patrol Family idiom (no mission, patrol, troop, expedition, adventure, quest); no hype; credit names "First Rungs".
3. **Calibration against Physics, Chemistry and Astronomy.** Matches: Science Olympiad Division B at 40 (Physics 40), Division C at 50 (Chemistry, Physics, Astronomy 50); bachelor's at 80 and master's with thesis at 100 on all three. USESO camp invitation at 60 sits with USAPhO invitation, the USNCO national exam and the National Astronomy Competition second round; the US Earth Science Team at 70 sits with the physics camp, chemistry study camp and USAAAO training round. The USESO camp (about forty students) is more selective by head count than the USAPhO invitation (about 400), but the pool is much smaller and the content is high school depth, so 60 is defensible. ASBOG Fundamentals of Geology at 80 is right: an exam aimed at graduating seniors on bachelor's content, with the Practice exam and PG license (which need work experience) beyond 100, consistent with the licensed-fields ruling (base license near 70 to 80 would apply only if the FG pass itself were a license; it is not). 0 to 30 is fine-grained enough: 5, 15 and 25 split real leaps (land change; systems, plates and topography; deep time and plate evidence).
4. **Rung 20 as the Rock and Mineral Identification target.** Sensible. Rung 20 is entirely about identification (rock cycle, mineral versus rock and its properties, testing and keying ten minerals, keying local rocks, a catalogued collection, collecting rules and field safety), sits after maps and hazards at 15 and before deep time at 25, and keeps the hammer and acid hazards behind the 35 gate. The skill ladder does not exist yet; its top rung must include all six rung 20 can-dos (the dossier lists them) and must not list Science Olympiad Rocks and Minerals, which this ladder places at 40.
5. **Originality.** Can-dos, summaries and bodies read as First Rungs' own wording; no close rewording of NGSS, Science Olympiad, ASBOG or the master's outcome statements found. The Geology merit badge is cited only, kept off the crosswalk and its title is not used.
6. **Automation check.** Sound: identification by tested properties rather than an app's guess (20), claims from videos, posts and chatbots checked (25), AI explanations corrected (50), AI-written code checked (60), generated analysis reviewed (80), pipelines and AI tools directed and tested (100); field mapping and notebooks keep real rock at the centre.
7. **Safety.** Constant lines on every relevant rung: an adult in charge of field visits while a minor, nothing climbed or stood beneath at cliffs and quarry faces, abandoned mines never entered, road cuts only with a full pull-off, collecting only where allowed and never in a national park, vinegar at home and no lab acid at home while a minor. Hammers below 35 only with a qualified adult beside the learner. No hazardous instructions anywhere. Gate at 35 follows the Chemistry 25 lab pattern (teacher watches several sessions, signs off, adult stays in the room) and the Robotics 35 tool pattern.
8. **Icon.** `icons/earth-science-and-geology.svg` (pre-existing, mapped in `brand/ICON-MAP.csv`): a volcano cone on a ground line with an eruption in Rung Green, ink at 2.25, round caps and joins, no fills or text, single accent. Reads at 24 px; not confusable with any other icon (no other earth, planet or mountain icon in `icons/`).

## Points checked hardest
- Whether rung 20 alone is a fair top for a merit-badge-sized identification skill (yes; ten minerals and ten specimens are a fair bar, thirty at 40).
- USESO at 50, 60 and 70, and ASBOG FG at 80 (see Checks 3).
- The 35 gate's split of hammer, acid and field-site hazards.
- The cited-unopened ways-to-learn links (see Web use).

## Findings, ranked
1. **Ways-to-learn credits (fixed).** The Great ShakeOut site is now credited to the Statewide California Earthquake Center, not Southern California; title updated. The Mindat page opened did not name the Hudson Institute of Mineralogy, so that credit was dropped from the title.
2. **USESO National Open Exam "completed" at 50 (open).** Sitting an open exam shows interest, not level. A maintainer should either attach a score band if USESO publishes one or move this line to ways to learn. Left as drafted since the note already says "readiness, not requirement".
3. **National Geologic Map Database (open).** ngmdb.usgs.gov answered only with a USGS shutdown notice; the domain is live but MapView was not confirmed. Keep under the nightly link check; replace with a state geological survey page if it stays down.
4. **Bundled can-dos (open, minor).** `earth-science-and-geology-60-heart-1` holds a safety plan, looking out for teammates and honest data; `earth-science-and-geology-25-head-1` holds ordering events, the time scale and radiometric ages. Each is still checkable in one conversation; an expert reviewer may split them.
5. **Bachelor's credential URL** points to the American Geosciences Institute home page (unopened). Acceptable as an issuer pointer; a degree-program or accreditation page would be better.
6. **Safety Gate entry not yet in `ops/FOR-JORDAN.md`.** The concrete question with options is in the dossier; the Coordinator should copy it across (this review touches no other file).

## Fixes made
- `ladders/earth-science-and-geology/rungs/005.md`: ShakeOut title credits the Statewide California Earthquake Center.
- `ladders/earth-science-and-geology/rungs/020.md`, `040.md`: Mindat title is now "Mindat mineral and locality database".
- `docs/dossiers/earth-science-and-geology.md`: cited-unopened list split into links opened by this review (with results) and links still unopened.

## Safety Gate
Agrees with option (a), approve as written. It mirrors the Chemistry 25 lab sign-off and the Robotics 35 tool sign-off, and the hard lines (no mines, no faces or overhangs, glasses on everyone nearby, adult in charge of every trip, no lab acid at home, active quarries only on organized trips) cover the hazards that cause serious harm. Option (b) is a reasonable tighter choice for adopters.

## Web use
Eight WebFetch calls: MIT OCW 12.001 (confirmed), Physical Geology 2nd edition (confirmed, CC BY 4.0), USGS NGMDB (two calls; client error, then a shutdown notice), USGS Latest Earthquakes (confirmed), Great ShakeOut (confirmed, issuer renamed), Mindat (confirmed live), USESO home (confirmed: National Open Exam and Training Camp). Unverified: Scouting America Geology merit badge, USGS home, NPS Geology home, GSA, AGI, Smithsonian NMNH, and the links reused from live ladders. No plain curl.

## Ready to merge
Yes, as a Draft. The rung 35 Safety Gate waits on Jordan; as with other ladders, it is ratified with the ladder and does not block merging a draft. Expert review by a working geologist and an Earth science teacher before promotion beyond Draft.
