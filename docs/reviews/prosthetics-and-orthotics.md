# Review: Prosthetics and Orthotics 1.0.0 (field ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Pull request #532, branch `parallel-10/prosthetics-and-orthotics`. Health & care. Rungs 0 to 100 by tens, 42 can-dos. Wave three, batch 10 (row 30 of `catalog/coverage/new-ladders.csv`).

**Verdict: PASS WITH FIXES** (as a Draft). Calibration is sound: rung 100 is a highly capable master's graduate starting an accredited residency, and ABC practitioner certification sits past 100. One automation reframe, one added workshop safety entry and two wording fixes. Two new Safety Gates (devices and patient care from 40; the workshop at 50) are held for Jordan, with questions below.

## Checks
1. **Build and tests.** `npm test` (0 failures), `npm run check` (all checks passed) and `node site/build.mjs` (413 ladders, 3119 rung pages) pass before and after fixes. `api/_ladders.js` changes only by the one line `tools/ladder-ids.mjs` adds for this id. The check reports no row in `catalog/field-interests.csv` for this field (see Follow-ups).
2. **Format.** Rungs 0 to 100 by tens, each with its own file; 3 or 4 can-dos per rung with head, hands and heart on every rung; IDs `prosthetics-and-orthotics-<NN>-<facet>-<n>`; every can-do starts with "Can", is yes/no observable and has a mentor check; required headings present; three or more kinds of ways to learn on every rung. No ages, percentages, points, "kid"/"kids", Patrol Family words, hype or dates in ladder text. Version 1.0.0 and credit "First Rungs" are right.
3. **Catalog row.** O*NET-SOC 29-2091.00 (Orthotists and Prosthetists) and 51-9082.00 (Medical Appliance Technicians) are real codes and appear in the new-ladders.csv row. The row's 25-1071 (Health Specialties Teachers, Postsecondary) is left out, which is reasonable: teaching sits past 100. CIP 51.2307 (Orthotics/Prosthetics) is a real CIP 2020 code and matches the row. Family Health & care matches. The related programs (Disabilities Awareness and Health Care Professions merit badges, HOSA, e-NABLE) are named under their owners as outside programs; no merit badge title is used as First Rungs' own.
4. **who_masters.** Four habits (attention to detail, noticing what others need, sticking with hard problems, honesty in the work), each with its plain name and code from `catalog/work-styles.csv`, each a tendency grown on named rungs that really hold the can-do described. No fixed-gift words. `basis: authored` is explained in the dossier and CHANGELOG. `catalog/field-traits.csv` now exists but has no row for this field because the field has no `field-interests.csv` row; the dossier and CHANGELOG said the file was not built and are corrected.
5. **Links.** Opened this review: ABC orthotist and prosthetist eligibility, BLS Occupational Outlook Handbook (orthotists and prosthetists), Amputee Coalition, ISPO, the Hugh Herr TED talk and e-NABLE's get-involved page. All resolve and support their titles and use. Not opened this review (unverified by the review; the draft's dossier says the drafting thread opened them): ABC O&P technician and orthotic fitter eligibility, NCOPE future student guide, e-NABLE safety guidelines. Already live in other ladders: OpenStax Anatomy and Physiology, Khan Academy Physics, Tinkercad lessons, HOSA and the two merit badges. Six pages opened, no searches.

## Sources verified
- **ABC orthotist and prosthetist eligibility:** a master's in orthotics and prosthetics from a CAAHEP-accredited program; master's graduates may take the written multiple-choice exam before residency; the simulation and clinical patient management exams follow an NCOPE-accredited residency of 12 months (single discipline) or 18 months (dual); ABC is moving to dual-discipline-only practitioner exams. Rung 100 (written exam passed, early dual residency) and the Beyond 100 note match.
- **BLS:** a master's degree is the typical entry education for orthotists and prosthetists, as rungs 80 to 100 say.
- **Amputee Coalition, ISPO, TED, e-NABLE:** correct names and fair link titles.

## Calibration
- **Rung 100** fits the wave's setting: a highly capable young professional just past the master's, in an accredited residency under a certified clinician, written exam passed. ABC certification, licensure, independent practice, running a clinic and teaching are past 100.
- **Rungs 70 to 90.** 70 is the level of a certified O&P technician (ABC requires 18 and an accredited technician program or two years under a certified practitioner or technician); 80 is master's program labs with classmates and standardised patients; 90 is clinical rotations under certified clinicians. 70 is a level, not a required credential: a learner on the master's route may meet its can-dos through lab work without holding the technician certificate. The step from 90 to 100 (rotations to a residency caseload) is real.
- **Bottom (0 to 50).** Real steps for a young learner: noticing movement and speaking kindly (0), a string-tendon model hand (10), a model joint and careful measurement with consent (20), a simple aid designed with its user and a 3D model (30), an e-NABLE demonstration hand and clinic observation (40), a supervised workshop and a mould from a model limb (50). Nothing below 60 touches a patient.
- **Neighbours.** Biomedical Engineering (device design in general), Physical Therapy and Rehabilitation (training to use a device) and Medicine are kept as siblings; no can-do repeats theirs.

## Can-do quality and automation
- Every can-do is observable with a matching mentor check. Heart lines (asking before touching a device, consent before measuring, privacy, workshop care, taking correction, refusing faulty work, shared decisions, honesty about results) are genuine and climb.
- **Automation (fixed).** `-90-head-1` asked the learner to document a visit and justify a device for payers. Drafting tools and templates now produce much of that note. It now asks the learner to write or check the note and the case for payers, correcting anything a template or drafting tool got wrong, with a new mentor check; summary and example follow. Scanning and CAD at 30, 50 and 70 are already framed around measurement, checking and judgement.

## Safety: two new Safety Gates, held for Jordan
**Gate 1, devices and patient care (rung 40 onward).** Devices built before a clinical program are demonstration or test pieces, given to anyone to wear only through a program that follows e-NABLE's safety guidelines, with a parent or guardian's consent for a child and a medical professional advising; clinic visits are observation only under the clinic's rules, with a parent or guardian's signature for a minor and the patient free to refuse an observer; no hands-on care of patients until enrolled in an accredited program or employed in a supervised role, and then only under a certified or licensed clinician. This matches the Medicine 50 and Nursing 50 patterns (observation only, then care only inside a regulated program or role under a licensed clinician). It differs in one way: it opens with "employed in a supervised role" rather than naming the role.
Suggested question for Jordan: *Prosthetics and Orthotics: approve the devices and patient care gate (rung 40 onward)?* Options: (a) approve as written; (b) name the roles that open hands-on care (an accredited O&P program, or a supervised orthotic fitter or O&P assistant trainee role under an ABC- or BOC-certified clinician) instead of the open "supervised role"; (c) no hands-on patient care of any kind before the master's program. Recommendation: (b); it matches the Medicine gate's preference for named routes and keeps every step under the body that already regulates it, while (c) would close the orthotic fitter route ABC itself offers.

**Gate 2, the workshop (rung 50; review added it at rung 60 too).** Plaster, thermoplastics, foams, resins, heat guns, ovens, grinders and sanders only in a school, program or lab workshop, after an instructor has watched safe use of each, with eye protection, dust control and ventilation, and an instructor in the room while a minor; no thermoforming, resin laminating or power grinding at home. This matches the Robotics 35 (watched use of each tool, adult in the room) and Chemistry 25 (no lab work at home while a minor) patterns.
Suggested question for Jordan: *Prosthetics and Orthotics: approve the workshop gate (rung 50, also on rung 60)?* Options: (a) approve as written; (b) split it so hand tools and plaster clear first and heat, resins and power grinding clear at a new finer rung 55; (c) make 50 a finer gate rung of its own like Robotics 35. Recommendation: (a); it follows the approved Robotics 35 and Chemistry 25 gates and each tool is already cleared one by one.

No page gives a fitting, casting or laminating procedure.

## Originality
Can-dos, summaries and examples are First Rungs' own words. ABC, NCOPE and e-NABLE pages are summarised in the dossier, not copied. Merit badges, HOSA and e-NABLE appear only as outside programs under their owners' names.

## Findings, ranked
1. **Two new Safety Gates (held for Jordan).** Questions above; recommendation (b) for devices and patient care, (a) for the workshop.
2. **Rung 60 lab aide work had no workshop gate (fixed).** Laminating and trimming shells uses resins and grinders; the workshop gate, with the lab's own safety training, now covers `-60-hands-1`.
3. **Rung 90 note-writing is routine drafting-tool work (fixed).** Reframed toward checking and correcting drafted notes.
4. **Rung 50 "a plaster or digital scan" (fixed).** Now "a plaster cast or a digital scan ... and make a positive mould from it".
5. **Rung 40 "print and assemble a 3D-printed hand" (fixed).** Now "a hand or arm device from an open design".
6. **Dossier and CHANGELOG said field-traits.csv was not built (fixed).** It exists; the field has no row yet.
7. **Rung 70 as a technician level on the master's route (note, not changed).** Fair as a level; a later version could say on the page that the certificate is one route to the rung.

## Fixes made
- `rungs/040.md`: hands-1 wording.
- `rungs/050.md`: hands-2 wording.
- `rungs/060.md`: workshop Safety Gate entry and safety text added for hands-1.
- `rungs/090.md`: head-1 reframed with a new mentor check (ID unchanged); summary and example follow.
- `CHANGELOG.md` and `docs/dossiers/prosthetics-and-orthotics.md`: who_masters basis note corrected, review fixes and opened sources recorded.

## Follow-ups
- Add both Safety Gates to `ops/FOR-JORDAN.md` with the questions above (shared file, for the Coordinator).
- `catalog/breadth.csv` and `catalog/field-interests.csv` need rows for this field; then rebuild `who_masters` with `basis: onet-careers` from `catalog/field-traits.csv`.
- `brand/ICON-MAP.csv` row for `icons/prosthetics-and-orthotics.svg` (consolidation pass).
- `catalog/institutions.csv` rows for ABC, NCOPE, ISPO and e-NABLE if not present.
- Biomedical Engineering, Physical Therapy and Rehabilitation and Medicine may add this ladder to their related ladders in a later minor version.

## Ready to merge
Yes, as a Draft, after the checks pass on this commit. The two Safety Gates stay held for Jordan; the ladder's status stays draft until a certified prosthetist orthotist reviews it.
