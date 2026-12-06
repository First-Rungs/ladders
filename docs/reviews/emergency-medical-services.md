# Review: Emergency Medical Services 1.0.0 (field ladder, new draft)

Reviewed 4 Dec 2026 by the Independent Review thread (did not write the draft). Pull request #80, branch `ladder/emergency-medical-services`.

**Verdict: PASS WITH FIXES** (as a draft). Rung 100 follows the Nursing pattern and waits on the same licensed-fields ruling in `ops/FOR-JORDAN.md`; the ladder is not restructured pending it.

## Checks
1. **Build and tests.** `npm ci`, `npm test` (0 fail), `node tools/check.mjs` (46 ladders, all pass) and `node site/build.mjs` (458 rung pages) pass before and after fixes and after merging main. `npm run calibration` shows no EMS drift (First Aid merit badge 20, Red Cross and Heartsaver 30, Emergency Preparedness and Health Care Professions 30, BLS 50 all match Nursing).
2. **Format.** Eleven rungs, 0 to 100 by tens, 57 can-dos (4 to 6 per rung), head, hands and heart on every rung, every can-do starts with "Can" and has a mentor check. IDs `emergency-medical-services-<rung>-<facet>-<n>` (plain id; no skill ladder holds the name). New ladder, so 1.0.0 is right. No ages, percentages, points or borrowed brand words; "kids" throughout (one source title quoting "child" reworded). No kid data. No conflict markers.
3. **Icon.** `icons/emergency-medical-services.svg`: an ambulance with an ink cross and a Rung Green roof beacon. Follows `brand/ICONS.md` (48 canvas, ink stroke 2.25, round caps and joins, no fills, one green idea, `<title>`). Rendered at 64 and 24 px beside First Aid, Nursing, Automotive Technology and the Health & care family icon: reads as an ambulance at 24 px, not confusable with the car (body shape, cross and beacon) or the first aid kit (its cross is green, this one ink). The Star of Life is rightly not used. `brand/ICON-MAP.csv` row added.
4. **Links.** 30 of 32 URLs checked with curl return 200. The two ems.gov links (Scope of Practice Model PDF and site) return 403 to scripts. cpr.heart.org and scouting.org links were not rechecked (bot-blocked; checked on First Aid and Nursing).
5. **Sources spot-checked (curl).**
   - **NREMT EMR, EMT, AEMT, Paramedic pages:** the four level names are exactly Emergency Medical Responder, Emergency Medical Technician, Advanced Emergency Medical Technician and Paramedic; each description is marked as quoting the National EMS Scope of Practice Model. Pathway pages list "Age: Any", so the National Registry sets no minimum age; the ladder rightly leaves ages to the states.
   - **EMR pathway:** state-approved course meeting the National EMS Education Standards, National Registry exam, State EMS Office approved BLS skills competency; some states integrate the skills check. Matches rung 50.
   - **AEMT pathway:** EMT certification or license or higher, state-approved AEMT course. Matches the optional 70 crosswalk.
   - **Paramedic pathway:** EMT or higher, CAAHEP-accredited program or CoAEMSP Letter of Review. Matches rung 80.
   - **CoAEMSP:** accredits paramedic and, beginning in 2025, AEMT programs. Matches the dossier.
   - **PHTLS:** developed with the American College of Surgeons Committee on Trauma. **AMLS:** endorsed by the National Association of EMS Physicians. Matches rung 90.
   - **EMS Compact:** state law in 28 states, operational in 27. **IBSC:** FP-C, CCP-C, CP-C, TP-C. **HOSA EMT event:** secondary and postsecondary divisions, NAEMT Foundation. All match.
   - **Unverified:** the National EMS Scope of Practice Model 2019 PDF itself (ems.gov 403; an archive copy was not fetched). Marked unverified in the dossier. Nothing rests on it alone: the level names and structure are verified through NREMT's pages, which quote it.
6. **Originality.** Can-dos and pages are First Rungs' own words. NREMT's level descriptions ("immediate lifesaving care", "basic interventions with minimal equipment") are not reused beyond the common phrase "immediate lifesaving care" at rung 50, which is an ordinary term. No Education Standards, course or merit badge text copied.
7. **Automation check.** Sound: rung 100 directs and judges automatic ECG reading, dispatch software and AI documentation aids; the care itself stays hands-on and licensed.

## Points checked hardest
- **No procedures taught.** Confirmed on all eleven pages, with one fix. Care can-dos at 50 to 100 are worded "the care their course trained them for, to the standard their training officer / preceptor expects"; no technique, dose, rate or normal value appears. Rung 40 head-1 said responders "check airway, breathing and circulation first", which states a clinical sequence (and one current CPR teaching orders differently); reworded to explain why the first look is for the problems that threaten life soonest.
- **Licensure anchors.** EMR at 50 (gate), EMT 60, AEMT as an optional credential at 70 (not a rung, since many systems skip it; now labelled "optional step" on the rung 70 page too, not only in `ladder.yaml`), paramedic at 80 (CAAHEP program, NRP, state license), PHTLS and AMLS at 90, 100 = experienced paramedic leading a crew and precepting students. Coherent and matches Nursing (aide at 50, RN license at 80). EMT at 60 keeps a licensed EMT below a bachelor's-level science graduate; reasonable.
- **Rung 100 and the licensed-fields ruling.** Consistent with how Nursing is handled: 100 = licensed practice plus strong experience, flagged in `scope`, CHANGELOG, dossier and FOR-JORDAN. The FOR-JORDAN addition is appended to the Nursing ruling's recommendation and reads cleanly: it says the Nursing ruling decides EMS too and what option B would mean for EMS (no clinical master's role in EMS, so master's depth means field leadership, precepting, quality work and specialty practice). Review note added there. Honest view: under option B, EMS needs a different reading of "master's depth" than Nursing (depth, not degree); that is the real question for Jordan, already stated.
- **No ages.** None in rung text; "states set minimum ages" at 40, 50, 60 and 70 (driving). Confirmed against NREMT's "Age: Any".
- **Rung 50 Safety Gate.** Well framed: first page with real patients, opens "A Safety Gate as well as a rung", names the state-approved course and skills check, agency membership under a medical director, state-set ages, unsafe scenes and bloodborne pathogens training; 0 to 40 are drills, manikins and classmates only, ride-alongs watching only. Agrees with recommendation (a); review note added in FOR-JORDAN.

## Findings, ranked
1. **Rung 100 placement (ruling, not fixed).** Covered by the existing Nursing/licensed-fields ruling; EMS will be re-scaled with a major version if Jordan rules B.
2. **Rung 40 stated a clinical check order (fixed).** `emergency-medical-services-40-head-1` reworded; same ID (unmerged 1.0.0).
3. **AEMT shown as a plain rung 70 credential on the page (fixed).** Labelled "optional step" in front matter and body.
4. **Scope of Practice Model PDF unverified (noted).** Dossier marks it; an expert reviewer with a browser should open it. Dossier now points to the 2025 Education Standards that NREMT links, not 2021.
5. **Source title used "child" (fixed).** `ladder.yaml` KidsHealth source title reworded.

## Fixes made
- `ladders/emergency-medical-services/rungs/040.md`: head-1 wording.
- `ladders/emergency-medical-services/rungs/070.md`: AEMT labelled optional.
- `ladders/emergency-medical-services/ladder.yaml`: KidsHealth source title.
- `docs/dossiers/emergency-medical-services.md`: verification section; 2025 Education Standards.
- `ops/FOR-JORDAN.md`: review notes on the licensed-fields ruling and the rung 50 Safety Gate; PR number added. All other entries kept.
- `ops/LOG.md`, `ops/QUEUE.md`: verdict recorded.

## Ready to merge
Yes, as a Draft. The rung 50 Safety Gate and the rung 100 placement wait on Jordan; neither blocks merging a draft (no other ladder depends on EMS rung 90 or 100 IDs).
