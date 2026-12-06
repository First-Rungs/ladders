# Review: Medicine 1.0.0 (field ladder, new draft)

Reviewed 5 Dec 2026 by Independent Review (a fresh run that did not write the draft). Branch `ladder/medicine`, queue item 57 ("No procedures taught; licensure gates follow the nursing pattern").

**Verdict: PASS WITH FIXES** (as a draft). One ruling is open on where rung 100 sits ("Where 100 sits for Medicine" in `ops/FOR-JORDAN.md`); the ladder does not need restructuring before it.

## Checks
1. **Build and tests.** `npm test` (102 pass, 0 fail), `BASE_REF=origin/main npm run check` (58 ladders, all checks passed), `node site/build.mjs` (58 ladders, 591 rung pages) and `node tools/calibration.mjs` all pass, before and after the fixes.
2. **Format.** Eleven rungs, 0 to 100 by tens, 56 can-dos (4 to 6 per rung), head, hands and heart on every rung, every can-do starts with "Can" and has one matching mentor check, repeated word for word in "How a mentor checks it". IDs `medicine-<rung>-<facet>-<n>`; new ladder, so 1.0.0. No ages, percentages or points; "the learner" throughout; "children" only as other people's children; "kid"/"kids" only in proper names and URLs of sources (Nemours KidsHealth, SciShow Kids, Crash Course Kids), as `brand/VOICE.md` allows. British spellings (centre, behaviour, practise) match Nursing.
3. **Facets.** Each facet is genuine. Borderline but acceptable: `medicine-10-hands-1` (describing symptoms to a clinician, a performed skill) and `medicine-100-head-2` (understanding how errors arise, with reporting as its evidence). Credential can-dos sit under hands, as on Nursing and EMS.
4. **Neutrality.** No borrowed brand words in the ladder, dossier, icon or the new FOR-JORDAN entries ("mission" appears only inside an AAMC URL).

## Calibration
- **Is 100 credible for a highly capable 24-year-old?** Yes, on an accelerated route only, and the draft says so honestly. A residency-ready MD or DO in its final term, with Step 1 and Step 2 CK passed and the Core EPAs judged in a sub-internship, is reachable at the top of the scale's age range through a six-year BA/MD (UMKC's catalog page loads and describes it) or a three-year MD. On the usual 4 + 4 route the same learner is a third-year student, about rung 90. That is the right trade-off for a field whose license cannot come before the late twenties: option A is the furthest point a highly capable learner can lawfully reach, it is defined concretely and observably by the Core EPAs and the 2024 Foundational Competencies, and "final term of the graduate degree" matches Nursing 100. Independent Review agrees with recommendation A.
- **Step sizes.** 0 to 40 are even, youth-sized steps (body and health sense, first aid, careers, shadowing). 50 (certified hands-on role) and 60 (premed science, months of patient contact, research) are each about a year or two of college-age work. 70 (entry), 80 (Step 1, about two years), 90 (core clerkships, about a year) and 100 (final year, sub-internship, Step 2 CK) are close to even in competence even though 70 to 80 is longer in time. No leap needs a finer rung.
- **Neighbours.** First Aid merit badge 20; Health Care Professions merit badge and Red Cross/Heartsaver 30; BLS, nurse aide and EMR 50; EMT 60: all at the same rungs as Nursing 2.0.0 and EMS 2.0.0, and `tools/calibration.mjs` reports no drift caused by Medicine (the one listed drift on the Red Cross certificate is Early Childhood's existing 20 against 30 on Nursing, EMS and Medicine). Medicine 60 requires Biology 60 and Chemistry 60 (both "college-level" rungs), a sound fit for the premed core. Medicine 70 (entry with a bachelor's) sits below Chemistry's bachelor's at 80; that is acceptable because rung 70 measures the start of medicine's own professional degree, not depth in a science major, and it lines up with Nursing 70 (BSN plus RN) in a learner's schooling.
- **FOR-JORDAN ruling.** Fair, concrete, three options and a recommendation. **Fixed:** it now says how old a learner is at each option on the usual and accelerated routes, so Jordan sees that A at the scale's top age also needs an accelerated route and B sits at or past the edge even there. Review agreement added.

## Safety
- No clinical procedure, technique, sequence, normal range, dose, rate or drug instruction anywhere (searched all pages for dose, units and rates). Pharmacology at 80 is by class, mechanism and interactions, "at the depth of their pharmacology course"; examination at 80 is "the physical examination their school teaches"; the blood thinner and wrong-dose lines on rung 90's "What it looks like" are about looking up evidence and asking the resident, not instructions.
- Rungs 0 to 40: no patient care (medicine given only by adults, everyday and certified first aid, CPR on manikins judged by the course instructor, shadowing watching only with the clinic's rules, privacy agreement, guardian's signature and the patient's right to refuse, non-clinical volunteering, skills practice only on manikins and classmates).
- Rung 50 mirrors the Nursing and EMS gates: state-approved program, exam and certification for a hands-on role, BLS card, employer's bloodborne pathogens training, only within that role under a licensed clinician; states set ages and the ladder states none; scribing does not open the gate. **Fixed:** the rung page now also says an EMR or EMT gives care only as a member of an EMS agency with a medical director and never enters an unsafe scene, as the EMS gate does (the crosswalk note already said so).
- From 70: patient contact only within the school's curriculum under its faculty; notes and orders signed by a licensed physician (90, 100); procedures only as the school permits under direct supervision; consent led or confirmed by the responsible physician; independent practice past 100. Every rung page carries the regulated-care footer.
- The FOR-JORDAN Safety Gate entry matches the rung pages; review agreement added there.

## Originality
Checked against the AAMC Core EPAs page (fetched; it confirms publication in May 2014 and a ten-school pilot ending in 2021, as the draft says), the thirteen EPA titles as widely published, and the AAMC premed competency names. The rung 90 and 100 can-dos cover the same ground as several EPAs (differential and tests, evidence, presentation, notes, handover, urgent care, consent, safety culture) but in First Rungs' own sentences, combined differently, with no EPA title reused or closely reworded; `medicine-100-hands-2` names the EPAs by reference rather than listing them. `medicine-70-heart-1` uses four common words (honesty, dependability, teamwork, feedback) and does not reproduce the premed competency list. Nothing copied.

## Automation check
Met at 80 (checking an AI differential or draft note against the patient and mechanisms) and 100 (directing and judging note-drafting and diagnosis tools, deciding when not to use one, explaining limits to a patient), with a privacy note. **Fixed:** `medicine-90-hands-2` asked the learner to write a note, which ambient and drafting tools now do routinely; it now reads "write a note, or check and correct a tool's draft of one", and its mentor check asks about corrected drafts. History-taking, examination, hard conversations and speaking up stay human throughout.

## Icon
`icons/medicine.svg`: 48 viewBox, ink #14181F, stroke 2.25, round caps and joins, fill none, one green idea (the snake, body and head in one group), `<title>Medicine</title>`, `brand/ICON-MAP.csv` row added. Rendered at 64 and 24 px beside Nursing (stethoscope), EMS (ambulance), First Aid (kit with a cross) and the Health & care family icon (heart with a pulse line): reads as a staff with a snake at 24 px and is not confusable with any of them or with the Veterinary Medicine draft (a paw). The rod of Asclepius is acceptable under "no religious symbols unless the field is about them": it is a classical emblem used as the secular symbol of medicine by the WHO, the AMA and others, not a symbol of a living faith. It is narrow at 24 px; acceptable, and a slightly wider snake would help if it is ever redrawn.

## Links
65 distinct URLs checked with curl. All return 200 except known bot-blocks also used on other ladders (scouting.org, cpr.heart.org, exploring.org, gmc-uk.org, firstrungs.org to scripts). ihi.org returned 403 to a HEAD request but serves the "IHI Open School" page to a browser user agent (WebFetch was not approved in time). USMLE eligibility and AAMC shadowing pages load with the expected titles.

## Fixes made
- `ladders/medicine/rungs/050.md`: safety note for `medicine-50-hands-2` (front matter and body) adds the EMS agency and medical director condition and unsafe scenes, matching the EMS gate.
- `ladders/medicine/rungs/090.md`: `medicine-90-hands-2` text and mentor check (both places) reframed toward checking and correcting a tool's draft note. New ladder, so the ID is unchanged.
- `ladders/medicine/CHANGELOG.md`: automation line and a review line.
- `ops/FOR-JORDAN.md`: timing sentence on the Medicine ruling; Independent Review agreement on the ruling and on the Safety Gate.

## Follow-ups (not blocking)
- The MD/DO degree crosswalk links only to lcme.org, which accredits MD programs; add COCA (osteopathic) as a source or link when next edited.
- The GMC Outcomes for graduates page was never read (403 to scripts); an expert reviewer should confirm the UK sentence in the scope.
- If Jordan rules B or C, rungs 70 to 100 change in a 2.0.0 with a rescale map; hold the merge until the ruling if he would rather not set rung 100 IDs twice.
- A medical educator (clerkship or sub-internship director) is the right expert reviewer before promotion.

## Ready to merge
Yes, as a Draft, once Jordan has seen the rung 100 ruling and the rung 50 Safety Gate.

Web use for this review: 2 WebFetch calls (1 not approved in time) and 4 curl batches (65-URL link check plus 3 page-title checks).
