# Review: Forensic Science 1.0.0 (field ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Branch `parallel-03/forensic-science`, uncommitted worktree changes.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (216 pass, 0 fail), `npm run check` (416 ladders, all checks pass), `node site/build.mjs` (416 ladders, 3142 rung pages) all pass, before and after fixes. The questionnaire report lists forensic-science among fields with no row in `catalog/field-interests.csv` (report only; that file is outside this ladder's files).
2. **Format.** Fourteen rungs (every multiple of 10 plus finer rungs at 5, 15 and 25), 66 can-dos, 4 to 6 per rung, head, hands and heart on every rung. IDs follow `forensic-science-<rung>-<facet>-<n>`; new ladder, so 1.0.0 is right. Every can-do starts with "Can", is yes/no observable and has a one-line mentor check. No ages, points or percentages; "the learner" throughout; "Kids" only in the proper name Crash Course Kids. No Patrol Family idiom; credits name "First Rungs".
3. **Tone.** Sober. No rung frames the work as solving crimes or catching anyone; the honesty strand ("consistent with", not "proves") starts at 15 and runs to testimony at 100; rung 50 asks the learner to correct crime-drama and chatbot claims. The `why_it_matters` line names wrongful convictions plainly without drama.
4. **who_masters.** Present. `basis: onet-careers`, release 31.0, careers `[19-4092.00]`, matching the forensic-science row of `catalog/field-traits.csv`. Habits follow docs/WHO-MASTERS.md: led by the distinctive styles (Integrity, Intellectual Curiosity, Self-Control, Cautiousness), then Attention to Detail (strongest overall); plain names match `catalog/work-styles.csv`; each habit names rungs of this ladder. Own words, no O*NET definitions, no fixed-gift words. One misreading fixed (below).
5. **Calibration.** Grid shape matches Paleontology (finer rungs at 5, 15, 25). Lab gate at 25 matches Chemistry 25 (same SDS, equipment, goggles and stop-and-tell can-dos, adapted to forensic materials) and sits below Biology 35; DNA work at 40 uses supplied kit DNA under Biology 35 rules. Science Olympiad Division C at 50, bachelor's at 80 and master's at 100 match Chemistry and Biology. D-ABC at 100 is honest about needing two years' experience after the degree. Scientific Investigation is a skill ladder; this ladder applies its fair-test habits at 15 to 30 without claiming its content. Steps even; no leap too big.
6. **Rung 20 as the Fingerprinting target.** Sensible and achievable. Its six can-dos (why prints work and the three kinds, ridge details and a second-examiner check, an own ten-print card, lifting an own latent print with cocoa or cornstarch, comparing a mystery print including "none match", consent and disposal of cards) can all be done at home or a club with household materials, which suits a short skill ladder. Powders, fuming and developers correctly wait for the 25 gate. The Scouting America Fingerprinting merit badge (opened) covers taking a set of prints, pattern types on one's own hand and careers; it sits comfortably at or below 20 as a credential. The dossier lists the six IDs the skill ladder's top rung must cover.
7. **Privacy and consent.** Clear and repeated: asking permission at 10, consent and return-or-destroy of print cards at 20, made-up names and no testing or posting about real people or cases at 25, consenting volunteers at 50, donor consent and human-subject approval at 70 and 90. A parent's consent is required for a child's prints.
8. **Safety.** Real scenes and real evidence are ruled out at every rung (keep away, touch nothing, tell a trusted adult). Below 25: water chromatography of washable markers and household powders on the learner's own prints, with an adult. Gate at 25: qualified-teacher sign-off, materials chosen and locked away by the teacher, goggles all session, qualified adult in the room while a minor, simulated blood only, no lab chemicals, commercial powders or fuming at home while a minor. Mock scenes hold no sharps, firearms or real biological material. No page gives a procedure for a hazardous test. One gap fixed (fuming containment, below).
9. **Originality.** Spot-checked against the Fingerprinting and Crime Prevention merit badge pages (opened in review) and the D-ABC requirements: no requirement wording reused; the rung titles do not use a merit badge title; the badge name appears only as a cited credential and link, as on Chemistry and Biology.
10. **Automation check.** Sound: feature comparison with a second check at 20, chatbot claims checked at 50, AI or spreadsheet results checked by hand at 60, likelihood ratios from genotyping software at 70, software and AI results checked against raw data at 80, tools directed and their errors tested at 100.
11. **Icon.** `icons/forensic-science.svg`: test tube in ink, magnifier in Rung Green, 2.25 stroke, round caps and joins, no fills or text, title "Forensic Science", set with `icon: forensic-science`. Rendered at 64 and 24 px beside Biology, Chemistry, Scientific Investigation, Kitchen Science and Paleontology: reads clearly and is not confusable (Biology's magnifier is larger, alone and holds a leaf). The drawing sits slightly high in the frame; acceptable.

## Points checked hardest
- Whether rung 20 can be reached with household materials and no other person's prints taken without consent: yes.
- Whether the 25 gate opens anything beyond the Chemistry 25 pattern: only fingerprint powders and fuming, both teacher-run in a school lab; now with explicit containment for fuming.
- Whether `who_masters` follows the CSV row and the method: yes, after one fix to the values sentence.

## Findings (ranked)
1. **who_masters summary misread a work value (fixed).** "Serving others" was drawn from O*NET's Support value, which is about a supportive, well-run workplace, not service to others. Rewritten.
2. **Fuming had no containment line (fixed).** The gate opened fuming methods in a school lab without saying where they run. Added: fuming runs only inside a closed chamber or fume hood that the teacher sets up and operates (a control, not a procedure).
3. **Fingerprint uniqueness overstated for a ladder built on stating limits (fixed).** `forensic-science-20-head-1` said prints "differ between people"; now "no two people, not even identical twins, have been found to share them", in line with the National Research Council report the ladder cites.
4. **Science Olympiad slate (fixed).** The draft said the event's slate was unconfirmed; the event page lists 2027-season resources. Note and dossier updated.
5. **Open:** `catalog/field-interests.csv` has no forensic-science row, so the field is left out of questionnaire matches; outside this review's files.
6. **Open:** the Crime Prevention merit badge is a ways-to-learn entry on the lab gate rung, where it fits loosely (it is about reporting and prevention, not lab safety). Harmless; a maintainer may move it.

## Fixes made
- `ladders/forensic-science/ladder.yaml`: `who_masters.summary` values sentence rewritten; Science Olympiad credential note updated.
- `ladders/forensic-science/rungs/020.md`: `forensic-science-20-head-1` uniqueness claim made sober (ID unchanged).
- `ladders/forensic-science/rungs/025.md`: fuming containment added to the `forensic-science-25-hands-2` safety entry (front matter and body).
- `docs/dossiers/forensic-science.md`: Science Olympiad slate status updated.

## Safety Gate (rung 25)
This review agrees with **(a) approve as written** (with the containment line added). It is the Chemistry 25 / Biology 35 lab-gate pattern, and school forensic electives and Science Olympiad Forensics already run this way. (b) would push commercial powders, which are no more hazardous than many Chemistry 25 materials once teacher-chosen and handled with goggles in a lab, past most school electives without a matching gain. (c) would remove the comparison of other people's prints, the core of the field at 20 to 30, when the consent, parent-consent and return-or-destroy rules already cover the privacy risk.

## Web use
Eight WebFetch calls: Scouting America Fingerprinting and Crime Prevention merit badge pages, Science Olympiad Forensics C, O*NET D-ABC certification, AAFS find-a-school, National Academies NRC report page, Microscopy Society of America K-12, 4-H STEM. All resolved and say what the ladder claims. Not opened (unverified in review): FEPAC 2024 standards PDF, NIST OSAC, AAFS careers (opened by the drafter), and the reused links from live ladders.

## Ready to merge
Yes, as a Draft. The Safety Gate at 25 goes to Jordan with the ladder; expert review by a working forensic scientist and a forensic science teacher before promotion beyond Draft.
