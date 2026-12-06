# Independent Review: Petroleum Engineering 1.0.0 (PR #735)

Reviewer: Independent Review run (did not draft this ladder), 6 Dec 2026.
Verdict: **PASS WITH FIXES** (one housekeeping fix; no content change needed)

## Calibration
- 100 = a top graduate of a master's program in petroleum engineering (MS or MEng, thesis or design project) on an ABET-accredited bachelor's; the PE license past 100, as on Civil Engineering. 70 = the ABET bachelor's with internships and the FE exam; `workforce_entry` at 70 (field engineer, engineer in training) matches Civil and Aerospace Engineering.
- Steps are even: kitchen-material experiments (0 to 20), rock record and well outline (25), the profession and public data (30), school rock and fluids lab (35), escorted site visit (40), ready for and entering engineering school (50), core courses and first internship (60), graduation (70), reservoir simulation (80), development or storage design (90). The scope's carbon storage and geothermal reach keeps the ladder current.

## Safety Gates (reuse)
- 35 reuses Chemistry 25 (goggles, teacher sign-off after watching several times, adult in the room for a minor) and narrows materials to sand, brine and mineral oils, no crude, fuels or solvents while a minor. Fits.
- 40 reuses Mining, Quarrying, Oil and Gas Operations 45 (program the operator agrees to, guardian permission, visitor hazard training, escort, observe only, never on the rig floor). Fits; the wording matches the approved gate.
- 60 reuses that ladder's 50 (all site work adults only, operator orientation such as IADC RigPass, hydrogen sulfide training); the crude-oil and solvent core-lab line is a narrower lab gate of the approved Chemistry kind. 90 keeps field designs under a licensed or senior engineer. No new gate element.

## Can-dos, voice, sources
All start with "Can", observable, head/hands/heart on every rung. "Kids" appears only in outside titles and URLs (EIA Energy Kids, SciShow Kids). No Patrol Family words, no data about children. 31 links load. ABET's petroleum program criteria confirmed by curl (lead society SPE; well design, formation evaluation, production systems, reservoir engineering). Six-word overlap with the ABET criteria and the EPA Class VI page: only the criteria's topic list inside a source's `used_for` line and page titles; no rung text copied.

## Fixes made
- Removed a stray `node_modules` symlink committed from the drafting job's folder.

## Build
`node tools/check.mjs` passes locally; tests and build rely on the green CI `checks` run.
