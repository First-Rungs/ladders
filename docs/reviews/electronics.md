# Review: Electronics 1.0.0 (new field ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #125, branch `parallel-07/electronics`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (111 pass, 0 fail), `npm run check` (all pass) and `node site/build.mjs` pass before and after the fixes. `npm run calibration` reports nothing for Electronics. `api/_ladders.js` is unchanged. The diff against origin/main touches only `ladders/electronics/`, `docs/dossiers/electronics.md` and this review. `icons/electronics.svg` is already on main and `brand/ICON-MAP.csv` already pairs it, so no icon change is needed.
2. **Format.** Sixteen rungs after review (0 to 100 by tens, plus 5, 15, 25, 35 and 45), 68 can-dos. Every rung has head, hands and heart, and every can-do starts with "Can" and has a mentor check. IDs follow `electronics-<rung>-<facet>-<n>` and match their files. Version 1.0.0, status draft. All four body headings are present. There are no ages, percentages or points in rung text. Credits read "First Rungs". `external_standard` is null, which is correct for an authored ladder.
3. **Sources.** The proxy refused curl for every outside host (403), as it did for the drafter, so key pages were opened with the web fetch tool:
   - ETA International, basic electronics: confirms SET (aimed at high school and post-secondary programs), Electronics Modules EM1 to EM5, and Associate CET "for technicians having less than two years' experience or training". Matches the crosswalk at 40, 50 and 60.
   - IPC certifications: confirms CIS, CSE and CIT levels and the J-STD-001, IPC-A-610, IPC/WHMA-A-620 and IPC-7711/7721 standards. Matches 60 and 80.
   - NCEES FE exam: the page lists Electrical and Computer (Computer Engineering; Electrical and Electronics; Power) in a selector shared by the FE and PE. The drafter had left this unconfirmed; the dossier now records it.
   - Scouting America, Electronics merit badge: safety, schematics, soldering and desoldering, control/digital/analog uses with binary conversion and a project, Ohm's law, test equipment, colour codes, through-hole and surface-mount, careers. Matches the dossier and the placement at 30.
   - SkillsUSA Electronics Technology standard (2021, Nebraska copy): written technician exam and ETA customer-service exam; circuit construction and soldering; troubleshooting; equipment list includes a digital multimeter and a dual-trace oscilloscope. Matches rung 50. The current edition was not checked (unverified).
   - Stanford EE MS learning outcomes: depth in one area, breadth across several, the five areas as listed. Matches 90 and 100.
   - WPI Battery Safety: never charge unattended, manufacturer's charger, non-flammable surface, LiPo or fireproof bag, damaged and swollen packs. Matches the rung 25 gate.
   - Science Olympiad Circuit Lab (Division B) and Adafruit's soldering guide resolve and are what the ladder says.
   - **Unverified in review:** ABET criteria, O*NET 17-3023.00 and 17-2072.00, OSHA Outreach, NFPA 70E, ESFI, PhET, Snap Circuits, Khan Academy, SparkFun, Tinkercad, Arduino, Raspberry Pi projects, All About Circuits, KiCad, MIT OCW 6.002 and 8.02, The Art of Electronics, the Electricity and Robotics merit badge pages, Circuit Lab Division C. Most are reused from live ladders where earlier runs checked them; the drafter reports opening ABET, O*NET, OCW 6.002 and The Art of Electronics. A curl-enabled link check should confirm them.
4. **Originality.** Can-dos are written fresh. Merit badge topics are spread over several rungs in our own words; no badge title is used as a rung title. ETA, IPC, ABET and SkillsUSA appear only as cited credentials and calibration points.
5. **Voice.** No "kid" or "kids", no Patrol Family words (the only hits are "emissions"), no hype, no dates in rung text. Mentor checks use "them" and "the learner" in third person.

## Calibration
- **0, 50 and 100.** 0 is battery versus wall power and coin-battery safety, a true start. 50 is a strong electronics technology student or state SkillsUSA competitor with ETA modules, which fits the Explore-to-Commit line and matches how Robotics places FRC and SkillsUSA at 50. 100 is a strong master's graduate who sets architecture, completes master's-depth work and leads a team, matching Robotics and Software Development at 100.
- **0 to 30.** Well stepped: kit (5), breadboard and series/parallel (10), Ohm's law, meter and schematics (15), soldering gate (20), microcontroller and lithium gate (25), own designed and soldered project (30). Electronics runs a little ahead of Electrical Trade at the same numbers (soldering at 20 here, 30 there), which is right for the field whose core this is, and the dossier explains it.
- **30 to 40.** Agree with the drafter's flag. Rung 40 asked, in one step, for first use of an oscilloscope and function generator, op-amp theory, a two-layer board design and bring-up, methodical fault-finding in an unfamiliar circuit and the SET. Review added **rung 35** (bench supply with current limit and an oscilloscope on low-voltage circuits, RC timing, finding a planted fault in the learner's own circuit by measurement, asking for and giving help well). Rung 40's scope can-do now builds on it (two channels, trigger and probe settings, comparing a stage's input and output), and its fault-finding can-do already stepped up to an unfamiliar circuit.
- **Skill targets.** Basic Circuits at 10 to 15, Soldering at 20 and Robot Building and RC Aircraft Building at 25 to 30 all land on rungs whose content and gates fit. Soldering's top rung must include desoldering without lifting pads to fully meet 20.
- **Upper rungs.** SET at 40, EM1 to EM4 and SkillsUSA at 50, CETa and IPC CIS at 60, ABET bachelor's and FE at 70, IPC CIT at 80 are consistent with ETA's and IPC's own descriptions and with Robotics (bachelor's at 70, above-graduate work at 80).

## Findings, ranked
1. **30 to 40 was too big a step (fixed).** Added rung 35 and adjusted 40 so the two rungs do not overlap.
2. **Garbled safety line at rung 50 (fixed).** "de-energized, capacitors discharged and checked by a qualified person, unless that person is present and in charge" could be read as allowing energized work without supervision. Now: the board is de-energized with capacitors discharged and checked by a qualified person, and powered up only while that person is present and in charge.
3. **FE discipline unconfirmed (fixed in dossier).** NCEES lists Electrical and Computer disciplines; recorded.
4. **SkillsUSA standard is the 2021 edition (not blocking).** Rung 50 claims only things stable across editions; a later run should cite the current standard if one is public.
5. **Feeds to ladders not yet live (not blocking).** `electrical-engineering`, `drone-operations`, `it-and-networking` and `aerospace-engineering` will resolve when drafted.

## Fixes made
- `rungs/035.md`: new finer rung, four can-dos (head, hands, hands, heart), with the bench-gear safety note.
- `rungs/030.md` next and `rungs/040.md` prerequisites now point through 35; `electronics-40-hands-1` and its mentor check raised to two-channel, triggered measurement of a stage.
- `rungs/050.md`: safety wording fixed in front matter and body.
- `ladder.yaml`: rung list and scope ("finer rungs 5, 15, 25 and 35").
- `CHANGELOG.md`: 68 can-dos and the added rung noted.
- `docs/dossiers/electronics.md`: rung 35 decision, FE disciplines, Circuit Lab and bench-gear safety lines updated.

## Safety Gate note
- **Rung 20, soldering heat, fumes and solder (Robotics 35 pattern):** agree with (a), approve as written. Adult present until a mentor signs off, ventilation, eye protection, a stand, lead-free preferred and hand washing are the right controls.
- **Rung 25, lithium packs (Robotics 35 pattern):** agree with (a), approve as written. The wording matches WPI's guidance (matching charger, never unattended, non-flammable surface, fire-safe bag, damaged packs out of use).
- **Rung 45, mains voltage (Electrical Trade 45 pattern):** agree it belongs with the Electrical Trade 45 gate and can be ruled with it. Only in a lab, program or workplace under a qualified person in charge, no live mains work taught, youth-labor rules checked by a parent and the employer or program.
- Rung 35's bench gear note (cases closed, low-voltage circuits only, current limit set first) is a safety entry, not a new gate.
