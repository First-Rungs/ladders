# Review: Fisheries and Aquaculture 1.0.0 (field ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #533, branch `parallel-06/fisheries-and-aquaculture`. Food & farming. Rungs 0 to 100 by tens with finer rungs at 5, 15, 25 and 35; 15 rungs, 63 can-dos. Wave three, batch 06 (row 26 of `catalog/coverage/new-ladders.csv`).

**Verdict: PASS WITH FIXES** (as a Draft). Calibration holds; four safety wording fixes; the rung 35 Safety Gate is written up below for Jordan.

## Checks
1. **Build and tests.** `npm test` (216 pass, 0 fail), `npm run check` (all checks passed), `node site/build.mjs` (413 ladders, 3123 rung pages) pass before and after fixes. The branch changes the ladder folder, its dossier, its icon, `api/_ladders.js` by the one line `tools/ladder-ids.mjs` adds for this id, and `catalog/catalog.csv` by one row. The check reports no `catalog/field-interests.csv` row for this field (see Follow-ups).
2. **Format.** Every listed rung has a file; 3 to 5 can-dos per rung with head, hands and heart on every rung; IDs `fisheries-and-aquaculture-<NN>-<facet>-<n>` (plain id; no skill ladder holds the name); every can-do starts with "Can", is yes/no observable and has a mentor check; required headings present; three or more kinds of ways to learn on every rung. No ages, percentages, points, "kid"/"kids", Patrol Family words, hype or dates in ladder text. Version 1.0.0 and credit "First Rungs" are right.
3. **Catalog row.** Matches the format of the other wave-three rows (field, authored, family, blank parent, semicolon-separated O*NET-SOC and CIP codes, `n`, youth programs as `<program>: <name>`, priority 3, the "Added for ops/parallel-200 wave three batch 06" note with the gate named). O*NET codes 11-9013.00, 25-1041.00, 45-1011.00, 45-3031.00 and 53-5021.00 and CIP codes 01.0303, 03.0301 and 49.0303 match the new-ladders.csv row. Priority 3 matches batch 08's wave-three rows (batch 10 used 2); either is defensible for a niche field. `FFA: SAE` is the first FFA entry in the column and follows the `DECA: <event>` form; a narrower name (the FFA aquaculture proficiency area) would be more exact if the coordinator confirms it exists (not verified here). 45-1011.00 has no row in `catalog/careers.csv` (see Follow-ups).
4. **who_masters.** Five habits (following through, sticking with hard problems, thinking before acting, attention to detail, digging deeper), each with its code and plain name from `catalog/work-styles.csv`, framed as tendencies, each growing on named rungs; every rung named holds the can-do described (5 feeding, 25 holiday schedule, 60 full season, 25/40/90, 35/40/80, 15/20/40/70, 30/50/80 to 100). No fixed-gift words. `basis: authored` is explained in the dossier and CHANGELOG: `catalog/field-traits.csv` has no row for this field. The habits agree with the `catalog/career-traits.csv` rows for four of the field's careers (Dependability, Perseverance, Cautiousness, Attention to Detail, Intellectual Curiosity recur), as the Tourism precedent did.

## Sources verified (WebFetch)
- **AFS certification:** Associate Fisheries Professional needs at least a B.S. or B.A. and the coursework, with little or no experience; Certified Fisheries Professional adds a set number of years of qualifying experience and professional development points (numbers not on the page). Dossier and crosswalk correct.
- **Auburn Graduate School bulletin:** MS (thesis or non-thesis), Master of Aquaculture, PhD; thesis MS needs at least 30 graduate hours, research, a written thesis and a comprehensive exam; careers in aquaculture, aquatic resource management and ecology, and fisheries biology and management. Correct.
- **NOAA Understanding Population Assessments:** fishery-dependent and fishery-independent data; status (overfished, overfishing), sustainable harvest rates and catch forecasts. Supports rungs 30, 60, 80, 90.
- **NOAA Aquaculture:** loads; U.S. marine aquaculture, regulation and NOAA's role. Correct.
- **FAO Code of Conduct for Responsible Fisheries:** voluntary instrument adopted by the FAO Conference in 1995, covering fisheries and aquaculture. Correct.
- **UMaine 4-H "Your Future in Aquaculture: Testing the Waters":** 4-H toolkit for grades 9 to 12 (turbidity, salinity, temperature, pH, dissolved oxygen, polycultures, a final aquaculture project). Fits its use at 15 to 50 as a resource; its own activities sit nearer 25 to 50.
- **FFA "Growing Fish for an SAE":** a member raising tilapia as an SAE with temperature, pH, ammonia and nitrate monitoring. Correct.
- **NIOSH Falls Overboard:** life jackets on deck, monthly man-overboard drills, cold incapacitation. Supports rungs 35 and 60.
- **AFS Fish Health Section certification (`https://fhs.fisheries.org/?p=35896`):** loads; Certified Fish Pathologist and Certified Aquatic Animal Health Inspector. No stable slug URL exists: `/certification/` fails, and search indexes the `?p=` form, so it is kept.
- **Scouting America Oceanography merit badge:** loads. Merit badges are cited as Scouting America's programs, never as First Rungs' own.
- **Ways to learn also opened:** USFWS Electrofishing Safety course, FFA Agriscience Fair, FFA SAE page, National 4-H STEM, Illinois 4-H Sportfishing (all load and fit).
- **Unverified:** the Open Library search links (two tried; the site refuses the fetch tool by robots rule). The books are real standard texts with those editors and publishers. Also not reopened (already live in other ladders): CDC fish as pets, USCG life jacket page, Red Cross water safety, Texas Parks and Wildlife, Take Me Fishing, Fishing and Fish and Wildlife Management merit badges, NOAA marine life viewing, Cornell field research safety, CITI Program.

## Calibration
- **Rung 100** is a highly capable young professional with a master's: a defended thesis written for publication, an assessment, plan or system judged against an outside standard, the education for the AFS Certified Fisheries Professional with qualifying experience begun, and mentoring. That matches Auburn's thesis MS and sits level with Marine Biology 100 and Animal Science 100. The Certified Fisheries Professional, Fish Health Section certifications, hatchery-system and council roles and a captain's license are rightly past 100.
- **Rung 70** (bachelor's graduate, AFS Associate Fisheries Professional) matches Animal Science 70 and the Tourism precedent (graduate credential at 70). Marine Biology and Conservation and Natural Resources put the bachelor's (and the Associate Wildlife Biologist) at 80, and Fishing and Angling puts the Associate Fisheries Professional at 80 and the Certified at 90 and 100. The steps here (70 graduate, 80 crew or unit lead, 90 strong master's student, 100 master's) are even, so 70 stays; the cross-ladder spread is a follow-up.
- **Rungs 0 to 35** are finely and evenly stepped: fish breathe with gills and stay with an adult (0); help feed, life jacket, hand washing (5); wild and farmed, life cycle, a two-week log, never release pets (10); nitrogen cycle and water tests, as Aquarium Keeping (15); local fish, regulations, measuring a fish (20); a 4-H or FFA project through a growing cycle (25); how biologists count fish and a supervised survey role (30); the Safety Gate (35). These line up with Marine Biology 15 to 35 and Fishing and Angling 15 to 35.
- **Rungs 40 to 60** (crew helper, original study and production unit, seasonal technician) match Marine Biology 40 to 70 and Conservation 40 to 70.

## Safety
- Every can-do needing a qualified adult is under `safety:`: water from rung 0, life jackets (5), test kits and electrics (15), hooks and knives (20), the supervised project (25), survey and hatchery days under the permit holder (30), the gate (35), crew work and youth-labor rules (40), animal studies and selling (50), employer plans, electrofishing and commercial deck work (60), drugs and chemicals (70), crew leads and boat licenses (80), research protocols (90). Commercial fishing deck work is adult-only (60, and now named in the 35 gate). Rescue, boat handling, fish drugs and doses and electrofishing procedures are never taught.
- **Patterns checked.** In `ops/FOR-JORDAN.md`: Swimming and Aquatics (rescues never taught, gates by certificate), Biology 35 (labels and safety data sheets, sign-off after several sessions, an adult always present, no euthanasia by students), Chemistry 25 (labels, data sheets, no lab chemicals at home) and Culinary Arts 15 (watched knife sessions) are present and say what the draft relies on. **Marine Biology 35 is not in ops/FOR-JORDAN.md:** it is held under "Held for Jordan" in `ops/parallel-200/wave2-batch-03.md` (swim check, life jackets, buddy, qualified adult always present, handling after the permit holder signs off), and it says what the draft claims. All are pending, not yet ruled; the README calls them the patterns to reuse.

### Safety Gate held for Jordan (ready to paste)
- **Safety Gate: Fisheries and Aquaculture (draft, field ladder, PR #533), rung 35, hatchery, fish farm and survey crew work. Patterns: Swimming and Aquatics (water), Marine Biology 35 (boats and permitted handling), Biology 35 and Chemistry 25 (labels and safety data sheets), Fishing and Angling 15 and Culinary Arts 15 (knives).** Should a learner who is a minor help at a hatchery, fish farm or fisheries survey crew without an adult beside them (an adult still on site), once a qualified adult has watched several sessions and signed off? As written: the learner names the hazards, reads chemical labels and safety data sheets, follows the site's safety plan every time (a fastened life jacket on boats, docks and pond banks, a buddy, check in and out, footbaths and gear disinfection), passes the program's water skills check after Swimming and Aquatics rung 20, and stops work to report problems. While a minor: boat work only with a qualified adult skipper, never running a boat or setting or hauling gear from one; never mixing concentrates, applying treatments or anaesthetics, or handling liquid oxygen; electrofishing only by trained adult crew; wading only where the leader judges safe, never alone, never in cold, fast or rising water; knives under the Fishing and Angling rung 15 rule. Deck work on commercial fishing vessels is adult work only (rung 60). Options: (a) approve as written; (b) shore, dock and hatchery-floor work only while a minor (no boat work of any kind); (c) as (a), plus a qualified adult beside the minor for any boat or in-water work. Recommendation: (a); it matches the Marine Biology 35 recommendation and the Aquatics and Biology 35 gates, and (b) would stop most survey-crew experience that rungs 40 to 60 build on. (Independent Review agrees with (a).)

## Originality
Can-dos, summaries and examples are First Rungs' own words; source pages are summarised, not copied. Merit badges, 4-H and FFA programs appear only under their owners' names.

## Findings, ranked
1. **Rung 15 allowed liquid reagent kits at home "with an adult nearby" (fixed).** Aquarium Keeping, which the ladder says fits rung 15, allows only strips and a thermometer at home while a minor, and the pending water-test-kit ruling recommends that. Now strips at home, reagent kits only at school or a club under a trained adult; electrics on a ground-fault protected outlet set up by an adult.
2. **Gate text was missing (fixed).** The dossier said "see the Safety Gate below" but held no gate entry; written above and noted in the dossier.
3. **Rung 20 hook rule misquoted Fishing and Angling 15 (fixed).** "An adult removes deep hooks" now reads as that gate does: the learner never removes a hook from a person.
4. **Commercial deck work not named in the gate (fixed).** Added to the rung 35 boat entry, pointing to rung 60.
5. **Rung 50 "never euthanises animals" read against harvesting at 25 and 50 (fixed).** Now "never euthanises study animals; a trained adult does it when the approved plan requires it".
6. **Cross-ladder placement of the AFS credentials (open; follow-up).**
7. **Open Library links unverified (open, minor).**

## Fixes made
- `rungs/015.md`: hands-1 text and both safety entries.
- `rungs/020.md`: hands-1 safety entry (hook and knife rule).
- `rungs/035.md`: head-1 safety entry (commercial deck work).
- `rungs/050.md`: hands-1 safety entry (euthanasia).
- `CHANGELOG.md` and `docs/dossiers/fisheries-and-aquaculture.md`: review fixes, the gate and a pointer to this review.

## Follow-ups
- `catalog/field-interests.csv`, `catalog/breadth.csv` and `catalog/field-traits.csv` need rows for this field; then rebuild `who_masters` with `basis: onet-careers`.
- `catalog/careers.csv` has no row for 45-1011.00 (First-Line Supervisors of Farming, Fishing, and Forestry Workers).
- `brand/ICON-MAP.csv` row for `icons/fisheries-and-aquaculture.svg`.
- `feeds` back-links: add `fisheries-and-aquaculture` to `builds_on` of Fishing and Angling, Marine Biology, Conservation and Natural Resources and Animal Science, and to `feeds` of Aquatics.
- Align the AFS credentials across ladders: Associate Fisheries Professional is at 70 here and 80 in Fishing and Angling; the Certified Fisheries Professional is past 100 here and at 90 and 100 in Fishing and Angling.
- `catalog/institutions.csv` rows for the American Fisheries Society (and its Fish Health Section) if not present.
- Marine Biology 15's note on reagent kits should follow the same water-test-kit ruling.

## Ready to merge
Yes, as a Draft, after the checks pass on this commit. One Safety Gate held for Jordan (above).
