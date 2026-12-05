# Review: Storytelling 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #176, branch `parallel-10/storytelling`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 failures), `npm run check` (112 ladders, all checks pass), `node site/build.mjs` (112 ladders, 975 rung pages). `api/_ladders.js` unchanged.
2. **Format.** Skill ladder with four named rungs: Retell a Tale, Tell It Alive, Shape It for the Listeners, Tell for an Audience. Each rung has 4 or 5 can-dos with head, hands and heart present, IDs `storytelling-<order>-<facet>-<n>`, each starting "Can" with a mentor check. Required headings present. No ages, percentages, points, "kid(s)", Patrol Family idiom or hype words. Credit is First Rungs. Scope cleanly hands writing to Creative Writing, reading a text aloud to Reading Aloud, recorded interviews to Oral History and scripted roles to Theater Acting.
3. **Rung logic.** Retelling a heard tale in order, then a true personal story without notes, then adapting for listeners and telling a collected family story with credit, then a planned set for strangers at a public event plus coaching a newer teller. Each is a real step up, and the bottom rung is an open entry point for the many learners at rungs 0 to 30.
4. **Calibration against Public Speaking 10 to 30, Creative Writing 5 to 30 and Family History 10.** The top rung meets Public Speaking 20 (a talk in order with an ending, a clear voice at a pace listeners follow, listening to other speakers and saying what worked) and sits below Public Speaking 30, which adds a demonstration with a visual aid and answering questions. Creative Writing was not met (finding 1). Family History 10 asks for a pedigree chart, which this ladder does not test, so the draft rightly claims no Family History rung.
5. **Sources.** Opened: National Storytelling Network home page, its YES mentoring page, The Moth Education Program, and Project Gutenberg's The Aesop for Children (added). Reused links already live in other ladders were not reopened and are unverified in this review: StoryCorps question list, Storyline Online, Pixar in a Box, Audacity. The Communication merit badge page was not opened (unverified); it is cited only as a related program, never as First Rungs' own.
6. **Originality.** Can-dos, summaries and bodies are First Rungs' own wording; nothing copied from the network, The Moth or StoryCorps.
7. **Safety.** No Safety Gate, correctly: telling stories aloud carries no special physical risk. The real risk is respect for other cultures' and families' stories, handled by can-dos on credit and permission at rungs 1 and 3.
8. **Automation check.** Sound. AI tools generate stories on request; rung 4 asks the learner to judge a generated version against their own live telling. Reading a room, adjusting live and coaching stay human.
9. **Icon.** `icons/storytelling.svg` follows brand/ICONS.md: 48 grid, ink line at 2.25, round caps, no fills, `<title>` set. It reads at 24 px as a person and a star. It had two green ideas (speech arcs and star); fixed (finding 4). Not confusable with Public Speaking (person at a lectern with green sound arcs) or Oral History (microphone and green speech bubble) once the arcs are ink: no lectern, no microphone, no bubble, and the green element is the star.

## Findings, ranked
1. **Creative Writing 20 not met (fixed).** Creative Writing 20 asks for a written story with dialogue and written poems in two forms; the dossier itself said these are "only partly shared". Every Creative Writing rung from 5 up asks for written or drawn work, so no rung is fully met. The claim was removed; Creative Writing stays under `feeds`, and the top rung's `next` now points to Creative Writing 25 (a true story from the learner's own life, written with scene and detail), the most natural bridge from personal telling. The Creative Writing review expected this ladder to count toward it; the Coordinator may restore a claim if partial credit is ruled acceptable, but as written the rule is "the field rung its top rung fully meets".
2. **YES mentoring program misdescribed (fixed).** The draft said it pairs youth tellers with mentors. The page describes a program for adults who want to use storytelling in their work with youth, mentored by volunteer educators and storytellers. Removed from sources and from ways to learn at rungs 1 and 4. Rung 1 lost its only `program` kind, so The Aesop for Children (Project Gutenberg, free, public domain in the USA) was added as a `book`; it fits the rung's fables.
3. **The Moth and the network overstated (fixed).** The Moth Education page speaks of true, personal narratives for high school and college students and teacher training; it does not mention coaching or telling without notes. The network's home page lists events, awards, accreditation and "What Is Storytelling?", not resources for teachers or telling in schools. Titles, `used_for` notes and the dossier now say only what the pages say.
4. **Icon had two green ideas (fixed).** The speech arcs and the star were both Rung Green; with green arcs it also echoed Public Speaking's green sound arcs. The arcs are now ink at `opacity=".55"`; the star is the one green idea.
5. **Rung 4 heart can-do did not cover listening to others (fixed).** Public Speaking 20 asks the learner to listen without interrupting and say what each speaker did well. `storytelling-4-heart-1` now asks the learner to keep to time and the rules, listen to the other tellers without interrupting, and tell one of them something that worked. Group-discussion rules (Public Speaking 20 hands-3) are not tested, as at Debate Basics and Reading Aloud, which make the same claim.
6. **Rung 1 prerequisite was circular (fixed).** It required Public Speaking 10, which already includes retelling a short story in order; rung 1 is now an open entry with no prerequisite.
7. **Summaries were one sentence (fixed).** Each rung summary is now two sentences naming "the learner", as the packet asks.
8. **Spelling (minor, not changed).** "practise", "organiser". No house rule yet; leave for Brand.

## Fixes made
- `ladders/storytelling/ladder.yaml`: Creative Writing removed from `counts_toward`; YES source removed; National Storytelling Network and Moth `used_for` notes corrected.
- `ladders/storytelling/rungs/retell-a-tale.md`: prerequisite removed; YES link replaced by The Aesop for Children (book); network link retitled; summary expanded.
- `ladders/storytelling/rungs/tell-it-alive.md`, `shape-for-listeners.md`: Moth and network titles corrected; summaries expanded.
- `ladders/storytelling/rungs/tell-for-an-audience.md`: `storytelling-4-heart-1` reworded and its mentor check with it; YES link removed; `next` to Creative Writing 25; titles corrected; summary expanded.
- `docs/dossiers/storytelling.md`: sources, counts-toward reasoning, icon description and sources-opened list corrected.
- `ladders/storytelling/CHANGELOG.md`: counts-toward line corrected.
- `icons/storytelling.svg`: speech arcs to ink at reduced opacity; star alone in green.

## Follow-ups
- Consolidation pass: add `storytelling` to `feeds` on Public Speaking, Creative Writing, Family History and Oral History; append `storytelling,storytelling` to `brand/ICON-MAP.csv`.
- Batch file line 8 names Creative Writing and Family History as counts-toward targets; neither rung is fully met. The batch owner should record the verdict with that note.

## Ready to merge
Yes, as a Draft. No Safety Gate and no ruling needed.
