# Review: Project Management 1.0.0 (field ladder)

Reviewed by the Independent Review (a separate agent that did not write the draft). Pull request #428, branch `parallel-08/project-management`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (138 pass, 0 fail), `node tools/check.mjs` (347 ladders, all pass), `node site/build.mjs` (347 ladders, 2652 rung pages) pass before and after fixes.
2. **Format.** Rungs 0, 5, 10, 15, 20, 25, 30 and 40 to 100; four can-dos per rung with head, hands and heart; IDs follow `project-management-<NN>-<facet>-<n>`; every can-do starts with "Can" and has a matching mentor-check line in the body. No ages, points, percentages, "kid", hype, exclamation marks or Patrol Family words. No dates outside the changelog version line.
3. **Sources opened.** PMI CAPM (secondary school, 23 hours of education, no experience; fundamentals, business analysis, agile and plan-based): confirmed. PMI PMP (36 months leading projects with a four-year degree or 60 without, plus 35 hours; people, process, business environment): confirmed. PMI PgMP: page exists, but the served copy showed only renewal rules, so eligibility and domains are unverified. O*NET 13-1082.00 (stakeholder requirements, resources, schedules, deliverables; Job Zone Four): confirmed. NCPMI visual supports page (routine cards, visual schedules, first/then boards for families; federally funded, University of South Florida): confirmed.
4. **Unverified.** PMIEF library, Personal Management merit badge, UF/IFAS 4H299, HealthyChildren article, MIT OCW 1.040 (opened by the drafter, not here); Scrum Guide, Google certificate, GanttProject, Trello, Simon & Schuster, Google Sheets, O*NET 15-1299.09, NCPMI Backpack Connection morning PDF (seen in search results only).
5. **Originality.** Can-dos and summaries are First Rungs' own wording. The merit badge is cited as a source and crosswalk entry, never used as ours.
6. **Automation check.** Rung 100 hands-2 governs AI planning and reporting tools; lower rungs centre on agreeing goals, judging estimates and honest reporting. Sound.

## Points checked hardest
- **Rung 10 and the future Time Management top.** Rung 10 asks for ordering tasks by due date and importance, a followed weekly planner, a school project in dated steps and early warning when behind. All are within reach of a finished personal time-management skill and nothing needs a group or money. Honest and reachable.
- **Rung 20 and the future Planning an Event top.** A one-page plan with goal, tasks, timeline, budget and roles, a risk list with likelihood and harm, the scope-time-money trade-off, updates and a review are all what a finished event-planning skill should show. Rung 15 (owners and dates for a small group) is covered by any event run with helpers. Reachable, provided the Planning an Event top rung includes a written budget and a risk list; the skill's author should check that.
- **Professional rungs.** CAPM at 40 fits a coordinator; the rung 40 concept list now matches the exam's topics (requirements and agile versus plan-based, in place of procurement and quality). PMP at 60 fits leading medium projects with tailoring and earned value. PgMP at 80 matches programme and portfolio alignment in capability; its experience requirement is long, so the mapping is readiness, not eligibility, as the note says.
- **Rungs 90 and 100.** The draft set 90 at advising national infrastructure and writing standards, and 100 at research recognised by peers and adopted by government agencies: a late-career expert, not a highly capable 24-year-old with master's depth. Recalibrated (see fixes).
- **Rungs 0 to 30.** Small, even steps: picture list, list and timer, own week, small group, event with budget and risks, stakeholders and dependencies, months-long project with change control.

## Findings, ranked
1. **Rungs 90 and 100 above master level (fixed).**
2. **Missing `safety` entries for money and food at 20 and club budgets at 30 (fixed).** The bodies already had Safety sections; the front matter was empty.
3. **Rung 0 "tool" pointed at the PMIEF library for a home-made checklist, and the article was a teen time-management piece (fixed).** Now NCPMI picture routine cards and a family morning-routine guide.
4. **Rung 40 concept list did not match CAPM (fixed).**
5. **Rung 25 online course and tools had no online note (fixed).** Approved online pattern added; no new Safety Gate.
6. **Minor link titles (fixed).** Rung 10 tool title matched to its Trello link; rung 25 "first course" removed (the link is the whole certificate).
7. **`feeds` lists `construction-management`, not yet a ladder (open, not blocking).** The checks accept it; it resolves when that ladder lands.

## Fixes made
- `rungs/000.md`: tool and article ways to learn replaced.
- `rungs/010.md`, `rungs/025.md`: link titles; online-pattern line in the rung 25 Safety section.
- `rungs/020.md`, `rungs/030.md`: `safety` entries for hands-1 and matching Safety text.
- `rungs/040.md`: head-1 reworded to the CAPM topics.
- `rungs/090.md`: title, hands-1, hands-2, mentor checks, summary, example and evidence recalibrated (IDs unchanged).
- `rungs/100.md`: hands-1, mentor check, summary, example and evidence recalibrated (IDs unchanged).
- `ladder.yaml`: NCPMI and PgMP sources added; CAPM note names its topics. `CHANGELOG.md` and `docs/dossiers/project-management.md` updated.

## Safety Gate for Jordan
None. Events with money and food at 20 and club budgets at 30 are adult-approved and supervised; online boards and courses follow the approved online pattern; tool and travel work defers to its own ladder's gates.

## Ready to merge
Yes, as a Draft. Follow-ups: the Time Management and Planning an Event skill ladders should set `counts_toward` project-management 10 and 20, and this ladder's `related_ladders` or scope may then link them; Planning an Event's top rung should include a written budget and risk list.
