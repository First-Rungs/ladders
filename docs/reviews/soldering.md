# Review: Soldering 1.0.0 (new skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #139, branch `parallel-07/soldering`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (111/111), `npm run check` (all pass, 74 ladders) and `node site/build.mjs` (74 ladders, 714 rung pages) pass before and after the fixes. `api/_ladders.js` is unchanged. Against origin/main the branch touches only `ladders/soldering/`, `docs/dossiers/soldering.md`, `icons/soldering.svg` and this review.
2. **Format.** Four named rungs (Safe Bench, First Joints, A Working Kit, Rework and Repair), 16 can-dos, four per rung, head, hands and heart on every rung. IDs use the rung order (`soldering-<order>-<facet>-<n>`), as ruled for skill ladders. Every can-do starts with "Can" and has a mentor check. Version 1.0.0, status draft. Every rung has 4 distinct kinds of ways to learn and all required headings. No ages, percentages or points.
3. **Sources.** The proxy refused curl to outside hosts, so the key links were opened with the web fetch tool:
   - Scouting America, Electronics merit badge: confirmed. It asks for safety precautions, for showing how to solder and desolder, and for avoiding heat damage to parts. That matches the dossier and the crosswalk note. (The badge does not name heat sinks; the ladder does not claim it does.)
   - SparkFun, How to Solder: Through-Hole Soldering: confirmed. Solder types, iron and accessories, a first component, and desoldering with wick and a solder vacuum.
   - Adafruit Guide to Excellent Soldering: confirmed. Tools chapter, plus chapters on making a good joint and common problems.
   - MightyOhm, Soldering is Easy: confirmed. Free PDF, by Jeff Keyzer with Mitch Altman and Andie Nordgren, CC BY-SA.
   - HSE INDG249: confirmed title and its subject (ill health from rosin flux fume at work, controlled with local exhaust ventilation). The fetched page summary does not itself mention asthma; rosin flux fume as a cause of occupational asthma is well established in HSE guidance, so rung 1's wording stands, but that detail was not seen on this page.
   - IPC certification programs: confirmed. Certified IPC Specialist credentials exist for J-STD-001 and IPC-A-610, each a separate credential.
   - **Unverified** (not opened in review): Adafruit YouTube channel, SparkFun Learn tutorials index, All About Circuits textbook, firstrungs.org/ladders/electronics/. The first three are reused from the live Electronics ladder.
4. **Originality.** Can-dos are fresh wording. The joint sequence (heat pad and lead, feed solder to the joint, judge the cone) is common knowledge shared by every guide, not copied text. The merit badge is cited only as a program and in the crosswalk; its title is never used as a rung title.
5. **Calibration.** Electronics rung 20 ("Solders a kit safely and well") has four can-dos, and each is fully met by the top of this ladder: 20-head-1 by rungs 1 to 3 head, 20-hands-1 by 3-hands-1, 20-hands-2 by 4-hands-1, 20-heart-1 by 1-heart-1 and 4-heart-1. The skill splits Electronics 15 to 20 into four even steps, which suits the 0 to 30 band where most learners are. Surface-mount rework and IPC workmanship standards are left to Electronics 50 and 60, matching that ladder. **RC Aviation left out of counts_toward: agreed.** Its rungs 10 (glider trim), 20 (buddy box) and 30 (first solo) contain no soldering can-do; rung 40 needs far more than soldering. RC Aviation already lists Soldering under builds_on.
6. **Safety.** Burns, fire, rosin fume, lead on hands, flying lead ends, heat guns (never a flame), battery disconnected before rework, lithium packs out of scope (Electronics 25 gate), mains out of scope at every rung. The adult-present gate is stated on every rung's safety section and follows the Robotics 35 and Electronics 20 pattern.
7. **Voice.** No "kid"/"kids", no hype, no Patrol Family words or context, no dates in plans.
8. **Icon.** `icons/soldering.svg` meets brand/ICONS.md: 48 viewBox, ink stroke 2.25, round caps and joins, one green idea (the joint), the fume wisp at opacity .45, `<title>` Soldering. Rendered at 64 and 24 px: it reads as an iron at a joint and is not confusable with Electronics (LED), Robotics or RC Aircraft Building. Own icon rather than sharing Electronics' LED is right, since the skill feeds several fields.

## Findings, ranked
1. **Rung 4 heart-1 made a mentor's action part of the learner's can-do (fixed).** "So that a mentor signs them off" is not something the learner does and is not a yes/no observation of the learner. Reworded to "Can run several whole soldering sessions in a row safely without reminders (...)"; the sign-off stays in the rung's safety note and mentor check. ID unchanged.
2. **Rung 4 Credentials said "None mapped to this rung"** while ladder.yaml's crosswalk maps the merit badge (partial) to rung 4 (fixed: "No credential matches this rung on its own", then the existing pointer to the crosswalk).
3. **Rung 3 listed SparkFun's tutorials index as `kind: tool`** (fixed to `website`, as Electronics 20 lists it; the rung keeps four distinct kinds).
4. **HSE asthma detail not seen on the fetched page (not blocking).** The claim is sound; re-open the full INDG249 PDF at a later pass to cite it exactly.
5. **Four links unverified in review (not blocking).** Listed above.
6. **Follow-ups for the consolidation pass (not blocking):** add `soldering` to Electronics' `feeds`; append `soldering,soldering` to brand/ICON-MAP.csv.

## Fixes made
- `ladders/soldering/rungs/rework-and-repair.md`: heart-1 reworded; Credentials line made consistent with the crosswalk.
- `ladders/soldering/rungs/working-kit.md`: SparkFun index kind `tool` to `website`.
- `docs/reviews/soldering.md`: this review.

## Safety Gate
**Agree with (a): an adult is present for every session until a mentor signs the learner off at rung 4.** It matches the Electronics rung 20 gate exactly: that gate lets the learner solder without an adult only after a mentor signs off, and the gate's can-dos include desoldering, which this ladder reaches only at rung 4. Option (b), sign-off at rung 3, would let a learner desolder alone before showing it safely and before meeting the field rung's gate. Option (c), sign-off before any joint, would remove adult presence exactly when burns and fume habits are least formed. Pattern followed: Robotics 35 (tools and heat), as with Electronics 20.

## Ready to merge
Yes, as a Draft, with the gate pending Jordan's ruling like other gated drafts.
