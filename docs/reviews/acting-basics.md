# Review: Acting Basics 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #187, branch `parallel-06/acting-basics`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (0 failures), `npm run check` (116 ladders, all pass) and `node site/build.mjs` (116 ladders, 1014 rung pages) pass before and after fixes. CI on the pull request passed, so no merge of main was needed. The branch changes only `ladders/acting-basics/`, `docs/dossiers/acting-basics.md` and now this review; it has no icon of its own and uses `icon: theater-acting`.
2. **Sources.** Opened: LAMDA Graded Examinations in Performance syllabus (acting levels and RQF levels, Grades 1 to 3 content: confirmed, with corrections below); Scouting America Theater merit badge (safety, stage terms, pantomime, three play reviews, a one-act play, three of ten hands-on options: confirmed); International Thespian Society (Junior Thespian is the middle school designation, earned through a points system: confirmed); AATE (national standards resources, K-8, high school and youth theatre networks, plays for young audiences: confirmed); Open Library Respect for Acting (Uta Hagen): confirmed; Folger free complete works: confirmed; RSC YouTube channel: confirmed; Backstage YouTube channel: wrong (see findings). Not opened this review, reused from live ladders: LAMDA acting suite page, SDSU 4-H Drama and Theater, RSC Learning, National Theatre YouTube, Open Library pages for Shurtleff (fetch failed), Berry and Spolin.
3. **Originality.** Can-dos and bodies are First Rungs' own wording. The badge is cited as a youth source and a program link only, never as a credential or title of this ladder; its pantomime requirement (a counselor-chosen scenario) and stage-terms list are not reworded here. Several can-dos restate Theater Acting can-dos closely; that is First Rungs' own text and is how counts_toward is shown.
4. **Template and voice.** Four named rungs, 3 to 6 can-dos each (6, 5, 6, 6 after review), head, hands and heart on every rung, every can-do starts with "Can" and has a mentor check. IDs use the rung order. No kid/kids, hype, exclamation marks, ages, percentages, dates or Patrol Family words.
5. **Calibration.** Voice and Body, Stage and Script, Wants and Listening, Monologue and Audience is a sound order and each rung is a real step.
6. **Safety.** No can-do needs a qualified adult beyond a program's director; stage combat, slaps, falls and lifts are out of scope at every rung. Safety entries on 1-hands-3, 2-hands-1, 3-hands-1 and (added in review) 4-hands-3 match the Theater Acting rung 20 and 50 entries and the Technical Theater stage-hazard line.
7. **Automation check.** Sound: line-learning apps are one method the learner judges; choosing and explaining a monologue, listening live and taking a redirection stay human.

## Points checked hardest
- **counts_toward theater-acting 30: right, after one fix.** Every can-do of Theater Acting 10, 20 and 30 was checked against this ladder. Rungs 20 and 30 are met whole, most of them by near-identical can-dos (stage areas and script parts, back-row projection, character movement, lines and cues, warm-up with what each part is for, blocking note written and repeated, memorized monologue, want and obstacle, kind specific notes). Rung 10 had one gap: 10-heart-1 (add an idea to a group scene and build on a partner's idea instead of blocking it) was mapped to 3-hands-1, which is about reacting to a partner's lines, not offering or accepting ideas. Added `acting-basics-3-heart-2` (offer an idea in rehearsal and try a partner's idea fully before arguing for their own). 10-head-1 (retell a story, say what a character wanted) is fairly covered by 3-head-1 and 3-head-2. Rung 40 is not met (play reviews, a major role through a full run, a wordless story), so 4's `next` to Theater Acting 40 is right.
- **The mime can-do (1-hands-4): fair.** It exists to meet Theater Acting 10-hands-2, but mime is a standard first acting skill: the scope names it, the 4-H drama project lists pantomime, and the Theater badge requires one. It fits the Voice and Body strand and keeps rung 1 at six can-dos.
- **LAMDA Grades 1 to 3 mapped to rung 4 by name: fair as a proposal, corrected.** The syllabus confirms Grades 1 to 3 are RQF Level 1, two scenes from memory, set scene plus own choice, solo, duologue or combined. Two details were wrong or missing: each scene is two to three minutes (longer than the rung's one-minute example), and the questions differ by grade (Grade 1 asks location, what the character would wear and feelings; Grades 2 and 3 add what happens). Note and dossier corrected; the note now says Grade 3 may read slightly above the rung.
- **Junior Thespian at rung 4: consistent.** It matches the same credential at Theater Acting 30, where this ladder counts. Induction is by points for theater work (acting or technical), so as at Theater Acting it is a readiness proposal, not an equivalence.
- **Respect for Acting link: confirmed** (OL15844855W is Uta Hagen's Respect for Acting).
- **Originality vs the Theater merit badge: clear.** The badge is broader (reviews, playwriting, design and technical options) and sits at Theater Acting 40; this ladder borrows topics, not wording, and does not list the badge as a credential.
- **Safety Gate: not needed.** The drafter proposed one on staged contact, stage hazards and youth protection. Nothing on this ladder opens a new risk: all staged violence is excluded at every rung, contact is limited to agreed simple touch with an adult director present, stage checks rest with the program's adult, and youth protection follows the program's own rules. These are the same rules already pending in the Theater Acting gate (staged contact, fight director, platforms and fly rails) and the Technical Theater gate, at a stricter level. A one-line note under the Theater Acting entry is enough.

## Findings, ranked
1. **Rung 10 gap in counts_toward (fixed).** Theater Acting 10-heart-1 was not met; added `acting-basics-3-heart-2`, with matching Summary and Not yet lines, and the dossier mapping updated.
2. **Wrong video link (fixed).** `https://www.youtube.com/@Backstage` is a musical theater fan channel (The Really Useful Group), not Backstage the casting publication. Replaced under rung 4 with the RSC channel. The same link sits on Theater Acting rungs 50, 70 and 80 (follow-up; not changed here).
3. **LAMDA details (fixed).** Scene length and per-grade questions corrected in the crosswalk note, source note and dossier.
4. **Rung 4 safety list empty while its two-person scene is performed on a stage (fixed).** Added a safety entry for `acting-basics-4-hands-3` and aligned the Safety body.
5. **Dossier (fixed).** Respect for Acting marked confirmed; the reviewer request removed.
6. **LAMDA and Junior Thespian mappings remain proposals** for a theater educator to confirm (open, not blocking).

## Fixes made
- `ladders/acting-basics/rungs/wants-and-listening.md`: new can-do 3-heart-2; Summary and Not yet lines.
- `ladders/acting-basics/rungs/monologue-and-audience.md`: Backstage replaced by RSC channel; safety entry for 4-hands-3; Safety body aligned.
- `ladders/acting-basics/ladder.yaml`: LAMDA crosswalk note and source note corrected.
- `docs/dossiers/acting-basics.md`: rung 10 mapping, LAMDA paragraph, sources list.

## Ready to merge
Yes, as a Draft. No new Safety Gate; the Theater Acting gate covers this ladder.
