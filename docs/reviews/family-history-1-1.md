# Review: Family History 1.1.0 (minor: oral history reaches 100)

Reviewed 4 Dec 2026 by the Independent Review thread (did not write the draft). Pull request #21, branch `ladder/family-history-1-1`. Follow-up to finding 1 of docs/reviews/family-history.md.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (29/29), `node tools/check.mjs` (all pass, 5 ladders), `node site/build.mjs` (5 ladders, 46 rung pages) all pass, before and after the fixes.
2. **Nothing existing changed.** Script comparison against `origin/main`: all 61 can-dos from 1.0.0 keep their ID, facet, text and mentor check exactly. Only prose sections (summary, what it looks like, evidence, not yet), the Columbia crosswalk note and one source's `used_for` changed. Adding can-dos with no ID change is a minor bump; 1.0.0 → 1.1.0 is correct. Rungs 70, 90 and 100 now have six can-dos each, the maximum.
3. **Format and rules.** All three new can-dos start with "Can", are yes/no, carry a mentor check in front matter and body, use the ID pattern, and contain no ages, percentages, points or "children". No borrowed brand words; no kid data.
4. **100 head-2 closes the oral history gap.** The 1.0.0 review found the strand stopped at 80 while Columbia's MA in Oral History was mapped to 100. Columbia's page (fetched) describes historical and social-science analysis of interviews and a thesis or capstone, with past projects as documentaries, exhibits and multimedia websites. The new can-do (interpreting a collection of oral histories as evidence: memory, retelling and silence, weighed against documents, conclusions neither gives alone) is the interpretive core of that degree, and the rung's Evidence now names a thesis, exhibit, documentary or website. It sits above 80 (design, record, deposit) by the right step: 80 produces the collection, 100 interprets it. Portelli is the standard text for this reading of memory. Mapping at 100 is now justified. Adequate.
5. **90 hands-4 placement: right, with a caveat.** Interviewing in the region's language pairs with 90 head-1 and hands-1 (regional depth, second language) and indexing by topic and time is archive-grade work beyond 80's deposit. The "or through an interpreter" path makes it easier than the language path; it is still a real skill (managing a three-way interview and checking the translation while indexing) and keeps the can-do open to researchers of regions whose language they read but don't speak. Flag for expert reviewers. Safety entry present and consistent with 80 hands-1 and 90 hands-2.
6. **70 head-2 placement: right only after a fix.** As drafted it overlapped 55 head-1 ("weigh a family story against a record, and ask about the difference instead of picking a side"), and its not-yet sign ("takes a story as wholly true or wholly false") restated 55. Reworded (see Fixes) so 70 asks for what 55 does not: splitting the story into claims, testing each across the records, and explaining how the story likely grew. That fits 70's indirect-evidence work and bridges to 100 head-2.
7. **Sources.** Columbia OHMA page: fetched, supports the dossier and crosswalk wording. OHMS (oralhistoryonline.org): resolves (200), title "OHMS Oral History Metadata Synchronizer", University of Kentucky; free. Portelli on Open Library (OL885070W): Open Library could not be reached from this run, so the work ID was not title-checked; the nightly link check should confirm it.
8. **Originality.** No Columbia, OHA or OHMS sentence is reused; the can-dos describe the work in plain words.

## Findings, ranked
1. **70 head-2 overlapped 55 head-1 (fixed).**
2. **Interpreter path at 90 (expert reviewers).** Consider whether interpreting should stay on the 90 can-do or drop to an 80-level option.
3. **Dossier says the new 100 head can-do "widens the head step from 60".** It adds a second head can-do at 100, but does not address the 1.0.0 finding that 60 head-1 and 100 head-1 overlap. That finding stays open for expert review.
4. **Portelli Open Library ID unverified** in this run (site unreachable).

## Fixes made
- `ladders/family-history/rungs/070.md`: 70 head-2 text and mentor check reworded to split the story into claims and explain how it grew (new can-do, not yet merged, so no ID rule touched); the not-yet sign replaced so it no longer restates 55; the example extended to show how the story grew.
- `ladders/family-history/CHANGELOG.md`: 70 head-2 description matches the new wording.
- `ladders/family-history/rungs/090.md`: removed a stray blank line between Safety entries.
- `ops/LOG.md` and `ops/QUEUE.md`: "needs review: #21" replaced with this verdict.

## Ready to merge
Yes, as a Draft. Findings 2–3 go to expert review.
