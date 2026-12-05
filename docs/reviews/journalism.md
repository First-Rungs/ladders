# Review: Journalism 1.0.0 (new field ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #200, branch `parallel-10/journalism`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 failures), `npm run check` (128 ladders, all pass) and `node site/build.mjs` (128 ladders, 1088 rung pages) pass after the fixes. `api/_ladders.js` is unchanged. The fixes touch only `ladders/journalism/`, `docs/dossiers/journalism.md` and this review; the ladder uses the existing `icons/journalism.svg`.
2. **Format.** Fourteen rungs (0 to 100 by tens, plus 5, 15 and 25), 57 can-dos (3/3/4/4/4/4/5/5/4/4/5/4/4/4). Every rung has head, hands and heart; every can-do starts with "Can", is yes/no observable and has a mentor check. IDs follow `journalism-<NN>-<facet>-<n>`. Version 1.0.0, status draft, credits name First Rungs. Required headings present; every rung has three or more kinds of ways to learn. No ages, percentages, points, "kid"/"kids", Patrol Family words or hype.
3. **Sources.** curl is refused by the proxy, so six pages were opened with the web fetch tool:
   - ACEJMC values and competencies (University of Kansas page): law, ethics, inclusive communication, writing, critical research, numbers and statistics, self-evaluation and technology. Matches rung 80.
   - Columbia Journalism School M.S.: reporting, investigative techniques and the Master's Project. Editing is not named; the source note is corrected.
   - Quill and Scroll contest: named the "Writing, Visual, Multimedia Contest", entered by an adviser, first to third places; no "national winner" wording and no judges named. Fixed.
   - Chronicling America and Google News Initiative training (verification and data courses) load.
   - SPJ Code of Ethics (`spj.org/ethicscode.asp`): the fetch returned a client error. Unverified; the claim about its four principles is standard and modest, but the link must be confirmed (Follow-ups).
   - **Unverified this review:** Journalism Education Association, NSPA awards, Student Press Law Center (libel page and knowledge base), Investigative Reporters and Editors, PBS NewsHour Student Reporting Labs. The rest are reused from live ladders and were checked at their reviews.
4. **Originality.** Can-dos and bodies are written fresh. The SPJ principles are named, as any ethics teacher would, not quoted at length; no merit badge requirement text is reused, and the badge appears only as a Scouting America credential.
5. **Calibration.** The bottom climbs in even, real steps (tell what happened, ask and report back, a short report, an exact quote, a lead and a second source, features and fairness, deadline work for student media). Rung 30 matches the Journalism merit badge and the way most badges sit on their field ladders; Writing places the same badge at 50 because it measures general writing there, which the draft explains. 40 to 60 (beat, editor and investigator, newsroom leader with contest-level work) is high school student media at its strongest; 70 college or community newsroom; 80 an accredited bachelor's graduate, matching Broadcasting and Podcasting and Photography; 90 a master's graduate. Rung 100 overreached (finding 2, fixed).
6. **Automation check.** Sound. Verification of viral material sits at 30, AI use within a newsroom policy with every output checked at 70, and the effect of AI on the field at 100. Going to the scene, building sources, judging fairness and standing behind a story stay human.
7. **Safety.** See the Safety Gate note. The notes are concrete and sit on the right can-dos after the fixes.

## Findings, ranked
1. **Rung 20 publishing rule read as prior review for every minor at every rung (fixed).** "While a minor, the learner publishes only through ... an adult editor who approves each story first" would apply through rung 60, where the learner leads a student newsroom and must stand behind a story under pressure. That is option (b) in all but name, and it cuts against student press practice, which the ladder itself teaches at rung 40. Now scoped to rungs 20 and 25; from rung 30 the learner publishes through student media with an adult adviser under that publication's own policy.
2. **Rung 100 above master level (fixed).** "Work over years ... recognised through major awards" and "lead a newsroom" describe the beyond-100 note in the scope. Now a sustained body of work, such as a series or investigation, recognised or cited by peers, and leading a desk or an investigative team, in line with Broadcasting and Podcasting 100.
3. **No rule for meeting sources outside the family (fixed).** Rungs 25, 30 and 40 send the learner to interview people outside the family, but no note covered it. Added at 25 (`journalism-25-hands-1`) on the Broadcasting and Podcasting rung 25 pattern: arranged through a parent, teacher or adviser, a public place or that adult present, contact through the adult, never someone known only online; carried through 30 and 40.
4. **Rung 20 gate missed the learner's own details (fixed).** The Web Development rung 20 pattern protects the learner as well as others. Added: no home address, phone or personal account of the learner in stories or bylines; reader comments and messages go to the adult editor.
5. **Breaking news at 70 had no note (fixed).** Rung 70 hands-1 asks for breaking news; a short note now covers scenes (newsroom guidance, an editor knows where the learner is, behind the lines) and sends a learner who is still a minor to the rung 30 rule. Rung 30 now also names crashes and "well away from danger", as Broadcasting and Podcasting 50 does.
6. **Quill and Scroll credential name (fixed).** "Writing, Visual, Multimedia Contest, placing (first to third place)"; the unverified "judged by journalists and educators" note is replaced with what the page says.
7. **High school program at rungs 0 and 5 (fixed).** PBS NewsHour Student Reporting Labs is a secondary school program; at 0 and 5 it is replaced with StoryCorps resources already live on Broadcasting and Podcasting.
8. **Contest result as a can-do (not changed).** Rung 60 hands-2 depends on a contest result, not only on the learner. It is observable and sits with the credentials; an expert may turn it into "work at the standard of" in a minor version.
9. **SPJ link (open).** See Follow-ups.

## Fixes made
- `rungs/000.md`, `rungs/005.md`: StoryCorps video and question guide replace PBS NewsHour Student Reporting Labs.
- `rungs/020.md`: safety note scoped to 20 and 25; learner's own details and reader messages added; publishing from rung 30 explained.
- `rungs/025.md`: meeting-sources safety note on hands-1; body Safety section updated.
- `rungs/030.md`: safety carries the meeting-sources rule, publishes under the adviser and the publication's own policy, adds crashes and "well away from danger".
- `rungs/040.md`: Safety body says the 25 and 30 rules continue.
- `rungs/070.md`: safety note and Safety section for breaking-news scenes.
- `rungs/100.md`: hands-1 and hands-2 brought within master level.
- `rungs/050.md`, `rungs/060.md`, `ladder.yaml`: Quill and Scroll contest name and note; Columbia source note.
- `CHANGELOG.md`, `docs/dossiers/journalism.md`: review line and "Confirmed in Independent Review".

## Safety Gate note
Notes sit at 20 (`-20-heart-1`), 25 (`-25-hands-1`, `-25-hands-2`), 30 (`-30-hands-1`), 40 (`-40-hands-2`), 50 (`-50-hands-1`) and 70 (`-70-hands-1`). Each sits on the can-do that carries the risk and says who does what. After the fixes, 20 and 25 match the Web Development rung 20 pattern (an adult approves before anything goes public, no personal details, messages routed to an adult), 25 and 30 match the Broadcasting and Podcasting 25 and 50 notes, and 40 names recording consent as Broadcasting and Podcasting does. **Agree with (a), approve as written (as fixed).** (b), an adult reviewing every story through rung 60, would make the student-press rights taught at 40 and the editorial independence asked at 60 impossible, and the adviser plus legal review at 50 already covers stories that could harm a reputation. (c), no breaking-news scenes at all while a minor, is a fine tighter choice for adopters, but student media cover school walkouts and local events, and the adult-present, behind-the-lines rule matches Broadcasting and Podcasting 50 and Photography 30.

## Follow-ups (shared files, not changed here)
- Confirm the SPJ Code of Ethics URL with a link check that allows curl; if `ethicscode.asp` is gone, replace it on rungs 30, 60, 70, 80, 90, 100 and in `ladder.yaml` with SPJ's current code page.
- Add `journalism` to `feeds` back-links where parent or sibling ladders should list it (Writing already does).
- `oral-history` (in the catalog) and `photojournalism` (not yet in the catalog) in `related_ladders.feeds` are not live ladders yet; the Coordinator should add a `photojournalism` catalog row or drop it from `feeds`.

## Ready to merge
Yes, as a Draft. The safety notes go to Jordan with the batch's Held for Jordan items; a pending gate does not block merging a draft.
