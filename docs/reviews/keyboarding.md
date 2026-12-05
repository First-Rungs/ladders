# Review: Keyboarding 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #123, branch `parallel-10/keyboarding`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (111 pass, 0 fail), `npm run check` (66 ladders, all pass), `node site/build.mjs` (66 ladders, 659 rung pages) all pass. `api/_ladders.js` unchanged.
2. **Format.** Four named rungs (Home Row, All the Letters by Touch, Steady and Accurate, Compose and Format) with 4, 4, 5 and 5 can-dos. Head, hands and heart on every rung. IDs use the rung order (`keyboarding-3-heart-1`), as ruled for skill ladders. Every can-do starts with "Can", is yes/no observable and has a mentor check. No ages, percentages, points, "kid(s)", Patrol Family idiom or hype. Required headings present. Speed and accuracy are judged by a mentor watching, never by numbers, which fits the writing rules.
3. **Rung logic.** Posture and home row, then every letter with capitals and basic punctuation, then numbers, symbols, steady copying and composing at the keyboard, then shortcuts, formatting, layout for a reader and proofreading. Each is a real step, in the order free touch-typing courses use.
4. **Calibration.** Counts toward Writing rung 20 ("Writes a whole short piece"). The top rung produces whole pieces at the keyboard, and a letter or report laid out for its reader, but adds no writing craft of its own; placing it at 20 rather than 30 is right, and `next` points to Writing 30. Essay Writing counts toward Writing 30, so Keyboarding sits one step below it, as a tool skill should. Rung 3's "a page of their own writing in one sitting" matches the early grade-level keyboarding expectations under the Common Core writing standard 6. The Microsoft Office Specialist credential is correctly marked "beyond this rung".
5. **Safety.** Only cumulative strain. Rung 3 carries a plain safety note (rest, adjust, tell an adult, see a doctor if pain lasts). No Safety Gate is needed and none is set.
6. **Automation check.** Sound. Rung 4 keeps the human parts: judging a checker's suggestions, laying out for a real reader and proofreading. Copy-typing on rung 3 is a practice step, not an end in itself.
7. **Originality.** All text is First Rungs' own wording. Nothing is copied from OSHA, Microsoft or the typing courses.
8. **Icon** (`icons/keyboarding.svg`). Matches brand/ICONS.md: 48 viewBox, ink stroke 2.25, round caps and joins, no fills or text, `<title>Keyboarding</title>`. One green idea: the home row. Three shapes (case, key dots, space bar plus home row); reads as a keyboard on the 24 px contact sheet. Not confusable with Piano (tall vertical keys, green black keys), IT and Networking (router with signal arcs), the Technology family laptop or Web Development (browser window).

## Sources opened (6 pages)
- TypingClub: free for individuals and schools; lessons include videos. Confirmed.
- Typing.com lesson list: resolves, titled "Typing Lessons"; body not readable, so videos are unverified.
- OSHA Good Working Positions: neutral posture, straight wrists, feet supported, frequent changes of position confirmed. Screen height is not on this page.
- OSHA Checklists: resolves; links an Evaluation checklist. Confirmed.
- Microsoft Learn, MOS Word Associate (Microsoft 365 Apps): name, exam MO-110 skills and scheduling through Certiport confirmed. The page says "No training available for this exam".
- GCFGlobal Office topics: redirects (302) to learnfree.org Microsoft Office tutorials; target not opened, unverified.
- Unverified (not opened): Typing.com home page, LibreOffice Writer, Purdue OWL and the California Department of Education standards page (both already live in other ladders).

## Findings, ranked
1. **Microsoft Learn link described wrongly (fixed).** Rung 4 listed it as a course with "free learning paths"; the page offers no training for this exam. Now a website, titled "skills measured".
2. **"Video" entry not confirmed (fixed).** Rungs 1 and 2 listed the Typing.com lesson list as "posture videos"; no video could be confirmed. Now a course entry, "Typing.com, beginner lesson list". Each rung still has three distinct kinds.
3. **OSHA source overstated (fixed).** The source note and dossier said the Good Working Positions page covers monitor height; it does not (the eTool's monitor pages do). Wording corrected; the rung 1 can-do stays, since the eTool as a whole covers it.
4. **Dossier claims tightened (fixed).** The anchor standard itself does not set keyboarding amounts (its grade-level versions do); a shared TypingClub/Typing.com lesson sequence was not confirmed. Both now say so.
5. **Wording (fixed).** "full stop" changed to "period" and "practise" to "practice", to match the Writing ladder's usage. Rung 4 "a shared file format" made concrete: "a format others can open, such as PDF".
6. **GCFGlobal redirect (open, minor).** The URL redirects to learnfree.org. Left as is because it still resolves; recheck when the link check runs.

## Fixes made
- `ladders/keyboarding/ladder.yaml`: OSHA `used_for` corrected; Microsoft source title names the exam.
- `ladders/keyboarding/rungs/home-row.md`, `all-the-letters.md`: video entry relabelled as a course; "period", "practice".
- `ladders/keyboarding/rungs/compose-and-format.md`: Microsoft Learn entry relabelled; file-format can-do made concrete.
- `docs/dossiers/keyboarding.md`: standards, OSHA, course order and credential notes corrected; review's opened sources listed.

## Follow-ups
- Add `keyboarding` to `related_ladders.builds_on` on the live Writing and Essay Writing ladders (shared files; consolidation pass).
- `catalog/catalog.csv` also lists `office-administration` as a parent; when that field ladder is drafted, consider a second `counts_toward` entry.
- Append `keyboarding,keyboarding` to `brand/ICON-MAP.csv`.
- Add Certiport (Microsoft Office Specialist) to institutions if not present.

## Ready to merge
Yes, as a Draft. No Safety Gate and no ruling needed.
