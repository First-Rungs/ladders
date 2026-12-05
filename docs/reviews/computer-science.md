# Review: Computer Science 1.0.0 (field ladder)

Reviewed by the Independent Review (a separate agent that did not write the draft). Pull request #297, branch `parallel-08/computer-science`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `node tools/check.mjs` (all checks pass), `node site/build.mjs` (builds) all pass after the fixes.
2. **Format.** Rungs 0, 5, 10, 15, 20, 25, 30 and 40 to 100, one file each. 4 to 5 can-dos per rung, head, hands and heart on every rung. IDs follow `computer-science-<rung>-<facet>-<n>` in file order. Every can-do starts with "Can" and has a matching line under "How a mentor checks it". No ages, points, percentages, "kid", hype or Patrol Family words. "The learner" in every summary.
3. **Sources.** Opened: Stanford MS in Computer Science bulletin (foundations, breadth areas, a significant implementation course, optional specializations), usaco.org (Bronze, Silver, Gold, Platinum divisions), MIT OCW 6.006 Spring 2020 (algorithms, data structures, analysis), MIT OCW 6.1200J Spring 2024 (proof techniques, induction), Bebras USA (tasks by age group). All exist and support their use. Unverified (not opened here): code.org/videos, Simon Singh's Code Book page, usaco.guide, Khan Academy algorithms, arxiv.org/archive/cs, ACM Code of Ethics, O*NET 15-1221.00; the rest are already cited on live ladders.
4. **Originality.** Can-dos, summaries and examples are First Rungs' own wording. Rung 30's three programming can-dos repeat Software Development rung 30 on purpose (both are First Rungs text; the dossier says so). No merit badge titles are used.
5. **Automation.** Rung 30 asks the learner to explain suggested code before using it; rung 100 asks for judging AI-generated claims. Rung 50's data structure can-do was pure implementation, which AI tools now do routinely (fixed below).

## Points checked hardest
- **Calibration against Software Development.** The offset is consistent: AP CS Principles 30 here and 40 there, AP CS A 40 here and 50 there, bachelor's degree 70 on both, master's degree 100 on both. Software Development's lower-rung credentials also ask for released, team and open source work; this ladder counts the computing knowledge alone. CS rung 40 (recursion, growth of running time, choosing structures) matches Software Development rung 50's knowledge can-dos, which confirms the ten-rung offset. The AP CS Principles note already said this; the AP CS A note did not (fixed).
- **Boundaries.** Scope is clear: computation itself here; building and shipping for users in Software Development; security, AI and data science in their own ladders. `feeds` names all four.
- **Rungs 0 to 30.** Small steps (patterns, exact steps unplugged, first block program, conditions and variables, bits and packets, comparing algorithms) except 25 to 30, which went from no programming since 15 straight to Python with lists, functions and data files. A bridging can-do at 25 (turn a hand search into a short program) now closes the gap.
- **Rung 100.** Master's depth matches the Stanford bulletin. "Original work that changes how others compute" read past master level for a capable 24-year-old; it now asks for work experts judge an advance and others use or build on. Rung 90's "widely used open source system" softened to "an open source system that others adopt" for the same reason.
- **Skill ladder targets.** Block Coding: 10 and 15, clear. Codes and Ciphers: 20 and 25, clear. Python Basics: 25 (new bridging can-do) and 30, clear. Competitive Programming: 40 and 50 (USACO), clear. App Making: only rung 15 (parts, tester feedback) fits here; its main target belongs on Software Development (20 to 40).

## Findings, ranked
1. **Online accounts and contact with strangers not in `safety` (fixed).** Rungs 10 (remix communities), 30 (AI tools and coding sites) and 50 (contest sites and forums) had no safety entries; the body said only "parent's choice" at 10 and 30, and nothing at 50.
2. **Gap from rung 25 to 30 (fixed)** with `computer-science-25-hands-3`.
3. **Rungs 90 and 100 above master level (fixed)** by wording.
4. **AP CS A note did not explain the offset from Software Development (fixed);** bachelor's note now says it matches.
5. **Automation (fixed).** `computer-science-50-hands-2` now also asks the learner to find the flaw in a given implementation, including one an AI tool wrote.
6. **Stanford source note (fixed).** Depth specializations are optional in the bulletin; the source note and dossier now say so.
7. **Minor.** Rung 0 mentor check "watch them follow them" reworded; rung 50 example "younger club member" changed to "newer" (the learner teaching younger children is not the point of the can-do). "Colours" spelling left for Brand.
8. **Icon (open).** No `icons/computer-science.svg`; the ladder borrows the Software Development icon.

## Fixes made
- `ladders/computer-science/rungs/000.md`: mentor check wording.
- `ladders/computer-science/rungs/010.md`, `030.md`, `050.md`: safety entries and Safety sections for accounts, privacy and contact with strangers.
- `ladders/computer-science/rungs/025.md`: new `computer-science-25-hands-3`, mentor check, summary and evidence.
- `ladders/computer-science/rungs/050.md`: `computer-science-50-hands-2` reframed for the automation check; example wording.
- `ladders/computer-science/rungs/090.md`, `100.md`: calibration wording.
- `ladders/computer-science/ladder.yaml`: AP CS A and bachelor's notes; Stanford source note.
- `docs/dossiers/computer-science.md`: rung 100 line, safety, automation and sources opened.

## Safety Gate for Jordan
None. The new entries need a parent or caregiver, not a qualified adult, and follow the Software Development rung 50 pattern (accounts within the site's rules, no personal details, contact with strangers kept public) and the Artificial Intelligence pattern (a parent chooses the tool and its settings).

## Ready to merge
Yes, as a Draft. Follow-ups for shared files: an icon and ICON-MAP row; back-links from Software Development, Cybersecurity, Artificial Intelligence and Data Science if they should list Computer Science under `builds_on`; App Making's `counts_toward` should point mainly at Software Development.
