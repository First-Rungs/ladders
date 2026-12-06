# Review: Screenwriting 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #464, branch `parallel-10/screenwriting`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (168 pass, 0 failures), `npm run check` (373 ladders, all checks passed) and `node site/build.mjs` (373 ladders, 2841 rung pages) pass before and after the fixes. `api/_ladders.js` is unchanged.
2. **Format.** Four named rungs (First Scenes, A Short Script, Rewrites and Table Reads, A Script on Screen), with three or four can-dos each and head, hands and heart on every rung. IDs use the rung order (`screenwriting-3-hands-2`). Every can-do starts with "Can", is yes/no observable after the fixes and has a mentor check. No ages, percentages, points, "kid(s)", Patrol Family idiom or hype words. Required headings present. Version 1.0.0, status draft, credit "First Rungs". `icon: filmmaking` matches `icons/filmmaking.svg`. Every rung keeps at least three kinds of ways to learn after the fixes.
3. **Rung logic.** A short scene in script form read aloud, then a short script from the learner's own life with a clear story shape, then adaptation between prose and script with table reads and rewrites, then a logline, synopsis and a ten- to fifteen-page screenplay taken into production or a contest. Each is a real step up; the top sits well inside the Explore zone.
4. **Sources opened (4 pages).** StudioBinder "How to Format a Script": explains scene headings, action, character cues and dialogue, alongside keyboard shortcuts for StudioBinder's own software. StudioBinder "Intro to Screenwriting": a free six-lesson course on using StudioBinder's own screenwriting software (create, import, sync, export), not the craft; removed. Writers Guild Foundation "Where to Read Film and TV Scripts Online": lists script libraries; the Foundation is an independent nonprofit; no content ratings. Trelby: free, multiplatform screenwriting software under the GPL; no release date shown. **Unverified this review:** Pixar in a Box (live on Creative Writing, Video Editing and Comics and Cartooning), Into Film (live on Filmmaking and Online Video Making), Moviemaking merit badge page (live on Filmmaking and Video Editing).
5. **Originality.** Can-dos and bodies are First Rungs' own wording. Rung 1 head-1 closely follows Creative Writing 25 head-1, which is First Rungs' own text and supports the count. The merit badge appears only as a cited Scouting America program, never as a First Rungs title.
6. **Automation check.** Sound. AI can draft a script from a prompt; the ladder asks for scripts from the learner's own life, table reads and rewrites the learner leads, work with a real film group, and a plain account of any AI use.
7. **Safety.** No Safety Gate needed for writing. Filming falls under the Filmmaking ladder's safety notes.

## Points checked hardest
- **counts_toward Creative Writing 25: honest, all five can-dos met.** `creative-writing-25-head-1` (kinds of creative writing) by rung 1 head-1; `-hands-1` (a true story from their own life with scene and detail) by rung 2 hands-1, whose mentor check now matches the Creative Writing check; `-hands-2` (a short scene as a script) by rung 1 hands-1; `-hands-3` (punctuated dialogue in a story) by rung 3 hands-1; `-heart-1` (changing a draft after feedback) by rung 3 hands-2. Creative Writing 30 asks for a complete prose short story, which this ladder does not require, so 25 is right even though rungs 2 to 4 cover the rest of rung 30 (story shape, feedback, entering a contest). Filmmaking 30 needs shooting and editing, so it is a fair `next`, not a count.
- **Produced scripts for young readers (fixed).** The Writers Guild Foundation list points to libraries of produced film and TV scripts, many written for adult audiences, with no ratings. The link title now says a parent or mentor picks the scripts.

## Findings, ranked
1. **StudioBinder course was a product tutorial (fixed).** "Intro to Screenwriting" teaches StudioBinder's own software, not screenwriting; removed from rungs 1, 2 and 4.
2. **StudioBinder format guide mislabelled (fixed).** Retitled "How to Format a Script", noting that it also teaches the publisher's software shortcuts, and relabelled `article`, which keeps three kinds on rung 2.
3. **Writers Guild Foundation title and content note (fixed).** Now "Where to Read Film and TV Scripts Online", with the parent or mentor note.
4. **Rung 1 heart-1 not observable (fixed).** "Listen to how it sounds" is now "name a line they would change after hearing it", with a matching check.
5. **Rung 4 hands-2 wording (fixed).** "Can see their script filmed" is now "Can take their script into production with a school or club film group, or submit it to a youth screenwriting contest or festival."
6. **Thin mentor checks (fixed).** Rung 2 hands-1 now asks where the learner slowed down to show a moment; rung 4 heart-1 now checks the credits and asks how AI tools were used.
7. **Contest entries (minor, not changed).** Youth contests ask for names and contact details; a parent handling the entry is ordinary care, not a gate.
8. **Bundled can-do (minor, not changed).** Rung 3 hands-1 asks for adaptation in both directions; both halves are observable and the second carries the Creative Writing 25 dialogue count.
9. **A neutral format guide (minor).** The only format guide is from a software publisher; an expert reviewer may prefer a school or nonprofit guide.

## Fixes made
- `ladders/screenwriting/rungs/first-scenes.md`: heart-1 text and check; format guide title and kind; software tutorial removed.
- `ladders/screenwriting/rungs/a-short-script.md`: hands-1 check; format guide and Writers Guild Foundation titles; software tutorial removed.
- `ladders/screenwriting/rungs/rewrites-and-table-reads.md`: format guide and Writers Guild Foundation titles.
- `ladders/screenwriting/rungs/a-script-on-screen.md`: hands-2 text; heart-1 check; software tutorial removed.
- `ladders/screenwriting/ladder.yaml`: source titles and notes.
- `ladders/screenwriting/CHANGELOG.md` and `docs/dossiers/screenwriting.md`: review fixes and sources opened.

## Follow-ups
- `feeds` back-links from Creative Writing and Filmmaking to `screenwriting`, if wanted.
- ICON-MAP row `screenwriting,filmmaking`.

## Ready to merge
Yes, as a Draft. No Safety Gate or ruling is needed.
