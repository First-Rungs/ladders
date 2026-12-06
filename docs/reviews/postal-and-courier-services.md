# Review: Postal and Courier Services 1.0.0 (field ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Pull request #557, branch `parallel-10/postal-and-courier-services`. Leadership & service. Rungs 0 to 100 by tens, 42 can-dos. Wave three, batch 10 (row 60 of `catalog/coverage/new-ladders.csv`).

**Verdict: PASS WITH FIXES** (as a Draft). The rungs are real steps from knowing who brings the mail to improving a delivery network, and the MSSC credentials sit where their own handbook places them. The Safety Gate is tightened to state the youth employment rules for warehouse and delivery work accurately, two can-dos are reframed for automation, rung 100 is set at master's level, and the CLT link now points to MSSC's candidate handbook. The new Safety Gate (delivering and handling parcels while a minor, rungs 30 to 50) is held for Jordan, with a question below.

## Checks
1. **Build and tests.** `npm test` (216 pass, 0 fail), `npm run check` (all checks passed) and `node site/build.mjs` (433 ladders) pass before and after fixes. `api/_ladders.js` changes only by the one line `tools/ladder-ids.mjs` adds for this id; rerunning the tool changes nothing more. The check reports no row in `catalog/field-interests.csv` for this field (see Follow-ups).
2. **Format.** Rungs 0 to 100 by tens, each with its own file; 3 to 4 can-dos per rung with head, hands and heart on every rung; IDs `postal-and-courier-services-<NN>-<facet>-<n>`; every can-do starts with "Can", is yes/no observable and has a mentor check; required headings present; three or more kinds of ways to learn on every rung. No ages, percentages, points, "kid"/"kids", Patrol Family words, hype or dates in ladder text. Version 1.0.0, status draft and credit "First Rungs" are right. Merit badges (Stamp Collecting, Cycling, Traffic Safety) appear only as Scouting America programs under their own names.
3. **Catalog row.** O*NET-SOC 11-9131.00 (Postmasters and Mail Superintendents), 43-5021.00 (Couriers and Messengers), 43-5051.00 (Postal Service Clerks), 43-5052.00 (Postal Service Mail Carriers) and 43-5053.00 (Postal Service Mail Sorters, Processors, and Processing Machine Operators) match the new-ladders.csv row and are real codes in the O*NET 31.0 data in the repository. The new-ladders row gives no CIP codes and none fits: the only crosswalk entry for these careers is 44.0401 Public Administration (for 11-9131 among many managers), so the CIP column is rightly left empty. Family Leadership & service matches.
4. **who_masters.** Rerun with `tools/who-masters.mjs` in a scratch copy over the catalog row's careers: the dossier's numbers reproduce exactly (Dependability 2.52, Attention to Detail 2.19, Integrity 1.89, Cautiousness 1.39, Cooperation 1.35, Self-Control 1.23; distinctive Integrity +0.09 and Dependability +0.08). The block leads with both distinctive styles, then Attention to Detail and Self-Control, as docs/WHO-MASTERS.md asks. Plain names and codes match `catalog/work-styles.csv`; the summary uses "tend to"; each habit names rungs that really hold the can-do (family mail at 10, privacy at 20, agreed job at 30, season round at 40, trust at 50, full route and cash drawer at 60, special mail at 70, fairness at 90). No fixed-gift words. The dossier had the interest order wrong (Realistic 3.6 is above Enterprising 3.23); fixed.
5. **Links.** Opened this review: MSSC CLA key activities page, MSSC CLA/CLT textbook page, MSSC CLT 4.0 candidate handbook, USPS how to apply, UPU training and distance learning, BLS Occupational Outlook Handbook (postal service workers); all resolve and support their use, except that the textbook page is a book order page, so it is no longer used as the CLT credential link. One search to find the handbook. Not opened (unverified): USPS price calculator, USPS Publication 52, OpenStreetMap, the Open Library search link. Already live in other ladders: USPS addressing and ZIP lookup, the Smithsonian National Postal Museum guides, NHTSA bicycle safety, YouthRules and the three merit badge pages. Six pages opened.

## Sources verified
- **USPS how to apply:** at least 18 at appointment, or 16 with a high school diploma; background check, drug screening, medical assessment, and a clean driving record for driving jobs. The dossier is accurate; rung 60 is rightly "as an adult worker".
- **BLS postal service workers:** written exam, the same age rule, citizenship or permanent residence, screening, safe driving record and road test for carriers, a few weeks of on-the-job training. Supports rung 60 and the "postal entry assessment" in its example.
- **UPU TrainPost:** free to postal employees, in English, Arabic, French, Russian and Spanish, on regulation, operations, management, human resources and technology. Fits as a course for rungs 60 to 100.
- **MSSC CLA and CLT (candidate handbook):** no minimum age, no required training or experience; MSSC suggests about 10th grade reading and 9th grade maths. The CLA is the "foundational-level" certificate; the CLT is "mid-level technical" and is awarded only after both the CLA and CLT assessments are passed. The program covers material handling and distribution workers from entry level to first-level supervision. CLA content: supply chain roles, equipment, safety and safe material handling, quality, communication, teamwork, computer systems. CLT content adds receiving and storage, order processing, packing and shipment, inventory, hazardous materials, transport modes, dispatch and tracking.

## Calibration
- **Rung 50 (CLA).** Fits: a foundational certificate with no age or experience bar, matching a first mailroom, shipping store or warehouse job and the "how a parcel moves through a network" can-do. 50 is the end of Explore, where the learner first works inside the field.
- **Rung 70 (CLT).** Fits: mid-level technical, requires the CLA, and its content (hazardous materials, packing and shipment, dispatch and tracking) lines up with 70's special items and training others. 60 (adult carrier, courier or clerk) to 70 (experienced worker who trains others) to 80 (supervisor) to 90 (postmaster of a small office or hub manager) are real steps and match the O*NET careers.
- **Rung 100.** The draft said "a degree in logistics or operations"; changed to master's level, as the scale and earlier reviews in this wave set it (a highly capable young professional). Running a postal district or national courier operation stays beyond 100. The entry-level CLA link was removed from rungs 80 and 100 (and replaced with the CLT handbook at 80), where it undersold the level.
- **Bottom (0 to 40).** Real things a young learner does: knowing who delivers (0), own address and family mail unopened (10), map routes, walking-order sorting and packing (20), a tracked parcel and a planned flyer round (30), a season's paper or newsletter round with records and complaints (40).
- **Neighbours.** Safe Driving and Bicycle Mechanics are live; Supply Chain and Logistics is catalogued but not live (scope now says so). No can-do repeats one of theirs.

## Can-do quality and automation
- Every can-do is observable with a matching mentor check. The heart line grows well: thanking carriers (0), family mail unopened (10), mail is private (20), keeping one's word (30), complaints (40), trust with parcels and money (50), composure on the route (60), community trust (70), fairness to workers (80), fair service to remote places (90), mentoring (100).
- **Automation.** Sorting machines and routing software plan routes and model networks. Rung 70 head-1 ("analyse a route's times and order") is reframed to checking the planned route against what happens on the street and proposing changes with evidence; rung 100 head-1 ("model changes") to directing and checking a model and saying where its results can be trusted. Rung 20's hand sorting stays: it is how a young learner understands walking order.

## Safety: one new Safety Gate, held for Jordan
**Delivering and handling parcels while a minor (rungs 30 to 50; on `-30-hands-2`, `-40-hands-1`, `-50-hands-1`, with a lifting note on `-50-hands-2`).** On foot or bicycle with a helmet, in daylight, on a parent-approved route, only for family, school, newspaper or neighbourhood jobs the parent agrees to; no delivery apps that need adult accounts; never inside homes; no cash without an adult arrangement; away from loose dogs. The draft summarised paid work as "no forklifts, powered conveyors or loading machinery, no driving, limits on hours and lifting", which did not say that younger teens are kept out of warehouse floor work and truck loading altogether while still being allowed to deliver on foot, by bicycle or by public transport, and federal rules set no general lifting limit. The gate now says so, says no minor runs a forklift or drives on public roads for delivery work, notes some states limit lifting, and holds mailroom and warehouse work at 50 until the learner is old enough under those rules. It follows the Horticulture 35 pattern (stricter rules for paid work named on the page) without a finer gate rung, because rungs 0 to 20 involve no delivery outside the home or classroom.

Suggested question for Jordan: *Postal and Courier Services: approve the gate on delivering and handling parcels while a minor (rungs 30 to 50)?* Options: (a) approve as written; (b) also require a parent or guardian to walk or ride the round with the learner the first few times before the rung 40 season starts, like a watched first use in Robotics 35; (c) approve, but drop cash handling from minors' rounds entirely rather than allowing it under an adult arrangement. Recommendation: (a); the route, daylight, helmet, no-entry and dog rules match how newspaper and newsletter rounds are run, and the paid-work rules now follow the Department of Labor's youth employment limits; (b) is a fine stricter choice for adopters with busy roads.

## Originality
Can-dos, summaries and examples are First Rungs' own words. USPS, BLS, UPU and MSSC pages are summarised in the dossier, not copied. No merit badge title is used as First Rungs' own.

## Findings, ranked
1. **New Safety Gate (held for Jordan).** Question above; recommendation (a).
2. **Gate misstated paid-work rules (fixed).** Now names the limits on younger teens in warehouses, truck loading and conveyors, the permitted delivery modes, no forklifts or road driving for any minor, and that lifting limits are state rules; mailroom and warehouse work at 50 waits until the learner is old enough. Lifting note added at 50.
3. **CLT credential link pointed to a textbook order page (fixed).** Now the MSSC CLT 4.0 candidate handbook, with notes on both credentials' eligibility and level in the crosswalk.
4. **Rung 100 calibrated to "a degree" (fixed).** Now master's level, matching the scale and the wave's setting.
5. **Automation (fixed).** Rung 70 and 100 head can-dos reframed toward checking and directing routing and network models.
6. **Entry-level CLA as a way to learn at 80 and 100 (fixed).** Replaced with the CLT handbook at 80, removed at 100 (three kinds remain).
7. **Rung 60 example mixed roles (fixed).** A city carrier assistant does not balance a window drawer; the example now has the learner move to a clerk post.
8. **Smaller wording (fixed).** Rung 30 "scout group's newsletter" is now "a club's newsletter"; scope says Supply Chain and Logistics is not yet live; dossier interest order and MSSC eligibility corrected.
9. **Cautiousness not among the habits (note, not changed).** It rates fourth (1.39), above Self-Control; safe lifting and driving would fit it. The four chosen habits are honest and grown on named rungs; an expert reviewer may swap one in.
10. **Rung 0 "What it looks like" ("our mail lady") (note, not changed).** Natural child speech; harmless.

## Fixes made
- `rungs/030.md`, `rungs/040.md`, `rungs/050.md`: Safety Gate text (front matter and Safety section); rung 50 lifting note on `-50-hands-2`; rung 30 example.
- `rungs/060.md`: example.
- `rungs/070.md`: `-70-head-1` text and mentor check, summary, CLT credential link, CLT handbook as a way to learn.
- `rungs/080.md`: CLT handbook replaces the CLA link.
- `rungs/100.md`: `-100-head-1` text and mentor check, summary at master's level, CLA link removed.
- `ladder.yaml`: credential crosswalk link and notes; scope sentence on siblings; sources add the CLT handbook and the BLS handbook.
- `docs/dossiers/postal-and-courier-services.md` and `CHANGELOG.md`: review fixes, MSSC eligibility, interest order, pages opened in review.

## Follow-ups
- Add the Safety Gate to `ops/FOR-JORDAN.md` with the question above (shared file, for the Coordinator), and write it under "Held for Jordan" in `ops/parallel-200/wave3-batch-10.md` when the line is ticked; the draft commit did not add it there.
- `catalog/field-interests.csv` and `catalog/breadth.csv` need rows for this field (the draft added neither), then rebuild `catalog/field-traits.csv`.
- `brand/ICON-MAP.csv` row for `icons/postal-and-courier-services.svg` (consolidation pass).
- `catalog/institutions.csv` rows for the Manufacturing Skill Standards Council and the Universal Postal Union if not present.
- When Supply Chain and Logistics goes live, it may list this ladder under `builds_on`.

## Ready to merge
Yes, as a Draft, after the checks pass on this commit. The Safety Gate stays held for Jordan; the ladder's status stays draft until a postal supervisor or courier operations manager reviews it.
