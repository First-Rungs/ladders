# Review: Optometry and Vision Care 1.0.0 (field ladder)

Reviewed by the Independent Review (a separate agent that did not write the draft). Pull request #534, branch `parallel-08/optometry-and-vision-care`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (216 pass, 0 fail), `node tools/check.mjs` (413 ladders, all pass), `node site/build.mjs` (413 ladders, 3119 rung pages) pass before and after fixes. Warnings only: no row yet in `catalog/breadth.csv` or `catalog/field-interests.csv`.
2. **Format.** Rungs 0 and 10 to 100, 4 or 5 can-dos each, head, hands and heart on every rung. IDs follow `optometry-and-vision-care-NN-facet-n`; mentor-check lists match the front matter. No ages, points, percentages, "kid", hype or Patrol Family words.
3. **Sources (5 opened).** ABO-NCLE certification page: confirmed, and it requires candidates to be at least 18 with a high school diploma or GED. IJCAHPO COA page: confirmed; three routes (accredited program, or high school plus supervised work for an eye physician). NBEO exams page: Parts I (basic science), II (clinical reasoning) and III (patient encounter) confirmed. AOA optometry careers page: exists; names opticians and paraoptometrics but describes them only briefly. O*NET certification summary 9147-B: confirmed as the American Board of Optometry Diplomate. Unverified: NEI, Prevent Blindness, PhET (two), Exploratorium cow's eye, NASA eclipse safety, OpenStax College Physics 2e chapter 26, ASCO, American Academy of Optometry, O*NET 29-1041.00, SciShow Kids.
4. **Originality.** Can-dos and summaries are First Rungs' own words; nothing is copied from NBEO, ABO-NCLE, IJCAHPO or O*NET.
5. **Automation.** Rung 70 judges retinal imaging and AI screening output against the learner's own exam; rung 100 sets a clinic's rules for those tools. Sound.

## Points checked hardest
- **Calibration against Dentistry and Medicine.** Both live ladders put the doctoral degree at 100 (day-one dentist; ready for residency) and a shorter licensed role near 70. This ladder puts the OD and state license at 80, residency at 90 and board-level, study-leading practice at 100. That follows the licensed-fields ruling (base license around 70 to 80, 100 = master-level practice) more literally than the two neighbours. Kept; the Coordinator may want the three health ladders read side by side. Like both neighbours, it teaches no procedure, drug or dose, now said on rung 80 too.
- **Physics (optics).** Lenses bending light at 20, a lens focus measured at 30 and the thin lens equation at 40 sit at school depth, below Physics 80 (optics at GRE depth). Fair.
- **Rungs 0 to 30.** Small steps: naming eye parts and sun safety, then two-eye depth tests, colour and lenses, then anatomy and how glasses correct sight.
- **Minors in an optical shop at rung 50.** Retail optical work under a licensed optician is lawful for older minors under federal youth labor rules, but the draft had two gaps. Its example showed a high-school learner passing ABO Basic, which needs an adult with a diploma; and its safety line did not say which tasks are off limits. Fixed: youth labor rules on hours and tasks, the state's opticianry law, no powered lens-lab machines, frame warmers or tint baths unless the law and training allow it, nothing put in or on anyone's eye, and a new safety entry on exam eligibility. The example now has the exam taken after high school.
- **Dissection at 40.** Follows the Biology 35 pattern and lists Biology 35 as a prerequisite. A virtual option is added, matching Biology 40.
- **who_masters.** Basis onet-careers, O*NET 31.0, career 29-1041.00, work-style codes match `catalog/work-styles.csv` (1.D.1.c, 1.D.3.a, 1.D.3.d, 1.D.3.b). Habits are written as tendencies with no gift words. Dependability is left out as generic, which is acceptable. Three how-it-grows lines named rungs that hold no matching can-do (eye protection at 20, records at 70, supervision at 80); fixed.

## Findings, ranked
1. **Rung 50 minors and exam eligibility (fixed).** See above.
2. **Licensed scope at rung 80 had no safety entry (fixed).** "Diagnose and manage" includes prescribing where states allow. A safety entry now says the state sets scope and the ladder teaches no procedure, drug or dose.
3. **Clinic AI tools at rung 70 (fixed).** Added: only tools the clinic permits, and no patient images or records in public AI tools (Medicine 80 pattern).
4. **who_masters rung references (fixed).**
5. **Focusing lens at rung 30 (fixed).** Safety was only in the body; a front-matter entry was added.
6. **Word choice (fixed).** "Earns" in the rung 50 and 80 titles (VOICE avoid list); "a learner" for another child in rung 20 and why_it_matters.
7. **Weak rung 0 video (fixed).** The Crash Course home page is for teens; swapped to SciShow Kids, which is used on many live ladders.
8. **Home-page links (open, minor).** Prevent Blindness, ASCO and NEI are cited as home pages on several rungs; deeper pages would help. Not blocking.

## Fixes made
- `ladders/optometry-and-vision-care/ladder.yaml`: who_masters how_it_grows lines; why_it_matters wording; ABO and COA crosswalk notes (eligibility).
- `rungs/000.md`: video link. `rungs/020.md`: mentor check wording. `rungs/030.md`: safety entry for hands-1.
- `rungs/040.md`: virtual dissection option. `rungs/050.md`: title, safety entries, example, Safety section.
- `rungs/070.md`: AI-tool safety entry and Safety section. `rungs/080.md`: title, head-1 and hands-1 wording, mentor check, safety entry and Safety section.
- `CHANGELOG.md`, `docs/dossiers/optometry-and-vision-care.md`: noted the review fixes and the sources opened.

## Safety Gate for Jordan
None. Rung 50 retail optical work under a licensed optician, within youth labor and opticianry law, carries everyday risk once powered lab machines, heat and anything touching the eye are excluded. Clinical work from rung 60 happens only inside accredited programs under faculty, like Medicine and Dentistry after their gates. Dissection follows Biology 35.

## Ready to merge
Yes, as a Draft, once the shared-file follow-ups are queued: a `catalog/breadth.csv` row, a `catalog/field-interests.csv` row, a rebuild of `catalog/field-traits.csv` so 29-1041.00 appears, and feeds back-links on Biology and Physics, plus a builds_on back-link on Medicine.
