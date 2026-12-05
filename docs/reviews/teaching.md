# Review: Teaching and Tutoring 1.0.0 (field ladder)

Reviewed by the Independent Review (a separate agent that did not write the draft). Pull request #254, branch `parallel-08/teaching`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `node tools/check.mjs` (185 ladders, all pass) and `node site/build.mjs` (185 ladders, 1500 rung pages) pass before and after the fixes.
2. **Format.** Fourteen rungs: 0, 5, 10, 15, 20, 25, 30, then every 10 to 100. Each rung has 3 to 5 can-dos with head, hands and heart present; every can-do starts with "Can" and is yes/no observable; IDs follow `teaching-<2-digit rung>-<facet>-<n>` in file order; every "How a mentor checks it" list matches its can-dos. No ages, points, percentages, "kid", hype, exclamation marks or retired idiom words. Only the changelog carries a date.
3. **Sources opened (5).** Deans for Impact, The Science of Learning (exists, summarises cognitive science for teaching; the page does not itself name retrieval or spacing, which Make It Stick covers). CRLA ITTPC requirements (three levels; Level 1 is basic tutoring skills, with ethics and equity topics). De Gruyter page for Make It Stick (Brown, Roediger and McDaniel, Harvard University Press). CCSSO Educator Standards (hosts the InTASC Model Core Teaching Standards; the four groupings were not visible on the page). NBPTS Five Core Propositions (all five listed). **Unverified:** Stanford STEP, Coursera Learning How to Learn, Edutopia videos, O*NET 25-3041.00 and 25-2021.00, 4-H programs (already live on 21 ladders).
4. **Originality.** Can-dos, summaries and examples are First Rungs' own wording. The Five Core Propositions are paraphrased in a source note and marked "cited, never copied"; no proposition is reused as a can-do. No merit badge text is used.
5. **Automation check.** Rung 25 asks the learner to judge an AI tutor's explanation before use; the rest centres on relationships, diagnosis, design, judgment and safeguarding, which AI does not do routinely.

## Points checked hardest
- **License placement: right.** The initial or preliminary state license sits at 70 (student teaching plus the state's exams), and 80 is the licensed teacher in their own classroom, inside the 70 to 80 band for licensed fields. Early Childhood and Childcare puts its bachelor's-plus-license classroom lead at 80; teaching at 80 matches it.
- **Rung 100: master level.** Master's-depth research use, curriculum design with evidence of effect, and a repeatable inquiry match Early Childhood and Childcare 100 ("Leads early learning at master's depth") and Leadership 100. National Board Certification is for experienced licensed teachers and is noted as following rung 100 in practice; that is fair.
- **Bottom steps: small enough.** 0 (show one task), 5 (check understanding), 10 (plan a short lesson), 15 (one activity with an adult in charge), 20 (tutor in a program), 25 (learning science), 30 (assist a teacher through a program). Each adds one thing.
- **Safety Gate 20 to 50: sound, now complete.** Rungs 20 and 30 match the Early Childhood and Childcare 30 and 40 pattern; rung 50 is the first rung on one's own, after background check and training. Rungs 25 and 40 said the gate applied in the body but had no `safety` entry; added.

## Findings, ranked
1. **Gate gaps at rungs 25 and 40 (fixed).** `safety` was empty although the gate spans 20 to 50 and both rungs work with other people's children.
2. **Evidence levels outside the standard set (fixed).** "employer-attested" and "credential" replaced with mentor-attested, credentialed, or both, on rungs 50, 60, 70, 80, 90 and 100.
3. **Related ladders circular (fixed).** The draft listed Early Childhood and Childcare under `feeds`, but that ladder already lists Teaching under its own `feeds`. Moved to `builds_on`; Leadership stays in both lists, matching Leadership's own `feeds`.
4. **Rung 30 example (fixed).** A "rocket-building station" read as a hazard the rung does not gate; now a paper-bridge station.
5. **Rung 70 credential link (minor, not changed).** The state license credential points to the Stanford STEP page, one example program, not to a licensing body. A neutral state-licensure page would be better in a patch.
6. **Scope names Tutoring and Teaching a Skill skill ladders** that are in the catalog but not yet written (open; not blocking).

## Fixes made
- `ladders/teaching/rungs/025.md`, `040.md`: `safety` entries for `teaching-25-hands-1` and `teaching-40-hands-1`; rung 40 Safety section made concrete.
- `ladders/teaching/rungs/050.md`, `060.md`, `070.md`, `080.md`, `090.md`, `100.md`: evidence levels.
- `ladders/teaching/rungs/030.md`: example activity.
- `ladders/teaching/ladder.yaml`: `related_ladders`.
- `docs/dossiers/teaching.md`: which sources the review opened.

## Safety Gate for Jordan
**Teaching and Tutoring (draft, field ladder, PR #254): working with other people's children in programs (rungs 20 to 50).** Rungs 0 to 10: family and friends, or a club with an adult in charge. Rung 15: the learner leads one activity while an adult runs the session. Rungs 20 to 40 (tutoring, learning-science practice, assisting a teacher, teaching a short course): only inside an organized program, after its youth protection training, in a shared space in sight of staff, never counted in ratios, never alone with a participant out of staff sight; online tutoring only on the program's own platform, never private messages or personal accounts; any worry about a child's safety goes to the staff member in charge the same day and is never investigated by the learner. Rung 50 (first rung teaching or tutoring on one's own): only after the background check and safeguarding training the program and the law require; contact with minors only through the program's channels. Rung 80: mandated reporting as a legal duty under state law. Options: (a) approve as written; (b) also require a parent or guardian to approve each placement while the learner is a minor at rungs 20 to 40; (c) keep 1:1 tutoring of minors to group settings (homework club tables, not separate rooms) until rung 50. Recommendation: (a); it follows the approved Early Childhood and Childcare rungs 30 to 50 gate and defers to the program and the law, which already regulate this work; "in sight of staff" already covers most of (c). (Independent Review agrees with (a).)

## Ready to merge
Yes, as a Draft. The Safety Gate waits on Jordan; as with other gates, it is ratified with the ladder and does not block merging a draft.
