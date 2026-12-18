# Review: Surveying 1.0.0 (field ladder)

Written by the Independent Review (did not write the draft), on branch `ladder/surveying`, 18 Dec 2026. Queue item C25 (catalog priority 3).

**Verdict: PASS WITH FIXES** (final, second review). The first review's verdict was FIX AND RESUBMIT. The drafter made one fix pass, and both must-fix and both should-fix items are now resolved in the files. Two new Safety Gates are held for Jordan.

## Round 2: the fixes, checked in the files

I reread rungs 20, 30, 40 and 90 in their changed parts, with the CHANGELOG, dossier, crosswalk note and FOR-JORDAN bullet. Six other rung files (0, 10, 60, 70, 80, 100) are the same size to the byte as in round 1; rung 50 changed only by the new laser words in its gate.

| Round 1 item | Now |
|---|---|
| **1 (must).** Rung 30 followed the merit badge tasks | **Resolved.** 30-hands-1 is now a set of angles with the telescope normal and reversed, a return to the starting direction and a check of agreement. 30-hands-2 is a site of the learner's choice mapped from two linked positions and judged by features measured from both. The mentor-laid lot, the count of five, the satellite comparison and the corner list are gone. None of this is in the badge. Mentor checks, title, Summary, example, Evidence, "Not yet", crosswalk note and dossier agree |
| **2 (must).** 20-hands-2 had no gate | **Resolved.** It carries the rung 20 gate |
| **3 (should).** 90-hands-2 had no gate | **Resolved.** It carries the rung 60 gate, on a test range as well as a job |
| **4 (should).** No upper laser limit | **Resolved.** A laser marked Class 3B or Class 4, or with no class label, is never used; the same words are in all six uses and in the FOR-JORDAN bullet |

**Technical correctness.** Both new can-dos are standard practice: two telescope positions expose instrument error, closing on the starting direction exposes movement, and shared features test the join. The leveling loop (at least six marks) and the traverse (at least six sides) are sensible sizes for their rungs, and their examples match.

**Counts, by script.** 57 can-dos; 18 gated. Gate 1 is on 6 can-dos (20-hands-1 and five more), gate 2 on 8 (60-hands-1 and seven more), reused wording on 4. FOR-JORDAN (2 new, 12 that apply them, 4 reused), the CHANGELOG and the dossier all agree. Each gate is word for word the same in every use, apart from closing sentences that name the source or narrow it. Front matter and body agree on every rung. The FOR-JORDAN summary matches the gates.

**Fix made in round 2.** `rungs/030.md`, "What it looks like": starting the angles from the wrong mark would throw the rail much farther than "a hand's width", so it now lands "two strides apart".

**Results, observed on the final ladder files.** `node site/build.mjs` (668 ladders, 5400 rung pages), `npm run check` (all checks passed), `node tools/internal-links.mjs` (391,238 links on 8,607 pages, none broken), `node tools/outbound.mjs` (9,300 files, no third-party requests), `npm test` (392 tests, 392 pass, 0 fail). Only this review was edited afterwards.

**Web use in round 2:** none. The badge page was read from the copy saved in round 1.

**Ready to merge** as a Draft once the `checks` run passes. No further fixes are needed. The expert follow-ups at the end of this page stand.

# Round 1 record

The verdict then was FIX AND RESUBMIT. Text below describes the draft as it stood before the fix pass.

## Must fix

1. **Originality, `ladders/surveying/rungs/030.md`: `surveying-30-hands-1` and `surveying-30-hands-2`.** No six-word run is shared, but the task is the badge's own, in its order. Requirement 2(a) sets an instrument over a corner of a lot laid out by the counselor, records angles and distances to the other corners, then locates five topographic features; 2(b) compares distances between points with GPS; 3 plots the lot to scale. The draft has the same lot "laid out by a mentor", the same corners, "at least five nearby features", the same comparison of distances with satellite positions and the same plot. The packet forbids close rewording of merit badge text.
   - Keep the skills (set up over a mark, angles and distances, a plot, a check against satellite positions). Replace the task with the field's own checks. For example, hands-1: center and level the instrument over a mark, measure a set of angles in both faces of the telescope, return to the starting direction and show that the readings agree, with notes another person can follow. hands-2: map a small site of the learner's choice from two instrument positions, plot it, and show by a feature measured from both how well the two agree.
   - Drop the mentor-laid lot and the count of five. If the satellite comparison is kept, make it a question about error (30-head-1), not a pair of re-measured distances.
   - Change the matching mentor checks, title ("plots a lot"), Summary, "What it looks like" (total station, four corners, a tree, a light pole, phone positions), and any mention in `ladder.yaml`, the CHANGELOG and the dossier. Keep the gate on whichever can-do uses the instrument; if hands-2 also uses it, gate it too.
2. **Safety, `ladders/surveying/rungs/020.md`: `surveying-20-hands-2`.** Measuring heights on a grid over a slope uses the same level outdoors as 20-hands-1, with the same sun, laser, traffic and power-line risks, but has no entry. Apply the 20-hands-1 gate (front matter and Safety section). Then correct the counts in the Surveying bullet of `ops/FOR-JORDAN.md` (9 can-dos that apply the new gates becomes 10, and 20-hands-2 joins the list for gate 1; more if item 1 or 3 adds one) and the list in the CHANGELOG and dossier.

## Should fix in the same pass

3. `surveying-90-hands-2` (testing a new instrument) is field work in most cases, often with a laser or beside traffic. Apply the rung 60 gate, or say in the can-do that the test is made on a closed test range or on data already collected.
4. Gate (1), laser line. Read literally it lets a learner use any class of laser, however strong, with a trained adult beside them. Add an upper limit, such as no laser marked Class 3B or Class 4. This must also go into the FOR-JORDAN bullet.

## Fixes made by the reviewer

- `surveying-20-head-2`: a line of levels "must end where it began" was not strictly true; it may also close on another mark of known height. Those words were added.
- `catalog/catalog.csv`, Surveying row: the note read as if the German examination sat at both 60 and 80. It is at 60 only, and now says so.

No other file was changed.

## Checks

1. **Build and checks, observed after my fixes.** `npm run check` (668 ladders, all checks passed; notice: 48 field ladders without a first-job marker, not this one), `node site/build.mjs` (668 ladders, 5400 rung pages), `node tools/internal-links.mjs` (391,238 links on 8,607 pages, none broken), `node tools/outbound.mjs` (9,300 files, no third-party requests), `npm test` (392 tests, 392 pass, 0 fail).
2. **Calibration and the license.** Accepted. The ruling puts a base license at about 70 to 80. The NCEES PS page says the exam is for surveyors with at least four years of experience, and the Model Law (August 2025) asks for four years after the degree, or three with a master's that was not used to meet the education rule. A 24-year-old with a master's cannot hold it. Civil Engineering (FE at 70, PE beyond 100) and Mining Engineering treat the same problem the same way. The scope note and dossier state the departure openly.
3. **Credentials, against the issuers.** FS at 70 is right (recent graduates and students near the end of an accredited degree). Certified Survey Technician: entry level, then 1.5, 3.5 and 5.5 years, with Level III needed for Level IV; NSPS calls it a technician program, unrelated to licensure. ABET applied science criteria have associate and bachelor's program criteria for surveying, with NSPS as lead society. IHO S-5A and S-5B describe Category A as taught from principles and B from a practical level, with a field project of at least four weeks. O*NET lists both apprenticeship titles. The German regulation sets three years. Purdue: 30 credits with or without a thesis. The merit badge at 30 (25 on Civil Engineering) is explained.
4. **First job at 50.** Accepted. O*NET: Job Zone 3, and a third of respondents ask for a high school diploma. Civil and Mining Engineering start later because their first jobs need a degree or an adult on site.
5. **Steps and neighbors.** Even enough. The largest step, 60 to 70, is the degree, as on Civil Engineering. Crew work at 60 matches Mining Engineering, and the field surveying on Civil Engineering 60 sits between 40 and 60 here.
6. **Format.** 57 can-dos counted by script; each starts with "Can"; head, hands and heart on every rung; mentor checks and safety text match between front matter and body. No ages, percentages, points or "kid" in the ladder's own words. Rung 0 and 100 titles follow the rule.
7. **Technical content.** Balanced sights, misclosure, finding the blunder before adjusting, residuals and error ellipses, check marks kept out of processing, ellipsoid and geoid heights, and ground against grid distances are correct. The order of boundary evidence is right: an original stone called for in the deed usually controls over distance, and 70-head-2 ties the answer to local law.
8. **Law.** Every boundary can-do ends with the licensed surveyor's decision, including 90 and 100. Nothing invites trespass or moving a mark. 18 U.S. Code 1858 is described correctly (willful acts, government surveys).
9. **Automation.** 50, 70, 80 and 90 have the learner find the software's errors, test a model, audit machine-made products and prove a new tool. Hand methods at 10 to 40 teach error.
10. **Reused safety wording, by script.** The Civil Engineering rung 25 gate (10-hands-1, 40-hands-2, and inside the new rung 20 gate), the Civil Engineering rung 35 site-visit gate (50-hands-3) and the Drone Operations rung 50 gate (70-hands-2) are each present word for word. The ratified CSV holds rulings, not full texts: Civil Engineering rung 35 and Drone Operations rungs 40 to 90 are approved there; Civil Engineering rung 25 is not listed, as the dossier and FOR-JORDAN say. The two new gates are repeated word for word where applied, with closing sentences. The FOR-JORDAN counts are right for the draft as it stands.
11. **New gates, facts.** The statements on child labor, roadside work, trenches, drones and buried utilities are general and consistent with the federal rules as I know them; I did not read the OSHA, traffic control or Labor Department texts. Keeping minors off roads and shoulders is stricter than the law. No head or heart can-do is gated.
12. **Originality.** Six-word overlap of every ladder file against 60 cited pages and PDFs that gave text finds only titles and names of organizations. The rung 30 problem was found by reading, not by script.
13. **Links.** 62 distinct addresses. 61 answered: 60 with 200 and the NSPS questions page with 403 to scripts (it opened through WebFetch). The German law site dropped the first connections and gave 200 on a later try. The IHO page needs JavaScript and Khan Academy shows scripts a challenge page, so their content was not seen; the IHO claims were checked in the two standards. Each of the 14 Open Library searches returns the named book and author.
14. **Catalog and coverage.** Only the intended rows changed. The five coverage files are CRLF on every line, as at HEAD; the other CSVs are LF. The code CRI follows from the profile (C 5.37, R 5.11, I 5.10). The covered rows are fair, with mine, hydrographic and utility locating marked partial. The ESCO entry for field survey manager describes investigations run for a sponsor with field investigators, so moving it away from this ladder is right.
15. **Neighbor ladders.** Map and Compass 1.0.2 and Map Making 1.0.1 add one `feeds` line each, with a changelog entry and no can-do changed.
16. **Icon.** Rendered at 64 and 24 px beside seven others. Ink line, one green element, readable and not confusable with Astronomy's telescope.
17. **Neutrality.** No Patrol Family words and no borrowed missions.
18. **Dossier and CHANGELOG.** Accurate, and open about what was not read. Both need the changes named above.

## Follow-ups for experts, not blocking

- The dossier's questions stand, above all for a licensed surveyor (90-head-2) and a party chief (the crew gate and minors).
- Certified Survey Technician Level IV at 90 is generous for a technician's certificate; 80 beside Level III may be fairer.
- An expert should check the laser, roadside and child-labor lines against the OSHA, traffic control and Labor Department texts.
- `mathematics` does not list Surveying in `feeds`, and `construction-management` and `mining-engineering` do not list it in `builds_on`; add these when those ladders next change.

## Web use

- WebFetch: 2 tried, 1 read (NSPS). The IHO page was not approved in time.
- curl page reads beyond status checks: 12 (merit badge, FS, PS, Model Law, ABET, Trig-Star, New Hampshire, O*NET technicians, Purdue, S-5A, 18 U.S. Code 1858, the German regulation), read from copies saved by the link check, and 1 ESCO lookup. 14 in all.
- Not counted: 62 link checks and 14 Open Library title lookups.
