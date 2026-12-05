# Review: Literature 1.0.0 (field ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #281, branch `parallel-06/literature`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** The branch was cut before several batch merges, so origin/main was merged into it first (no conflicts). After the merge and the fixes, `npm test` (117 pass, 0 fail), `npm run check` (220 ladders, all pass) and `node site/build.mjs` (220 ladders, 1783 rung pages) pass. The branch changes only `ladders/literature/`, `docs/dossiers/literature.md`, `icons/literature.svg` and now `docs/reviews/literature.md`. `api/_ladders.js` did not change.
2. **Format.** Field ladder, rungs 0, 5, 10, 15, 20, 25, 30, then every ten to 100; every listed rung has a file. 4 to 6 can-dos per rung, head, hands and heart on every rung, IDs in the `literature-05-head-1` pattern, each with a mentor check repeated in "How a mentor checks it". Required headings present. Version 1.0.0, status draft, credit "First Rungs".
3. **Sources opened in review (10 WebFetch; curl to outside hosts is refused by this session's proxy).**
   - Common Core Reading Literature, grades 2, 3 and 9 to 10: opened and compared standard by standard (see finding 1).
   - Stanford, Comparative Literature MA learning outcomes: the page sits under the MA heading, but its three outcomes (original contributions, teaching literary analysis at all levels, applying it across fields) are worded for the doctoral program. Fixed (finding 2).
   - Rutgers, Comparative Literature graduate learning goals: the page is "Ph.D. Degree Learning Goals and Assessment"; theory and the history of the field, teaching preparation, conference papers and publication, and non-academic careers are all there. Now cited as Ph.D. goals for the shape of the top only.
   - Scouting America, Reading merit badge: four different kinds of books, a how-to book with a project, current events from two sources, service, careers, each discussed with a counselor; requirements 1 and 2 are blank on the stored page. No written literary response is asked for. Note corrected.
   - Scholastic Art & Writing Awards categories: Critical Essay takes writing that informs or persuades, with reviews, persuasive and opinion essays as examples; 500 to 3,000 words; sources cited. Confirmed. Award levels are not on this page (unverified here; Reading's and Writing's reviews checked them).
   - IB Language A: Literature: an essay on an unseen passage and a comparative essay on two studied works, an oral on two works, and a coursework essay at higher level. Confirmed. The page names reading in translation as a way to reflect on interpretation but does not say it is required; the source note and dossier were made exact.
   - NCTE African American Read-In page and CommonLit: both load and are as described.
4. **Links.** Reused unchanged from live, reviewed ladders (Reading, Writing, Poetry, Creative Writing) and not reopened here: AP English Literature course page, Fordham, San José State, Boston University and University of Minnesota outcomes, MLA International Bibliography, Style Center and Convention, Open Yale Courses, Folger, poets.org, LitCharts, Purdue OWL, Great Books Foundation, ReadWriteThink, Storyline Online, LibriVox, CSLP, Reading Rockets, Project Gutenberg, JSTOR, Perseus, Crash Course, bookcritics.org and the Open Library work pages. Unverified in this review; left to the nightly link check.
5. **Voice.** "The learner" throughout; no "kid", ages, percentages, points, hype, exclamation marks or Patrol Family words. No dates in rung text.
6. **Automation check.** Sound. AI summaries and analyses are things the learner checks against the text (40, 60), credits (60), directs and verifies (90) and sets rules for (100); close reading, interpretation, discussion and teaching stay the learner's own.
7. **Safety.** No Safety Gate needed. No can-do carries physical risk. Each rung notes age-suited works and no personal details online as ordinary care.
8. **Icon.** `icons/literature.svg`: books on a shelf with one leaning in Rung Green; distinct from Reading's open book. Needs an ICON-MAP row (follow-up).

## Points checked hardest
- **Overlap with Reading (held for a ruling; the question is fair).** Reading 1.1.2 already climbs to an MA in English. From 50 up the two ladders overlap, and at 70 and 100 several can-dos are near copies of Reading's own (period and movement, two critical approaches, scholarship from a database, field reading-list exam, open questions, thesis or article). That is First Rungs' own CC BY text, so it is not an originality problem, but the dossier's claim that "wording was kept apart" was too strong. The drafter's ruling question is concrete, has three real options and a recommendation; the review sharpened it (what changes in Reading under each option, and which needs a major version). Final text is in the dossier and below. Literature adds real content Reading does not ask for: scansion and poetic form, drama, versions and adaptations, works in translation, comparative essay and oral, textual history, editing, reviewing, conference work and course design.
- **Rungs 0 to 30 (kept; distinct from Reading).** Finely stepped and none asks how the learner decodes print; works heard count. Each step is a real move: by ear, who/where/what, retelling and lessons, traits and versions, choices and figurative words, theme and narration, the first written response with a quotation. Reading's early rungs gate on decoding and book length (Reading 20 is who/what/where on a book read alone; Reading 30 is silent and oral fluency), so the same comprehension sits lower here on purpose. That is justified in the dossier and agrees with Reading's fluency rule.
- **Credential placements (reconciled).** Reading merit badge at 30 on both ladders (note now says what the badge does and does not show). AP Literature 4 or 5 and IB HL 6 or 7 at 60, matching Reading 60 (unseen timed analysis). Honors bachelor's at 80 and MA at 100 on both. **Scholastic Critical Essay at 50, Reading 55, Writing 60:** kept, with the note rewritten to show all three agree on the skill. The award shows close reading and a cited, arguable analysis of a whole work, which is Literature 50 and Reading 55 in substance (Reading's 55 also asks for range, a Shakespeare play and a nineteenth-century novel finished, which the award does not show); Writing's 60 is a regional Gold Key in any category, a higher bar. The old note justified the lower number by narrowing the topic, which does not change the bar.
- **Rung 100 (kept).** A strong MA graduate at 24: a field-list exam, a defended thesis or article, a course or anthology designed, professional public literary work, and rules for AI use. Matches Reading 100 and the packet's top master's graduate. Doctoral work (books of criticism, editions of whole works) is rightly named as beyond 100.
- **Common Core use (fixed).** The order of ideas is fine and cited. But several can-dos followed single standards too closely in wording or in their examples; see finding 1.

## Findings, ranked
1. **Close rewording of Common Core standards (fixed).** Rung 40 head-1 restated RL.9-10.5 (an author's choices about structure, flashback, creating tension or surprise); rung 50 head-2 restated RL.9-10.9 (a later work that "draws on and changes" a source, with Shakespeare and scripture as examples); rung 20 head-1, head-3 and heart-1 followed RL.3.3, RL.3.5 (chapter, scene, stanza "when talking about") and RL.3.6; rung 15 head-2 and hands-1 followed RL.2.4 and RL.2.9, including its Cinderella example. All rewritten in First Rungs' own words with new observable actions and examples (Little Red Riding Hood and Lon Po Po; Greek myth, fairy tale, Shakespeare); mentor checks and "What it looks like" updated to match. IDs unchanged.
2. **MA credential cited a doctoral outcomes page (fixed).** The rung 100 credential and ways-to-learn link used Stanford's outcomes page, whose text is written for the doctoral program. Now Boston University's MA in English, as on Reading. Stanford and Rutgers stay in `sources`, marked as doctoral and used for the shape of the top only.
3. **Scholastic Critical Essay note (fixed).** Rewritten so the 50 / 55 / 60 placements are reconciled on the skill shown rather than on topic.
4. **Reading merit badge note overstated the badge (fixed).** "Each with a short task" was not on the page; the note now lists what the page shows and says the badge does not show rung 30's written response.
5. **IB works in translation (fixed).** The page does not say translation is required; source note and dossier now say what it does say.
6. **Near-duplicate can-dos with Reading at 70 and 100 (open; for the ruling).** Left as they are; under option (a) Reading's top rungs would point here, under (c) they go. Dossier no longer claims the wording was kept apart.
7. **Award levels for Scholastic (unverified here).** Relied on the Reading and Writing reviews.

## Ruling for Jordan (final text)
**Question:** Reading and Literature both climb to an MA in English at 100, and several of their can-dos at 70 and 100 are nearly the same. How should the two divide literary study?
- **(a)** Keep both. In a minor version of Reading, trim its scope to reading for meaning, reading widely and the first steps of literary study, and have its rungs 70 to 100 name Literature as the fuller ladder for advanced literary study; Reading keeps its rungs, can-do IDs and credential placements.
- **(b)** Keep both unchanged and accept the overlap; a learner may show the same work for both.
- **(c)** Make Literature the only ladder for literary study and end Reading at 60, which removes Reading's rungs 70 to 100 and their IDs (a major version of Reading).

**Recommendation: (a).** It gives families one clear home for advanced literary study, keeps every live Reading ID, and costs one minor version of Reading after Literature merges.

## Follow-ups for shared files
- ICON-MAP row `literature,literature`.
- `feeds` back-link from Reading (`related_ladders.feeds: [literature]`).
- If the ruling goes to (a), a Reading minor version (scope text and pointers at 70 to 100).

## Ready to merge
Yes, as a Draft. The ruling does not block merging.
