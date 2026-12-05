# Review: Giving a Speech 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #132, branch `parallel-10/speech-giving`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (111 pass, 0 fail), `npm run check` (70 ladders, all pass) and `node site/build.mjs` (70 ladders, 676 rung pages) pass before and after the fixes. `api/_ladders.js` is unchanged.
2. **Format.** Four named rungs: First Words to a Group, A Prepared Talk, Persuade and Answer Questions, Off the Cuff and on the Occasion. 4 to 6 can-dos per rung, head, hands and heart on every rung, IDs by rung order (`speech-giving-2-hands-4`). Every can-do starts with "Can", is observable and has a mentor check. No ages, percentages, points, "kid(s)", Patrol Family idiom or hype words. Every rung has 3 or more kinds of ways to learn and the four required headings. `icon: public-speaking` is right: this is the field's natural first step.
3. **Rung logic.** Short talk to a known group, then a prepared informative talk with notes and a visual aid, then a persuasive speech with questions in front of strangers, then impromptu and occasion speeches plus evaluation. Each is a real step up.
4. **Sources.** Opened: Toastmasters Youth Leadership Program (live; a workshop run by local clubs for teenagers, covering prepared and impromptu speaking, voice and gesture, and evaluation: confirmed), and the Scouting America Public Speaking merit badge page (see finding 2). All other links are already used by live ladders (Public Speaking and others) and were not reopened here: WSU Extension 4-H Presentations, TED-Ed Student Talks, the three TED talks, Coursera Introduction to Public Speaking, American Rhetoric, NSDA events guide, OBS Studio and the California anchor standards are unverified in this review.
5. **Originality.** Can-dos and bodies are First Rungs' own wording. The merit badge title is used only as the cited title of an outside program, never as a rung name.
6. **Automation check.** Sound. Rung 4 head-2 asks the learner to judge and adapt a speech drafted by someone else or by an AI tool; delivery, questions, impromptu speaking and occasions stay live, human work.
7. **Safety.** No real physical risk. No Safety Gate needed.

## Points checked hardest
- **counts_toward `public-speaking` 30.** Public Speaking 30 asks for a planned talk (opening, ordered points, close), a demonstration of how to do something, a visual aid used well, a self-introduction to strangers, and honest answers to questions. The draft met all of these except the demonstration, which no can-do required, although the dossier said rungs 2 and 3 met every item. Fixed by adding `speech-giving-2-hands-4` (a step-by-step demonstration with the result shown). With it, the top rung fully meets Public Speaking 30. Rung 4 reaches into Public Speaking 40 (impromptu speaking, a routine for nerves) but not its researched ten-minute talk or rules of order, so claiming 30 and pointing `next` to 40 is right.
- **Leadership not claimed.** The batch line names Leadership as a target. The dossier's reason for not claiming a rung (a speech does not show taking and finishing a job for a group) is sound; Leadership stays under `feeds`.

## Findings, ranked
1. **Public Speaking 30 not fully met (fixed).** Demonstration can-do added to rung 2, with summary, evidence and example updated.
2. **Merit badge misdescribed (fixed).** The dossier and `ladder.yaml` said the badge includes a persuasive talk. The page lists a self-introduction, a short prepared talk with visual aids, an impromptu talk, a longer researched speech and rules of order; it has no persuasive speech. Wording corrected, and the link moved from the persuasive rung (3) to the impromptu rung (4).
3. **Weak resource on rung 4 (fixed).** "10 ways to have a better conversation" is about conversation, not speeches; replaced by the merit badge link (impromptu talk). Rung 4 still has three kinds (website, program, tool).
4. **Bundled can-do (minor, not changed).** Rung 1 heart-1 joins speaking while nervous with listening kindly; both are observable. An expert may split them in a minor version.
5. **Spelling (minor).** "favourite", "organised", "tyre". No house rule yet; leave for Brand.

## Fixes made
- `ladders/speech-giving/rungs/prepared-talk.md`: added `speech-giving-2-hands-4` (demonstration); summary, What it looks like and Evidence updated.
- `ladders/speech-giving/rungs/persuade-and-answer.md`: merit badge link removed (it has no persuasive speech).
- `ladders/speech-giving/rungs/off-the-cuff-and-occasions.md`: conversation talk replaced by the merit badge link.
- `ladders/speech-giving/ladder.yaml`: merit badge and Toastmasters source notes corrected.
- `docs/dossiers/speech-giving.md`: merit badge contents, Toastmasters description, the demonstration and review web use recorded.
- `ladders/speech-giving/CHANGELOG.md`: notes the demonstration can-do.

## Follow-ups
- `ladders/public-speaking/ladder.yaml` could add a back-link to `speech-giving` in `related_ladders` (Coordinator's back-link pass).

## Ready to merge
Yes, as a Draft. No Safety Gate and no ruling needed.
