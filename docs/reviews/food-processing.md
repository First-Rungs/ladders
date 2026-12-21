# Review: Food Processing 1.0.0 (new field ladder)

Written by the Independent Review (did not write the draft), on branch `ladder/food-processing`, 21 Dec 2026. Queue item C28, catalog priority 3, coverage gap rank 1, Food & farming. Also covers the Food Science 1.0.2 and Food Preservation 1.0.1 patches.

**Verdict: PASS WITH FIXES** (the new cleaning gate let the learner work under someone else's lock; it now requires the learner's own. One canning-law line and three small credential and learning notes corrected. Two new Safety Gates still held for Jordan)

## Checks
1. **Build and checks on the draft, before any edit.** `npm test`: 410 tests, 410 pass, 0 fail. `npm run check`: 671 ladders, all checks passed (notice: 48 field ladders without a first-job marker, not this one). `node site/build.mjs`: 671 ladders, 5433 rung pages. `node tools/internal-links.mjs`: 403,506 links on 8,659 pages, none broken. `node tools/outbound.mjs`: 9,355 files, no third-party requests. `node tools/page-weight.mjs`: 8,659 pages within their limits.
2. **After the fixes.** The same six commands were run again with the same results.
3. **Format, by script.** 11 rungs, 61 can-dos (4, 5, 5, 6, 6, 6, 6, 6, 6, 5, 6), each rung with head, hands and heart. Every mentor check and every safety text in a rung's body matches its front matter. 12 gate entries and 4 parent notes. No ages, points or percentages in rung text.
4. **Scope of the change.** The ladder, dossier and icon; interest, trait and career rows; the catalog row; 5 apprenticeship, 2 CIP, 57 ESCO, 2 HECoS and 7 SOC rows; two neighbour ladders; one FOR-JORDAN item. Compared by script with origin/main: only those rows changed. CRLF is kept on every line of the five coverage files; the other CSV files stay LF.
5. **Coverage.** The rows read honestly. The interest averages were recomputed from the six careers and match (R 5.61, C 4.80, E 3.40). The three tobacco rows are left `planned`, and distillery worker and liquor blender are `partial` with the reason given.
6. **Icon.** Rendered at 64 and 24 px beside six neighbours. A hopper over a green bun on a belt: on style, one green idea, not confusable. At 24 px the bun is small but still reads as something on a belt.
7. **Links.** All 66 addresses in the draft requested once: 61 answered 200. Five answered 403 to scripts: discovere.org, haccpalliance.org, tryengineering.org, dol.gov and msscusa.org. The HACCP Alliance and Department of Labor pages were then read with WebFetch. The DiscoverE and TryEngineering pages appear in a web search under the expected titles. The MSSC page was not confirmed today; Manufacturing Technology already links it. The four Google Books pages show the named books.
8. **Neutrality.** No borrowed word, "kid" or hype word in the ladder, dossier or icon. Credits name First Rungs only.

## Points checked hardest
- **Worker safety, the main finding (fixed).** The new cleaning gate said a machine is "locked out by an authorized worker" before the learner strips it. The federal lockout rule (29 CFR 1910.147) counts cleaning as servicing when a worker could be exposed to the machine starting, makes the person doing it an authorized employee, and in group work has each one fix a personal lock. A cleaner relying on another person's lock is the hazard the rule exists to stop. The gate now asks for lockout, a try-out, and training, authorization and an own lock for everyone who works on the machine. The scope, dossier and FOR-JORDAN item say the same.
- **Canning.** Home and school canning is right: acid foods only, in a boiling-water canner, by an unchanged tested recipe with the altitude step; low-acid food left to a pressure canner under the Food Preservation gate. Penn State's page confirms the trained-supervisor rule for acidified and low-acid lines and FDA's page the registration and filing. **Fixed:** the rung 70 gate said every such process is filed with FDA. Canned meat and poultry fall under 9 CFR Part 431, where the process authority's schedule goes to the USDA inspector.
- **Food safety.** The hazard, limit, check and action sequence is right for HACCP; 70 and 80 use the wider hazard analysis and food safety plan of the preventive controls rule. Raw flour, allergens, held product and swabs after an allergen changeover are handled correctly.
- **Other plant hazards.** Never mixing chlorine with acid or ammonia, adding chemical to water, leaving on an ammonia alarm, no compressed air on dust, no entry to silos or tanks, and no opening under pressure all agree with general knowledge. The dust line also rests on the Chemical Safety Board's page, read today (14 deaths). The others were not checked against a primary source.
- **Youth labor.** Compared with Fact Sheet #43: processing rooms, freezers and coolers, meat machines (washing parts, and use on cheese or vegetables), slaughtering and packing plants, bakery machines, hoists, and balers and compactors are described correctly, with the exceptions noted. The adult-only choices are marked as First Rungs' own.
- **Reused gates.** Six source gates compared by script: Culinary Arts 15 (stove), Baking and Pastry 15 (oven), Food Preservation 3 (canner, hot jars), Process and Plant Operations 40, Manufacturing Technology 50. Each is present word for word, and each has an approved or settled row in `ops/ratified`.
- **FOR-JORDAN item.** One added line; every line on main is still there unchanged. Its counts are right (2 new, 5 that apply them, 4 reused, 1 that applies the reused stove and oven gate). I agree with recommendation (a). No Head or Heart can-do is gated, and nothing is over-gated.
- **Calibration.**
  - *First job at 50:* matches Process and Plant Operations, Butchery, Baking and Pastry, Industrial Maintenance and Paper and Packaging. Manufacturing Technology's 40 is the odd one out. Justified: hygiene and allergen discipline come before the first shift.
  - *Lockout:* fault-finding under lockout at 70 against 50 on Manufacturing Technology and 60 on Industrial Maintenance and Process and Plant Operations. Fair for an operator, now that cleaning at 60 uses the learner's own lock.
  - *Apprenticeships:* England's level 2 at 60 (12 months) and level 3 at 70 (30 months), and New York's 6,000 hours at 70, match Industrial Maintenance, Butchery and Mechatronics. Fachkraft für Lebensmitteltechnik at 70 (36 months) is consistent with those; Mikrotechnologe at 60 on Semiconductor Technology is the outlier.
  - *Leading a shift at 90:* Manufacturing Technology has it at 70 and Process and Plant Operations at 80. Rung 90 asks for more than a shift: a week's plan for a department, an internal audit, a recall exercise and a saving project. Accepted, but the title's "a shift or a department" undersells it.
  - *100:* the Industriemeister regulation and the Nottingham degree, both read, support it. A season in charge of a production area or a small plant is demanding and still within reach.
  - Steps are even. The largest is 60 to 70, spread over an apprenticeship's length.
- **Can-do quality.** All start with "Can" and can be answered yes or no. Some join two linked acts (100-head-1, 90-hands-2), accepted because one check covers each.
- **Automation.** From 50 up the learner judges trends and alerts, names what automation misses, tests a camera on unseen product and sets the limits of automatic control. 60-hands-1 (running a line) is the most automated task and is kept for the reason the dossier gives.
- **Credentials.** Pages read and compared: New York outline, ST0199, ST0196, three BIBB profiles, the Industriemeister regulation, Penn State, Wisconsin, IAOM, Kansas State, Nottingham, PMMI, O*NET, HACCP Alliance. Levels, hours, issuers and contents match. **Fixed:** the Alliance also approves lead instructors; the Wisconsin note now gives the experience the maker licenses ask for (ATCP 69); the Basic Milling course at 60 is for people who already have mill experience, and its title now says so.
- **Originality.** A six-word overlap of the ladder against the saved text of 22 source pages finds only names of documents, occupations, agencies and credentials, and one plain fact about Kansas State's degree. Against other ladders' can-dos, 40-heart-1 is close to `fermentation-and-brewing-50-heart-1`, and 50-hands-3 to `semiconductor-technology-50-hands-2`. Both are First Rungs' own text; left as written.

## Fixes made
- `rungs/060.md`: own-lock wording in the 60-hands-2 gate (front matter and body); Basic Milling title.
- `rungs/070.md`: canned meat and poultry in the 70-hands-2 gate (front matter and body).
- `ladder.yaml`: lockout line in the scope; HACCP Alliance and Wisconsin notes; three sources added (29 CFR 1910.147, 9 CFR Part 431, ATCP 69).
- `docs/dossiers/food-processing.md` and this ladder's item in `ops/FOR-JORDAN.md`: brought into line.

No can-do, mentor check, rung, ID or catalog row was changed.

## Not verified
- FSPCA's course page (its text loads by script; only the title was seen). The placement at 70 follows Food Science.
- Michigan State's HACCP course page: answers 200 but returned no readable text, and WebFetch was not allowed to open it.
- The MSSC certification page: refused scripts, not opened another way.
- Wisconsin's rule for pasteurizer operators. The ATCP 69 page was read with WebFetch; plain curl could not connect to it from here. WebFetch's copy cut off part of the cheesemaker list.
- The FSPCA, PMMI and FFA rungs beyond agreement with neighbouring ladders.
- Lines on ammonia, chemicals and confined space against a primary standard.
- Learning links not named above: status only, not read.

## Ready to merge
Yes, as a Draft. Follow-ups, not part of this change:
- **Jordan:** the two new gates, recommendation (a).
- **A plant safety officer:** both gates, above all lockout during cleaning, ammonia and chemical wording.
- **A plant supervisor:** leading a shift at 90 or 80, and a title for 90 that names the department.
- **A dairy trainer:** whether the Wisconsin licenses sit nearer 60. The maker licenses can be reached in 18 to 24 months of supervised work, or less with courses.
- **A German trainer:** Fachkraft at 70 beside Mikrotechnologe at 60.
- **Catalog & Taxonomy:** a home for the three tobacco rows; refresh gaps.csv.

## Web use
- 7 web searches.
- 8 pages read with WebFetch (DOL Fact Sheet #43, 29 CFR 1910.147, HACCP Alliance, ATCP 69, FSIS canning slides, Penn State preventive controls, OSHA sanitation worker page, 9 CFR 431); 2 further WebFetch requests were not allowed (HACCP Alliance, first try; Michigan State).
- 22 pages or files fetched with curl for reading; FSPCA and Michigan State gave no usable text.
- Link status checks and book titles not counted.
