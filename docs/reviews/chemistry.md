# Review: Chemistry 1.0.0 (field ladder, new draft)

Reviewed 4 Dec 2026 by the Independent Review thread (did not write the draft). Pull request #53, branch `ladder/chemistry`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (42 pass, 0 fail), `node tools/check.mjs` (all ladders pass), `node site/build.mjs` all pass, before and after fixes.
2. **Format.** Twelve rungs (every multiple of 10 plus the Safety Gate at 25), 61 can-dos, 4 to 6 per rung, head, hands and heart on every rung. IDs follow `chemistry-<rung>-<facet>-<n>` (plain id; no skill ladder holds the name). New ladder, so no base-branch IDs to protect; 1.0.0 is right. Every can-do starts with "Can" and has a mentor check. No ages, percentages, points, "children" or borrowed brand words; no kid data. Founding maintainer credit matches the other ladders. No conflict markers.
3. **Links.** All 36 URLs in the ladder and dossier answer curl with 200, except scouting.org (403 to scripts, as on other ladders). The three acs.org URLs return a 212-byte bot-check page, so their content could not be confirmed from this run (see finding 4).
4. **Sources spot-checked.**
   - CEF challenge page: confirmed the new name, "CEF You Be The Solution Challenge" (formerly the You Be The Chemist Challenge), teams of 3 to 4 kids in grades 5 to 8, timed science questions at regional events. The page also says each team makes a start-up video on a sustainability problem, which the note left out (fixed).
   - College Board AP Chemistry: "a one-year, introductory college general chemistry course" and the listed skills: confirmed.
   - Harvey Mudd 2026 ACS requirements: 400 lab hours beyond introductory chemistry covering at least four of the five areas: confirmed.
   - University of Iowa MS learning outcomes (advanced principles, modern techniques and instruments, rigorous safety and ethics, communication): confirmed.
   - USNCO: acs.org unreachable. The Study Camp is now confirmed on a primary page from the 2026 host, the University of Maryland (twenty finalists, two weeks, competing for the International Chemistry Olympiad team); added as a source. The local exam to National Exam path and the exam's lab practical are still from Wikipedia only and are now marked so in the crosswalk note and dossier.
5. **Originality.** Can-dos, summaries and pages are First Rungs' own wording. Merit badge topics are named, not copied; RAMP's four steps are a widely taught term, used in plain words. Nothing copied from ACS, NGSS, College Board or Science Olympiad text.
6. **Automation check.** Sound: rung 100 directs and checks route-planning software, automated instruments and spectrum prediction (`chemistry-100-head-2`); rungs 70 to 100 put the weight on judging data, proving structure from several techniques and owning safety decisions.

## Points checked hardest
- **No procedures for hazardous reactions.** Read every can-do, mentor check, safety line and page body. Lab methods are named (titration, extraction, recrystallization, distillation, chromatography, synthesis) but no page gives amounts, reagents, conditions or steps for anything hazardous. The only hands-on steps given are kitchen ones with food-grade materials (sugar water left to dry, red cabbage indicator made by an adult, fizzy tablets, sand, salt and iron filings, sealed consumer cold packs and hand warmers). Pass.
- **Safety Gate at 25.** Sits between kitchen-and-classroom chemistry at 20 and the merit badge at 30; the badge's measuring and fair-test work is placed after the gate so it happens in a supervised lab. Labels and safety data sheets, hazard versus risk, the four RAMP steps, safety equipment, goggles throughout, stop and report, a qualified teacher signs off over several sessions. Follows the ACS secondary school guidelines. Entry in `ops/FOR-JORDAN.md` has options and a recommendation; this review agrees with (a). Pass.
- **"No lab chemicals at home while a minor" at every rung (fixed).** The draft carried the line only on rungs 20 and 25 (and the ladder scope). Added the same sentence, "No lab chemicals are used at home at any rung while a minor.", to the first safety entry on every other rung (front matter and page), and made rung 20's wording match.
- **AP Chemistry 4 or 5 at 60.** A college general chemistry year; matches the other AP placements at 60 and keeps 50 for high school research and competition work. Pass.
- **USNCO Study Camp at 70.** Reasonable: camp problem solving reaches higher, lab and research work sits here. The note already says so. Pass, with the source fix above.
- **ACS-certified bachelor's at 80.** Leaves 90 and 100 for graduate research, method validation, writing approved procedures and supervising. Consistent with the 100 anchor (master's level). Pass.
- **ACS safety guidelines read via university-hosted copies.** Rung 25 already lists ACS's own safety guidance page first, ahead of the Idaho-hosted PDF. For the academic guidelines no acs.org copy could be confirmed from this run (acs.org blocks scripts and no official PDF link turned up in search), so the JMU copy stays, with a note to swap in ACS's own link once a maintainer opens one in a browser.
- **Icon** (`icons/chemistry.svg`, checked against `brand/ICONS.md`). A ring structure with a bond to one atom, the inner ring in Rung Green (one accent), ink lines at 2.25, round caps, no fills or text, title "Chemistry". Distinct from the Sciences & math family flask and from Data Science at 64 and 24 px. The drawing sat right of centre (left padding about 10, right about 6); shifted 2.4 units left (fixed).

## Findings, ranked
1. **No-home-lab-chemicals line missing on ten rungs (fixed).** Rungs 0, 10, 30, 40, 50, 60, 70, 80, 90, 100; rung 20 reworded to match.
2. **USNCO facts from Wikipedia (partly fixed).** Study Camp confirmed on the University of Maryland host page and added as a source; local and National Exam structure marked as Wikipedia-only in the crosswalk note, source note and dossier. A maintainer with a browser should confirm on acs.org.
3. **CEF challenge note incomplete (fixed).** Added teams of 3 to 4 and the start-up video on a sustainability problem.
4. **acs.org links unconfirmed (open, minor).** The Olympiad, approval-program and secondary safety URLs could not be opened by script; the nightly link check or a maintainer in a browser should confirm them. The academic safety guidelines still point to a JMU copy.
5. **Icon off centre (fixed).**

## Fixes made
- `ladders/chemistry/rungs/000.md` to `100.md` (all but 025): no-home-lab-chemicals sentence in the safety entries.
- `ladders/chemistry/ladder.yaml`: CEF note; USNCO National Exam note marked Wikipedia-only; Study Camp note confirmed and expanded; University of Maryland source added; Wikipedia and JMU source notes.
- `docs/dossiers/chemistry.md`: CEF and USNCO wording; UMD source listed.
- `icons/chemistry.svg`: centred.
- `ops/FOR-JORDAN.md`: review agreement added to the Chemistry Safety Gate entry (entry kept; all other entries untouched).
- `ops/LOG.md`, `ops/QUEUE.md`: "needs Independent Review" replaced with this verdict.

## Ready to merge
Yes, as a Draft. The Safety Gate at 25 waits on Jordan in `ops/FOR-JORDAN.md`; as with other ladders, gates are ratified with the ladder and do not block merging a draft.
