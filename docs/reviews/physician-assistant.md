# Independent Review: Physician Assistant 1.0.0 (PR #722)

Reviewer: Independent Review run (did not draft this ladder), 6 Dec 2026.
Verdict: **PASS WITH FIXES**

## Calibration
- Rung 100 = a new graduate of an ARC-PA accredited master's program who has passed the PANCE and holds NCCPA certification; program entry at 70; the state license, collaboration or supervision rules, residency and CAQs past 100. This matches Jordan's 6 Dec ruling (option A) for Medicine, Veterinary Medicine and Dentistry: 100 = the graduating professional with the field's national exam, school entry at 70, the full license past 100.
- Low rungs share Medicine's arc (0 to 30 learning and first aid, 40 shadowing, 50 certified role, 60 patient-care hours and sciences). Finer rungs at 5, 15 and 25 give even steps in the youngest range. `workforce_entry` at 100 is right: PA work starts only after the PANCE.

## Safety Gates
Every gate reuses an approved Medicine gate (40 shadowing, 50 certified role, 60 within role, 70 to 90 program and preceptor, signed notes and orders, 100 license past 100), with "school" and "physician" swapped for "program" and "licensed clinician". The 60 line keeping histories off personal devices and AI tools narrows, not widens, the approved gate. No new gate element.

## Can-dos and voice
All start with "Can", yes/no observable, head, hands and heart on every rung. "Kids" appears only in outside titles and URLs (KidsHealth, SciShow Kids, Crash Course Kids), as brand/VOICE.md allows. No Patrol Family words, no data about children.

## Sources and originality
- NCCPA Become certified (curl, 200 with a browser agent): PANCE eligibility requires graduation from an ARC-PA accredited program. ARC-PA home 200. AHA BLS and scouting.org refuse scripted requests (403), as on main.
- Six-word overlap against the Competencies for the PA Profession PDF and AAPA Become a PA: only proper names and the URL. Nothing copied.

## Fixes made
- 100 hands-1: dropped "conferred or in its final term"; NCCPA certification is possible only after graduation, so the can-do now reads "a master's degree ... and NCCPA certification, earned by passing the PANCE after graduation."
- 100 gate: no longer implies the certified graduate is still a student; real-patient conversations happen inside the program, and practice after graduation needs the state license.

## Build
`node tools/check.mjs` passes locally. `npm test` was stopped by the machine's memory limit; the build and tests rely on the green CI `checks` run.
