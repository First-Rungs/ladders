# Review: Crop Farming 1.0.0 (field ladder, new draft)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #212, branch `parallel-04/crop-farming`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (0 failures), `npm run check` (all ladders pass), `node site/build.mjs` pass before and after fixes. `npm run calibration` flags private pesticide applicator and Produce Safety Alliance at 70 here and 80 on Horticulture and Gardening (judged below).
2. **Format.** Fifteen rungs (0, 5, 10, 15, 20, 25, 30, 35, 40, 50 to 100), 4 to 6 can-dos each with head, hands and heart, IDs `crop-farming-<rung>-<facet>-<n>`, every can-do starts with "Can" and has a mentor check. No ages, percentages, points, dates, "kid(s)" (only proper names such as Crash Course Kids and KidsGardening), Patrol Family idiom or hype words.
3. **Sources opened (11 lookups).** ASA CCA page: international and local board exams; two, three or four years' experience with a bachelor's, associate's or no degree; references; code of ethics; 40 CEUs every two years. Confirmed. ASA CPAg page: current CCA required; five years' experience with a bachelor's, four with a master's, three with a doctorate; five references; code of ethics; an added professional development CEU requirement. The drafter had not confirmed this; now confirmed and written into the crosswalk note. DOL Fact Sheet #40: tractors over the federal PTO horsepower line and hitching to them, listed powered machines, grain and forage storage and manure pits, Danger, Warning or Poison-labelled chemicals, anhydrous ammonia, and riding as a tractor passenger are barred to hired younger teens; parent-owned or parent-operated farms are exempt; 4-H and vocational certificates and student-learner rules exempt some equipment. Confirmed and described without ages. OSHA Grain Handling: helpless in flowing grain within seconds; no walking down grain; lockout; entry permit; harness and lifeline; a dedicated observer. Confirmed. Penn State NSTMOP: 24 recommended hours, a written test, a skills test and a driving test, testing only by agriculture teachers or Extension educators, and age bands for who may practise driving. Confirmed; see finding 2. EPA applicator certification: restricted use only by or under a certified applicator, federal minimum age for certification and supervised use, narrow family-farm exception. The ladder's rule (learners never handle restricted use products) is stricter and consistent. Produce Safety Alliance: standardized one-day grower course for the FSMA Produce Safety Rule. Confirmed. Illinois Crop Sciences MS: outcomes as the dossier states; the thesis is optional, and the crosswalk already says "thesis master's". Kansas State NSTMOP and Penn State Farm Safety links are live.
4. **Originality.** Can-dos and pages are First Rungs' own wording. No ASA, FFA, 4-H, OSHA, EPA or merit badge text is reused. The Farm Mechanics merit badge is cited as a source only and its title is not used as ours.
5. **Automation check.** 60 reads imagery and walks the field; 70 now directs and checks a prescription (fixed); 80 judges software, sensors and imagery; 100 overrules models and machines when the field disagrees. Drone flying is left to Drone Operations.

## Points checked hardest
- **Rung 35 Safety Gate.** Sound, and it follows the Horticulture 35 pattern: several watched sessions with a qualified instructor, rollover frame and belt, no riders, drawn implements only, label reading, and grain, PTO, augers, combines, sprayers and roads outside the gate. Penn State's program sets its own limits on who may practise driving and be tested, and the gate as drafted could be read as letting an instructor drive with anyone on the ladder. Fixed: the gate now works "within the rules of that program on who may practise driving and be tested", which needs no age in the text. The hired-work line now says which tasks the 4-H and vocational certificates cover (tractors and some machines) and which they never cover (grain storage, manure pits, Danger- or Warning-labelled chemicals, anhydrous ammonia).
- **Credential drift, applicator and Produce Safety Alliance at 70 against 80 on Horticulture.** Agreed with the drafter. Each credential maps to a single can-do, and the can-do sits where the learner first runs a commercial operation: Horticulture 80 (first commercial season) and Crop Farming 70 (crop manager). Crop Farming 80 is the CCA adviser level, a step above. Both are short adult credentials, so neither ladder overrates them. The drift stays, explained in the dossier.
- **CCA at 80.** Right. A bachelor's plus two years' experience fits a capable early-career adviser, inside the 70 to 80 band the base credential of a field takes.
- **CPAg at 90.** Kept. It needs a current CCA and five years after a bachelor's, so most holders are older than the 100 anchor, but it measures advising scope, not research, so it cannot show rung 100. The note now says this.
- **Is 100 a true master level?** Yes. It asks for original research to a standard scientists accept, critical use of the literature, several seasons of a profitable, conserving operation, and judgment over precision tools: thesis master's depth plus practice. The example duplicated rung 90's "mentors two beginning farmers"; fixed.
- **0 to 30 and room for skills.** Fine-grained (0, 5, 10, 15, 20, 25, 30, 35), with a real step at each rung. Rung 20 (pollination, growth stages) leaves room for Beekeeping at about 20 to 30, and rung 25 (tool care, machine checks with the key out) and 35 leave room for Farm Mechanics at about 25 to 35. Zones are sensible: 50 starts Commit with a full farm season; 90 to 100 is Master.
- **Scope against Horticulture and Gardening.** Clean: farm scale and machinery here; gardens, orchards, nurseries, greenhouses and the walk-behind tiller gate there. Rung 30 uses Horticulture's gate for any tiller.

## Findings, ranked
1. **Rung 20 pollination error (fixed).** Wheat and rice were given as wind-pollinated crops; both mostly pollinate themselves. The can-do now says corn by wind and wheat, rice and soybeans mostly by their own pollen.
2. **Rung 35 gate did not defer to the tractor program's own eligibility rules (fixed).** It now does. The hired-work line also says what the certificates cover and what they do not.
3. **No safety line for land rental, contracts and loans at rung 60 (fixed).** The example has the learner renting land and booking a forward contract. A parent or guardian now signs or co-signs while the learner is a minor, and a qualified adviser checks the terms, as on Horticulture 80.
4. **CPAg requirements unconfirmed (fixed).** Confirmed on the ASA page; the crosswalk note, sources and dossier are updated.
5. **Rung 70 precision can-do read as doing the setup by hand (fixed).** It now directs the prescription and checks the setup and the as-applied map against the field.
6. **Rung 70 bin entry implied OSHA's standard binds every farm (fixed).** It now says bin entry follows the practices in OSHA's grain handling rules, whether or not the farm is large enough to be inspected.
7. **Rung 100 example repeated rung 90 (fixed).**
8. **Follow-ups (open, for the Coordinator).** ICON-MAP row; `feeds` back-link on biology; institutions.csv rows; and RAPIDS 0703, all listed in the side file.

## Fixes made
- `ladders/crop-farming/rungs/020.md`: pollination can-do.
- `ladders/crop-farming/rungs/035.md`: program eligibility; certificate coverage in the hired-work line.
- `ladders/crop-farming/rungs/060.md`: contracts safety entry.
- `ladders/crop-farming/rungs/070.md`: precision can-do and mentor check; bin entry wording.
- `ladders/crop-farming/rungs/100.md`: example.
- `ladders/crop-farming/ladder.yaml`: CPAg note and source; CCA references.
- `ladders/crop-farming/CHANGELOG.md`, `docs/dossiers/crop-farming.md`: review fixes and sources opened.
- Side file `crop-farming.batch.md`: PR number, Independent Review agreement on the gate and the calibration drift.

## Unverified URLs
O*NET CCA listing (1963-A) and Precision Agriculture Technicians; FFA SAE and Agronomy CDE pages; NRCS Soil Health on Cropland; EPA WPS FAQ PDF and label page; CDC Heat and Outdoor Workers; Web Soil Survey; USDA Plant Hardiness Zone Map; SARE books and site; Xerces Society; UC IPM; iNaturalist; Cornell Plant Disease Diagnostic Clinic; ATTRA; Extension Foundation; 4-H; KidsGardening; the YouTube channels; Scouting America Farm Mechanics. Most are already used by live ladders (Horticulture and Gardening and others) and were checked in their reviews.

## Ready to merge
Yes, as a Draft. The rung 35 Safety Gate is held for Jordan in the side file; Independent Review agrees with option (a). As with Horticulture and Gardening, gates are ratified with the ladder, so this does not block merging a draft.
