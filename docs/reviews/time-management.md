# Review: Time Management 1.0.0 (skill ladder)

Reviewed by the Independent Review (a separate agent that did not write the draft). Pull request #460, branch `parallel-08/time-management`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (167 pass, 0 fail), `node tools/check.mjs` (all checks passed), `node site/build.mjs` (built) pass before and after the fixes.
2. **Format.** 4 named rungs, 16 can-dos (4 each). Head, hands and heart on every rung. IDs use the rung order (`time-management-3-hands-2`) and match the mentor-check lists. Every can-do starts with "Can" and is yes/no observable. No ages, points, percentages, "kid/kids", hype or Patrol Family words. No dates outside the changelog version line.
3. **Rung logic.** Daily Routine (steps in order, picture schedule, timer, moving on) → Plan the Day (estimating, a daily list, getting ready, balance) → Plan the Week (priorities, a week's planner, dated project steps, speaking up early) → Own My Time (sleep and screens, plan against reality, multi-week plans, saying no). Each step adds one clear layer: a fixed routine, then one day, then a week, then several weeks with self-review. No step is too large.
4. **Sources and links.** Opened: NCPMI visual supports page (visual schedules, routine cards, first/then boards for families), NCPMI Backpack Connection morning PDF (family handout on visual schedules and planning the night before), AAP Family Media Plan page (personalised family media plan), PBS KIDS Daniel Tiger page (My Bedtime and Bathtime Helper games). Unverified this review: HealthyChildren.org time management article, Personal Management merit badge, Simon & Schuster book page, Trello, Google Calendar (all already in use on Project Management 10, which was reviewed and merged).
5. **Originality.** Plan the Week repeats Project Management 10's can-dos word for word. That is First Rungs' own text, used on purpose so the skill counts toward the field rung. Other text is original; the Personal Management merit badge is cited only, never used as if ours.
6. **Automation check.** Apps remind and schedule. The ladder centres on deciding priorities, estimating honestly, checking plan against reality and saying no. Nothing to change.

## Points checked hardest
- **counts_toward Project Management 10: correct.** Plan the Week carries all four can-dos of rung 10 (sorting by due date and importance, a week's planner around fixed commitments, a school project in dated steps, speaking up early when behind). Every can-do is met.
- **Own My Time does not reach Project Management 15: correct to stop at 10.** Rung 15 asks for a group project of three to five with owners and dates, a task board and fair shares for every member. Own My Time is entirely personal (sleep, screens, a week's record, multi-week revision, saying no). It goes further on personal time but does not touch group work, so it cannot honestly count toward 15. The changelog and dossier already say so.
- **Rung 1 resources for young learners.** The NCPMI picture-schedule page and Backpack Connection morning guide suit the youngest learners and their parents. The third link, the PMIEF project management library, did not: it is project material for older students. Replaced with PBS KIDS Daniel Tiger's bedtime and bath time games, played with a parent.
- **Safety.** Apps follow the approved online pattern (Esports and Game Development): sign-up rules, parent-set privacy and sharing controls, no personal details. Plan the Week stated this fully; Plan the Day and Own My Time now do too. Screens and sleep: Own My Time head-1 plans around sleep and screens, and the Safety section now names screen-free time before bed agreed with a parent. Wellbeing: a learner who feels overwhelmed or cannot sleep talks to a parent, teacher or doctor; Own My Time heart-1 (saying no when overloaded) supports this. No can-do needs a qualified adult; no Safety Gate.

## Findings, ranked
1. **Unsuitable rung 1 resource (fixed).** PMIEF library replaced on Daily Routine with PBS KIDS Daniel Tiger.
2. **Online pattern stated unevenly (fixed).** Plan the Day and Own My Time Safety sections now state the full approved pattern; Daily Routine notes its games need no account.
3. **Vague can-do (fixed).** Daily Routine hands-1 "with fewer reminders over time" was hard to answer yes or no; now "checking the next picture instead of being told each step".
4. **Screen time and sleep (fixed).** Own My Time Safety now names screen-free time before bed.
5. **Minor, not changed.** Plan the Day lists The 7 Habits of Highly Effective Teens "read with an adult"; it is pitched above that rung but the note makes it usable. An expert reviewer may swap it.

## Fixes made
- `ladders/time-management/rungs/daily-routine.md`: PMIEF link replaced with PBS KIDS Daniel Tiger; hands-1 reworded; Safety note on games.
- `ladders/time-management/rungs/plan-the-day.md`: Safety states the full approved online pattern.
- `ladders/time-management/rungs/own-my-time.md`: Safety states the approved online pattern and screen-free time before bed.
- `docs/dossiers/time-management.md`: sources opened updated.

## Safety Gate for Jordan
None. Apps follow the approved online pattern.

## Ready to merge
Yes, as a Draft. Follow-up: Project Management's `related_ladders` and rung 10 page could link back to Time Management (shared file, not changed here).
