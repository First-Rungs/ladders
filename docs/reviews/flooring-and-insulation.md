# Review: Flooring, Insulation and Building Envelope 1.0.0 (field ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Pull request #550, branch `parallel-10/flooring-and-insulation`. Trades & making. Rungs 0 to 100 by tens, 42 can-dos. Wave three, batch 10 (row 50 of `catalog/coverage/new-ladders.csv`).

**Verdict: PASS WITH FIXES** (as a Draft). The rungs are real steps from noticing warm and cold rooms to leading the envelope of a high-performance project, and the credential rungs fit BPI, EPA and the trade's apprenticeships. The Safety Gate is tightened (lead rules stated accurately, asbestos flooring backing, watched use several times, youth employment limits on paid crews), one can-do is reworded, and the catalog row gains two CIP codes. The new Safety Gate (tools, materials and old homes, rung 40 onward) is held for Jordan, with a question below.

## Checks
1. **Build and tests.** `npm test` (216 pass, 0 fail), `npm run check` (all checks passed, 424 ladders) and `node site/build.mjs` (424 ladders) pass before and after fixes. `api/_ladders.js` changes only by the one line `tools/ladder-ids.mjs` adds for this id; rerunning the tool changes nothing more. The check reports no row in `catalog/field-interests.csv` for this field (see Follow-ups).
2. **Format.** Rungs 0 to 100 by tens, each with its own file; 3 to 4 can-dos per rung with head, hands and heart on every rung; IDs `flooring-and-insulation-<NN>-<facet>-<n>`; every can-do starts with "Can", is yes/no observable and has a mentor check; required headings present; three or more kinds of ways to learn on every rung. No ages, percentages, points, "kid"/"kids", Patrol Family words, hype or dates in ladder text. Version 1.0.0, status draft and credit "First Rungs" are right. No merit badge title is used as First Rungs' own.
3. **Catalog row.** O*NET-SOC 47-2041.00 (Carpet Installers), 47-2042.00 (Floor Layers, Except Carpet, Wood, and Hard Tiles), 47-2043.00 (Floor Sanders and Finishers), 47-2131.00 (Insulation Workers, Floor, Ceiling, and Wall), 47-2132.00 (Insulation Workers, Mechanical) and 47-4099.03 (Weatherization Installers and Technicians) match the new-ladders.csv row (its 47-4099 is given as the detailed code) and are real codes in the O*NET 31.0 data in the repository. The new-ladders row gives no CIP codes and the draft left the column empty; the review added 46.0413 (Carpet, Floor, and Tile Worker) and 46.0414 (Insulator), real CIP 2020 codes whose crosswalk occupations are this row's careers (`catalog/coverage/cip-coverage.csv`). Family Trades & making matches. The Home Repairs and Energy merit badges and SkillsUSA appear as outside programs under their owners' names.
4. **who_masters.** Rerun with `tools/who-masters.mjs` in a scratch copy over the catalog row's careers (with the new CIP codes, which do not change the careers): the dossier's numbers reproduce exactly (Dependability 2.13, Attention to Detail 2.04, Cautiousness 1.35, Perseverance 0.99; no distinctive styles; Realistic interests; Weatherization Installers have no work styles data). With `distinctive` blank, starting from `styles` follows docs/WHO-MASTERS.md. Each habit uses its plain name and code from `catalog/work-styles.csv`, is a tendency ("tend to", "usually"), and grows on rungs that really hold the can-do named (checked one by one: crew reliability at 50, expansion gaps at 40, scale plans at 30, moisture tests at 50, stopping for lead or asbestos at 60, testing own work at 70, hand-over at 80, own defects at 60, diagnosis at 90). No fixed-gift words.
5. **Links.** Opened this review: CFI home page, ENERGY STAR Seal and Insulate, BLS Occupational Outlook Handbook (insulation workers), EPA lead RRP rules and EPA asbestos guidance; all resolve and support their titles and use. The BLS flooring installers page refused the fetch (unverified; the address follows the handbook's pattern, so it is kept). Not opened: the Open Library search link for Bruce Harley's *Insulate and Weatherize* (unverified). Opened while drafting: BPI Home Energy Professional FAQs and Wisconsin DWD heat and frost insulator apprenticeship. Already live in other ladders: Energy Saver, both merit badges, SkillsUSA and Khan Academy geometry; the OSHA 10 link is First Rungs' own live ladder. Six pages opened (one refused), no searches.

## Sources verified
- **CFI:** a non-profit division of the World Floor Covering Association with installation courses and certification across carpet, resilient, hardwood, laminate and ceramic. Fits rungs 70 and 80 as a learning route.
- **BLS insulation workers:** floor, ceiling and wall insulators mostly learn on the job with OSHA safety training; mechanical insulators usually serve a four- to five-year apprenticeship; asbestos work needs EPA-accredited training. Consistent with rungs 50 to 70 and the Wisconsin apprenticeship source.
- **EPA RRP:** covers firms renovating, repairing or painting in homes, child care facilities and kindergartens built before 1978; firms and renovators are certified through EPA-accredited training. The draft's gate cited "federal lead rules" as if they banned the learner's own work at home, and the dossier called the course "one day" (not on the page); both reworded.
- **EPA asbestos:** material that may contain asbestos is left alone if undamaged; asbestos flooring and its backing are not sanded or levelled; pipe and boiler insulation is a job for trained professionals. Rung 60's can-do, its example (old floor tiles found under carpet) and the gate match.
- **ENERGY STAR:** air sealing and insulation guidance for homeowners. Fits rungs 0 to 40.

## Calibration
- **Rung 100** fits the wave's setting: a highly capable young master installer or envelope specialist who leads the envelope or flooring scope of one demanding project to a tested result, judges product claims and teaches. Running a contracting business and BPI Energy Auditor and Quality Control Inspector (years of experience) are rightly beyond 100.
- **Rungs 70 to 90.** 70 is journeyworker level with BPI Retrofit Installer Technician; 80 estimates, leads a crew and inspects (BPI Crew Leader); 90 diagnoses heat, air and moisture problems with instruments. Real steps. Journeyworker at 70 sits within the packet's 70 to 80 range for licensed and apprenticed trades; Carpentry puts its journeyperson at 80, which is a fair difference given the shorter learn-on-the-job route for floor and wall insulators.
- **Bottom (0 to 50).** Real things a young learner does: warm and cold rooms (0), floor types and care (10), a fair insulation test with jars and a tissue-paper draft hunt (20), area, ordering and a scale plan plus a door sweep (30), a small floating floor with hand tools and caulk or a small foam can, with an adult (40), pre-apprentice crew work with the OSHA 10-hour course (50). Hand tools only until 40, and power tools sit behind the gate, which keeps the ladder below Carpentry 15 and 35 for blade tools.
- **Neighbours.** Carpentry is the only live sibling; no can-do repeats one of its can-dos. Tile and Stone Setting, Energy Systems and Construction Management are catalogued, not yet live; scope now says so.

## Can-do quality and automation
- Every can-do is observable with a matching mentor check. The heart line grows well: helping keep warmth in (0), care for floors (10), explaining savings (20), a tidy workspace (30), protecting the household (40), reliability on a crew (50), owning defects (60), teaching kindly (70), honesty about cost (80), knowing the trade's limits (90), health before cost (100).
- **Rung 50's OSHA can-do** read as holding a card rather than a capability, and used "earn". Reworded to completing the course and using it on site (ladder set-up, fall and electrical hazards); OSHA itself calls the course awareness training, as the live OSHA 10 ladder says.
- **Automation.** Blowing machines, laser levels and sensors are tools; the upper rungs ask for testing, judging moisture and air flow, spotting hidden hazards and judging product claims. No change needed.

## Safety: one new Safety Gate, held for Jordan
**Tools, materials and old homes (rung 40 onward; on `-40-hands-1`, `-40-hands-2`, `-50-hands-1`, `-60-hands-1`, `-60-hands-2`).** Power saws, floor sanders, staplers and nailers, adhesives and finishes only after a qualified adult has watched the learner use each one safely several times, with eye, ear and breathing protection and ventilation, and an adult present while the learner is a minor; fibreglass and mineral wool with gloves, sleeves, eye protection and a mask; spray foam beyond small low-expansion cans only by trained adults with respirators; no attic work while a minor; in pre-1978 homes no sanding, cutting or scraping painted surfaces (paid work there follows EPA's lead-safe rules) and never disturbing old floor tiles and their backing, mastic, pipe lagging or loose fill that may contain asbestos; on a paid crew while a minor, federal youth employment rules (younger teens out of construction; no power-driven woodworking machines such as power saws except under narrow apprentice and student-learner rules). It follows the Robotics 35 pattern (watched several times before use, adult present) and the Horticulture 35 pattern (stricter rules for paid work named on the page), with EPA lead and asbestos rules added. Unlike those gates it rides on rung 40's can-dos, not a finer gate rung, because rungs 0 to 30 use only hand tools, tissue paper and a door sweep with an adult.

Suggested question for Jordan: *Flooring, Insulation and Building Envelope: approve the tools, materials and old homes gate (rung 40 onward)?* Options: (a) approve as written, on rung 40's can-dos; (b) add a finer gate rung 35, like Robotics 35 and Horticulture 35, where a mentor signs off hand tools, a small foam can and protective gear before the first floor at 40; (c) approve, and also keep all work in pre-1978 homes off the ladder until rung 60, when the learner has lead-safe certification. Recommendation: (a); rung 40 uses hand tools and a small foam can with an adult beside the learner, power tools and attic work stay closed to a minor, and the old-home rules already stop any lead or asbestos disturbance.

No page gives a procedure for lead or asbestos work or for spray foam.

## Originality
Can-dos, summaries and examples are First Rungs' own words. BPI, BLS, EPA, ENERGY STAR and Wisconsin DWD pages are summarised in the dossier, not copied. No merit badge title is used as First Rungs' own.

## Findings, ranked
1. **New Safety Gate (held for Jordan).** Question above; recommendation (a).
2. **Gate misstated the lead rule and left out paid-work limits (fixed).** EPA's RRP rule covers firms in pre-1978 homes; the gate now says paid work follows it, names asbestos flooring backing, asks for use watched several times, and names federal youth employment limits on paid crews (rungs 40, 50, 60).
3. **Catalog row had no CIP codes (fixed).** Added 46.0413 and 46.0414; who_masters unchanged after a rerun.
4. **Rung 50's OSHA can-do (fixed).** Now a capability, not a card; "earn" removed from rung text.
5. **Rung 100 example (fixed).** "A cheaper spray foam that lacked ventilation controls" was unclear; now a spray-foam plan with no ventilation or safe re-entry time for residents.
6. **Scope wording (fixed).** Siblings are catalogued, not yet live ladders.
7. **Rung 20 ways to learn (note, not changed).** Khan Academy geometry fits rung 30 (area) better than rung 20; harmless.
8. **`feeds` (note, not changed).** Lists Carpentry, Tile and Stone Setting, Energy Systems and Construction Management. Carpentry is more a sibling than a next field; acceptable as a Draft.

## Fixes made
- `rungs/040.md`, `rungs/050.md`, `rungs/060.md`: Safety Gate text (front matter and Safety section).
- `rungs/050.md`: `-50-hands-2` text and mentor check; summary, example and evidence say the OSHA 10-hour course.
- `rungs/100.md`: example reworded.
- `ladder.yaml`: scope sentence on siblings.
- `catalog/catalog.csv` (this ladder's own row): CIP 46.0413 and 46.0414.
- `CHANGELOG.md` and `docs/dossiers/flooring-and-insulation.md`: review fixes, sources opened and the RRP wording.

## Follow-ups
- Add the Safety Gate to `ops/FOR-JORDAN.md` with the question above (shared file, for the Coordinator), and write it under "Held for Jordan" in `ops/parallel-200/wave3-batch-10.md` when the line is ticked; the draft commit did not add it there.
- `catalog/field-interests.csv` and `catalog/breadth.csv` need rows for this field, then rebuild `catalog/field-traits.csv`.
- `brand/ICON-MAP.csv` row for `icons/flooring-and-insulation.svg` (consolidation pass).
- `catalog/institutions.csv` rows for the Building Performance Institute and CFI if not present.
- When Tile and Stone Setting, Energy Systems and Construction Management go live, they and Carpentry may list this ladder in their related ladders.

## Ready to merge
Yes, as a Draft, after the checks pass on this commit. The Safety Gate stays held for Jordan; the ladder's status stays draft until a journeyworker floor layer or insulator and a building performance professional review it.
