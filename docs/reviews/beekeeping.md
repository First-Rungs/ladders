# Review: Beekeeping 1.0.0 (skill ladder)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #222, branch `parallel-04/beekeeping`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (117 pass, 0 fail), `npm run check` (148 ladders, all pass), `node site/build.mjs` (148 ladders, 1225 rung pages) all pass, before and after the fixes.
2. **Format.** Five named rungs, 28 can-dos (6, 5, 6, 5, 6). Head, hands and heart on every rung; every can-do starts with "Can" and has a mentor check; IDs use the rung order (`beekeeping-3-hands-2`). Summary, What it looks like, Evidence, Not yet and Safety on every rung. Three or more kinds of ways to learn on every rung, none sponsored.
3. **Voice.** No "kid(s)", no Patrol Family idiom, no hype words, no ages, percentages, points or dates in rung text. The check's hype rule is `\bsuper\b` (case-sensitive, whole word), so the plural "supers" and "honey supers" pass, as they should: it is the field's own term for a honey box. A future edit that writes the singular ("a super", "the super") will be flagged; write "a honey box" or keep the plural.
4. **Sources opened (10 fetches, 2 searches).** Honey Bee Health Coalition Hive Management page and Varroa Management page; the Tools for Varroa Management Guide (9th edition, PDF); Penn State Extension beekeeping hub and the varroa IPM article; UF/IFAS Honey Bee Research and Extension Laboratory; Eastern Apicultural Society Master Beekeepers; Colorado 4-H Beekeeping Project; CDC Botulism and Botulism Prevention; Texas A&M AgriLife Extension (Bexar County) beekeeping equipment sheet.
5. **Originality.** Can-dos, summaries and safety lines are First Rungs' own wording. No sentence follows the HBHC guide, Penn State or Colorado 4-H closely. No merit badge is cited or named; the ladder makes no claim that one exists.

## Points checked hardest
- **Varroa monitoring.** HBHC's guide names the alcohol (or soap) wash and the powdered sugar shake as the two per-bee methods, says the wash is the more reliable, expresses counts as mites per 100 adult bees, has the sample taken from brood-nest frames after the queen is found and set aside, and gives seasonal action thresholds. Penn State calls the sugar method a "sugar roll" and the alcohol wash the most accurate. Rung 4 matches all of this: it asks for a count per hundred bees, the queen checked first, and the count compared with "the Honey Bee Health Coalition guide's" threshold, with no number printed and no treatment chosen by the learner. Good: it points to the guide rather than giving treatment advice.
- **Honey supers and treatments (fixed).** Rung 5 head-2 said "supers off the hive during any mite treatment as the label says". The HBHC guide lists several products labelled for use with honey supers on (Formic Pro, oxalic acid products, HopGuard 3, among others) and others that are not. The line now says supers are on or off during a treatment "exactly as the product label says", which is accurate and stays clear of treatment advice. The rung 5 safety line already keeps every product in adult hands, by label.
- **Stings and anaphylaxis.** No medical advice. Rung 1 and 3 send the family to the learner's doctor, list signs of a serious reaction only as reasons for emergency help, and say medical advice comes from the doctor. Epinephrine appears only as "if the doctor has prescribed" it, carried and known by the adult. Sound.
- **Smoker as fire.** Lit and used only with the adult beekeeper present, natural fuel, bare ground or a non-burning surface, never in dry grass or under a burn ban, fully put out (closed metal can or plugged spout) before carrying or storing. Matches the Texas A&M AgriLife sheet (weather and dry conditions, smother by plugging or dump in water, metal can with a lid). Added "with water at hand" from that sheet and cited it as the smoker source (the ladder had no smoker citation).
- **Honey food safety.** Capped honey, clean food-grade equipment, labels, adults run heated or motorized extraction, honey leaves the family only with an adult under state food rules. Honey and babies: the cited CDC Botulism landing page does not mention honey; the citation now points to CDC Botulism Prevention, which says not to feed honey to a child younger than 1 year (the rung text keeps "babies", with no age).
- **Bee biology.** Queen, workers and drones; egg, larva, pupa, adult; dances and scents; smoke masking the alarm scent; bee space; insect body parts: all correct. Two accuracy fixes: pollen baskets belong to honey bees and bumble bees, not all bees (1-head-2 now names them), and wheat and rice are mostly self-pollinated, not wind-pollinated (1-head-3 now matches Crop Farming 20-head-2: "wind or the flower's own pollen").
- **Master Beekeeper claims.** EAS: founded at Cornell University and long run by EAS, certification by rigorous testing including a written exam, not by coursework. The ladder names it only as a long-term next step, not crosswalked: accurate. UF/IFAS lists a Master Beekeeper Program and Bee College: confirmed.
- **counts_toward Biology 20: honest.** Biology 10 (needs of plants and animals, journal over visits, plant from seed to flower, care on schedule) and 20 (life cycles of a plant, an insect and a bird; a survival body part; field guide with an app checked; hand lens sketch) are each met by named can-dos. The weakest match is Biology 20 heart-1 (trail and collecting rules), met only through apiary and garden rules; acceptable.
- **counts_toward Crop Farming 10: honest, and right to stop at 10.** Crop Farming is now on main. Its rung 10 can-dos (crop needs and shortages, a seed packet's variety, depth, spacing and days to maturity, a short row of a field crop to harvest, weekly heights, care without reminders) are matched almost word for word by rung 2; buckwheat and sunflowers qualify as field crops. Rung 20 needs the Web Soil Survey, a soil sample and test report and crop growth stages, none of which beekeeping teaches; only its pollination can-do is met. Rung 15 (machinery hazards, field dress) is also untaught. So 10 is the honest placement; the dossier's expected 20 to 30 would need a field-ladder change, which the drafter correctly left as a follow-up. Crop Farming rungs 0 and 5 farm-visit rules are not taught here, a small gap the dossier states openly.
- **Safety Gate at rung 3.** Concrete, with three options and a recommendation, following the Animal Training and Care 35 (watched sessions, calm animals only) and Culinary Arts 15 (heat) patterns. The Independent Review agrees with (a).

## Findings, ranked
1. **Honey supers "off during any mite treatment" was inaccurate** against the HBHC guide (fixed; now defers to the product label).
2. **CDC citation did not support the honey-and-babies line** (fixed; now the CDC Botulism Prevention page).
3. **Wheat and rice called wind-pollinated** (fixed; now matches Crop Farming 20).
4. **Pollen baskets attributed to all bees** (fixed; honey bees and bumble bees).
5. **No source for smoker fire safety** (fixed; Texas A&M AgriLife sheet cited, water at hand added).
6. **Crop Farming source pointed at the review branch and said "in review"** (fixed; now main; dossier updated).
7. **Sugar method naming** (minor, fixed): rung 4 now says "powdered sugar roll (also called a sugar shake)" so it matches both Penn State and HBHC.
8. **Bundled can-do (minor, not changed).** 5-heart-2 joins apiary registration with checking a sensor reading against the frames. Both are observable; an expert may split them in a minor version.

## Fixes made
- `ladders/beekeeping/rungs/a-beekeeping-year.md`: honey supers during treatment follow the product label.
- `ladders/beekeeping/rungs/bees-and-flowers.md`: honey bees and bumble bees for pollen baskets; wheat and rice not wind-pollinated.
- `ladders/beekeeping/rungs/hive-inspections.md`: sugar roll also called a sugar shake.
- `ladders/beekeeping/rungs/inside-the-hive.md`: water at hand when the smoker is lit.
- `ladders/beekeeping/ladder.yaml`: Crop Farming source on main; CDC Botulism Prevention; Texas A&M AgriLife smoker source added.
- `docs/dossiers/beekeeping.md`: Crop Farming status and the CDC citation note.
- Side file: Held-for-Jordan entry now names PR #222 and records the review's agreement; follow-ups updated now that Crop Farming has merged.

## Unverified URLs
Not opened in this review: https://www.xerces.org/pollinator-conservation, https://www.inaturalist.org/, https://planthardiness.ars.usda.gov/, https://4-h.org/. The GitHub source links resolve once on main.

## Ready to merge
Yes, as a Draft. The rung 3 Safety Gate waits on Jordan in the batch side file and does not block a Draft merge. Follow-ups (feeds back-links on Biology and Crop Farming, ICON-MAP row, institutions rows, the Crop Farming dossier line) go to the consolidation pass.
