# Review: Scientific Investigation 1.0.0 (skill ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Parallel batch 03, uncommitted working-tree changes in `ladders/scientific-investigation/`, `docs/dossiers/scientific-investigation.md` and `icons/scientific-investigation.svg`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (111 pass, 0 fail), `npm run check` (64 ladders, all checks pass), `node site/build.mjs` (64 ladders, 652 rung pages) pass before and after fixes. `npm run calibration` shows no drift involving this ladder (it lists no credentials).
2. **Format.** Five named rungs (Questions and Observations, Fair Tests, Measuring and Recording, Making Sense of Data, An Investigation, Start to Finish), 27 can-dos (5, 5, 5, 6, 6), head, hands and heart on every rung. IDs use the rung order number (`scientific-investigation-3-hands-2`), as ruled for skill ladders. Every can-do starts with "Can", is yes/no observable and has a mentor check. "The learner" throughout; no ages, points, percentages, "kid(s)" (Crash Course Kids is a proper name), Patrol Family idiom, hype or company references. Credits name First Rungs. Version 1.0.0 is right.
3. **Rung logic.** Observe and ask, then a fair test, then careful measurement and an honest notebook, then analysis and limited conclusions, then a whole own-design investigation shared and critiqued. Each is a real step. The top is a solid youth science-fair or 4-H STEM project finisher with household materials.
4. **Sources.** Six of the seven sources and four ways-to-learn links opened (see Web use). Science Buddies' method page (ask, research, hypothesis, test, analyse, communicate; repeat experiments several times; judges care about findings whether or not they support the hypothesis) and variables page (independent, dependent, controlled; one independent variable at a time) confirmed. 4-H STEM page (4-H STEM programs and the 4-H STEM Challenge) confirmed. NGSS home names the Science and Engineering Practices; the practice list itself comes from the standard and is unverified here (the dossier says so). Understanding Science flowchart confirms science as a non-linear process; community analysis and feedback was not shown on the stored copy of the flowchart page (partly verified). Society for Science's international-rules overview does not itself state the prior-review requirement; it points to the full Rules and Guidelines (source note corrected). Zooniverse and Crash Course Kids resolve and fit. iNaturalist not opened this run (already live on Biology 0 to 20).
5. **Originality.** Can-dos and pages are First Rungs' own wording; nothing follows Science Buddies, NGSS or ISEF text closely. No merit badge is named or used as a rung or ladder name.
6. **Automation check.** Sound. Rung 4 `-hands-3` asks the learner to check a spreadsheet- or AI-made chart against raw data and find a misleading choice; noticing, asking, judging fairness, honest records and taking criticism stay human.
7. **Safety.** No new Safety Gate, and none is needed. Rungs 2 to 5 restrict work to household materials an adult has chosen, nothing tasted, no cleaners or medicines, adults doing heating and cutting; lab chemicals, live microbe cultures and lab power supplies wait for the Chemistry 25 and Biology 35 gates (the approved patterns). Rung 3 rules out boiling water and mercury thermometers; rung 5 adds plan approval, prior review for people, backboned animals, microbes and hazards, and the community-science privacy pattern. No hazardous procedure anywhere.
8. **Icon.** Clipboard in ink with a Rung Green question mark; 48 grid, 2.25 stroke, round caps and joins, one green idea, no fills or text, `<title>` set. Rendered at 64 and 24 px beside Biology, Chemistry, Physics, Journalism, Data Science, Environmental Science and the Sciences & math family flask: reads clearly and is not confusable with any of them.

## Points checked hardest
- **counts_toward Biology 30, Chemistry 20, Physics 30: not met whole; changed to none (fixed).** Every skill-ladder precedent maps only to a field rung the finished skill ladder meets whole (Oral History review: Skiing 40, Swimming 30, Smoothie Making 10, RC Airplane Flying 40), and the site tells parents "Finishing it counts toward ... rung N". Read against the parent pages:
  - Biology 30: `-head-2` (changed, measured, kept the same, why repeats) and `-hands-2` (community science) are met; `-hands-1` only if the learner's test is on living things, which this ladder does not require; `-heart-1` (animals unharmed and returned) is not taught; `-head-1` (food webs, decomposers) is content. Not whole.
  - Chemistry 20: `-hands-2` (repeated mass and volume measurement) and `-heart-1` (reading warning labels, covered by the safety lines) are met; `-head-1` (particle model and conservation of mass), `-head-2` (identifying substances by properties) and `-hands-1` (separating a mixture) are content this ladder never touches. Two of five.
  - Physics 30: `-hands-2` (measure a speed, plot, say how sure) and `-heart-1` (check an online claim) are met; `-head-1` (distance-time graphs), `-head-2` (waves and signals), `-head-3` (radiation and dose) and `-hands-1` (model rocket under the safety code) are not. Two of six.
  - Lower rungs do not rescue it: Biology 10, Chemistry 10, Physics 10 and even each rung 0 mix in content (needs of living things, physical versus chemical change, magnets and sound). A cross-cutting practice ladder meets no science rung whole, so, like First Aid, it now counts toward none. The real match is kept as a statement in the scope and on rung 5 (new "Shared ground" section, the heading Outdoor Leadership and Guiding already uses), and rung 5 `next` moved from the lab gates (Biology 35, Chemistry 25, Physics 35, whose prerequisites include the content above) to Biology 30, Chemistry 20 and Physics 30. The site now files the ladder under Sciences & math from the catalog, as before, but it no longer appears among the feeders on the three field ladders' pages. A strand mapping (counting toward part of a rung) would let it show there honestly; that is a schema change across all skill ladders and is left to the Coordinator, as the Oral History review also noted.
- **Safety line consistency with the parents.** The "no lab chemicals at home at any rung while a minor" line matches Chemistry 10/20 and Physics 10 to 30 word for word in substance; gating to Chemistry 25 and Biology 35 is right. Physics 35 (the physics lab gate) is not named in the safety body; harmless, since the ladder never uses power supplies or lasers, but a minor version could name it alongside the other two.

## Findings, ranked
1. **counts_toward overstated what finishing the ladder means (fixed: `counts_toward: []`, practice match stated in scope, dossier, CHANGELOG and rung 5; rung 5 `next` to Biology 30, Chemistry 20, Physics 30).**
2. **Rung 5 `next` pointed at the lab Safety Gates, which sit above content the learner has not climbed (fixed with 1).**
3. **ISEF source note claimed the overview page states the prior-review rule (fixed: it points to the full Rules and Guidelines).**
4. **`brand/ICON-MAP.csv` has no `scientific-investigation,scientific-investigation` row (open; outside this review's files; add when merging).**
5. **Bundled can-dos (minor, not changed):** rung 5 `-head-1` (background research, source list, checking an online claim) and `-heart-1` (taking criticism, giving feedback, changing a conclusion). Both observable; an expert may split them in a minor version.
6. **Spelling (minor):** "favourite", "analysing", "labelled"; no house rule yet.
7. **Unverified:** NGSS practice list (glossary page refused fetches), Understanding Science community-feedback material, iNaturalist.

## Fixes made
- `ladders/scientific-investigation/ladder.yaml`: `counts_toward: []`; scope states the practice match with Biology 30, Chemistry 20 and Physics 30 can-do by can-do; ISEF `used_for` corrected.
- `ladders/scientific-investigation/rungs/investigation-start-to-finish.md`: `next` to Biology 30, Chemistry 20, Physics 30; new "Shared ground" section.
- `ladders/scientific-investigation/CHANGELOG.md`: counts-toward line rewritten.
- `docs/dossiers/scientific-investigation.md`: Counts toward and Calibration paragraphs rewritten to the whole-rung rule; ISEF note corrected.

No Safety Gate and nothing for `ops/FOR-JORDAN.md`; this review agrees with the draft's choice of no new gate, relying on the Chemistry 25 and Biology 35 lab gates.

## Web use
Eight WebFetch reads (Science Buddies method and variables, Society for Science rules overview, Understanding Science flowchart, 4-H STEM, Crash Course Kids, Zooniverse, NGSS home). No curl.

## Ready to merge
Yes, as a Draft, once the ICON-MAP row is added. The counts-toward change is the honest reading of the precedent; if the Coordinator wants the ladder listed under Biology, Chemistry and Physics, that needs a strand-mapping ruling first.
