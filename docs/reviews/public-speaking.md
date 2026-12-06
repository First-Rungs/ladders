# Review: Public Speaking 1.0.0 (new field ladder)

Reviewed 4 Dec 2026 by the Independent Review thread (did not write the draft). Pull request #40, branch `ladder/public-speaking`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (33/33), `node tools/check.mjs` (all pass, 16 ladders) and `node site/build.mjs` (16 ladders, 156 rung pages) pass, before and after the fixes. All 41 URLs were requested: every one answers 200 except scouting.org (two merit badge pages) and nsaspeaker.org, which answer 403 to scripts but load through WebFetch, one YouTube link (429, rate limit) and several Open Library works that timed out from this machine (Open Library was unstable during the run). Checked Open Library IDs match their titles (Public Speaking for Kids, Thank You for Arguing, The Art of Public Speaking, Resonate); the rest should be rechecked by the nightly link check.
2. **Format.** 11 rungs, 0 to 100 by tens. Head, hands and heart on every rung; every can-do starts with "Can", is yes/no and has a mentor check. No ages, percentages or points; "children" does not appear. IDs follow the pattern and none exist on main, so 1.0.0 is right and removing one before merge is allowed. Credit reads "First Rungs, founding maintainer"; no borrowed brand words; no kid data. Safety: none needed (no physical risk); the recording-and-sharing line on each page is the right size.
3. **Sources spot-checked (WebFetch and PDF text).**
   - Utah State MA outcomes: theory (explain, synthesize, apply, critique), inquiry, and messages fitted to audience, purpose and context, adjusted during and reflected on after. Matches rung 100 head-1 and the dossier.
   - Saylor COMM101 syllabus: twelve outcomes as the dossier lists (ethics, critical listening, audience analysis, sources, organization, outlines, delivery, nonverbal credibility, visual aids, communication apprehension). Rung 60 does not reuse its wording.
   - UNI Communication Education & Training Certificate: prepares graduates to teach communication and run training programs. Fits rung 90.
   - Scouting America Public Speaking merit badge: self-introduction, prepared talk with visual aids, impromptu talk on an unseen subject, researched and outlined 8–10 minute speech delivered conversationally, and rules of order (lead a meeting or answer questions). Matches rung 40.
   - NSA CSP: 250 qualifying paid presentations, five qualifying years of speaking income, unedited video (two 20–25 minute or one 40–45 minute). The past-100 placement is right; the note now gives the actual counts.
   - Toastmasters: Pathways levels are numbered 1 to 5, with no names; a completed path earns "Proficient". DTM asks for two paths, a club officer term with training, a year as a district leader, a club mentor or coach role, a club sponsor or a Speechcraft or Youth Leadership program, and a DTM project. Placement at 40 (Levels 1–2), 50 (now Levels 3–4), 60 (Proficient) and 80 (DTM) is reasonable; the DTM note now names all its parts and leaves the officer roles to Leadership.
   - NSDA Honor Society flyer: degrees from Merit (25 points) to Premier Distinction (1,500 points), earned by competing and by service such as judging, coaching or giving a public speech.
   - NSDA High School Competition Events Guide (debate pages): Lincoln-Douglas and Policy have cross-examination; Public Forum has crossfire and grand crossfire; Congressional has questioning periods; World Schools has points of information. Extemp: 30 minutes to prepare, a seven-minute speech, no internet. Rung 50 hands-2 is accurate.
4. **Calibration.** The bottom (0–30) follows the Common Core speaking and listening strands and 4-H demonstrations sensibly; 40 matches the merit badge; 50 the end of high school and competition; 60 a first college course; 70 speaking where real decisions are made; 80 moderating, public debate, hour-long talks and coaching; 90 speaking for an organization, speechwriting and teaching speaking. **Rung 100 was overloaded** (see findings).
5. **Overlap with siblings.**
   - Leadership 40 asks to run a meeting to decisions; Public Speaking 40 hands-3 only asks to make, speak to and vote on a motion. Not a duplicate; kept.
   - Writing has no speechwriting can-do (its 90 is long-form work, structural editing, a second form and workshops). Public Speaking 90 hands-1 (write for another person's voice) is not repeated anywhere; kept.
   - Writing 60 head-1 (how a nonfiction writer's choices fit audience and purpose; its mentor check may use a speech) sits close to Public Speaking 60 head-1 (how a famous speech's structure, language and delivery worked on its audience). The delivery and live-audience focus keeps it distinct; kept. Experts may want one of them to name the other.
   - AI can-dos (60 judge, 90 direct, 100 set rules) parallel Writing's (60, 80) but are about talks and live delivery; fine.
6. **Originality.** Rung 40 against the merit badge, 60 against COMM101 and 100 against the Utah State outcomes: ideas shared, wording and order not reused. Toastmasters is cited by level number only; no project content.
7. **Automation.** Good: the ladder never makes producing a script the top skill; it asks for judging AI drafts (60), directing AI tools and owning the result (90) and setting AI rules plus saying what a live speaker adds (100).

## Findings, ranked
1. **Rung 100 overloaded (fixed).** It asked for a re-booked conference keynote, high-stakes moderation, a public debate won on an audience vote, coaching speakers to keynotes or national runs, and master's-level critique, all at once. Public debate is already at 80, and a before-and-after vote win depends on format, motion and luck more than on skill; deep debate also belongs to the Debate and Rhetoric ladder by this ladder's own scope. `public-speaking-100-hands-3` removed (allowed: not on main). The keynote, moderating and coaching can-dos were reworded to outcomes a top 24-year-old can actually show. Rung 100 now has 5 can-dos; the ladder has 58.
2. **NSDA Honor Society degrees as rung anchors (fixed).** Degrees are earned on points for competing and service, including judging and coaching, so they track time in the activity, not quality; mapping three of them to 50, 60 and 70 implied a skill ladder they do not measure. Removed from the credential crosswalk and from rungs 50, 60 and 70; kept as a note on the NSDA source in ladder.yaml. Rung 70 now shows "None mapped to this rung yet" with a one-line reason.
3. **Rung 50 debate can-do inaccurate for most NSDA formats (fixed).** "Cross-examine" fits only Lincoln-Douglas and Policy. Now: present a case, question the other side in the format's questioning time (cross-examination, crossfire or points of information), and answer their best point in rebuttal. Mentor check updated.
4. **Toastmasters Level 4 unmapped (fixed).** Rung 50 now covers Levels 3 and 4; "level names" changed to "level numbers" since Toastmasters does not name them.
5. **Open Library links unverified from this run (open, minor).** Several timed out; the nightly link check should confirm them.

## Fixes made
- `rungs/100.md`: title "Keynotes, moderates and coaches at master level"; hands-3 (public debate with audience vote) removed; hands-1, hands-2 and heart-1 reworded; summary, example, evidence and mentor checks updated.
- `rungs/050.md`: hands-3 and its mentor check corrected; Honor Society credential removed; Pathways Levels 3 and 4.
- `rungs/060.md`, `rungs/070.md`: Honor Society credentials removed.
- `ladder.yaml`: three Honor Society crosswalk entries removed; NSDA sources' notes corrected (degrees as a note only; debate questioning formats); Pathways Levels 3 and 4; DTM and CSP notes made exact; master's note no longer mentions debate.
- `CHANGELOG.md`, `docs/dossiers/public-speaking.md`: matching wording; can-do count 58.
- `ops/LOG.md`, `ops/QUEUE.md`: review verdict recorded.

## Ready to merge
Yes, as a Draft.
