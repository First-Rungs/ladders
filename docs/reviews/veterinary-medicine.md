# Review: Veterinary Medicine 1.0.0 (field ladder, new draft)

Reviewed 5 Dec 2026 by the Independent Review thread (did not write the draft). Branch `ladder/veterinary-medicine`, queue item 58 ("Pet care through DVM-depth practice"), Health & care.

**Verdict: PASS WITH FIXES** (as a draft). One ruling is open on where rung 100 sits (raised by the draft in `ops/FOR-JORDAN.md`, to be ruled with the matching Medicine question); the rung 50 Safety Gate waits on Jordan as usual. Neither blocks merging a Draft.

## Checks
1. **Build and tests.** `npm test` (102 pass, 0 fail), `BASE_REF=origin/main npm run check` (58 ladders, all checks passed), `node site/build.mjs` (58 ladders, 591 rung pages) and `node tools/calibration.mjs` (no drift or disagreement involving this ladder) pass before and after fixes.
2. **Format.** Eleven rungs, 0 to 100 by tens, 54 can-dos (4 to 6 per rung), head, hands and heart on every rung, every can-do starts with "Can", every front-matter mentor check and safety note matches the page body word for word (checked by script). IDs `veterinary-medicine-<rung>-<facet>-<n>` (plain id; no skill ladder holds the name). New ladder, so 1.0.0 is right. 3 or more kinds of ways to learn on every rung. No ages, percentages, points, "kid"/"kids", Patrol Family words or data about children. Founding maintainer credit matches the other ladders. `brand/ICON-MAP.csv` row added.
3. **Icon.** `icons/veterinary-medicine.svg` (a paw print with a Rung Green cross on the pad) follows `brand/ICONS.md`: 48 viewBox, ink `#14181F`, stroke 2.25, round caps and joins, fill none, exactly one green idea, `<title>Veterinary Medicine</title>`. Rendered at 64 and 24 px beside First Aid (kit with a cross), Nursing (stethoscope), EMS (ambulance), the Health & care family icon (heart with a pulse line) and Food & farming: reads clearly as a paw at 24 px and is not confusable. The cross shares its green with First Aid's, which is the right family signal; the paw silhouette carries the difference. Uses neither the stethoscope (reserved by Nursing) nor the heart.
4. **Links.** 49 distinct URLs. 40 return 200 to curl (note: avma.org answers curl with a browser-check page at status 200, as the dossier records, so those 200s prove little; the dossier read the key AVMA pages another way). Four redirected and were updated to their final URLs (fixed, below). 403 to curl (bot blocking, as on earlier reviews): scouting.org (4), cdc.gov (2), dol.gov, aavsb.org, aevm.tamu.edu. AAVSB and Texas A&M opened through the fetch tool; scouting.org through the fetch tool timed out on approval and was not retried.
5. **Sources spot-checked.**
   - **AAVMC CBVE 2.0 (PDF, read):** nine domains; eight core EPAs including a surgical procedure and anesthesia on a stable patient. Rung 90 and 100 can-dos and the dossier describe them correctly. EPAs 6 and 7 (surgery, anesthesia) are rightly left to the program, never made can-dos.
   - **AAVSB VTNE pathways (fetch):** accredited-program graduate, on-the-job training in some jurisdictions, and an alternate pathway; OJT and alternate credentials may limit where a technician can practise. The rung 70 crosswalk note matches.
   - **Texas A&M Veterinary Science Certificate Program (fetch):** high school students earn the Veterinary Assistant title through coursework plus a supervised clinical apprenticeship (with a veterinarian or licensed technician) and an exam; the clinical track is the only route to the title. Rung 50 crosswalk matches.
   - **4-H Veterinary Science (curl):** three levels, From Airedales to Zebras, All Systems Go, On the Cutting Edge, as named at 20, 30 and 40.

## Calibration
- **Rung 100 (graduating DVM from an AVMA COE program, NAVLE passed, CBVE competencies and EPAs).** Credible for a highly capable 24-year-old, and only just: the usual US graduate is older, but the rung allows "finished or in its final term", some DVM programs admit strong applicants before a bachelor's is complete, and UK and European graduates reach this point straight from school. The NAVLE is taken in the final year, so "passed" at 100 fits. Internship, residency, ABVS board certification and established practice sit past 100, correctly. Structure is parallel to the sibling Medicine draft (70 entry, 80 foundational sciences, 90 clinical work, 100 graduating doctor), so the two can be ruled together as the draft proposes.
- **Steps.** Even enough: 0 to 30 home pets and youth projects; 40 trained volunteer and watching-only shadowing; 50 trained assistant (gate); 60 pre-vet with multi-practice supervised hours; 70 technician credential or DVM entry; 80, 90, 100 roughly the preclinical years, the clinical year and graduation. No leap needs a finer rung.
- **VTNE at 70.** Consistent with Nursing (RN license at 70) and Medicine (medical school entry at 70): the entry credential to independent professional work in the support role, at the same point in schooling. A two-year technician program reaches it earlier in life than a BSN, which is fine for a rung that also holds DVM admission.
- **Biology.** Biology puts a bachelor's at 80; here a typical DVM entrant (bachelor's plus experience) sits at 70. Same one-rung offset Nursing already carries under the licensed-fields ruling; noted as a follow-up for the calibration report, not a blocker.
- **FOR-JORDAN ruling.** Fair and concrete: three options with their costs (B honest that it is truer to "practice" but out of reach on the US route; C honest that it drops the veterinarian), and a clear recommendation (A, ruled with Medicine). Independent Review agrees with A.

## Can-do quality
- Every can-do is yes/no observable and has a matching mentor check. Head, hands and heart are genuine on most rungs. Two heart can-dos lean toward head: `veterinary-medicine-30-heart-1` (describing the roles after talking to a professional; the heart part is facing "the hard parts") and `veterinary-medicine-10-heart-1` (reading signs a pet does not want to be touched; the heart part is stepping back). Acceptable for a draft; an expert reviewer may sharpen them.
- `veterinary-medicine-70-hands-1` calls DVM admission a "credential"; loose but clear. Not changed.

## Safety (checked hardest)
- **No technique, dose, drug name, restraint method, surgical or euthanasia procedure** on any of the eleven pages. Drugs appear only as "how drugs act" and "who decides" (70) and antimicrobial stewardship (90, 100). Handling at 20 is "the way an adult or the pet's veterinarian has shown".
- **Learners never perform euthanasia:** stated at 40 (presence decided by the veterinarian and a parent or guardian, never a can-do), 50, 60 (Society for Science rules), 90 and 100 (a veterinarian's act under the AVMA Guidelines, which the ladder names but teaches nothing from).
- **Clinical work only under a veterinarian or an accredited program:** every page carries the regulated-care note; 50 and 60 under an on-site veterinarian; 70 within state technician rules; 80 and 90 inside the DVM program under faculty; 100 needs each state's license and controlled-drug registration.
- **Youth labor:** rung 50 safety points to federal and state youth labor rules (DOL source cited). No ages stated.
- **Zoonoses, rabies, bites:** at 0 (no strays or wild animals), 10 (Salmonella from reptiles, amphibians, poultry), 20 (bites washed and told at once), 30 (bats, unknown-vaccine bites the same day), 40 (bite-history and isolation animals off limits), 50 (sign-off covers bites, zoonoses and rabies).
- **Rung 50 gate** matches the FOR-JORDAN Safety Gate entry and mirrors Nursing, EMS and the Medicine draft (gate opens "A Safety Gate as well as a rung"; trained first, then only under a supervisor). It is slightly looser than Nursing and EMS in that a practice's own documented training, signed by the veterinarian, opens the gate; FOR-JORDAN offers option (b) to require a formal certificate. Agree with recommendation (a): veterinary assistants are not state-certified, so a state-approved course cannot be required the way it is for a CNA or EMR.
- **Inconsistency fixed:** rung 60's safety note said the learner never gives drugs "on their own", implying directed drug-giving, while rung 50 and FOR-JORDAN say an assistant never gives drugs. Rung 60 now repeats the rung 50 limit.

## Originality
Compared against CBVE 2.0 (EPA titles and competency lines), the 4-H level descriptions, the WOAH Five Freedoms and the Five Domains framing. Can-dos are First Rungs' own words. Closest echoes: `veterinary-medicine-90-head-1` (history and examination to a ranked list of causes and a test plan; content of EPAs 1 and 2, not their words) and `veterinary-medicine-90-hands-2` (recognize an animal that needs urgent care and get help; EPA 4 says "recognizes a patient requiring urgent or emergent care and initiates evaluation and management"; shared only the common words "recognize" and "urgent care"). `veterinary-medicine-20-heart-1` uses "freedom from fear and pain", a common phrase from the Five Freedoms, not a quotation. Merit badge pages could not be opened (403 and an unanswered fetch approval); the can-dos at 20 and 30 do not read as badge requirements restated (no "do the following", no counselor steps), but an expert reviewer with the pamphlets should confirm.

## Automation and neutrality
- Automation check met: machine output checked against the animal at 70, AI evidence summaries against the papers at 80, digital and AI tools judged before a practice relies on them at 100; reasoning, entrustment, communication and welfare carry the top.
- No Patrol Family words, missions, band names or routines in the ladder, dossier, icon or ops entries.

## Fixes made
- Redirecting URLs replaced with their final URLs in `ladder.yaml` and rungs 000, 010, 060, 080: AAVMC pre-vet page (`/pre-vet-students/`), AAVMC EPA resource page (`/resource/...`), ASPCA poison control (`/aspca-poison-control`), Coursera One Health course (full slug).
- `ladders/veterinary-medicine/rungs/060.md`: safety note for `veterinary-medicine-60-hands-1` (front matter and body) now matches rung 50: never diagnoses, prescribes, gives drugs, touches controlled drugs or sharps, or operates; only the assistant tasks the veterinarian directs.

## Follow-ups (not blocking)
1. Jordan's ruling on rung 100 (options A, B, C in FOR-JORDAN); rule with Medicine.
2. Calibration note: DVM entry at 70 versus a Biology bachelor's at 80 (same offset as Nursing); record in the next calibration report.
3. An expert reviewer with the merit badge pamphlets confirms no requirement text is echoed at 20 and 30.
4. Consider sharpening the heart facet at 10 and 30.
5. FOR-JORDAN cites the Medicine rung 50 gate, which is still a draft under review; keep the two gates in step if either changes.

## Web use
About 8 fetches beyond the link check: one curl link sweep of 49 URLs plus 4 re-checks of fixed URLs; the CBVE PDF and the 4-H page by curl; three fetch-tool calls (AAVSB and Texas A&M read; Scouting America Veterinary Medicine merit badge page timed out on approval, not retried).
