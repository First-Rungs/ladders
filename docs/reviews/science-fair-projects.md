# Review: Science Fair Projects 1.0.0 (skill ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Branch `parallel-03/science-fair-projects`, uncommitted worktree changes.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `node site/build.mjs` (506 ladders, 4014 rung pages), then `npm test` (241 pass, 0 fail), `npm run check` (all checks pass) and `npm run calibration` (report only; nothing for this ladder), before and after fixes.
2. **Format.** Four named rungs (A First Project, A Controlled Experiment, Research Plan and Review, Presented and Defended), 22 can-dos, 5 or 6 per rung, head, hands and heart on every rung. IDs use the order number (`science-fair-projects-3-hands-3`). Every can-do starts with "Can", is yes/no observable and has a one-line mentor check. No ages, points or percentages; "the learner" throughout; "Kids" appears only in the name Crash Course Kids. No Patrol Family idiom, no hype, no company or app.
3. **Counts toward.** `counts_toward: []` is right. No Biology, Chemistry or Physics rung is met whole: Chemistry 30 also asks for branches of chemistry, agencies and an energy-change measurement; Biology 30 for food webs and animal welfare; Physics 30 for motion graphs, waves, radiation and a model rocket. The partial-overlap note is accurate for Chemistry 30 hands-2 (planned, written-first fair test with a graph: rungs 3 and 4) and Biology 30 head-2 (rung 2 head-1) and hands-1 (rung 2 hands-1, when on living things). Physics 30 heart-1 names claims about energy, rockets or radiation, so it is met only when the project is on a physics question (fixed). Same pattern as Scientific Investigation and Speedcubing.
4. **Differentiation from Scientific Investigation.** Clear at rungs 3 and 4 (adult roles, IRB and SRC review, forms, risk assessment, abstract under the AI rule, continuation and ownership, statistics, judging interview, mentoring) and in the fair-specific can-dos of rungs 1 and 2 (board, categories and rules, judge's questions, control groups). The scope says Scientific Investigation holds general practice and the ladder builds on it. Two can-dos still restate that ladder's practice (follow-up 1).
5. **Rules accuracy (Society for Science).** Checked against the 2027 International Rules Companion Guide. Correct: adult sponsor (teacher, parent, professor or scientist), qualified scientist, Scientific Review Committee, Institutional Review Board, research plan before experimentation, logbook with generative AI prompts recorded, abstract in the student's own words and no generative AI for the plan, abstract, poster or citations, continuation projects. Two errors fixed: (a) the guide's term is **direct supervisor**, not designated supervisor; (b) the gate said hazardous chemicals, activities or devices need SRC or IRB approval first. They need a risk assessment (Form 3) signed by the direct supervisor or qualified scientist; IRB approval is required first for human participants (no local SRC prior review), and SRC approval (or IACUC and the institutional committees at a research institution) first for vertebrate animals and most potentially hazardous biological agents. Rules Wizard URL confirmed on the rules page. Nothing copied: roles and categories are paraphrased, no form contents or rule text reproduced.
6. **Originality.** No merit badge text or title used. Can-dos are First Rungs' own wording; Science Buddies' abstract parts (purpose, procedure, results, conclusions; 250-word limit) are summarised, not copied.
7. **Automation check.** Sound: AI output checked against raw data (4 head-1), abstract in own words with AI use recorded (4 hands-2), ownership stated in the interview (4 hands-3).
8. **Safety.** Tiers are right: notes on 1 hands-1 and 2 hands-1 (parent approves plan and household materials; nothing tasted, no cleaners or medicines, adult does heating or cutting), note on 4 heart-1 (mentoring in a supervised setting; online contact through family channels), gate on 3 hands-3 and 4 hands-1 (the can-dos that carry out a reviewable project). No Head or Heart can-do is gated. No page gives a procedure for anything hazardous; the yeast example runs in a school lab after the class lab sign-off, and lab work stays behind the Chemistry 25 / Biology 35 gates, never at home while a minor.
9. **Safety Gate option.** This review agrees with **A** (gate 3 hands-3 and 4 hands-1). Reviewable projects are where a minor first handles hazardous materials, animals or human participants, which are gate-tier hazards under ops/PACKET.md; B leaves that ungated, and C removes the fair's central skill. A follows the Chemistry 25, Biology 35 and Psychology 25 patterns.
10. **Icon.** `icons/science-fair-projects.svg`: tri-fold display board with a three-bar chart in Rung Green, ink 2.25, round caps and joins, no fills or text, title present. Reads at 24 px on a rendered contact sheet; not confusable with Statistics, Data Science, Scientific Investigation, Accounting or Logo and Poster Design. Vertical padding is generous (board spans y 12 to 38); acceptable. `brand/ICON-MAP.csv` has no row for it (outside this review's files; follow-up 3).

## Points checked hardest
- Gate text against the Companion Guide: which project types need prior IRB or SRC review and which need a signed risk assessment.
- Each overlap can-do at Chemistry, Biology and Physics 30 read against the top rung.
- Rendered pages: the gate text showed "fair''s" (a single-quote escape inside a double-quoted YAML string); fixed and confirmed in the rebuilt HTML and feed.

## Findings ranked
1. Gate misstated the rules: hazardous chemicals, activities or devices do not need SRC or IRB prior approval, they need a signed risk assessment (fixed).
2. "Designated supervisor" is not the current term; the guide says direct supervisor (fixed).
3. Doubled apostrophe "fair''s" rendered on both gated can-dos and in the feed (fixed).
4. Physics 30 heart-1 overlap holds only for a physics project (fixed in scope, rung 4 and dossier).
5. Rung 1 hands-1 and rung 2 hands-2 restate Scientific Investigation practice (follow-up).

## Fixes made
- `ladders/science-fair-projects/rungs/research-plan-and-review.md` and `presented-and-defended.md`: gate `why` rewritten by project type (IRB for people; SRC or the institution's committee for vertebrate animals and biological agents; signed risk assessment for hazardous chemicals, activities or devices), under the qualified scientist or direct supervisor; `''` escape removed; Safety sections to match; 3 head-1 says direct supervisor; rung 4 Shared ground qualifies the Physics overlap.
- `ladders/science-fair-projects/ladder.yaml`: scope qualifies the Physics overlap; Companion Guide `used_for` says which types need prior approval and which a risk assessment.
- `docs/dossiers/science-fair-projects.md`: same corrections (direct supervisor, risk assessment, Physics overlap, option A wording).

## Follow-ups (judgment calls, left to the drafter or an expert reviewer)
1. `science-fair-projects-1-hands-1` (fair test with a data table set up first) and `-2-hands-2` (graph with title, axes, units) restate Scientific Investigation's fair-tests and making-sense-of-data can-dos; consider reframing toward the fair (for example, the board's data and the spread shown to judges).
2. Cited-unopened in the draft: Broadcom MASTERS page, Science Buddies display-board PDF, Steps of the Scientific Method and Variables pages, 4-H STEM, NSTA safety, ISEF categories, Khan Academy. Unverified here; the link checker should confirm.
3. Add `science-fair-projects,science-fair-projects` to `brand/ICON-MAP.csv` when merging.
4. Expert review by a science fair director or SRC member before promotion beyond Draft.

## Web use
Six WebFetch calls: Society for Science International Rules page (Rules Wizard link), International Rules Companion Guide 2027 (two parts: roles, prior review, AI, continuation; vertebrate and IACUC rules), Science Buddies judging tips, From a Judge's Perspective, and How to Write a Science Fair Project Abstract. All loaded and say what the ladder claims after the fixes.

## Ready to merge
Yes, as a Draft. The Safety Gate (option A) waits on Jordan; gates are ratified with the ladder and do not block merging a draft.
