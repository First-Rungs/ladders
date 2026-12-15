# Review: Medical Laboratory Science 1.0.0 (field ladder)

Written by the Independent Review (did not write the draft), on branch `ladder/medical-laboratory-science`, 15 Dec 2026. Queue item C15.

**Verdict: PASS WITH FIXES** (link fixes made in the tree, one of them a wrong CLSI document; three new or adapted Safety Gates held for Jordan; one path question left for a maintainer)

## Checks
1. **Build and checks.**
   - `npm run check`: 658 ladders, all checks passed.
   - `node site/build.mjs`: 658 ladders, 5290 rung pages.
   - `node tools/internal-links.mjs`: 384,702 links on 8,462 pages, none broken.
   - `node tools/outbound.mjs`: no third-party requests.
   - `npm test`: 390 tests, 390 pass, 0 fail.
   - All were run again after the fixes, and all still pass (`npm test`: 390 of 390 again).
2. **Scope of the change.**
   - The ladder: 12 rungs (0 to 100 every 10, plus 65) and 53 can-dos, with its CHANGELOG and the dossier.
   - Three new careers rows (29-2011.01, 29-2011.02, 29-2011.04), each with career-interests and career-traits rows.
   - New field-interests (IRC, six careers) and field-riasec rows.
   - A rebuilt field-traits row.
   - The catalog row's note.
   - Coverage moves: 6 SOC, 9 ESCO, 5 apprenticeship and 1 trade-school row. Every one had `medical-laboratory-science` as its planned ladder.
   - One new FOR-JORDAN item.

   CRLF endings are kept in all four coverage files. The carriage-return counts match HEAD: soc 1,017, esco 3,044, apprenticeship 1,482 and trade-schools 152. The other CSVs were LF and are still LF. `ops/LOG.md` was not touched. The icon (`icons/medical-laboratory-science.svg`) and its ICON-MAP row were already on main from #910, so they are not part of this diff.
3. **Format.**
   - Every rung has 4 or 5 can-dos, with head, hands and heart on each.
   - IDs follow the pattern, and all 53 can-dos start with "Can".
   - Each can-do has a mentor check, and the body lists match.
   - There are no ages, points, percentages or "kid"/"kids" (the only match is inside the KidsHealth URL).
   - Rung 0 is "Before the first sample tested", and rung 10 tests one.
   - Rung 100 is "Leads laboratory quality, science and teaching" (five words, without "master level").
4. **Catalog rows.**
   - The six field-interests careers all have titles in careers.csv and rows in career-interests and career-traits.
   - The five habits use the distinctive styles in the rebuilt field-traits row, in order: Cautiousness, Attention to Detail, Intellectual Curiosity, Integrity, Achievement Orientation. They use the plain names in catalog/work-styles.csv.
   - The work values in the summary (support, achievement, independence) match the row. There is no fixed-gift language.
   - The coverage strengths look honest: the specialty routes (cyto, histo, cytogenetics) are partial, and the general lab and bio-manufacturing apprenticeships are partial, listed after Chemistry and Biology.
5. **First job.** `workforce_entry` is at 50 (phlebotomy technician, laboratory assistant), method `credential`. The sources are PBT(ASCP), RAPIDS 2036CB and O*NET 31-9097.00. This matches Nursing, Medical Imaging, Allied Health Technology and Medical Assisting, which are all at 50.

## Points checked hardest
- **Calibration.** PACKET (ruled 4 Dec 2026) puts the base license of a licensed field at about 70 to 80, with 100 as master-level practice. Of the doctoral health fields exception, only Medicine, Veterinary Medicine, Dentistry and Podiatry are covered, so this field is not. The siblings agree:
  - Nursing: RN at 70, master's at 100.
  - Medical Imaging: ARRT/ARDMS/NMTCB at 70, master's or RRA at 100.
  - Allied Health Technology: registry credentials at 70, master's at 100.

  So MLS(ASCP) at 70, with a state license, HCPC registration, CSMLS or the German MT-L examination, is right. The queue brief's alternative (MLS near 100) would break the licensed-field ruling, and the dossier rightly flags it rather than following it.

  MLT at 65 is a real separate step: an associate-level credential with a narrower CLIA scope. A 65 rung matches Nursing's finer 65.

  **Is 100 reachable by a strong 24-year-old?** Yes, on the same terms as Nursing. A learner can earn a bachelor's and MLS(ASCP) at about 22. Rutgers' MS in Clinical Laboratory Science admits certified MLS or MLT holders, which I checked on its page, and is completed while working. The DCLS (three years of practice after certification), ASCP DLM, CLIA director roles and pathology are correctly beyond 100.

  The step sizes are even:

  | Rung | What it holds |
  |---|---|
  | 0 | sorting into labelled cups |
  | 10 | kitchen pH test, labels first |
  | 20 | blood parts, prepared slide, privacy |
  | 30 | bench sign-off, micropipette and standard curve |
  | 40 | simulated typing and urine strips, lab visit |
  | 50 | phlebotomy and specimen processing, paid |
  | 60 | student on rotation, QC and manual work |
  | 65 | MLT runs a bench |
  | 70 | MLS works alone across departments, judges autoverification |
  | 80 | validation, overruling machine findings, precepting |
  | 90 | section lead, quality system, CLIA general supervisor |
  | 100 | lab quality, test-use advice, improvement, teaching |

- **Can-do quality.** The can-dos are concrete and observable with yes/no mentor checks.
  - Head can-dos are genuine knowledge and judgment: phases of testing, ABO/Rh, QC rules, analyzer interferences, delta checks, autoverification safety, validation, CLIA roles.
  - Heart can-dos are genuine:
    - owning a spill
    - honest repeats
    - privacy
    - an honest notebook
    - a nervous patient and stopping
    - reporting one's own error
    - calm handovers
    - refusing unsafe issue of blood
    - precepting honestly
    - a no-blame error review
    - teaching

  Minor and not changed: 40-hands-2 ("Can describe ... a laboratory visit") reads as head. It is kept as hands because the gated act is the visit, as on Medicine 40-hands-1. 80-heart-1 and 100-heart-1 (precepting, teaching) lean toward hands, as on the sibling ladders.
- **Path question (follow-up, not changed).** 65-hands-1 asks for a technician certification (MLT or RAPIDS 0323), and rung 70 lists 65 as its prerequisite. A learner on ASCP's main MLS route (a bachelor's degree and an accredited MLS program) never holds the MLT. Taken literally, they cannot clear 65 on the way to 70. Nursing has the same pattern at 50 (a nurse aide certificate that BSN students need not hold), so this is not a rule violation. A maintainer should decide whether 65-hands-1 also accepts "or has completed the clinical year of an accredited MLS program". That is a content change, so it is left for the maintainer.
- **Automation.** The catalog notes "Lab automation high", and the ladder answers it:
  - At 60 the learner reads QC before trusting results and names what fools each method.
  - At 70 they catch results that do not fit and judge autoverification rules (70-head-2, with a "when could it release a wrong result" check).
  - At 80 they overrule digital morphology and culture-imaging calls.
  - At 100 they decide where automation, AI and point-of-care testing belong, and how people check them.

  Phlebotomy and identification stay human at 50. This passes.
- **Safety.**
  - **Placement.** Every entry sits on a hands can-do, and no head or heart can-do is gated.
  - **Reused entries.** Each was compared by script against every other ladder's `why`. All 11 described as reused are verbatim:
    - 30-hands-1 and 30-hands-2: Lab Safety and Technique 5-hands-2 and 4-hands-1, the shared lab gate ruled with Biology 35 and Chemistry 25.
    - 40-hands-2: Medicine 40-hands-1, the shadowing gate, also used on Speech-Language Pathology.
    - 50-hands-1: Allied Health Technology 50-hands-1, approved in wave3-batch-02.
    - 65-hands-1, 65-hands-2, 70-hands-1 and 70-hands-2: Allied Health Technology and Medical Imaging 70.
    - 80-hands-1 and 90-hands-1: Allied Health Technology 80 and 90.
    - 100-hands-1: the Allied Health Technology rung 100 note, at the same tier (note).
  - **New and adapted gates.** Three are new or adapted (40-hands-1, 50-hands-2 and 60-hands-1), and two can-dos apply them (50-hands-3 and 60-hands-2). They are held in ops/FOR-JORDAN.md. The item's counts are right (3 gates on 3 can-dos, 2 that apply them, 11 reused) and it offers three options and a recommendation. `git diff` shows it was only appended after Mechatronics.
  - **The new gates are sound.**
    - No real blood or body fluids below 50, with no finger pricks at 40.
    - Needles, sharps, exposure, hepatitis B, attempt limits and centrifuge clauses at 50, under 29 CFR 1910.1030, with the state phlebotomy license where required.
    - At 60: patient specimens only inside an accredited program, cultures opened only in a biological safety cabinet, possible high-risk organisms handed to the supervisor, and no result released without review.
  - **Coverage of hazards.** Nothing hazardous is reachable without a gate. Rungs 0 to 20 use kitchen materials and bought prepared slides. 30 is behind the lab gate, 40 behind the simulated-kit gate, 50 behind the collection gate and 60 behind the rotation gate. I agree with recommendation (a).
- **Originality.** I compared 6-word runs from the ladder, rungs and dossier with seven sources downloaded with curl:
  - Rutgers MS CLS and DCLS pages
  - IBMS Higher Specialist Diploma and Specialist Diplomas pages
  - Skills England ST1314
  - O*NET 29-2011.00
  - HCPC standards of proficiency for biomedical scientists

  The only shared runs are proper names and page titles, such as "National Accrediting Agency for Clinical Laboratory Sciences", "American Society for Clinical Pathology Board of Certification", "Doctor of Clinical Laboratory Science" and "Standards of proficiency for biomedical scientists". ST1314 has 0 shared runs. The text is in First Rungs' own words, and institutions are credited, not copied.
- **Neutrality.** None of "patrol", "troop", "expedition", "adventure", "quest", "mission", "bold" or "agency" appears in the ladder, dossier, icon, catalog rows or FOR-JORDAN item, apart from "Agency" in NAACLS's proper name. The only credit is "First Rungs, founding maintainer (drafted with AI)".
- **Icon.** `icons/medical-laboratory-science.svg` meets brand/ICONS.md:
  - viewBox 0 0 48 48, ink `#14181F` at 2.25, round caps and joins, `fill="none"`.
  - The `<title>` is "Medical Laboratory Science".
  - One green idea: the liquid line in one tube. The middle tube is at .5 opacity.

  It is distinct from Chemistry, Lab Safety and Technique, Microscopy and Biology on a rendered contact sheet. At 24 px the rack and three tubes read as a dense grid, and the green line is very small. That is a follow-up for the Brand thread, since the icon is already on main.

## Findings, ranked
1. **CLSI GP41 link pointed to the wrong document (fixed).** The rung 50 ways-to-learn link `clsi.org/.../gp41/` now redirects to PRE01 (specimen identification), not to venous collection. CLSI renumbered GP41 as PRE02. The link now goes to `https://clsi.org/shop/standards/pre02/`, and the title says "PRE02, formerly GP41".
2. **IBMS registration link redirected to the IBMS home page (fixed).** It was used in the crosswalk, the rung 70 credentials and ways to learn, and the sources. It now goes to IBMS's "Become a biomedical scientist" page. The source title and the dossier note are updated.
3. **Rutgers master's link landed on the department page (fixed).** The `?p=4087` URL redirects to the Clinical Lab and Imaging Sciences department page. It is now the MS in Clinical Laboratory Science page, whose admission requirements (MLS or MLT certification) confirm the crosswalk note.
4. **Redirected links updated to their final URLs (fixed):**
   - the IBMS Specialist Diplomas and Higher Specialist Diploma pages
   - CAP accreditation
   - ASH Blood Basics
   - APHL
   - the Nobel blood typing game
   - KidsHealth. The old kids page now lands on Nemours' parents article "Blood", so the title changed from "Your Blood" to "Blood (Nemours KidsHealth)".
5. **CSMLS credential name differed between the crosswalk and rung 70 (fixed).** Both now read "General Medical Laboratory Technologist certification".
6. **65 credential on the path to 70 (open).** See the path question above. For a maintainer.
7. **Icon legibility at 24 px (open).** For the Brand thread.

## Fixes made
- `ladders/medical-laboratory-science/ladder.yaml`:
  - The IBMS URLs: crosswalk ×3 and sources ×1.
  - The Rutgers MS URL in the crosswalk.
  - The source title "Become a biomedical scientist; Specialist Diplomas; Higher Specialist Diploma".
  - The CSMLS crosswalk name.
- `ladders/medical-laboratory-science/rungs/000.md`, `010.md`, `020.md`, `050.md`, `070.md`, `080.md`, `090.md`, `100.md`: URLs and titles as in findings 1 to 4.
- `docs/dossiers/medical-laboratory-science.md`: the IBMS registration source note.

No can-do text, ID, safety entry, catalog row or FOR-JORDAN text was changed.

## Safety Gates for Jordan
There are three new or adapted gates on three can-dos (40-hands-1, 50-hands-2 and 60-hands-1). Two more can-dos apply them, and eleven entries reuse approved wording word for word. They are held in ops/FOR-JORDAN.md. I agree with recommendation (a). Gates ratify with the ladder and do not block a Draft.

## Ready to merge
Yes, as a Draft, once the `checks` run passes. Follow-ups, not part of this change:
- A certified MLS, an MLT or MLS program educator and a laboratory manager or pathologist should confirm:
  - MLT at 65 and MLS at 70.
  - Whether 65-hands-1 should also accept the clinical year of an accredited MLS program.
  - CSMLS and the German MT-L at 70 or 65.
  - SBB(ASCP) at 90.
  - The IBMS Specialist Diploma at 80.
- Medical Assisting's scope line ("laboratory science is Allied Health Technology") should point here in its next minor version, as the dossier says.
- The Brand thread: simplify `icons/medical-laboratory-science.svg` for 24 px, for example two tubes with no rack legs.
- Other ladders that link `kidshealth.org/en/kids/...` or CLSI `gp41` may have the same redirects. The Site & Repo link check should flag redirects to a different page title.

## Web use
- No web searches and no WebFetch.
- curl only:
  - link checks of all 59 unique URLs in the ladder and dossier, followed redirects included
  - title lookups on 9 redirected pages and probes for their replacements (about 15 requests)
  - downloads of 7 source pages for the originality check

  Hosts that refused curl with 403 and are acceptable as issuers that load in a browser: ascp.org, americanmedtech.org, cpr.heart.org, cdc.gov and naacls.org. ecfr.gov served its bot page, and Open Library served its verify-human page.
