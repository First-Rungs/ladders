# Review: Essay Writing 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #119, branch `parallel-10/essay-writing`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (111 pass, 0 fail), `npm run check` (64 ladders, all checks pass) and `node site/build.mjs` (64 ladders, 651 rung pages) pass before and after the fixes. `api/_ladders.js` is unchanged.
2. **Format.** Four named rungs (One Clear Paragraph, A Short Essay, The Argument Essay, Revise, Time and Defend), five can-dos each, head, hands and heart on every rung. IDs use the rung order (`essay-writing-3-heart-1`). Every can-do starts with "Can", is yes/no observable and has one mentor check. No ages, percentages, points, "kid"/"kids", Patrol Family idiom or hype words. Required headings present. Status draft, version 1.0.0, credit "First Rungs". `icon: writing` shares the parent's icon, which fits a natural first step of the Writing field.
3. **Calibration.** Each rung is a real step: one paragraph, then a planned explanatory essay with a thesis and paraphrased sources, then an argument essay with evidence and a fair counterargument, then revision after feedback, timed writing and judging any draft. `counts_toward: writing 30` is right. Writing 30 asks for writing to a named reader, an opinion piece with reasons, a short report from two sources in the learner's own words, and revision after feedback; the top rung meets all of those and goes past them. Writing 30 also asks for a story and a sent letter, which this ladder leaves out, so 40 would overclaim; Writing 40 (paragraphs, revision, fact versus claim, a true personal story, feedback to others) is the correct `next`. The top sits well inside the Explore zone.
4. **Sources.** UNC Writing Center, Thesis Statements: opened; it explains what a thesis does and gives tests for a strong one, as the dossier says. Purdue OWL: home page, Academic Writing index, Writing Process index and Argumentative Essays opened; the argument page covers thesis, evidence and opposing views. Common Core anchor standards (CDE), NAEP framework, AP English Language course page, Reading Rockets, Khan Academy Grammar, Zotero, National Writing Project and National Speech & Debate Association are reused from live ladders and were not reopened (unverified this review, checked at earlier reviews). Scholastic Art & Writing Awards home page opened; it does not itself list the essay categories, so the category names are unverified here.
5. **Originality.** Can-dos, summaries and bodies are First Rungs' own wording. Nothing from the UNC or Purdue pages is copied or closely reworded.
6. **Automation check.** Sound. AI tools draft essays routinely, so rung 4 makes judging any draft (own or AI) for weak reasons and claims that need checking a can-do, asks for honest credit of help, and checks ownership in a spoken defence without the page. The evidence at rungs 2 to 4 asks for plans, early drafts and feedback beside the final, which makes the work hard to hand off.
7. **Safety.** No physical risk. No Safety Gate, correctly.

## Findings, ranked
1. **Purdue OWL ways-to-learn links all pointed at the home page while their titles named specific sections (fixed).** Each now links the matching section page: Paragraphs and Paragraphing (rung 1), Expository Essays (rung 2), Argumentative Essays (rung 3), Steps for Revising Your Paper (rung 4). The rung 3 page was opened; the other three were taken from the Purdue index pages that list them (not opened individually).
2. **Rung 2 head-1 was a writing task filed under head and doubled the hands can-do (fixed).** Now: tell a thesis from a topic or a fact and pick the thesis from candidate sentences, which is what its mentor check already tested. Writing the thesis stays in hands-1.
3. **Dossier understated the Communication merit badge (fixed).** It now says the badge's one opinion-writing task is a letter to an editor, not an essay, and that the live Writing ladder places the badge at 40. Still not cited and no rung maps to it.
4. **Scholastic title named categories this review could not confirm (fixed).** Title is now "essay categories (Alliance for Young Artists & Writers)".
5. **Rung 4 heart-1 bundles honest credit and an in-person defence (minor, not changed).** Both are observable and the mentor check covers both; an expert may split them in a minor version.
6. **AP English Language as a rung 4 way to learn (minor, not changed).** It is beyond this ladder, as the dossier says, but its timed argument essay is the natural next step for a learner who finishes rung 4.

## Fixes made
- `ladders/essay-writing/rungs/one-clear-paragraph.md`, `short-essay.md`, `argument-essay.md`, `revise-and-defend.md`: Purdue OWL links pointed at section pages with matching titles.
- `ladders/essay-writing/rungs/short-essay.md`: head-1 reworded to a recognition can-do.
- `ladders/essay-writing/rungs/revise-and-defend.md`: Scholastic title.
- `docs/dossiers/essay-writing.md`: Communication merit badge note; review note on the Purdue links.

## Follow-ups
- Writing `ladder.yaml`: add `essay-writing` to `related_ladders.feeds` back-links (consolidation pass; not changed here).

## Ready to merge
Yes, as a Draft. No Safety Gate or ruling needed. Web pages opened in this review: 6.
