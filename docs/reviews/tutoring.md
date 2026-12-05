# Review: Tutoring 1.0.0 (skill ladder)

Reviewed by the Independent Review (a separate agent that did not write the draft). Pull request #266, branch `parallel-08/tutoring`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `node tools/check.mjs` (194 ladders, all pass), `node site/build.mjs` (194 ladders, 1569 rung pages) pass before and after the fixes.
2. **Format.** 4 named rungs, 18 can-dos (4, 4, 5, 5). Head, hands and heart on every rung. IDs use the rung order (`tutoring-3-heart-2`), numbered in file order per facet. Every can-do starts with "Can", is yes/no observable and has a mentor check; the "How a mentor checks it" lists match the front matter. Summaries say "the learner". No ages, points, percentages, "kid", hype, exclamation marks or Patrol Family words. No dates or private context outside the changelog version line.
3. **Sources and links.** Opened five: NSSA tools page (exists; a hub of program tools with a Tutor Training Toolkit, but it does not itself list relationships, regular sessions or progress tracking), CRLA ITTPC requirements (conducting a session, question-asking strategies, professional ethics; no referral topic), Deans for Impact The Science of Learning (exists; retrieval and spacing are in the linked report, not on the page), De Gruyter page for Make It Stick (self-testing, spacing out restudy, rereading and highlighting give an illusion of mastery), Coursera Learning How to Learn (retrieval practice and spaced repetition in the syllabus). **Unverified:** Khan Academy home page, 4-H programs (both live on many ladders), the Teaching and Tutoring ladder page on firstrungs.org.
4. **Originality.** Can-dos are First Rungs' own words. Rungs 3 and 4 reuse Teaching and Tutoring rungs 20 and 25 nearly word for word; that is First Rungs reusing its own text, done on purpose so the counts-toward claim is exact. Nothing is copied from CRLA, NSSA or Make It Stick. No merit badge is cited.
5. **Automation.** Tutoring That Lasts asks the learner to judge an AI tutor's explanation before using it; the ladder centres on diagnosing, keeping a tutee going and checking what works.

## Points checked hardest
- **counts_toward teaching 25: holds.** Tutor in a Program carries all five Teaching 20 can-dos except "helping, not doing", which sits at Homework Helper. Tutoring That Lasts carries all four Teaching 25 can-dos; its practice design is "for a tutee" where the field says "a tutee or group", which the ladder's small-group scope covers. Homework Helper and Plan a Session sit around Teaching 5 and 10 (checking back, a one-goal plan with a check), so the steps are small.
- **Safety Gate: defers correctly.** Tutor in a Program flags hands-1 and heart-2 with the same rules as the Teaching and Tutoring rung 20 gate (inside a program, after youth protection training, in sight of staff, online only on the program's platform, worries to staff the same day, never investigated). No new gate is needed.
- **Gaps in safety at the top rung (fixed).** Teaching 25 flags practice design; Tutoring That Lasts did not. Judging AI explanations also raised an unflagged privacy risk: a tutee's name or work going into an AI tool.

## Findings, ranked
1. **Top rung missed two safety entries (fixed).** Added hands-1 (practice only inside the program, as Teaching 25) and hands-2 (no tutee's private information into AI tools; only tools the program or a parent approves), with the Safety section updated.
2. **Source notes claimed more than the pages show (fixed).** NSSA note now describes the tools hub; CRLA note drops "referral"; Deans for Impact note points to the linked report.
3. **Retrieval and spacing had no opened source (fixed).** Make It Stick, already a ways-to-learn link, is now also cited as a source for self-testing, spacing and the rereading point.
4. **Online help at Plan a Session unstated (fixed).** Safety now says online help is only with the same people, on accounts a parent approves.
5. **`feeds: teaching-a-skill` points to a ladder not yet in the repo** (open; not blocking, the checks pass).

## Fixes made
- `ladders/tutoring/ladder.yaml`: three source notes corrected; Make It Stick added as a source.
- `ladders/tutoring/rungs/tutoring-that-lasts.md`: safety entries for hands-1 and hands-2; Safety section extended.
- `ladders/tutoring/rungs/plan-a-session.md`: online help line in Safety.
- `docs/dossiers/tutoring.md`: sources opened by the review; safety addition noted.

## Safety Gate for Jordan
None. Tutor in a Program follows the Teaching and Tutoring rung 20 Safety Gate (PR #254) and adds nothing to it.

## Ready to merge
Yes, as a Draft. Follow-ups for shared files: add `tutoring` to `builds_on` in `ladders/teaching/ladder.yaml`; check `teaching-a-skill` exists before relying on the `feeds` link. ICON-MAP already lists `tutoring,teaching`; the catalog row already says Tutoring.
