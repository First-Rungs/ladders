# Review: Spanish 0.1.0 (second reference ladder)

Reviewed 4 Dec 2026 by the Independent Review thread (did not write the draft). Pull request #61, branch `ladder/spanish`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (42 pass, 0 fail), `node tools/check.mjs` (all pass, 34 ladders) and `node site/build.mjs` (34 ladders, 346 rung pages) pass before and after the fixes. `npm run calibration`: no drift; Spanish appears only under "within one ladder" (DELE, SIELE, OPI listed on each rung they cover), as Mandarin does.
2. **Structure matches Mandarin.** Same `external_standard` list form, same light rung page (Summary, Evidence, credentials and ways to learn in front matter), no `can_dos` on any rung, every rung 0 to 100 has a file. The built rung pages show "Standards at this rung" and the "placements are First Rungs' own" note.
3. **Version.** Mandarin is on main as 0.1.0 (status draft); Spanish matches at 0.1.0. Right for a first reference draft.
4. **Format.** No ages, percentages, points or "children"; "kids" used. No borrowed brand words, no kid data. No physical risk, so no safety section is needed.
5. **Nothing copied.** Only level names, score-band facts and links appear. Rung summaries are short and in our own words; no DELE, SIELE, CEFR or ACTFL descriptor text.
6. **Icon.** `icons/spanish.svg` follows brand/ICONS.md: 48 canvas, ink 2.25 stroke, one green idea (ñ, a real script mark, allowed for a language), same bubble as Mandarin, reads at 24 px (contact sheet rendered). Paired in brand/ICON-MAP.csv. Not the Language & communication family icon (that is two bubbles).
7. **Links.** Every ladder and rung URL returns 200 (Middlebury, Cervantes, SIELE, College Board, LTI, Seal of Biliteracy, CVC, SpanishDict, Anki, Duolingo, ILR).

## The questions the Coordinator asked
1. **SIELE A1 to C1 only: correct.** siele.org/examenes (the exam's own site) publishes four score-band tables, one per test, each running from "below A1" to C1 with no C2 row, and a global score of 0 to 1000. The Complutense SIELE page also lists A1 to C1. The Instituto Cervantes Los Angeles SIELE page says results map to "one of the six levels of the CEFR ... or C2"; it is a local office summary and contradicts the exam's own published tables, so siele.org wins. The draft already followed siele.org and said why in the dossier; the dossier now records this re-check.
2. **DELE B1 at 40 and 50, B2 at 60 and 70.** Clearly our call in the dossier, changelog and rung Evidence ("a DELE B1 diploma shows the level but not which half of it"), but the `ladder.yaml` notes just said "lower B1" / "upper B1", which the site's standards table shows as if the Instituto Cervantes split the level. Fixed: each DELE and SIELE split note now says it is First Rungs' split, and the DELE note says B1 and B2 spanning two rungs is our placement.
3. **ACTFL–CEFR crosswalk: identical to Mandarin.** The CEFR block in `ladder.yaml` is byte-identical to Mandarin's on main (Novice High = A1 at 20 through Superior = C2 at 90, C2 reaching 100, receptive offset noted). The ACTFL block matches too.
4. **Seal of Biliteracy about 40: says it varies.** The crosswalk note and rung 40 both say each state or district sets its own bar. sealofbiliteracy.org confirms it is awarded by a school, district or state.
5. **AP Spanish Literature at about 70: kept, now justified.** Every other strong-AP placement in the repo is 50 to 60 (AP English Literature 60 on Reading, AP English Language 60 on Writing, AP Calculus and the sciences 60, AP Chinese and AP Spanish Language 50). 70 is the outlier, but College Board's AP Spanish Literature and Culture Course and Exam Description says the course develops proficiency "in the range of Intermediate High to Advanced Mid" of the ACTFL Guidelines, which is rungs 50 to 70 on this ladder, and a strong score reads at the top of that. Because this ladder measures proficiency, not subject knowledge, 70 is defensible. Fixed: the crosswalk note now starts "Calibration" and gives that reason; the College Board PDF is added as a source; the dossier explains it.
6. **Middlebury MA T&I at 100: matches Mandarin.** Same program family, same rung, same "proposal" note. The Spanish track page resolves; the how-to-apply page still says the programs "require native or near-native abilities in each of your languages of study".
7. **No descriptor text copied: confirmed** (check 5).

## Findings, ranked
1. **DELE and SIELE half-level splits looked official on the standards table (fixed).** Notes now label them as First Rungs' split.
2. **AP Spanish Literature at 70 sat above every other AP placement without a stated reason (fixed).** Calibration note plus College Board source.
3. **Not fixed, minor:** `feeds: [reading, writing]` as on Mandarin (both ladders now exist); the OPI is listed from rung 10 here but from 30 on Mandarin (Spanish's is more complete; Mandarin could add 10 and 20 later); coe.int returns 403 to link checkers (known); the DELE para escolares page text names only A1 and A2/B1 while the Cervantes calendar lists B2/C1 (dossier already notes this; the calendar at examenes.cervantes.es confirms B2/C1 sessions in May and November 2027).

## Fixes made
- `ladders/spanish/ladder.yaml`: findings 1–2, new source.
- `docs/dossiers/spanish.md`: AP Literature rationale, SIELE re-check, new source.
- `ops/LOG.md`, `ops/QUEUE.md`: verdict recorded.

## Ready to merge
Yes, as a Draft. Nothing for Jordan beyond the existing reference-rung-page ruling (option B), which does not block.
