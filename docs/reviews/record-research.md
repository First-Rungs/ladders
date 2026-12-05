# Review: Record Research 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #227, branch `parallel-10/record-research`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass), `npm run check` (all checks pass) and `node site/build.mjs` pass before and after the fixes. `api/_ladders.js` is unchanged.
2. **Format.** Four named rungs (First Records, Reading Old Records, Beyond the Index, A Research Report), now four to six can-dos each, head, hands and heart on every rung. IDs use the rung order (`record-research-3-hands-4`). Every can-do starts with "Can", is observable and has a mentor check. No ages, percentages, points, "kid(s)", Patrol Family idiom or hype words. Required headings present; ways to learn have three or more distinct kinds on every rung.
3. **Rung logic.** Find and save a record, then read it closely and weigh who supplied each fact, then search where no index exists with a plan and a log, then bring several records together in a cited proof. Each is a real step, in the order genealogical educators teach it.
4. **Calibration: Family History 50, met in full.** Head-1 (creator, informant, weight) by rung 2 head-1; head-2 (research plan) by rung 3 head-1; hands-1 (transcribe and abstract) by rung 2 hands-1; hands-2 (past the indexes: variants, neighbours, nearby years, handwriting, or say why the record is not there) by rung 2 hands-2, rung 3 hands-1 and hands-3 and rung 3 heart-1; hands-3 (log including empty searches) by rung 3 hands-2; heart-1 (change conclusions against hopes, undoing own work) by rung 4 heart-1, now worded to include undoing earlier work. Rung 4 reaches toward Family History 60 (Genealogical Proof Standard, a cited argument another researcher could check), so `next: family-history 60` is right and counting toward 50 is conservative. Level fits the Explore band.
5. **Calibration: History 30.** The research can-dos (a question, several primary sources from a library, historical society or online archive, a source list others can follow) are met by rungs 3 and 4. The draft did not test head-1 (the world when a source was made) or heart-1 (people in their own terms); both are now added (rung 2 head-2, rung 4 heart-2) and both are sound genealogical practice. Head-2 (several causes of an event) is still not tested. Research and Citation counts toward History 30 on the same basis, so the target is kept; see Follow-ups.
6. **Overlap with Building a Family Tree.** Rung 1 head-1 (kinds of records) and hands-1 (indexed search, saved with its source) sit close to Building a Family Tree's sourced-tree hands and growing-and-checking head can-dos, because both ladders map Family History 40. Acceptable for an entry rung of a different skill. Rung 1 hands-1 now asks the learner to check the index entry against the image, which separates it and carries out the dossier's automation claim. Rungs 2 to 4 (transcription, informants, unindexed records, archives, proof report) do not overlap the tree ladder.
7. **Overlap with Research and Citation.** That ladder holds general library and database research; this one holds genealogical records, informants and the proof standard. Scope lines in both agree.
8. **Sources.** Opened by the review (3 pages): Evidence Explained publisher page (live, fourth edition by Elizabeth Shown Mills on the Genealogical Publishing Company site; the full subtitle in the ways-to-learn title is the book's known subtitle, not shown on that page); BYU Script Tutorial (live; paleography and language tutorials for European scripts of about 1500 to 1800; "free" not stated on the page but the site is open access); FamilySearch "Understanding the Genealogical Proof Standard" (five elements, direct and indirect evidence; conflicting evidence only as element 4, so rung 4 head-1 is fair with Evidence Explained alongside). Already live in other ladders and not reopened: Genealogy merit badge, National Archives genealogy, Start your research and document analysis worksheets, FamilySearch Research Wiki and video tutorials, RootsTech Beginner's Track, Chronicling America, Boston University Genealogical Research Certificate. The merit badge is named as a program, never as First Rungs' own.
9. **Originality.** Can-dos and bodies are First Rungs' own wording. Some can-dos echo Family History 50 closely, which is expected for a skill that maps to it; the proof standard is named and pointed to, not restated.
10. **Automation check.** Sound. Indexes and machine transcription are checked against the image (rungs 1 and 2); rung 3 searches where no index exists; judging informants and resolving conflicts stays human work.
11. **Safety.** Low risk. Rung 3 notes that, while a minor, a parent or mentor knows of archive visits and approves any paid request or one that shares the learner's details; rung 1 respects closed records of living people. No Safety Gate needed, correctly.
12. **Icon.** Shares the Family History icon, as Building a Family Tree does. Right for a natural first step into that field.

## Findings, ranked
1. **Safety entry pointed at a can-do that did not exist (fixed).** Rung 3 safety named `record-research-3-hands-4`, but the archive visit was `hands-3`. The checks do not catch dangling safety references. Fixed by the split in finding 2, which makes the archive can-do `hands-4`.
2. **Rung 3 hands-2 joined two skills (fixed).** A research log and tracing through neighbours and associates were one can-do with one mentor check, so it was not a clean yes/no. Split into hands-2 (log) and hands-3 (neighbours, witnesses, associates).
3. **History 30 only partly tested (partly fixed).** Added context (rung 2 head-2) and people in their own terms (rung 4 heart-2). Causes of an event remain untested; see Follow-ups.
4. **Family History 50 heart-1 only partly met (fixed).** Rung 4 heart-1 now includes undoing one's own earlier work.
5. **Rung 1 did not ask for the image check the dossier claimed (fixed).** Hands-1 now compares index entry and image.
6. **A company was named (fixed).** Rung 4 Not yet named a commercial genealogy site; now generic.
7. **Overlap with Building a Family Tree at rung 1 (minor, kept).** See check 6.

## Fixes made
- `ladders/record-research/rungs/first-records.md`: hands-1 and its mentor check.
- `ladders/record-research/rungs/reading-old-records.md`: new head-2 (historical context).
- `ladders/record-research/rungs/beyond-the-index.md`: hands-2 split into hands-2 and hands-3; archive can-do now hands-4, matching the safety entry.
- `ladders/record-research/rungs/a-research-report.md`: heart-1 widened, new heart-2, Not yet reworded.
- `docs/dossiers/record-research.md`: counts-toward detail, automation wording, sources opened by the review.

## Follow-ups
- Consolidation pass: add `feeds` back-links to `record-research` on Family History and History; ICON-MAP row `record-research,family-history`.
- Coordinator: decide whether a skill ladder may count toward a field rung when it meets the research can-dos but not every can-do (History 30 head-2 here, as in Research and Citation). If not, drop the History 30 target from both.
- Tools: `tools/check.mjs` could check that every `safety[].can_do` names a can-do on the same rung.

## Ready to merge
Yes, as a Draft. No Safety Gate or ruling.
