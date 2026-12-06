# Review: Precision Instruments, Watches and Clocks 1.0.0 (field ladder)

Reviewed by the Independent Review (a separate agent that did not write the draft). Pull request #579, branch `parallel-08/precision-instruments-and-horology`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (217 pass, 0 fail), `node tools/check.mjs` (444 ladders, all checks passed) and `node site/build.mjs` (444 ladders, 3441 rung pages) pass before and after the fixes. The build notes that this field has no `catalog/field-interests.csv` row yet.
2. **Format.** Eleven rungs (0 to 100 by tens), 3 to 4 can-dos each, head, hands and heart on every rung, every can-do starts with "Can" and has a mentor check, IDs follow the pattern and stay unchanged. No ages, points, percentages, dates in rung text, "kid(s)" (only the proper names SciShow Kids and PBS KIDS) or Patrol Family words.
3. **Sources opened (WebFetch).** BfS luminous watches (radium and promethium paint until about the 1960s, radon from damaged watches, hand in at a collection point): confirmed. ASQ CCT (five years of full-time paid work, two waived with a diploma or degree; open-book exam): confirmed, and it moved the rung. AWCI CW21 (three-day exam on automatic, quartz and chronograph watches): confirmed; the CC21 URL is linked from it but was not opened. BHI qualifications (Level 3, 4 and 5 diplomas through EAL): confirmed, and the crosswalk now names them. NAWCC education (School of Horology workshops, online videos; chapters are on a separate page): confirmed, link titles adjusted. **Unverified:** Poison Control battery page (already on two live ladders), Khan Academy time unit, PBS KIDS home page, NIST Time and Frequency Division, OpenStax oscillations chapter, ciechanow.ski Mechanical Watch, PhET Pendulum Lab, AWCI CC21, BHI getting-started, ISO/IEC 17025, O*NET 49-9064.00.
4. **Originality.** No AWCI, BHI, ASQ, BfS or O*NET text reused; credential names are labels only.

## Points checked hardest
- **Credential placement.** CCT sat at 60 beside "works as a bench technician", but ASQ asks for three to five years of full-time paid calibration work, so it sits with CW21 at 70, matching Machining (NIMS Level II at 70, journeyworker at 80) and the licensed-fields rule (base license 70 to 80). "BHI Diploma" was vague: the BHI awards three diplomas. Level 3 (basic servicing of clocks and quartz watches) is now at 60, Level 4 (skilled watchmaker or clockmaker) at 70 and Level 5 (restoration and conservation) at 80, where the conservation can-dos sit.
- **Can-dos that were not skills.** Rung 50 hands-2 ("can enrol") and rung 60 hands-2 ("can pass a certification") replaced by adjusting rate and beat error on a timing machine (50) and fitting a mainspring, crystal, crown or gasket and pressure-testing (60). Same IDs.
- **Safety.** Button batteries (0, 30) and the BfS-based radium rule (30) are sound. Rung 20 let an adult "let the spring run down", but a stopped clock's open mainspring still holds force; now an adult who knows how lets it down fully, the learner wears eye protection and leaves the spring in place. Rung 50 left out the hazards a bench trainee meets: radium dials, mercury in barometers and pendulums, and camera flash capacitors that keep a high-voltage charge (the scope includes cameras). Added, with the watchmaker's lathe first used beside the instructor and the federal youth labor rule worded as on Machining. Rung 30 adds case-knife care; rung 40 adds flammable cleaners; rungs 60 and 70 gained front-matter safety entries for bench work and the lathe.
- **Calibration.** Rungs 0 to 30 are small, home-sized steps (parts of the day, a sand timer, gears and a pendulum, a micrometer reading and a battery change), level with Machining 20 to 30. Rung 40 (servicing a clock movement with a mentor) and 50 (bench training) match Machining and Electronics 40 to 50. Rung 100 (original mechanisms or calibration methods defended before peers, tool policy, apprentices to certification) is master-craftsperson level.
- **Who masters.** Basis onet-careers, release 31.0, career 49-9064.00, the three styles O*NET OnLine lists (Cautiousness, Attention to Detail, Dependability), plain names from `catalog/work-styles.csv`, tendency wording, no gift words. One claim named no matching can-do ("plans each step of a service at rungs 50 and 60"); now points to rung 20 heart-1, 50 head-1 and 60 head-1. The catalog row also lists 49-9061.00 (camera repairers); the basis keeps 49-9064.00 as instructed.
- **Automation.** Rung 80 judges automated testers and says when they are wrong; rung 100 sets how a workshop uses automated testing, imaging and AI tools.

## Findings, ranked
1. **CCT at 60 was too low** (fixed: 70).
2. **Rung 50 omitted radium, mercury and flash-capacitor hazards** for bench trainees (fixed).
3. **Rung 20 relied on a run-down spring** being safe (fixed).
4. **Enrolment and certification as hands can-dos** at 50 and 60 (fixed).
5. **BHI diploma unnamed** (fixed: Levels 3, 4, 5 at 60, 70, 80).
6. **who_masters rung claim** without a matching can-do (fixed).
7. **Link titles** overclaimed (PBS KIDS "telling time", NIST "for students", NAWCC "chapters") (fixed).
8. **Unverified links** above, for the link check.

## Fixes made
- `ladders/precision-instruments-and-horology/ladder.yaml`: crosswalk (BHI Level 3, 4, 5; CCT to 70), BHI qualifications source, source notes, habit wording.
- `rungs/000.md`, `010.md`, `090.md`: link titles. `020.md`, `030.md`, `040.md`: safety wording. `050.md`: hands-2, summary, safety. `060.md`: hands-2, safety entry, credential, body. `070.md`: head-1, hands-2, credentials, lathe safety entry. `080.md`: BHI Level 5 credential. `100.md`: heart-1.
- `docs/dossiers/precision-instruments-and-horology.md`: trade path, safety and a review note.

## Safety Gate for Jordan
None. Every risky step is kept under a mentor, a training program or a workshop's rules, in the approved Robotics 35 shape (a mentor is present for the first mainspring let-downs and solvents at 40; the lathe first beside an instructor at 50). Radium, mercury, asbestos and flash units are avoided, not gated: learners never open them, and from 50 they are set aside for trained people.

## Ready to merge
Yes, as a draft. Status stays `draft` until a watchmaker, clockmaker or calibration technician reviews it. Follow-ups for shared files: `catalog/field-interests.csv`, `catalog/breadth.csv` and `catalog/field-traits.csv` rows (and `catalog/career-traits.csv` for 49-9064.00 and 49-9061.00); ICON-MAP row (shares the Machining icon); a feeds back-link on Machining; institutions rows for AWCI, BHI, NAWCC and ASQ.
