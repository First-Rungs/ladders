# Review: Nursing 1.0.0 (field ladder, new draft)

Reviewed 4 Dec 2026 by the Independent Review thread (did not write the draft). Pull request #67, branch `ladder/nursing`.

**Verdict: PASS WITH FIXES** (as a draft). One ruling is open on where rung 100 sits (added to `ops/FOR-JORDAN.md`); the ladder is not restructured pending it.

## Checks
1. **Build and tests.** `npm ci`, `npm test` (0 fail), `node tools/check.mjs` (34 ladders, all pass) and `node site/build.mjs` (346 rung pages) pass before and after fixes and after merging main.
2. **Format.** Eleven rungs, 0 to 100 by tens, 59 can-dos (4 to 6 per rung), head, hands and heart on every rung, every can-do starts with "Can" and has a mentor check. IDs `nursing-<rung>-<facet>-<n>` (plain id; no skill ladder holds the name). New ladder, so 1.0.0 is right. No ages, percentages, points, "children" or borrowed brand words in rung text (the FDA URL slug contains "children"; the title says "kids"); no kid data. Founding maintainer credit matches the other ladders. Catalog row re-filed to Health & care, as ruled. No conflict markers.
3. **Icon.** `icons/nursing.svg` (a stethoscope, chest piece in Rung Green) follows `brand/ICONS.md`: 48 canvas, ink stroke 2.25, round caps and joins, no fills, one green idea, `<title>Nursing</title>`. Rendered at 64 and 24 px beside First Aid (kit with a cross), the Health & care family icon (heart with a pulse line) and Nutrition (apple): reads clearly and is not confusable. Watch: a stethoscope is also the obvious picture for Medicine and Veterinary Medicine (catalog priority 2), so those icons must use something else. `brand/ICON-MAP.csv` row added.
4. **Links.** 37 of 44 URLs return 200 to curl. scouting.org, cpr.heart.org, aacn.org, cdc.gov and exploring.org return 403 (bot blocking, as on earlier reviews); aacn.org/ccrn opened through the fetch tool. The Scouting magazine article redirects to onscouting.org (fixed).
5. **Sources spot-checked.**
   - **42 CFR 483.152 (Cornell LII):** at least 75 clock hours; at least 16 hours of supervised practical training under the direct supervision of an RN or LPN; at least 16 hours in named topics before any direct contact with a resident. Rung 50, the crosswalk note and the dossier match.
   - **CMSRN (MSNCB):** active unrestricted RN license, 2,000 medical-surgical hours in the past three years, two years of practice recommended. Matches.
   - **CCRN (Adult) (AACN):** unencumbered RN or APRN license; two-year option (1,750 hours) or five-year option (2,000 hours) of direct care to acutely or critically ill adults. Matches.
   - **AACN Essentials FAQ:** ten domains, eight concepts; Level 1 for BSN and entry-level master's programs, Level 2 for MSN and DNP programs. The placement of Level 1 across 60 to 100 and Level 2 past 100 is described correctly.
   - **Health Care Professions merit badge (On Scouting, Nov 2021):** replaced the Medicine merit badge (no new Medicine starts after 31 Dec 2021); career-oriented, lists RNs, LPNs, CNAs and advanced practice nurses among the professions. Correct at rung 30 as a career-awareness badge.
   - **Red Cross CNA page:** the Red Cross scheduled no nurse aide course after 31 Dec 2023; the page now only explains the general path (state-approved course, written and skills exam, registry). The dossier said so, but the rung 50 ways-to-learn title read as if the Red Cross still runs it (fixed).
6. **Originality.** Can-dos and pages are First Rungs' own words. Rung 70's clinical judgment can-do ("notice what matters, decide what is most urgent, plan, act within their role and check the result") is a loose five-step paraphrase of NCSBN's six-step model; none of NCSBN's step names (recognize cues, analyze cues, prioritize hypotheses, generate solutions, take action, evaluate outcomes) is reused beyond common words. Not too close. No AACN competency text, merit badge requirement or code of ethics provision is reused.
7. **Automation check.** Sound: rung 100 directs and judges early warning scores, smart pumps and AI documentation aids; rung 90's deterioration can-do is about acting in time on findings.

## Points checked hardest
- **No procedures taught.** Confirmed on all eleven pages. Can-dos point to the program, card or license that teaches and judges each skill; no technique, sequence, normal range, dose or rate appears anywhere (vital signs at 50 are "outside the range they were given"; dosage at 60 is "the program's test").
- **Every rung says patient care needs certification, a license or a supervised program.** Confirmed: every page's Safety section ends with the same note, including 0 to 40 where no patient care happens. Rungs 50, 70, 80, 90 and 100 add specific entries (state-approved program and licensed nurse; approved program under an instructor or preceptor; state license; employer and program rules for precepting; license and board hours for certification).
- **CNA at 50 as the Safety Gate.** Well framed. Rung 40 keeps volunteers out of hands-on care and keeps beginner skills on classmates or manikins with a health professional leading. Rung 50 is the first page with patient contact, opens with "A Safety Gate as well as a rung", and its entries follow the federal rule (topics before contact, supervised practice under a nurse, state exam, registry) while leaving ages and extra hours to the state. Agrees with recommendation (a) in `ops/FOR-JORDAN.md`; review note added there.
- **Rung 100: BSN RN with about two years, not MSN.** The draft is internally coherent (BSN plus license at 80, residency at 90, CMSRN or CCRN, charge, a quality project and mentoring at 100) and it describes a real top nurse at 24. But it sits below the packet's rule (master's-degree depth) and below Chemistry and Biology, whose bachelor's sits near 80 and master's at 100; Nursing has the same bachelor's at 80 but no master's at 100, and its rung 100 page names graduate study as the next step. Honest assessment: a master's-depth nurse at 24 is reachable by a highly capable learner (BSN at the usual time, then an MSN or RN-to-MSN), though nurse practitioner and nurse anesthesia programs usually want RN years first, so the advanced practice license itself should not be required at 100. Recommendation: 100 = master's-depth nursing (AACN Level 2 competencies in a chosen role, master's done or finishing, on continued RN practice), with the license kept near 80 rather than moved to 60 (60 would put a licensed RN below a chemistry graduate). Added as a ruling (options A and B) in `ops/FOR-JORDAN.md`, cross-referencing the licensed-trades ruling from the Electrical Trade draft. The ladder is not restructured pending the ruling.
- **No LPN rung.** Acceptable for 1.0.0. Licensed practical nursing is a parallel one-year path, not a step on the BSN route; rung 30 names it in the career-path can-do. Suggest a crosswalk entry for the LPN license (NCLEX-PN) near 60 in a minor version, or a separate Practical Nursing ladder later. Not blocking.
- **Health Care Professions merit badge.** Correct (see source 5).

## Findings, ranked
1. **Rung 100 below the packet's master level (ruling, not fixed).** As above; ruling in `ops/FOR-JORDAN.md`. If Jordan rules B, rungs 90 and 100 change in a 2.0.0 (IDs change only with the major bump).
2. **Red Cross CNA presented as a live course (fixed).** Rung 50 ways-to-learn title and the `ladder.yaml` source note now say the Red Cross no longer runs the course.
3. **Scouting magazine link redirects (fixed).** Now points to onscouting.org in `ladder.yaml` and the dossier.
4. **Rung 80 mixes pre-license and licensed work (minor, noted).** `nursing-80-hands-2` (final preceptorship) happens before the license that `nursing-80-hands-1` shows. It reads as the transition into the rung and its safety entry says so; fine for a draft.
5. **Secondary source (minor, noted).** The 2026 NCLEX-RN effective date rests on a Lecturio blog because the NCSBN PDF failed; the NCSBN publication page is also cited. An expert reviewer can swap in the PDF.
6. **Icon reserves the stethoscope (note).** Medicine and Veterinary Medicine icons need a different picture.

## Fixes made
- `ladders/nursing/ladder.yaml`: Scouting magazine URL; Red Cross source note.
- `ladders/nursing/rungs/050.md`: Red Cross ways-to-learn title.
- `docs/dossiers/nursing.md`: Scouting magazine URL.
- `ops/FOR-JORDAN.md`: new ruling on Nursing rung 100; review note on the Nursing Safety Gate. All other entries kept.
- `ops/LOG.md`, `ops/QUEUE.md`: verdict recorded.

## Ready to merge
Yes, as a Draft. The rung 50 Safety Gate and the rung 100 placement wait on Jordan; neither blocks merging a draft (gates are ratified with the ladder, and no other ladder yet depends on Nursing's rung 90 or 100 IDs). If Jordan would rather not set rung 100 IDs twice, hold the merge until the ruling, as recommended for Electrical Trade.
