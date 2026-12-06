# Review: Entrepreneurship 1.0.0 (field ladder)

Reviewed 4 Dec 2026 by the Independent Review thread (did not write the draft). Pull request #33, branch `ladder/entrepreneurship`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (33/33), `node tools/check.mjs` (all pass, 9 ladders) and `node site/build.mjs` (9 ladders, 78 rung pages) pass before and after the fixes.
2. **Format.** 12 rungs (0 to 100 plus 55), 63 can-dos (3 to 6 per rung, head, hands and heart on every rung), all start with "Can", all have a mentor check. IDs follow `entrepreneurship-<rung>-<facet>-<n>`; plain `entrepreneurship` is right (no skill ladder holds the name). Semver 1.0.0 for a first field-ladder version matches Leadership and Reading. No ages, percentages, points or "children"; no borrowed brand words (credited as "First Rungs, founding maintainer", like every other ladder); no kid data.
3. **No revenue or income targets.** None in any rung; scope says so outright. "Income statement" (40) is a document to read, not a figure to hit; "two dozen hoodies" (30, added in review) is a worked example of a break-even, not a target.
4. **Honesty with customers in heart can-dos.** Present at every rung: truth about what they made (0), product as promised (10), owning mistakes and refunds (20), not misleading or harming anyone (30), truthful reports to backers and paying what is owed (40), no invented evidence (50), privacy and no overstated ads (55), paying on time and sending customers elsewhere (60), turning down sales that would not serve (70), unprompted truth and values that cost (80), refusing harmful growth (90), ending fairly and sharing with competitors (100). Strong.
5. **Automation check.** 50 head-3 (mark which claims in a drafted plan have evidence) and 90 head-1 (judge a forecast from people or AI against sales calls and the books) reframe the work AI now does toward judging it. No can-do asks for writing a plan, deck or copy as the skill itself except rung 30's one-page plan, which is about the break-even reasoning.

## Program placements (spot-checked)
- **Lemonade Day, 10.** A kid-run stand from plan to selling day. Right.
- **Entrepreneurship merit badge, 30.** The badge (scouting.org, read in summary) is ideas narrowed to one, a written plan in five parts, an interview with a founder, and discussing the ethics of running it. It is a plan, not a run venture, so 30 is right.
- **JA Company Program and American Business, 40.** JA USA's page confirms a high school (grades 9 to 12), student-led company that is conceived, capitalized and managed with volunteer mentors. American Business is knowledge only, and the crosswalk says the rung also needs a venture run. Right.
- **DECA, FBLA and Certiport ESB, 50.** DECA's Innovation Plan confirmed (1 to 3 students, concept paper and deck, 15-minute pitch, judge plays a venture capitalist). ESB is a foundation-level exam and is labelled as knowledge only. Rung 50 correctly asks for more than competing (real-customer tests, a cash forecast). Right.
- **NSF I-Corps Teams, 70: fair as an example, not as an anchor.** NSF's page says it is open to researchers with a related NSF award or who first complete regional I-Corps training; teams are a technical lead, an entrepreneurial lead and an industry mentor. Almost no climber of this ladder can enter it. The rung itself is written from the discipline (customer discovery, hypotheses, keep-change-stop calls), not from I-Corps, so the placement holds; the crosswalk note and rung credential now say plainly that it is research-team-only and one example, not the anchor (fixed). A later minor version could add an open alternative (a university customer-discovery course or accelerator) as the main rung-70 credential.
- **Babson master's, 100.** The MS in Management in Entrepreneurial Leadership page exists (a nine-month program). Labelled as knowledge depth only; rung 100 also needs the venture. Right. 100 asks a lot (a venture with a team that runs much of it, plus a coached founder), but that is what "highly capable" at 24 means on this scale; flag it to expert reviewers.
- **Calibration of 55.** A legal venture with its own books, taxes and outside customers is a real step up from a school company and carries legal duties, so a finer rung is justified.

## Findings, ranked
1. **Rung 30 tracked the merit badge's structure (fixed).** The wording was not copied, but four of five can-dos followed the badge's requirements one to one and in order: pick the strongest of several ideas (req. 4), customers / competitors / what is unique (5b), a plan listing product, buyers, start cost, price, promotion (5a to 5e), and an ethical question and what you would do (6). Rewritten to rest on different, more observable tasks: letting a liked idea go on evidence; how customers solve the problem today and why they would switch; a one-page plan with the sales needed to pay back the start; spotting where the plan could mislead or harm someone and changing it. Summary, example, Not yet and mentor checks updated; dossier updated. IDs unchanged.
2. **I-Corps overstated as reachable (fixed).** See above.
3. **Legal realities for minors (fixed, small).** Safety entries at 10, 20, 30, 40, 55, 60 and 80 cover strangers, homes, backers' money, contracts, accounts, taxes, hiring and firing, each with a parent or guardian while a minor and a qualified adviser for legal and money terms. Added the reason at 55: in many places a minor cannot be held to a contract or open accounts alone, so the parent often signs.
4. **Spelling (fixed).** British spellings (neighbours, licences, sceptical, honoured, human-centred) changed to the US spelling the other ladders use.
5. **Safety Gate in ops/FOR-JORDAN.md is well framed.** Concrete, three options, a recommendation. Added the PR number and one line: online selling before 55 is covered only by rung 30's parent-approved-channels line, so option (b) is the choice if Jordan wants it named from rung 10. Review agrees with (a).
6. **Not fixed, minor.** scouting.org and fbla.org return 403 to curl (load in a browser, known). One Open Library ID (OL3522354W) was rate-limited on re-check but returned 200 on the first pass; the other four match their titles. `builds_on` and `feeds` name ladders not yet drafted (allowed). The ladder is US-centred (SBA, DECA, FBLA, JA USA); fine for a draft, worth an international reviewer later.

## Fixes made
- `ladders/entrepreneurship/rungs/030.md`: finding 1.
- `ladders/entrepreneurship/ladder.yaml`, `rungs/070.md`: finding 2.
- `ladders/entrepreneurship/rungs/055.md`: finding 3.
- `rungs/020.md`, `040.md`, `050.md`, `055.md`, dossier: finding 4.
- `docs/dossiers/entrepreneurship.md`: rung 30, I-Corps and minors notes.
- `ops/FOR-JORDAN.md`, `ops/LOG.md`, `ops/QUEUE.md`: PR number, review verdict.

## Ready to merge
Yes, as a Draft. The Safety Gate ruling can follow the merge; what is built is option (a).
