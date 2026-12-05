# Review: Interviewing 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #207, branch `parallel-10/interviewing`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 failures), `npm run check` (140 ladders, all pass) and `node site/build.mjs` (140 ladders, 1159 rung pages) pass after the fixes. `api/_ladders.js` is unchanged. The ladder shares the existing Journalism icon (`icon: journalism`).
2. **Format.** Four named rungs (Good Questions, An Interview for a Story, Experts and Officials, Hard Interviews), four can-dos each, head, hands and heart on every rung. IDs use the rung order (`interviewing-3-hands-2`). Every can-do starts with "Can", is yes/no observable and has a mentor check. Required headings present; every rung has three or more kinds of ways to learn. No ages, percentages, points, "kid"/"kids", Patrol Family words or hype. The merit badges appear only as Scouting America programs and sources, never as First Rungs' own titles. Version 1.0.0, status draft, credits name First Rungs.
3. **Sources.** Six web uses (five page fetches, one search):
   - NPR Training, "When interviewing sources, transparency is the key to trust": explain how the interview works, set ground rules (on the record, off the record, background) and say how the interview may be used. Matches rung 3.
   - NPR Training, "Feign ignorance, demystify the mic and other audio interview tips": goals per source, putting the person at ease with the equipment, asking them to explain plainly. Matches rung 2 and the plain-words follow-up at rung 3.
   - GIJN, "The art of the interview": an excerpt from an International Press Institute guide. It covers preparation, focus, starting softer and being polite but persistent; it does not treat accountability interviews as such. Source note corrected (finding 5).
   - USC Annenberg Center for Health Journalism, "Keep these seven lessons in mind when interviewing trauma survivors": let the survivor lead and skip questions, informed consent about purpose and placement, patience, humanity before story, resources, self-care. Matches rung 4 hands-2.
   - SPJ Code of Ethics at `spj.org/ethicscode.asp`: client error again (it also failed at the Journalism review). A search shows the SPJ site now lists the code at `spj.org/spj-code-of-ethics/`; the link is replaced here. The new address was found by search and not opened: unverified.
   - Reused from live ladders and checked at their reviews, not reopened: Journalism and Genealogy merit badge pages, StoryCorps question page and channel, Oral History Association best practices, RCFP recording guide, Audacity, PBS NewsHour Student Reporting Labs.
4. **Originality.** Can-dos and bodies are First Rungs' own wording. Nothing is copied from NPR, GIJN, the Center for Health Journalism, SPJ or the merit badge requirements.
5. **Automation check.** Sound. Transcription and question suggestions are left to tools; listening, following up, judging an evasive answer, agreeing terms and care with hurt people stay with the learner, and quotes are checked against the learner's own recording.

## Points checked hardest
- **Overlap with Oral History: acceptable after one fix.** Oral History is about recording life stories for an archive (releases, indexes, deposit, a narrator's right to restrict). Interviewing is about gathering information for reporting and research (terms, officials, comparing accounts, right of reply). Rung 1 head-1 nearly repeated `oral-history-1-head-1` (open versus yes-or-no question); it now adds leading questions, which matter for reporting and set the two apart. Rung 4's trauma care and "what cannot be promised" touch Oral History rung 4, but in a news setting (control over the final story, quote checks), which is a fair parallel, not a copy. The scope now names what stays with Oral History.
- **counts_toward Family History 30: justified after one fix.** That rung asks for an interview plan with open questions and follow-ups, a full recorded interview and a labelled recording. The draft had no labelling; rung 2 hands-2 now labels the recording with who, when and where, so the rung is met whole, as with Oral History.
- **counts_toward Journalism 25: justified as the interviewing side of that rung.** Journalism 25 is where interviews outside the family, two or more sources, exact quotes and a right of reply first come together; this ladder covers all of those (rungs 2 to 4). It does not teach feature writing or photo captions, which are climbed on Journalism, as Sewing Basics and Oral History count toward rungs whose other strands sit on the field ladder. The top rung reaches the interviewing can-dos of Journalism 40 (`journalism-40-head-1`, `-hands-2`) and points next to Journalism 50, but 40's beat, press-law and style can-dos are not met, so 25 is right and 40 would overclaim. The scope and dossier now say this.
- **Safety notes against the merged Journalism notes: did not match; fixed.** Rung 2 said "a parent or adviser knowing who, where and when", looser than Journalism 25 (arranged through a parent, teacher or adviser; a public place or that adult present; contact through that adult; never someone known only from the internet). It now follows Journalism 25, keeping "online through a school or club program". The recording note now matches Journalism 40 (consent, recordings kept private). Rung 4 covered planning but not publication; it now adds Journalism 50's rule (a story that could harm a reputation goes through the adviser, with legal review when needed). The trauma can-do had a body note but no front-matter safety entry; one is added, with Oral History rung 4's rule that a disclosure of harm goes to the adult.

## Findings, ranked
1. **Rung 2 safety looser than Journalism 25 (fixed).** Aligned, and the rung 2 example now has the adviser set up the interview.
2. **Rung 4 trauma can-do without a safety entry; accountability note silent on publication (fixed).** Entry added; Journalism 50 publication rule added.
3. **Family History 30 not met whole (fixed).** Recording label added to rung 2.
4. **Rung 1 head-1 duplicated Oral History (fixed).** Now open, yes-or-no and leading questions.
5. **GIJN source note overstated (fixed).** Now names the International Press Institute excerpt and what it covers.
6. **SPJ link dead (fixed here, unverified).** Replaced with `spj.org/spj-code-of-ethics/`.
7. **counts_toward reasoning not stated (fixed).** Scope and dossier explain 25 and 30, and why not Journalism 40.

## Fixes made
- `ladders/interviewing/ladder.yaml`: scope (Oral History boundary, counts_toward reasoning), GIJN source note, SPJ link.
- `ladders/interviewing/rungs/good-questions.md`: head-1 and its mentor check; Not yet.
- `ladders/interviewing/rungs/interview-for-a-story.md`: hands-2 adds the recording label; both safety entries and the Safety section aligned with Journalism 25 and 40; example adjusted.
- `ladders/interviewing/rungs/experts-and-officials.md`: SPJ link.
- `ladders/interviewing/rungs/hard-interviews.md`: accountability safety entry extended (Journalism 50); trauma safety entry added; Safety section; SPJ link.
- `ladders/interviewing/CHANGELOG.md` and `docs/dossiers/interviewing.md`: updated to match.

## Follow-ups
- The SPJ link `https://www.spj.org/ethicscode.asp` is used on seven other live ladders (Journalism among them) and returns an error; replace it with `https://www.spj.org/spj-code-of-ethics/` once opened. The search also shows a newly approved SPJ Code; ladders that describe its principles should be checked against it.
- `interviewing` is already in Journalism's `feeds`. Add `interviewing` to `feeds` on Family History if wanted (consolidation pass).

## Ready to merge
Yes, as a Draft. No new Safety Gate: the notes follow the Journalism notes already held for Jordan (batch-10 "Held for Jordan", option (a) recommended) and Oral History rung 4.
