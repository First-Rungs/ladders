# Review: Fossil Hunting 1.0.0 (skill ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Branch `parallel-03/fossil-hunting`, uncommitted worktree changes.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (198 pass, 0 fail), `npm run check` (408 ladders, all checks pass), `node site/build.mjs` (408 ladders, 3072 rung pages) pass before and after fixes. `npm run calibration` reports nothing for this ladder or Paleontology.
2. **Format.** Four named rungs (First Fossils; Where Fossils Are Found; Naming Fossils with a Guide; A Catalogued Fossil Collection), 4 to 6 can-dos each, head, hands and heart on every rung. IDs use the rung order (`fossil-hunting-<order>-<facet>-<n>`). Every can-do starts with "Can", is observable and has a mentor check a mentor can carry out. `counts_toward: paleontology 20`; rung 4 `next` points to Paleontology 25. `who_masters` does not apply (skill ladder).
3. **Calibration: Paleontology 20.** Rung 4 restates all five can-dos of `ladders/paleontology/rungs/020.md`: head-1 and head-2 word for word, hands-2 and heart-1 word for word, hands-1 word for word plus "writing down the features that settled each one rather than an app's guess" (a superset). Mentor checks match or ask more (hands-1 also asks the period). The top rung alone fully meets rung 20. Paleontology 25 (superposition and cross-cutting, index fossils, the time scale and extinctions, rock columns) is not taught, so 20 is the right ceiling. Shape and rung count match Rock and Mineral Identification.
4. **Earth Science and Geology exclusion.** Correct. Its rung 10 asks for weathering and erosion (head-1) and a fingernail-and-coin scratch table (hands-1), and its rung 20 is the rock cycle, mineral properties and tests, regional rock identification and a rock collection. This skill teaches none of these, so it cannot count toward 10 or 20 there. The partial overlap (10 head-2, hands-2, heart-1) is stated in the scope and the dossier, and Rock and Mineral Identification is named as the skill that counts toward that ladder.
5. **Can-do quality and template.** No ages, points or percentages; "the learner" throughout; "Kids" only in the proper name Crash Course Kids; no Patrol-Family idiom, hype or company references. Rung 3 repeated Paleontology 20 head-1 and head-2 word for word, so the same two can-dos appeared on rungs 3 and 4 (fixed: rung 3 now holds introductory versions).
6. **Originality.** The rung 20 restatements reuse First Rungs' own text (CC BY 4.0), as Rock and Mineral Identification does. The rung 1 drawing can-do follows the Paleontological Society activity's steps but in our own words. No merit badge text or title is used.
7. **Automation check.** Sound: rung 3 heart-1 treats an app's name as a guess to check against features; rung 4 hands-1 records the features, not the app's answer.
8. **Safety.** Gated on the right can-dos and matching Paleontology 20 and 35 and the Earth Science and Geology 35 pattern: trusted adult or adults in charge while a minor; loose surface pieces only; a hammer or chisel only with a qualified adult beside the learner and glasses on everyone nearby, with unsupervised hammer work waiting for Paleontology 35; cliffs, quarry faces and steep banks seen from a distance; beaches below cliffs only on a falling tide with the adult's return time; road cuts only where the vehicle is fully off the road; abandoned mines, tunnels and shafts never entered; cleaning with water and a soft brush only, no acids, solvents or power tools. No hazardous instructions. Two slips fixed (see below): rung 4 allowed active-quarry trips, which Paleontology 35 puts behind its gate, and rung 4's "Not yet" implied chipping at a cliff was fine with an adult, against the never-strike-a-cliff rule. No new Safety Gate is needed; this review agrees with the dossier that none is reached.
9. **Collecting law.** Stated correctly: owner's permission on private land; land manager's rules on other public land; no collecting in national parks (36 CFR 2.1, confirmed on the NPS laws page and its Leave No Trace page); on US federal land, vertebrate fossils by permit only under the Paleontological Resources Preservation Act, and reasonable amounts of common invertebrate and plant fossils for personal use where the manager allows (confirmed in BLM "Can I Keep This?"). Note: the NPS laws page cited for the vertebrate rule does not itself mention vertebrates; the BLM guide carries that point and is cited alongside it.
10. **Icon.** `icon: paleontology` reuses the live `icons/paleontology.svg` (ink at 2.25, round caps, one Rung Green accent, title "Paleontology"), as other skills share their field's icon. Acceptable.

## Points checked hardest
- Rung 4 against Paleontology 20, can-do by can-do: full match (above).
- Earth Science and Geology exclusion: correct.
- Safety wording against Paleontology 20 and 35 and Geology 35: matches after two fixes.

## Findings (ranked)
1. Rung 4 safety allowed trips to active quarries "on organized trips with the operator's permission"; Paleontology 35 gates quarry trips (fixed).
2. Rung 4 "Not yet" read "chips at a cliff or road cut without an adult beside them", implying striking a cliff with an adult is fine (fixed).
3. Rung 3 duplicated two rung 4 can-dos word for word (fixed).
4. Minor: the dossier says the NPS laws page supports the vertebrate rule; that point comes from the BLM guide (noted here, no change needed).

## Fixes made
- `ladders/fossil-hunting/rungs/a-catalogued-collection.md`: heart-1 safety now says trips to active quarries wait for the Paleontology rung 35 Safety Gate; "Not yet" now reads "strikes rock at a cliff or road cut, or uses a hammer without a qualified adult beside them".
- `ladders/fossil-hunting/rungs/naming-fossils.md`: `fossil-hunting-3-head-1` (original shell or bone, mold, cast, carbon film) and `fossil-hunting-3-head-2` (the groups most common where the learner collects) are now introductory versions with matching mentor checks; summary adjusted.
- `docs/dossiers/fossil-hunting.md`: rung 3 placement and safety lines updated to match.

## Web use
Six WebFetch calls: NPS fossil laws page, NPS Leave No Trace for fossils, BLM "Can I Keep This?", Cincinnati Museum Center Finding Fossils, WSU Extension 4-H Geology, CFMS Join the FRA. All live and say what the dossier claims (Cincinnati: permission, care for the site, buddy, caution at busy road cuttings, bags and notes as supplies). Not opened (unverified here): Paleontological Society PDFs, Digital Atlas of Ancient Life, National Fossil Day, Smithsonian NMNH, Understanding Evolution, Crash Course Kids, Physical Geology 2e, NPS Geology permits.

## Ready to merge
Yes, as a Draft. Expert review by a paleontologist or earth science educator before promotion beyond Draft.
