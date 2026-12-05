# Review: Disability Awareness 1.0.0 (skill ladder)

Reviewed by the Independent Review (a separate agent that did not write the draft). Pull request #278, branch `parallel-08/disability-awareness`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `node tools/check.mjs` (209 ladders, all pass), `node site/build.mjs` (209 ladders, 1685 rung pages) pass before and after fixes.
2. **Format.** 4 named rungs, 17 can-dos (4, 4, 4, 5). Head, hands and heart on every rung. IDs use the rung order (`disability-awareness-3-hands-2`). Every can-do starts with "Can", is observable and has a matching line under "How a mentor checks it". No ages, points, percentages, "kid", hype or Patrol Family words. The only date is the changelog version line.
3. **Sources opened (5).** Scouting America merit badge page (etiquette, person-first language, assistive aids, service animals, two-site access visit, myths, careers, and an awareness-activity option): confirmed. ADA National Network checklist project page: exists and links to the checklist, but does not itself list the checklist areas or name its authors. Penguin Random House, Disability Visibility (Adapted for Young Adults): confirmed; essays all by disabled people; imprint is Ember, not Delacorte. Special Olympics Unified Sports (people with and without intellectual disabilities on one team): confirmed. CDC "Disability Impacts All of Us": now says "more than 1 in 4" U.S. adults. **Unverified:** ADA.gov home page; the Teaching ladder link (internal).
4. **Originality.** Rung text is First Rungs' own wording; nothing tracks the badge requirements' phrasing. The badge is cited as a source and a way to learn, never used as ours. The ladder name is the generic subject name, singular, not the badge title.
5. **Automation check.** Fine. AI can draft checklists and adaptation ideas; the can-dos ask the learner to ask the person, check real places and change how a group behaves.

## Points checked hardest
- **Respectful language: good, one fix.** The ladder teaches both person-first and identity-first language and defers to the person's preference; its own prose uses "disabled people" consistently and never "special needs", "wheelchair-bound" or "suffers from". Pity is named as a not-yet sign. Simulation activities are declined with a stated reason. Fix: rung 4 heart-1 grouped "a quiet, struggling or disabled participant", which reads as if disability means struggling; now "every participant, whether quiet, struggling or disabled".
- **CDC figure: fixed.** "Counts up to one in four" understated and misquoted the current page; now "more than one in four adults ... have some type of disability". "Every learner has disabled classmates" overclaimed; now "most learners will have".
- **ADA claim: fixed.** "What the ADA requires of public places" was loose (Title II covers state and local government, Title III businesses open to the public, and "public places" is neither). Now: a civil rights law protecting disabled people from discrimination, including by public services and businesses open to the public. Modest and accurate at this rung.
- **Calibration vs Teaching 15: holds.** Rung 4 carries all four Teaching 15 can-dos (head-1 widened to "learn and take part in different ways", heart-1 widened to every participant), with the same safety entry, plus an adaptation can-do. Same placement as Teaching a Skill. `counts_toward` stays at Teaching 15.

## Findings, ranked
1. **CDC figure out of date and softened (fixed).**
2. **ADA can-do imprecise (fixed).**
3. **Rung 4 heart-1 wording grouped disability with struggling (fixed).**
4. **Adult involvement only in body text (fixed).** Rung 2 hands-1 and hands-2, rung 3 hands-1 and hands-2, and rung 4 hands-3 needed a parent or the adult in charge but had no `safety` entry; added.
5. **Wrong imprint (fixed).** Delacorte Press changed to Ember in the source and all four ways-to-learn entries.
6. **ADA Checklist source over-described (fixed).** The opened page does not list checklist areas or name IHCD; publisher and `used_for` now say only what the page supports. Rung 3's "quiet or sensory spaces" goes beyond the ADA checklist; acceptable as First Rungs' own checklist, flagged for expert review.
7. **ways_to_learn are repetitive (minor, not changed).** The same four links recur on every rung; each rung still has 3 distinct kinds. An expert may add rung-specific resources.
8. **Disabled reviewers (open).** As the dossier says, people with disabilities should review the language before promotion beyond Draft.

## Fixes made
- `ladders/disability-awareness/ladder.yaml`: why_it_matters, CDC and ADA Checklist source notes, imprint.
- `ladders/disability-awareness/rungs/check-accessibility.md`: head-1 ADA wording, not-yet wording, two safety entries, imprint.
- `ladders/disability-awareness/rungs/include-and-advocate.md`: heart-1 wording, hands-3 safety entry, imprint.
- `ladders/disability-awareness/rungs/learn-from-people.md`: two safety entries, imprint.
- `ladders/disability-awareness/rungs/respectful-words-and-ways.md`: imprint.
- `docs/dossiers/disability-awareness.md`: safety line and sources opened.

## Safety Gate for Jordan
None. Supervised conversations, public-place checks and an adult-run group session carry everyday risk only, and each is flagged in `safety`.

## Ready to merge
Yes, as a Draft. Follow-ups for shared files: no ICON-MAP row for `disability-awareness` (add `disability-awareness,teaching`); `feeds` lists `teaching-a-skill`, a sibling skill ladder, which the Coordinator may drop; the catalog parent Counseling and Social Work has no ladder yet.
