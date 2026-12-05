# Review: Local History 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #259, branch `parallel-10/local-history`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `npm run check` (194 ladders, all pass) and `node site/build.mjs` (194 ladders, 1569 rung pages) pass before and after the fixes. `api/_ladders.js` is unchanged.
2. **Format.** Four named rungs (Then and Now, Local Sources, A Local History Project, Sharing a Place's History), each with a file and `order`. Four to five can-dos per rung after the fixes, with head, hands and heart on every rung. IDs follow `local-history-<order>-<facet>-<n>`. Every can-do starts with "Can", is observable and has a mentor check. No ages, percentages, points, "kid(s)", Patrol Family idiom or hype words. Required headings present; three or more kinds of ways to learn on every rung. One contraction inside a can-do ("doesn't") is gone.
3. **Rung logic.** Noticing markers and then-and-now views, then tracing one place through several kinds of sources with a checked timeline, then a question-led project that weighs accounts and adds missing voices, then contributing to the public record with a heritage partner. Each is a real step.
4. **Calibration against neighbours.** The draft set `counts_toward` History 40 while its own dossier said History 40's causation and steelman can-dos were not tested; the online-checking can-do was also only implied. A skill counts toward a rung its top rung fully meets, so this was an overclaim (finding 1). Lowering to History 30 would not work either: History 30's context and own-terms can-dos are not met. The review added three can-dos so History 40 is now met whole (mapping in the dossier). The top rung sits below History 50, which asks for months of research, revision after criticism and an annotated source list; `next` to History 50 is right. Beside the other heritage skills, Record Research counts toward History 30 and Oral History toward Family History 30; Local History at History 40 is fair, because its rung 3 is a full argued project and rung 4 adds public contribution. Scope boundaries with Record Research, Oral History, Family History and Archives and Records are clear and do not overlap.
5. **Sources.** Opened by the review (4 pages):
   - American Heritage merit badge (Scouting America): live; requirements cover the National Register, mapping local historic points, a local event or the town's origins, and interviews. The ladder cites it as a program and does not use its title as its own.
   - The Historical Marker Database: live; the public can add markers, photos and corrections, reviewed by editors. Rung 4's "marker database entry" is accurate.
   - Sanborn Maps collection (Library of Congress): live; fire insurance maps showing building materials, storeys and use. Rung 2's use is accurate.
   - National Park Service, How to List a Property: live; owners, historical societies and individuals may nominate through the State Historic Preservation Office, and listing places no restriction on a private owner without federal involvement. Rung 4 head-1 ("what protection, if any") is accurate.
   - Not reopened, already live in other ladders: Chronicling America, National History Day contest, Getting Started with Primary Sources, National Archives document analysis worksheets, AASLH, Oral History Association best practices, Crash Course Navigating Digital Information. Unverified by this review, accepted because they pass in live ladders.
6. **Originality.** Can-dos and bodies are First Rungs' own wording; nothing is copied or closely reworded from the merit badge or other sources.
7. **Automation check.** The dossier said AI summaries of a town's history are quick and often wrong, but no can-do asked the learner to check one. Rung 2 hands-3 now asks the learner to trace an online or AI-written claim to a primary source. Finding missing voices, comparing accounts and working with a community partner stay human.
8. **Safety.** Low risk; no Safety Gate needed. Every safety entry names a can-do on its own rung (checked): `local-history-2-heart-1` (derelict buildings, railway land, private property), `local-history-3-hands-2` (walking tour routes and supervision), and `local-history-4-hands-2` (added: a parent or guardian knows the partner organisation; meetings in public or staffed settings). Rung 3 now has a Safety section to match its entry. Rung 1's conversation with an older person is now limited to a relative or a neighbour the family knows.
9. **Icon.** Shares the History icon (`icon: history`), appropriate for a natural first step into History.

## Findings, ranked
1. **Counts-toward overclaim (fixed).** History 40 was not met whole. Added `local-history-2-hands-3` (trace an online or AI-written claim to a primary source; History 40 hands-2), `local-history-3-head-2` (one event coming first does not prove it caused the next; History 40 head-2) and `local-history-4-heart-2` (state an opposing view of the town's past fairly; History 40 heart-1). `local-history-3-hands-2` now asks for a clear claim and evidence from several sources (History 40 hands-1). Summaries and Not yet lines updated to match.
2. **Automation claim not in a can-do (fixed).** Covered by the new rung 2 hands-3.
3. **Rung 1 heart can-do (fixed).** "Can say 'the sign doesn't tell us'" was a phrase, not an observable capability, and used a contraction. Now: point out something a marker leaves out and ask a question the sign does not answer.
4. **Safety notes (fixed).** Rung 4 hands-2 had none for work with an outside organisation; one added with a Safety section. Rung 3 had an entry but no Safety section; added. Rung 1 hands-2 narrowed to people the family knows.
5. **Evidence label (fixed).** Rung 3 "mentor- or teacher-attested" is now "mentor-attested", from the three evidence levels.
6. **Spelling (minor, kept).** British spellings ("neighbour", "recognised", "organisation"), as in other drafts; no house rule yet.

## Fixes made
- `ladders/local-history/rungs/then-and-now.md`: hands-2 wording, heart-1 and its mentor check.
- `ladders/local-history/rungs/local-sources.md`: new hands-3, summary.
- `ladders/local-history/rungs/a-local-history-project.md`: new head-2, hands-1 grammar, hands-2 claim and evidence, summary, evidence label, Not yet, Safety section.
- `ladders/local-history/rungs/sharing-place-history.md`: new heart-2, safety entry on hands-2, Not yet, Safety section.
- `docs/dossiers/local-history.md`: counts-toward mapping, automation and safety notes, sources opened by the review.

## Follow-ups
- Consolidation pass: add `local-history` to `related_ladders.feeds` (or a related list) on History; Museum Curation and Archives and Records may list it as related when next edited. Record Research already lists it under `feeds`.
- No ICON-MAP row needed beyond `local-history,history` if the map lists shared icons.

## Ready to merge
Yes, as a Draft. No Safety Gate or ruling.
