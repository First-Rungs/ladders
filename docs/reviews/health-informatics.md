# Review: Health Informatics 1.0.0 (field ladder, new draft), with Health Administration 1.0.1

Reviewed by an Independent Review subagent (did not write the draft). Pull request #721, branch `parallel-03/health-informatics`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build.** origin/main merged into the branch (no force-push); catalog CSV and ops conflicts kept both sides. `catalog/field-riasec.csv` row added with `tools/field-riasec.mjs` (needed by the questionnaire test since the q2 change on main). `node tools/check.mjs` passes; CI `checks` is the gate.
2. **Calibration.** Not a licensed field; 100 is master's-level practice with organization-wide leadership, which fits CAHIIM's master's accreditation and AMIA-style informatics leadership. First job at 50 (medical records specialist, medical coder) after an entry credential (AHIMA CCA, AAPC CPC); the CCA page confirms only a high school diploma is required, so 50 is right.
3. **Step sizes.** Finer rungs at 5, 15, 25; home and school data work to 30, standards at 40, paid work at 50, accredited program at 60. No oversized leap.
4. **Can-dos.** 52, head, hands and heart on every rung, all "Can…", observable, with mentor checks. "The learner" throughout; no "kid"/"kids"; no ages or percentages. Automation is handled well: 80 audits AI and computer-assisted coding output, 100 sets the organization's AI rules.
5. **Safety.** Every entry has a tier. Rung 50 gate (legal risk, first access to real patient records) follows the Health Administration rung 50 pattern and is held for Jordan with option (b) a note tier; rung 70 is a note. Rungs 0 to 40 use only own, invented or public data.
6. **Originality.** Seven-word overlap scan against AHIMA RHIT and CCA, AAPC CPC, CAHIIM health informatics and HealthIT.gov interoperability pages: no hits.
7. **Links.** 34 URLs: all 200 except hhs.gov (403 to scripts, known bot-blocking).
8. **Icon.** `icons/health-informatics.svg`, house line style.

## Boundary with Health Administration
Health Administration already covers health information management, coding audit, RHIT (60) and RHIA (70). This draft placed RHIT and RHIA together at 70, so the two ladders disagreed on the RHIT. AHIMA's RHIT page confirms it needs a CAHIIM-accredited HIM associate program, the level Health Administration already reviewed and placed at 60. Fixed here, not there. Nothing deleted from either ladder; the overlap is handled by scope notes and a cross-link.

## Fixes made
- RHIT moved from 70 to 60 (crosswalk, rung 60 credentials and evidence, rung 70 credentials); `health-informatics-70-hands-1` now names the RHIA and CCS (ID unchanged); scope and `workforce_entry` note updated; CHANGELOG and dossier match.
- Health Administration 1.0.1 (patch): one scope sentence pointing to Health Informatics for coding standards, interoperability, system design, analytics and AI, and saying both ladders share the RHIT and RHIA at the same rungs. No can-do changed.

## Left for the consolidation pass
ICON-MAP row; `feeds` back-link from Data Science; Allied Health Technology's health information strand could point here too.
