# Review: Ballet 0.1.0 (reference skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #219, branch `parallel-06/ballet`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** The pull request's `checks` run failed on check 4 for `tree-identification`, a ladder merged to main after the branch was cut; origin/main was merged into the branch. After the merge and the fixes, `npm test` (117 pass, 0 fail), `npm run check` (156 ladders, all pass) and `node site/build.mjs` (156 ladders) pass. The branch changes only `ladders/ballet/`, `docs/dossiers/ballet.md` and now `docs/reviews/ballet.md`. No `[object Object]`, `undefined` or `NaN` in any built ballet page.
2. **Format.** Reference skill ladder in the same shape as the live reference skill ladders `lifeguarding` and `cpr`: `kind: reference`, `size: skill`, version 0.1.0, five named rungs, `external_standard` as a list of five standards with `level_mapping`, `credential_crosswalk: []`, no can-dos and no `safety:` entries. Light rung pages carry `rung: <order>` and only Summary, Evidence and Safety, with three ways to learn each, as in Lifeguarding and CPR and AED. The reference field ladders (Piano, French, American Sign Language) follow the same rule of level names only and no authored can-dos.
3. **Sources opened in review (8 WebFetch; curl to outside hosts is refused by this session's proxy).**
   - ISTD Imperial Classical Ballet exams page: class exams Pre-Primary to Class Exam 8, graded exams Primary to Grade 6, vocational exams Intermediate Foundation, Intermediate, Advanced 1, Advanced 2. ISTD calls these "vocational exams", not "vocational graded exams" (fixed in the note).
   - ISTD Cecchetti specification v2.0 (PDF): class exams Pre-Primary, Primary, Standards 1 to 6; Grades 1 to 6; vocational graded exams Intermediate Foundation to Advanced 2. The last part of the PDF was not read, so whether a Cecchetti diploma follows is still open, as the dossier says.
   - ABT NTC FAQ: Pre-Primary, Primary levels, Levels 1 to 7, Partnering; only ABT Certified Teachers present candidates, and only up to their certified level. Says nothing about equivalence with other syllabi, which matches the draft.
   - ABT Student Examinations: calls Levels 6 and 7 "the highest level of the ABT NTC"; exams are requested by ABT Certified Teachers.
   - Cecchetti Council of America syllabus overview: Primary One to Three, Grades I to IV, Elementary, Intermediate, Advanced, Diploma; Elementary "marks the beginning of the professional examination track".
   - RAD Specifications 2023 (PDF): Pre-Primary in Dance, Primary in Dance, Grades 1 to 8; vocational graded Intermediate Foundation, Intermediate, Advanced Foundation, Advanced 1, Advanced 2; Solo Seal entered only after Advanced 2 with Distinction (fixed in the note); pointe work in the vocational syllabi from Intermediate Foundation.
   - IADMS pointe paper (PubMed 19754985): "When can I start pointe work? Guidelines for initiating pointe training", J Dance Med Sci 2009; readiness weighed on development, core stability, alignment, foot and ankle strength and training history, not age alone.
   - IADMS resource papers page: loads; the body could not be read (scripts), so its list is unverified here.
4. **Links.** Reused unchanged from the live, reviewed Dance ladder and not reopened: royalacademyofdance.org, cecchetti.org, youtube.com/@NYCBallet, dancetheatreofharlem.org. Unverified here; left to the nightly link check.
5. **Originality.** Only level names and their order are taken from the syllabi. No step lists, descriptors or exam content are copied or reworded. Summaries are in First Rungs' own words. No merit badge involved.
6. **Voice.** "The learner" and "the dancer"; no "kid", ages, percentages, hype, exclamation marks or Patrol Family words. The only year is the title year of RAD's Specifications, as in the Dance ladder. "A young dancer" on rung 1 became "a dancer", to match the Dance gate. The dossier no longer names a person.
7. **Automation check.** Sound: ballet is performed live by a human body.
8. **Icon.** Uses `icon: dance`, the Dance ladder's icon; no new icon.

## Points checked hardest
- **Mirrors the live reference skill ladders and does not pre-empt the reference rung-page ruling (kept).** The rung pages carry only Summary, Evidence and Safety, as Lifeguarding and CPR and AED already do on main. That is option B of the pending ruling in ops/FOR-JORDAN.md, which is already in use on main; no "What it looks like", "Not yet" or can-dos. If the ruling goes to A, the five pages can simply be dropped.
- **Mapping by level name only (confirmed).** Every row maps a level name and its order. Every note says "Mapped by level name; proposal until the issuer or a maintainer confirms". No syllabus content is quoted. The ISTD class exams (Standards and ICB class exams), RAD Discovering Repertoire and other awards, and all teacher qualifications are left out, and the scope says so.
- **Consistency with the Dance crosswalk (confirmed).** Every Dance crosswalk anchor is kept: CCA Grade IV ~40, Elementary ~50, Intermediate ~60, Advanced ~70, Diploma ~90; RAD Intermediate ~60, Advanced 2 ~80, Solo Seal ~90. The rest are spread by order. RAD Advanced Foundation at ~60 and Advanced 1 at ~70 sit between the anchors, which is sound.
- **ABT placements (kept, least certain).** ABT gives no equivalence. Its seven levels are fewer than RAD's eight grades plus five vocational levels, so Level 5 at ~50 (rung 4) and Level 7 at ~70 (rung 5) are a fair compression, and the dossier names them as the least certain. Level 7 could sit nearer 80, since ABT calls Levels 6 and 7 its highest. Placing it at ~70 is the more cautious choice for a proposal. A maintainer with ABT experience should confirm.
- **counts_toward Dance 20 (kept).** All six Dance 20 can-dos are part of graded ballet training: named basic steps, eight-count phrase, a taught dance without the teacher in front, balance and soft landings, class etiquette, telling the teacher when something hurts. Dance 30 asks for describing a dance, a style's origin and an artist, and making up and teaching a phrase, which ballet exams do not examine, so 30 would overstate. One caveat, not blocking: the Dance 10 can-do "make up a short dance" is also not examined, as rung 1's own summary says. 20 is still right under the house rule (the field rung the top rung meets), but a learner coming only from ballet may need that creative step in Dance itself.
- **counts_toward on a reference ladder (allowed, consistent).** PACKET allows `counts_toward` on every skill ladder. The live reference skill ladders both use it (Lifeguarding: Aquatics 40 and EMS 30; CPR and AED: EMS 30 and Aquatics 30). The reference field ladders have none, as field ladders should not.
- **Safety follows the pending Dance gate (fixed to match).** Pointe only after a qualified ballet teacher assesses readiness (strength, alignment, control, training history), never by a birthday or a class moving up, shoes from a trained fitter (rungs 3 and 4); sprung or floating floor; no forced turnout or stretching; rest and return only when cleared; residential programs checked by a parent while the dancer is a minor (rung 5). No ages anywhere. Two fixes on rung 4. It said "the teacher explains the decision to the dancer and the family", which leans toward option (b) of the pending Dance gate rather than the recommended (a); replaced with the gate's own wording (never by a birthday or class, fitted shoes). Its partnering line lacked "with spotters, on a sprung floor" from the Dance rung 50 gate; added. No new Safety Gate is needed: the rung pages follow the Dance gate already with Jordan.

## Findings, ranked
1. **Rung 4 Safety added a teacher-explains-to-family step that pre-empts option (b) of the pending Dance gate (fixed: gate (a) wording).**
2. **Rung 4 partnering line weaker than the Dance rung 50 gate (fixed: "with spotters, on a sprung floor", lifts named).**
3. **Rung 4 said "Pointe work is part of most syllabi from about this point", which no source confirmed for most syllabi (fixed: names RAD's vocational exams from Intermediate Foundation and the CCA's from Elementary, both confirmed).**
4. **ISTD Imperial vocational levels called "vocational graded exams"; ISTD's page says "vocational exams" (fixed).**
5. **RAD Solo Seal note said "open only after Advanced 2"; RAD requires Advanced 2 with Distinction (fixed).**
6. **"A young dancer" on rung 1 and a person's name in the dossier (fixed).**
7. **ABT Level 7 at ~70 may be low (not blocking; flagged in the dossier as least certain; maintainer to confirm).**
8. **Dance 10's creative can-do is not examined by ballet syllabi (not blocking; counts_toward 20 stands).**
9. **ISTD Cecchetti diploma unconfirmed, and the IADMS resource papers list and four reused links not reopened (unverified here).**

Ready to merge as Draft once checks pass on the pull request.
