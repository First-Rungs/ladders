# Review: Debate 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #143, branch `parallel-10/debate-basics`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 failures), `npm run check` (80 ladders, all pass) and `node site/build.mjs` (80 ladders, 759 rung pages) pass before and after the fixes. `api/_ladders.js` is unchanged.
2. **Format.** Four named rungs: Two Sides, A Classroom Debate, Research Both Sides, A Full Round. 4 to 6 can-dos per rung after the fixes, with head, hands and heart on every rung. IDs use the rung order (`debate-basics-2-head-2`). Every can-do starts with "Can", is yes/no observable and has a mentor check. No ages, percentages, points, "kid(s)", Patrol Family words or hype. Required headings present. `icon: debate-and-rhetoric` shares the field icon.
3. **Rung logic.** Reasons on both sides, then a timed classroom debate, then researched cases for both sides with source judgement and fallacies, then a full round in a recognised format with cross-examination, a flow and a judge's ballot. Each is a real step.
4. **Sources.** Opened: the NSDA Middle School Competition Events Guide (loads; lists extemporaneous, Lincoln-Douglas, policy, public forum and Congressional debate; it does not list parliamentary debate; the readable text did not show speaking orders or crossfire times) and NSDA "Start Here: Teaching Public Forum" (loads; Lesson 7 has pro and con pairs write cases on the same topic, Lesson 8 teaches flowing a round). Every other source and ways-to-learn link (NSDA home, High School Competition Events Guide, Yale Debate Association styles, California anchor standards, Wireless Philosophy, ReadWriteThink, Open to Debate, WUDC training videos, Zotero) is already live in other ladders; not reopened here, so unverified in this review.
5. **Originality.** Can-dos and bodies are First Rungs' own wording; nothing is copied from the NSDA guides or Common Core text. Some can-dos follow the live Debate and Rhetoric rungs closely, which is intended and not a source issue.
6. **Automation check.** Sound. Rung 4 head-2 asks the learner to find the weak link, unsupported claims and sources to check in a case drafted by someone else or by an AI tool; the live round, cross-examination and choosing what to answer stay human.
7. **Safety.** No physical risk; no Safety Gate needed. The live Debate and Rhetoric rungs already note ordinary care for recorded rounds.

## Points checked hardest
- **counts_toward `debate-and-rhetoric` 30.** That rung asks for naming reasoning slips, finding what both sides agree on and the point they really disagree about, a classroom debate with set turns, notes used to answer, and arguing the side one disagrees with. The draft covered all except the point of agreement and clash, although the dossier said it covered each. Fixed with a new can-do on rung 2. Rungs 3 and 4 also reach into rung 40 (sources checked, both sides researched, flowing), and rung 4 names 40 as next; counting toward 30 is the right, cautious choice.
- **counts_toward `public-speaking` 20.** That rung asks for clear speech at a pace listeners can follow, a short ordered report, discussion rules and listening without interrupting. Turns, restating and not interrupting were covered; clear, followable speech was not. Fixed by writing it into rung 2's opening-speech can-do and its mentor check. Public Speaking 20's "tell each speaker something they did well" is only loosely matched by thanking the other side; acceptable for a skill ladder that counts toward the rung.
- **Level.** The top rung is a novice tournament debater: a fair place on the 0 to 100 scale between field rungs 30 and 40, in the Explore zone.

## Findings, ranked
1. **Gap against Debate and Rhetoric 30 (fixed).** No can-do for finding where both sides agree and where they clash. Added `debate-basics-2-head-2`.
2. **Gap against Public Speaking 20 (fixed).** Clear speech at a pace listeners can follow was not asked for. Added to `debate-basics-2-hands-1`.
3. **Overstated source note (fixed).** `ladder.yaml` and the dossier said the Middle School guide describes speaking order and the place of cross-examination; the readable text lists the events but did not show those details, and it does not list parliamentary debate. Both now describe only what was confirmed.
4. **Dossier said the NSDA PDFs were known from search results only (fixed).** Now notes they were opened at review.
5. **Spelling (minor, not changed).** "recognised" (British spelling). No house rule yet; left for Brand.

## Fixes made
- `ladders/debate-basics/rungs/classroom-debate.md`: added `debate-basics-2-head-2` (agreement and main clash); `debate-basics-2-hands-1` and its mentor check now ask for clear, followable speech; summary updated.
- `ladders/debate-basics/ladder.yaml`: Middle School guide source note corrected.
- `docs/dossiers/debate-basics.md`: formats paragraph, counts-toward notes and web-use line corrected.

## Follow-ups
- Coordinator consolidation pass: add `debate-basics` to `feeds` on `ladders/debate-and-rhetoric/ladder.yaml` and `ladders/public-speaking/ladder.yaml`.

## Ready to merge
Yes, as a Draft. No Safety Gate and no ruling needed.
