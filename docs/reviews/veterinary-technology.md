# Review: Veterinary Nursing and Technology 1.0.0 (new field ladder)

Written by the Independent Review (did not write the draft), on branch `ladder/veterinary-technology`, 24 Dec 2026. Queue item C40, catalog priority 3, coverage gap rank 13, Health & care. Also covers Pet Care 1.0.2 (patch bump: it now counts toward rung 20 here).

**Verdict: PASS WITH FIXES** (one wording slip in the CHANGELOG: its safety line now says that the rung 60 gate is also applied to lab work at 60. No other change. The two new Safety Gates stay held for Jordan.)

## Checks

- `npm test`: 421 of 421 pass on the draft and again after the fix.
- `npm run check`: all checks passed on the draft and after the fix (683 ladders; 48 field ladders still have no first-job marker, not this one).
- `node site/build.mjs`: built 683 ladders and 5,576 rung pages. GitHub answered 401 to the request and adopt counts, so those were skipped. `api/_ladders.js` did not change.
- `node tools/internal-links.mjs`: 412,189 links on 8,842 pages, none broken.
- `node tools/outbound.mjs`: 9,542 files, no third-party requests.
- `node tools/page-weight.mjs`: 8,842 pages within their limits.
- `node tools/calibration.mjs` (report only): no listing involves this ladder.
- Links: 12 of the cited addresses were spot-checked with curl (GET, browser user agent, following redirects). 11 answered 200. Texas A&M AgriLife's Veterinary Science Certificate page answered 403. Animal Science and Veterinary Medicine already cite the same address, so this is a bot block, not a dead link. The two RCVS addresses (Day One Competences, CertAVN) redirect to new paths on rcvs.org.uk, and the titles of both target pages were checked: each is the page named. The NAVTA academies address redirects from www to the bare domain. The Scouting America merit badge page also refuses automated requests (403).

## Points checked hardest

1. **Calibration.** 100 is specialist veterinary nursing in one discipline, at the depth of a Veterinary Technician Specialist or a master's in advanced veterinary nursing (Lincoln Memorial's MVCC). This follows the licensed-field ruling: the base license (credentialed technician or RVN) sits at 70, and 100 is master-level practice. The doctoral exception does not apply here because this is not the doctor's ladder.
   - **Neighbours.** The pattern matches Nursing step for step: assistant at 50 (CNA there), program student at 60, licensed at 70, independent or lead at 80, master's-level at 100. Veterinary Medicine places the assistant at 50 and the credentialed technician at 70, and this ladder does the same with identical gate wording.
   - **Steps are even:** before the first pet chore (0), shared pet chores (10), a week in charge with welfare thinking (20), body systems, zoonoses and a breathing record (30), volunteering and shadowing (40), trained assistant and first job (50), accredited student skills with checked calculations (60), credential (70), leading complex care and training others (80), one discipline with a case log and protocol change (90), specialist depth, tool evaluation and published work (100). No leap stands out. 60 to 70 is the largest step, as on Nursing.
   - **Credentials are placed honestly.**
     - The VTS is at 100. The note says each academy asks for years of discipline hours (for emergency and critical care, six thousand hours in five years), so many earn it just past 100.
     - CertAVN is at 90 and the MVCC at 100. The note says the MVCC adds no license.
     - The German TFA is at 70. The note says it is not a license and that its clinical scope is narrower than a US credentialed technician's.
     - The AALAS ALAT, LAT and LATG run from 60 to 80 on the laboratory animal path.
     - AVA, the FFA and HOSA events and Texas A&M's clinical track are at 50.
   - **First job at 50** (`job-data`): veterinary assistant, kennel assistant, laboratory animal caretaker. The rung's own text names the work. The O*NET 31-9096.00 and NAVTA sources are cited, and NAVTA loads. Each role reads correctly after "a". This follows docs/FIRST-JOB.md: the licensed field's first paid pre-license role.
   - **The veterinarian's legal role.** No can-do diagnoses, gives a prognosis, prescribes or operates. 40-head-2, 60-head-1, 70-head-2 and 70-heart-1 say outright that these stay with the veterinarian. 70-hands-2 (inducing and maintaining anesthesia, catheters, medicines, radiographs, all "on a veterinarian's order") is technician work in US states and the UK, and its gate sets supervision by the practice act. 80-hands-1's emergency protocol is limited by its gate to what the practice act allows without a veterinarian present. The "Not yet" lines at 50, 70 and 100 reinforce the boundary. The scope leaves out Colorado's veterinary professional associate as a separate role, which is the right call.
2. **Can-dos.** All 56 start with "Can", each has exactly one mentor check, and every rung has 4 to 6 with head, hands and heart present (head 1 to 2, hands 2 to 3, heart 1 per rung).
   - **Heads** are knowledge and judgment: daily needs, toxic foods, the yearly care plan, warning signs, body systems, zoonoses, infection control, role boundaries, workplace hazards, pharmacology groups, dose calculations, the practice act, critical-care nursing, delegation, discipline research, study appraisal, evaluating new tools.
   - **Hands** are doing: stroking a pet with permission, handwashing, feeding on a chart, cleaning, a week's log, lifting a small pet, a 4-H project, a breathing record, volunteer shifts, shadowing write-ups, assistant tasks and care sheets, program skills, lab tests with analyzer QC, the credential, anesthesia and radiographs, running a ward shift, low-stress plans, training others, a case log, a protocol change, specialty skills, a study or training program.
   - **Hearts** are conduct: telling an adult, giving a pet space, welfare for their own pet, facing hard parts of the work, calm under stress and handing over at once, respect and privacy, taking correction honestly, owning mistakes and clear discharge talk, supporting grieving families and teammates, speaking up for welfare, safety culture.
   - **Mild points.** 20-heart-1 ("Can explain what a pet needs to live well ... and check their own pet against that list") and 30-heart-1 (describing the roles after an interview) lean toward head. Each carries a heart element (welfare for the learner's own animal; facing the hard parts of the work), so I accept them (follow-up 3).
   - **Wording.** No ages, percentages, points, "kid"/"kids", hype words or fixed-gift language. "The learner" is used throughout. Rung 0 is "Before the first pet chore", which names rung 10's first regular chore. Rung 100 is "Specialist veterinary nursing practice" (four words, no "master level").
   - **who_masters.** It uses the field-traits row's strongest styles (Dependability, Attention to Detail, Cooperation, Cautiousness) and the two most distinctive (Cooperation, Empathy), with the plain names from `catalog/work-styles.csv`. Every how-it-grows sentence matches the rung it names.
3. **Originality.** I ran a six-word overlap scan of ladder.yaml, every rung and the dossier against the RCVS Day One Competences for veterinary nurses, the RCVS CertAVN page and NAVTA's veterinary assistants page, all fetched for this review. The only shared runs are names and titles: "RCVS Day One Competences for veterinary nurses", "Certificate in Advanced Veterinary Nursing (CertAVN)", "National Association of Veterinary Technicians in America", page titles and URL slugs. No can-do, summary or "What it looks like" shares a six-word run with these sources. The Scouting America merit badge page refused the request, so it could not be scanned. The merit badges appear only as cited credentials, not as rung text. 20-hands-1 is close to Pet Care's "two weeks in charge" and "seven days" can-dos. That is First Rungs' own text, restated on purpose because Pet Care counts toward rung 20.
4. **Automation check.** Each of these can-dos puts the learner in charge of the machine:
   - 60-hands-2: run the analyzer with its quality control and say when it disagrees with the microscope.
   - 70-hands-3: check analyzer results, automated image flags and AI-drafted notes against the patient.
   - 100-head-2: set the evidence a new device or AI tool must meet, test it on real cases and recommend keeping, changing or dropping it.

   No can-do asks only for work a machine now does on its own. Passes.
5. **Safety.**
   - **Tiers.** There are 16 entries: 15 gates and 1 parent note.
     - **New gates (2):** 60-hands-1 (student clinical skills) and 70-hands-2 (credentialed clinical work).
     - **Applying entries (5):** 60-hands-2 (lab work, applies 60-hands-1), and 80-hands-1, 80-hands-2, 90-hands-1 and 100-hands-1 (apply 70-hands-2, each adding one real limit: emergency care within the practice act, sedation only on the veterinarian's order, no added scope from a specialty credential or master's).
     - **Reused from Veterinary Medicine (8):** 00-hands-1, 20-hands-2, 30-hands-1, 40-hands-1, 40-hands-2, 50-hands-1, 50-hands-2, 70-hands-1.
     - **Parent note (1):** 10-hands-2, reused from Veterinary Medicine.
     - 2 + 5 + 8 = 15.
   - **What is gated.** Every gate sits on a hands-on risk: animals that bite, kick or crush, zoonoses, sharps, drugs and controlled drugs, radiation, waste anesthetic gas, hazardous drugs and patient care. No head or heart can-do that only explains a hazard is gated. Veterinary Medicine gates its 50-head-2. This ladder moves that wording onto the training can-do (50-hands-1), which follows the PACKET better.
   - **Reused wording.** I compared each entry with Veterinary Medicine's rung files by script. Every reused entry contains the source `why` character for character: rung 50's two entries (hands-1 and head-2) appear together in 50-hands-1. Each is followed by a closing sentence that names the source and either adds nothing or narrows or extends coverage:
     - 40-hands-2: the veterinarian in charge still decides when the learner shadows a technician.
     - 50-hands-1: in a research animal facility, the facility's training, occupational health enrollment and approved protocols, and no nonhuman primates or biohazard rooms while a minor.
     - 70-hands-1: the gate also covers RVNs and registered technicians outside the US.

     `ops/ratified/held-safety-gates-2026-12-06.csv` records the Veterinary Medicine rung 50 gate as "recommendation approved". The other Veterinary Medicine gates are live, reviewed wording but are not on the ratified list. FOR-JORDAN calls only the rung 50 training gate "approved", which is accurate.
   - **Minors.** The new gates keep minors out of sharps, drugs, radiographs and anesthesia on live animals (60-hands-1: "While a minor, the learner does none of these skills on live animals and keeps to rung 50 work"). Euthanasia is never a can-do. Paid work while a minor follows youth labor rules (reused rung 50 wording).
   - **FOR-JORDAN.** `git diff ops/FOR-JORDAN.md` shows one added line and no earlier item touched. Its counts match the rung files: 2 new gates, 5 applying can-dos, 8 reused entries and 1 reused note, with every id correct. It is a concrete question with three options and a recommendation. I agree with (a): both gates restate what accredited programs, practice acts, radiation rules and controlled-drug rules already require. It is the only FOR-JORDAN change.
6. **Neutrality.** `grep -i patrol` finds nothing in the ladder, rungs, dossier, icon or catalog rows, and no borrowed brand word or mission appears. Credit is "First Rungs, founding maintainer (drafted with AI)".
7. **Icon.** `icons/veterinary-technology.svg` was already in the repository from icon batch 19, and `brand/ICON-MAP.csv` has `veterinary-technology,veterinary-technology`.
   - **Style:** viewBox 0 0 48 48, ink `#14181F` at 2.25, round caps and joins, `fill="none"`, `<title>Veterinary Nursing and Technology</title>`.
   - **Picture:** a cat's head and shoulders, with one green idea, the recovery cone (the nursing after care). No text or logo.
   - **Rendered:** at 64 and 24 px beside Veterinary Medicine (paw with a cross), Pet Care (fish bowl), Nursing (stethoscope) and Animal Training and Care (dog). It reads, and it is not confusable with any of them.
8. **Catalog and coverage.** Nine CSV files are changed, by whole-line edits or added rows for this field only.
   - **Catalog row:** youth programs filled in (Pets merit badge added), codes unchanged.
   - **New rows:** field-interests (RIC, six careers), field-riasec (R 5.9, I 4.55, C 4.24, which make RIC) and field-traits. All six careers exist in `catalog/careers.csv` and `catalog/career-traits.csv`.
   - **CIP and HECoS:** three CIP rows and one HECoS row now name this ladder as the live ladder.
   - **ESCO:** nine rows moved to covered: veterinary nurse and veterinary technician as direct, and seven rehabilitation-type or equine dental titles as partial. Each carries a note saying the nearest path is a technician specialty and that independent practice is not a rung.
   - **SOC and apprenticeship:** two SOC rows and apprenticeship 1112CB moved to covered.
   - **Line endings:** the five changed coverage files are CRLF, and for every changed file the carriage-return count still equals the line count, the same as on main. The catalog files are LF and only gained LF lines.
   - **Partial rows:** marking animal chiropractor and animal osteopath "covered, partial" by this ladder is generous. The notes are honest about it (follow-up 4).
9. **Pet Care 1.0.2.** Only the version, one scope sentence, `counts_toward` (adds veterinary-technology rung 20) and `feeds` changed. No rung file changed, so no can-do or ID changed. Rung 20 here restates Pet Care's week in charge, weekly look-over, safe lifting and welfare can-dos, and lists `pet-care` `month-of-care` as a prerequisite, so the counts-toward claim holds.
   - A patch bump follows the Scale Model Building 1.0.3 precedent for an added `counts_toward`. Nuclear Science Basics took a minor bump for the same kind of change, so practice is mixed. Neither precedent is wrong under docs/FEED.md, because no can-do or rung was added (follow-up 5).

## Fixes made

1. **CHANGELOG, safety line:** "two new Safety Gates held for Jordan (clinical skills as a student at 60; clinical work ...)" now reads "(clinical skills as a student at 60, applied to lab work at 60; clinical work ...)", so that the line matches the five applying entries the dossier and FOR-JORDAN list.

## Follow-ups (not blocking a Draft)

1. **Expert placement questions** for a reviewing VTS or program director:
   - the VTS at 100 against just past it;
   - the German TFA at 70 against 60, given its narrower clinical scope;
   - Fear Free Certified Professional at 80, which is open to whole veterinary teams and could sit lower;
   - the ALAT at 60;
   - whether credentialed induction of anesthesia (70-hands-2) suits every jurisdiction the ladder names.
2. **100-hands-2** (design and run a small study) has no entry. A clinical study on patients needs the practice's or institution's ethics or animal-use approval and owner consent. A maintainer could add a short gate or note saying so.
3. **20-heart-1 and 30-heart-1** lean toward head. At a minor version they could be tightened to the conduct: acting on the welfare check for the learner's own pet; staying with the hard parts the interview raised.
4. **ESCO partial rows.** Animal chiropractor and osteopath "covered, partial" rest on the rehabilitation specialty. A consolidation pass could decide whether such rows should stay planned until a ladder covers the practice itself.
5. **Version rule for `counts_toward`.** Pet Care (patch) and Nuclear Science Basics (minor) bumped differently for the same kind of change. The Coordinator could write the rule into docs/FEED.md or the authoring process.
6. **Redirected addresses.** The two RCVS URLs and the NAVTA academies URL redirect to new paths. They could be updated to the final addresses at the next patch.
7. **Rung 100 "What it looks like"** says "teaches the residents' technicians", which is unclear. "teaches newer technicians on the service" would read better.
8. `gaps.csv`, `GAPS.md`, `isco-coverage.csv` and the README totals still show this field as planned until they are next regenerated; QUEUE C40 is still marked claimed.

## Not verified

- **Bot-blocked pages.** The Scouting America merit badge pages and the Texas A&M AgriLife page refused automated requests and were not read.
- **Pages not read for content.** The CVTEA essential skills list, the AAVSB model scope regulations, the VTNE content outline, the AVECCTN credential requirements and the HOSA guidelines were not read in this review. Their contents (the six-thousand-hour requirement, the supervision levels, the ten VTNE areas, the HOSA skills list) rest on the drafter's read. The HOSA PDF answered 200.
- **Other links.** O*NET, OSHA, the AVMA ethics page and the remaining ways-to-learn links were not requested.

## Ready to merge

Yes, as a Draft, once the `checks` run passes. The two new gates ratify with the ladder and do not block a Draft.

## Web use

No web searches and no WebFetch.
- **Status requests:** one curl GET for each of 12 addresses (spot-check).
- **Pages read:** 4 page downloads. The two RCVS redirect targets and NAVTA's assistants page (also in the status set) were read for the title check and the overlap scan. The Scouting America merit badge page answered 403.
