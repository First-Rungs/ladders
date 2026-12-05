# Review: Livestock and Ranching 1.0.0 (field ladder, new draft)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #249, branch `parallel-04/livestock-and-ranching`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (117 pass, 0 fail), `npm run check` (all ladders pass) and `node site/build.mjs` pass before and after fixes.
2. **Format.** Fifteen rungs (0, 5, 10, 15, 20, 25, 30, 35, 40, 50 to 100), the same shape as Crop Farming; 4 to 6 can-dos each with head, hands and heart, IDs `livestock-and-ranching-<rung>-<facet>-<n>`, every can-do starts with "Can" and has a mentor check. No ages, percentages, points, dates, "kid(s)" (only the proper name Crash Course Kids, as on live ladders), Patrol Family idiom or hype words.
3. **Sources opened (10 lookups: 8 fetches, 2 searches).** bqa.org: BQA certification online or in person; site funded by the Beef Checkoff. ARPAS membership page: PAS needs a degree plus four years after a bachelor's, two after a master's or one after a doctorate, a proctored exam for each species or product area, the code of ethics and yearly continuing education; ACAS board certification in six disciplines. Confirmed as the crosswalk states. DOL Fact Sheet #40: the hazardous farm task is work in a yard, pen or stall occupied by a bull, boar or stud horse kept for breeding, a sow with suckling pigs, or a cow with a newborn calf; farms owned or run by parents are exempt; 4-H and vocational certificates cover certain equipment. Rung 35 describes this accurately and without ages. FFA Livestock Evaluation CDE page: keep or cull evaluation of beef cattle, pigs, sheep and meat goats for market and breeding, defending the decisions (see finding 3). YQCA (Virginia Extension page and the national overview): yearly, food safety, animal well-being and character, pigs, beef and dairy cattle, sheep, goats, rabbits and poultry; online, instructor-led or test-out. Temple Grandin's flight zone page: flight zone, point of balance at the shoulder, blind spot behind, no deep entry into the flight zone. Rungs 5, 15 and 35 match. CDC animal exhibits page: handwashing even without touching, no food or pacifiers in animal areas, E. coli, Salmonella and Cryptosporidium, and the youngest children should not touch poultry (see finding 2). Scouting America Animal Science merit badge page: breeds, diseases, digestive systems, management and biosecurity, breeding, careers.
4. **Originality.** The can-dos and pages use First Rungs' own wording. Rung 25's digestion and biosecurity can-dos cover topics that are also in the Animal Science merit badge, but with different wording and structure. The merit badge title is not used as a rung or ladder name. No BQA, YQCA, FFA, ARPAS, Grandin or CDC text is reused.
5. **Automation check.** Sound. 60 reads ear tag, scale and herd software reports and checks them against the pen; 70 directs the tools and fixes the process when alerts are wrong; 80 judges sellers' claims; 100 overrules the tools when the animals disagree.

## Points checked hardest
- **Rung 35 Safety Gate.** It follows the Animal Training and Care rung 35 pattern: several watched sessions with a defined qualified adult (an experienced stockperson, a 4-H leader or an agriculture teacher), calm and handled animals only, a named list of animals and places outside the gate, an escape route, refusing tasks and what to do after an injury. Machinery is sent to the Crop Farming rung 35 gate. Manure pits, silos and grain bins stay outside every gate. The gate's excluded list also keeps rams and bucks out, which is stricter than the federal rule and right for the learners at this level. Concrete Held-for-Jordan entry with three options; agree with (a).
- **Federal hazardous order.** Described accurately without ages, including the parent-owned farm exemption and that the certificates cover equipment, not these animals. It is described as stricter than the gate for paid work, and is not legal advice.
- **Zoonoses and fair biosecurity.** Rungs 0, 10, 25 and 30 cover handwashing, no food in barns, keeping animals apart after a show, and Salmonella from poultry, which matches the CDC.
- **Is 100 a true master level?** Yes. It mirrors Crop Farming 100: the limits of knowledge and a study design, critical use of research, original research to a standard scientists accept, several seasons of running a profitable operation that improves welfare and the land, and setting standards for others. The thesis master's in the crosswalk is paired with operation evidence, and PAS sits at 90 with a note that it is not a research credential.
- **Zones.** 0 to 40 explore (with fine steps at 0 to 35), 50 opens Commit with a full crew season, 60 to 80 commit (enterprise, manager, professional), 90 and 100 master. Sensible, and the same as Crop Farming.
- **Room for Raising Poultry at about 20.** Yes. Rung 20 is the daily care of a small flock with records and hygiene, with an adult checking in. A Raising Poultry top rung at this depth would fully meet it. Rung 30 (full fair project, YQCA) is a real step above.
- **Calibration against Veterinary Medicine.** The boundary is clean. No rung teaches a procedure, restraint, drug or dose. Births, injections, castration and dehorning are done by trained adults under the veterinarian's plan. Euthanasia appears only as the manager's plan at 70. Rung 80 keeps drug and diagnosis advice with a licensed veterinarian.
- **BQA at 40.** Agreed. It is a short producer course on records, injections and handling, and fits a learner running a small cattle herd. It is not a professional credential.

## Findings, ranked
1. **Temple Grandin link went to the site home page (fixed).** That page has no handling content. Rungs 5, 15 and 35 now link to his flight zone and point of balance page, which supports those can-dos, and it is added to the sources.
2. **Rung 0 poultry wording weaker than the CDC (fixed).** The CDC says the youngest children should not touch poultry. The rung said "do not hold". It now says "do not touch or hold", and so does the side file.
3. **FFA CDE described as placing classes with reasons (fixed).** The FFA page describes keep or cull evaluation of four species and defending the decisions. The crosswalk note and source line now say this. Rung 50's own can-do (placing a class of four with reasons) is a fair First Rungs can-do and stays.
4. **YQCA linked only to one state's page (fixed).** The crosswalk and rung 30 now link to the national YQCA overview. The Virginia page stays as a source. The note now says that, depending on the state, the training is taken online, with an instructor or by a test-out. The Virginia page alone said in-person only.
5. **bqa.org was unverified (fixed).** Now opened and added to the sources.
6. **Follow-ups (open, for the Coordinator).** ICON-MAP row, `feeds` back-links on animal-training-and-care and biology, related ladders once Raising Poultry and Equestrian merge, institutions.csv rows. All of these are in the side file.

## Fixes made
- `ladders/livestock-and-ranching/rungs/005.md`, `015.md`, `035.md`: Grandin flight zone link.
- `ladders/livestock-and-ranching/rungs/000.md`: CDC poultry wording.
- `ladders/livestock-and-ranching/rungs/030.md`: YQCA credential and ways-to-learn link.
- `ladders/livestock-and-ranching/ladder.yaml`: YQCA crosswalk URL and note; CDE note and source; sources for YQCA, Grandin and BQA.
- `ladders/livestock-and-ranching/CHANGELOG.md`, `docs/dossiers/livestock-and-ranching.md`: the review fixes and the sources opened.
- Side file `livestock-and-ranching.batch.md`: PR number, Independent Review agreement with (a), poultry wording, reviewer-only note removed.

## Unverified URLs
O*NET 45-2093.00 and 11-9013.00; Colorado State M.S. Plan A (opened by the drafter); UNL BeefWatch BQA article (opened by the drafter); FFA SAE; 4-H; Penn State Farm Safety and NSTMOP; Merck Veterinary Manual; CDC Healthy Pets; Wisconsin 4-H Veterinary Science curriculum; ATTRA; SARE; NRCS conservation practice standards; OpenStax Biology 2e; Khan Academy statistics; the Cornell Small Farms and Crash Course Kids YouTube channels. Most are used by live ladders and were checked in those ladders' reviews.

## Ready to merge
Yes, as a Draft. The rung 35 Safety Gate is held for Jordan in the side file. Independent Review agrees with option (a). Gates are ratified with the ladder, so this does not block merging a draft.
