# Review: Welding 1.0.0 (field ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Branch `parallel-09/welding`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` 117 pass, 0 fail; `npm run check` all 266 ladders pass; `node site/build.mjs` builds 266 ladders and 2131 rung pages; before and after fixes. `api/_ladders.js` unchanged. Only `ladders/welding/`, `docs/dossiers/welding.md` and this review are new (icon already on main).
2. **Format.** Sixteen rungs (every multiple of 10 plus finer rungs 5, 15, 25, 35, 45), 4 to 6 can-dos each, head, hands and heart on every rung, IDs `welding-<rung>-<facet>-<n>` (plain id; Welding Basics holds a different name), every can-do starts with "Can" and has a mentor check, required headings present, prerequisites and next chain 0 to 100 without gaps. `counts_toward` empty, correct for a field ladder.
3. **Sources opened in review (WebFetch; curl refused by the proxy).** AWS Certified Welding Inspector, Certified Welding Educator, Certified Welding Supervisor, Certified Associate Welding Inspector, Certified Welder Program and SENSE; NCCER Welding; Scouting America Welding merit badge; DOL "jobs off limits"; eCFR 29 CFR 570.33. Ten pages. Other links reused from reviewed live ladders or checked by the drafter's run; not re-opened here.
4. **Sources spot-checked.**
   - CWI: high school diploma and five years of welding-based work experience; trade or vocational courses take off up to one year (four); associate degree two; bachelor's in welding engineering or technology one; vision test; Parts A (fundamentals), B (practical), C (code book), each passed at the AWS minimum. No minimum age stated. Drafter's facts confirmed.
   - CWE: high school diploma plus a welding training program or equal education, five years in a role tied to welding codes or standards, and two of the three CWI exams (not Part C). Drafter had not opened it; notes updated.
   - CWS: three years of practical welding experience (teaching counts in part); formal training recommended, not required. Updated.
   - CAWI: two years' work experience with a high school diploma (six months with two years of post-secondary welding or technical study), vision test, the same three exams. Updated, see finding 3.
   - Certified Welder: test at an AWS Accredited Test Facility, weld judged by a CWI against the code, kept current by maintenance submissions. Confirmed.
   - SENSE: Level I Entry Level Welder (safety, drawings and symbols, OFC, PAC, CAC-A, SMAW, GMAW, FCAW, GTAW; one certificate per process), Level II Advanced (trade math, metallurgy, inspection and testing, governing documents, plate and pipe in four processes, fabrication); AWS says SENSE is not the same as Certified Welder. Confirmed.
   - NCCER Welding Levels 1 to 4: module lists match the crosswalk notes (Level 1 cutting and stick on plate through open-root grooves; Level 2 symbols, drawings, metals, preheat, MIG, flux-core and TIG plate; Level 3 pipe and stainless; Level 4 aluminum and copper brazing). Confirmed.
   - Welding merit badge: hazards and first aid, safety and gear, how welding works, cutting methods, equipment and set-up approved by the counselor, beads and butt, T and lap joints, careers and AWS. Matches the 15 to 35 placement.
5. **Originality.** Can-dos, summaries and pages are First Rungs' own wording. The merit badge is cited by title and topic only; no requirement text reused, and the title is never used as First Rungs' own. NCCER module names only.
6. **Automation check.** Sound: rung 80 judges a robot cell's output, rung 100 judges procedures and settings from software, robots, AI tools or engineers; field and pipe work, inspection planning, crew safety and teaching stay human.
7. **Voice.** "The learner" throughout; no kid/kids, ages, percentages, points, Patrol Family words, hype or dated plans; no data about children.

## Points checked hardest
- **The top: CWI and CWE at 100 (kept, with notes; drafter's option (a)).** A learner who finishes high school and goes straight into welding work (an apprenticeship counts as welding-based work) meets the CWI five-year rule around the master-level age, four years with vocational courses; CWE likewise needs five years plus two CWI exams. So a highly capable learner at the master-level age can honestly hold them, but only just. This is unlike the CSP in Occupational Safety (bachelor's degree plus four years of experience), which is rightly past 100, and like the master licenses in Plumbing and Electrical Trade, which sit at 100 with "the rung may be met in skill before the license". CWI also tests inspection, not welding, so holding it alone does not show rung 100. Notes now say both things. Moving CWI past 100 would leave rung 100 with no credential and would understate it relative to the trade neighbours; not recommended. Calibration otherwise matches the trades rule (journeyperson 80, lead 90, master 100) used by Carpentry, Plumbing and Electrical Trade.
- **Youth labor (wording verified, tightened).** DOL lists power-driven metal-working machines (forming, punching, shearing) and power-driven saws (circular, band, chain, reciprocating, abrasive cutting discs) as off limits under the hazardous orders, with student-learner exemptions linked (29 CFR 570.50 also covers registered apprentices for these orders); neither page names welding. 29 CFR 570.33 bars younger minors from manufacturing, processing, power-driven machinery (operating, tending, setting up, adjusting, cleaning, oiling, repairing), boiler and engine rooms and maintenance and repair work; its list says it is not exhaustive. The drafter's sentence is accurate. Band saws are now named, because rung 25 teaches the horizontal band saw, and "They do not cover school shop classes" (which read as if the YouthRules pages were meant) now says the federal rules govern jobs, not school shop classes.
- **Gates at 25, 35 and 45.** 25: grinder, drill press and band saw with a qualified adult beside the learner until signed off, then a qualified adult in the shop; cut-off wheels and chop saws beside a qualified adult every time until 40. 35: first arc welding only in a school or training shop with a qualified welding instructor beside the learner until signed off, then in the shop every session. 45: oxy-fuel and plasma cutting under the same rule, cylinders chained, fire watch. All follow the Carpentry and Plumbing 35 patterns. Galvanized, painted, coated and stainless metal, containers that held anything and work near flammables are excluded from 35; stainless, manganese and zinc fumes return only at 60 under an employer's respiratory program. No rung below 60 describes a procedure in a way that invites unsupervised hot work.
- **No home welding by minors (fixed).** The draft allowed welding or cutting at home "unless a qualified welding instructor is beside them". The brief asks for no home welding by minors, and a home garage lacks a shop's screens, extraction and fire control even with an instructor present. Tightened on rungs 35, 40, 45, 50, ladder scope and dossier: no welding or cutting at home; all of it in a school or training shop with a qualified welding instructor there.
- **Rung 0 scene (fixed).** It had the learner standing behind a line while a neighbour welds a gate, which puts a rung 0 learner near a live arc before the rung 5 watching step and its screen or filter. Rewritten to a tape line around a workbench with no welding.
- **Merit badge at 35.** The badge's welding is beads and butt, T and lap joints under a counselor, which is rung 35 content (35 asks T and butt; lap is a near neighbour). Cited by title, topics and link only; note says readiness, not requirement, with the shop and instructor condition. Sound.

## Findings, ranked
1. **Home welding exception (fixed).** See above.
2. **CWI and CWE at 100 could read as a credential a 24-year-old cannot reach, or as proof of mastery (fixed by note).** Kept at 100; notes say "may be met in skill before the credential" and "CWI alone does not show rung 100".
3. **CAWI at 90 overstated as a marker (fixed by note).** Two years with a diploma means it can come well before 90; marked as a supporting sign alongside lead work.
4. **Youth-labor wording (fixed).** Band saws named; "they do not cover school shop classes" clarified.
5. **Rung 0 scene near live welding (fixed).**
6. **CAWI, CWS, CWE eligibility unverified in the draft (fixed).** Opened and written into notes and dossier.
7. **Minor, left as is.** Rung 50 hands-1 says "as in SENSE Level I or NCCER Level 1 testing"; NCCER Level 1 welds stick only, so "two processes" comes from SENSE. The bend test reference is fair for both. A maintainer may tidy it in a minor version.

## Fixes made
- `ladders/welding/ladder.yaml`: scope (no home welding; power saws named); CWI, CWE, CAWI and CWS notes.
- `ladders/welding/rungs/035.md`, `040.md`, `045.md`, `050.md`: no-home-welding sentence.
- `ladders/welding/rungs/025.md`, `035.md`, `040.md`, `045.md`, `050.md`, `060.md`, `070.md`, `080.md`: youth-labor sentence (band saws; federal rules govern jobs, not school shop classes).
- `ladders/welding/rungs/000.md`: "What it looks like" scene.
- `ladders/welding/CHANGELOG.md`: review fixes line.
- `docs/dossiers/welding.md`: CWI placement reasoning, CAWI, CWS, CWE facts, home-welding rule, band saws, "not opened" list.

## Ready to merge
Yes, as a Draft. The Safety Gates at 25, 35 and 45 wait on Jordan's Safety Gate ruling; the gate text should carry the tightened home rule (no welding or cutting at home by a minor, with no instructor exception).
