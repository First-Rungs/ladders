# Review: Chiropractic and Osteopathy 1.0.0 (field ladder)

Reviewed by the Independent Review (a separate agent that did not write the draft). Pull request #542, branch `parallel-08/chiropractic-and-osteopathy`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (216 pass, 0 fail), `node tools/check.mjs` (419 ladders, all pass), `node site/build.mjs` (419 ladders, 3160 rung pages) pass before and after fixes. The questionnaire notice lists this ladder among fields with no `catalog/field-interests.csv` row (shared file, follow-up).
2. **Format.** Rungs 0 and 10 to 100, one file each. Every rung has 4 can-dos with head, hands and heart; IDs follow `chiropractic-and-osteopathy-<rung>-<facet>-<n>` in file order; each mentor-check line matches its can-do. Every can-do starts with "Can". No ages, points, percentages, "kid", hype, exclamation marks or Patrol Family words; summaries use "the learner".
3. **Sources.** Opened: NCCIH spinal manipulation page (modest benefit for low back pain, common mild side effects, rare serious events: supports rungs 40 and 70), NBCE exam links (Parts I to IV; redirects to the exams page), CCE student information (an accreditation page, not a curriculum page: used_for and the rung 70 link title corrected), GOsC training page (only graduates with a recognised qualification may register). NICE NG59 recommendations: fetch refused by the site, unverified here; the draft's reading (manual therapy only as part of a package that includes exercise) matches the published guideline. All other URLs unverified.
4. **Originality.** Can-dos, summaries and the dossier are First Rungs' own wording; nothing copied from NICE, NCCIH, NBCE, CCE, GOsC or O*NET.
5. **Automation.** Rung 70 judges an AI reading of an X-ray or exercise plan against the learner's own findings; rung 100 sets a clinic's AI policy. Sound.

## Points checked hardest
- **Evidence honesty without disparagement.** Rung 40 asks the learner to say both where manual therapy fits (NICE, with exercise) and what it does not support (claims to cure non-musculoskeletal illness). Rung 70 explains "the small risks" before consent; rung 80 asks for claims the evidence supports and puts the patient before selling visits. This matches NCCIH and is framed as good practice, not as an attack on the professions. Rung 100 judges new treatments by evidence.
- **No manipulation or manual technique taught; minors never manipulate.** Scope says so. Rung 20 states plainly that learners never crack, push, twist or manipulate anyone's back or neck, including their own, and the Safety section repeats it at 30. Palpation and examination appear first at 60, inside an accredited program, on consenting classmates under faculty. Rung 50 clinic work is front office and set-up only, no care, advice or machines.
- **Calibration.** Medicine and Dentistry (live) put the day-one graduate at 100 on the older scale; this ladder follows the licensed-field ruling (base license around 70 to 80, 100 = master-level practice) with NBCE and a state license or GOsC registration at 80, advanced practice at 90 and research, service design and profession leadership at 100. Rungs 0 to 30 are small steps and match Medicine 30 (first aid card, interview a professional, privacy) and First Aid's certified rung. Accepted.
- **Who masters.** Basis onet-careers 31.0, career 29-1011.00; habits in O*NET's order (Empathy, Cooperation, Cautiousness, Integrity, Attention to Detail; Dependability left out as generic, which the method allows). Names match `catalog/work-styles.csv`; tendencies, no gift words. Three habits named rungs whose can-dos did not practise them (fixed, below).

## Findings, ranked
1. **Who masters rung references did not match can-dos (fixed).** Empathy cited rung 0 speaking up for oneself (not noticing others); Cooperation cited rung 70 for shared care (that is rung 90); Attention to detail cited rung 20 for identifying bones exactly (rung 20 explains the spine; the exact labelling is rung 40).
2. **`feeds: [medicine]` (fixed).** Chiropractic and UK osteopathy do not lead into medical school; left empty, as Medicine and Dentistry are.
3. **Scope said massage is its own ladder (fixed).** No massage ladder exists; the coverage list places massage and bodywork in Complementary and Integrative Health.
4. **CCE page described as covering program content (fixed).** It is an accreditation page with a program directory.
5. **NICE NG59 unverified (open, minor).** Recheck when the link check runs.

## Fixes made
- `ladders/chiropractic-and-osteopathy/ladder.yaml`: three `how_it_grows` lines rewritten to name matching rungs; `feeds` emptied; scope sentence on massage; CCE `used_for`.
- `ladders/chiropractic-and-osteopathy/rungs/070.md`: CCE ways-to-learn title.
- `ladders/chiropractic-and-osteopathy/CHANGELOG.md`: one line recording the review fixes.

## Safety Gate for Jordan
None. The ladder follows the Medicine and Dentistry pattern: no clinical procedure, manipulation, drug or dose is taught, and all hands-on care of people sits inside an accredited program or licensed practice.

## Ready to merge
Yes, as a Draft. Shared-file follow-ups: a `catalog/field-interests.csv` row and a `catalog/breadth.csv` row; add 29-1011.00 (Chiropractors) to `catalog/careers.csv` if missing; rebuild `catalog/field-traits.csv` and `catalog/career-traits.csv` so 29-1011.00 appears; an ICON-MAP row if icons are mapped (shares the Medicine icon).
