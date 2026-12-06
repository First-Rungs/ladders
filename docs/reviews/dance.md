# Review: Dance 1.0.0 (field ladder, new draft)

Reviewed 4 Dec 2026 by the Independent Review thread (did not write the draft). Pull request #52, branch `ladder/dance`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (0 failures), `node tools/check.mjs` (all ladders pass), `node site/build.mjs` all pass, before and after fixes.
2. **Format.** Eleven rungs, 0 to 100 by tens, 64 can-dos (4 at rung 0, 6 on every other rung, within the 3 to 6 limit), head, hands and heart on every rung. IDs follow `dance-<rung>-<facet>-<n>` (plain id; no skill ladder holds the name). New ladder, version 1.0.0 is right. Every can-do starts with "Can" and has a mentor check. No ages, percentages, points, "children" or borrowed brand words in rung text; no kid data. Founding maintainer credit matches the other ladders. No conflict markers.
3. **No body-size or weight language.** Grepped ladder, rungs, dossier and changelog for weight, size, thin, slim, lean, figure, diet, calorie, fat, physique and BMI: the only hits are the schema field `size: field` and the ladder's own statement that it never uses such language. Care of the body is warm-up, alignment, rest, pain reporting and safe floors. Sound.
4. **Icon.** `icons/dance.svg`: 48 viewBox, ink stroke 2.25, round caps and joins, no fills, one Rung Green element (the motion line), `<title>Dance</title>`, about 4 units of padding. Rendered at 64 and 24 px beside Swimming and Filmmaking: reads as a dancer kicking into a leap at both sizes, not confusable with any existing icon. It is lighter than most of the set (a stick figure), which is acceptable; Brand may thicken the torso in a later batch. Mapped in `brand/ICON-MAP.csv`.
5. **Sources spot-checked.**
   - **RAD (the three "check at review" rows).** RAD's 2023 Specifications confirm five vocational graded exams in order: Intermediate Foundation, Intermediate, Advanced Foundation, Advanced 1, Advanced 2; and the Solo Seal Award as a separate panel-judged award open only after Advanced 2 with Distinction. Names and order hold, so all three rows are kept at their rungs (fixed: see finding 1).
   - **YoungArts.** Open to dancers in the last high school years, all dance forms (ballet, modern/contemporary, jazz, tap, hip hop, cultural forms) plus choreography, reviewed by a national selection panel. Matches the crosswalk note.
   - **Cecchetti syllabus overview.** Primary, Grades I to IV, then the professional-level exams Elementary, Intermediate, Advanced, Diploma; pointe first appears at Elementary. Matches.
   - **Pointe readiness.** PubMed 19754985 is "When can I start pointe work? Guidelines for initiating pointe training", J Dance Med Sci 2009;13(3):90-2, on readiness from physical development, core control, alignment, foot and ankle strength and training frequency. The journal record is a stable citation for the IADMS resource paper; fine.
   - **NHSDA.** The About page confirms the secondary program (grades 9 to 12, a school chapter required); the points detail lives in the handbook the dossier cites. Fine.
6. **Originality.** Can-dos, summaries and pages are First Rungs' own wording; NASD and Core Arts Standards ideas are paraphrased at the level of strands, no descriptor text reused; no syllabus content from Cecchetti or RAD.
7. **Automation check.** Rung 90 heart-2 judges AI-generated movement and edited video and requires consent before capturing a dancer's likeness; rung 100's point of view and research stay human. Sound.

## Points checked hardest
- **YoungArts at 70.** A national, panel-selected award for the last high school years across styles sits a step above Core Arts Standards advanced (60) and below a BFA graduate (80); consistent with Filmmaking (Gold Key 60, BFA 80). Sound.
- **Arts standards at 50 and 60.** Core Arts Standards proficient at 50 and advanced at 60, matching Filmmaking's media-arts placement. Sound.
- **BFA 80, MFA or company artist 100.** Rung 80 maps NASD's professional baccalaureate outcomes (technique, choreography over time, dance studies with kinesiology, pedagogy, a body of work); rung 100 maps NASD's MFA common body of knowledge, and the credential note says the degree alone is not the rung and company artists who choreograph and teach reach it without one. Fits the master scale (a highly capable 24-year-old). Sound.
- **Cecchetti and RAD as ballet-technique markers only.** Every row and every rung credential says "ballet technique only" (Solo Seal "ballet only"), and the scope defers proper mapping to a Ballet reference skill ladder. No can-do draws on exam content. Sound.
- **Safety Gate.** Pointe at 40 only after a qualified ballet teacher assesses readiness, never by calendar; acrobatics at 30 only from a qualified teacher with mats and spotting; lifts at 50 only when taught, with spotters, on a sprung floor. Framed in `ops/FOR-JORDAN.md` with three options and a recommendation; pointe at 40 sits sensibly below Cecchetti Elementary (50), where pointe enters that syllabus.

## Findings, ranked
1. **RAD crosswalk rows unverified (fixed).** The three rows said "check at review" and linked only RAD's home page. Confirmed against RAD's 2023 Specifications; notes now state each exam's place in RAD's sequence, the rows and the rung 60, 80 and 90 credentials link the Specifications PDF, the Specifications are added to `sources`, and the dossier records that review opened them. Placements (Intermediate 60, Advanced 2 80, Solo Seal 90) kept.
2. **Icon is light against the set (minor, not fixed).** Reads at 24 px; a later Brand batch could give the figure more weight.
3. **RAD and some arts sites answer 403 to scripts (minor).** The link checker may flag them; they load in a browser.

## Fixes made
- `ladders/dance/ladder.yaml`: three RAD crosswalk rows (URL and note); RAD Specifications added to sources.
- `ladders/dance/rungs/060.md`, `080.md`, `090.md`: RAD credential URLs.
- `docs/dossiers/dance.md`: RAD paragraph and sources list.
- `ladders/dance/CHANGELOG.md`: review status.
- `ops/FOR-JORDAN.md`: reviewer's agreement added to the Dance entry (all entries kept).
- `ops/LOG.md`: "Review: pending" replaced with this verdict.

## Ready to merge
Yes, as a Draft. The Dance Safety Gate waits on Jordan in `ops/FOR-JORDAN.md`; as with the other ladders, gates are ratified with the ladder and do not block merging a draft.
