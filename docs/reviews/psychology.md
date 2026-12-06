# Review: Psychology 1.0.0 (field ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Uncommitted worktree changes: `ladders/psychology/`, `docs/dossiers/psychology.md`; uses the existing `icons/psychology.svg`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 fail), `npm run check` (313 ladders, all checks pass), `node site/build.mjs` (313 ladders, 2417 rung pages) pass before and after fixes.
2. **Format.** Fourteen rungs (0, 5, 10, 15, 20, 25, 30, then every 10 to 100), 67 can-dos, 4 to 6 per rung, head, hands and heart on every rung, IDs `psychology-<rung>-<facet>-<n>` with two-digit rungs. Every can-do starts with "Can"; mentor checks are one line each and doable. Required headings present.
3. **Voice.** No "kid(s)" except the proper name Crash Course Kids; no ages, points or percentages; no Patrol Family idiom (grep hits were "permission" and "questions" only); no hype; no company or family app.
4. **Originality.** Can-dos are First Rungs' own wording; nothing follows APA, College Board or Society for Science text closely. No merit badge title or text used.
5. **Calibration.** Matches Biology: ISEF-affiliated fair award at 50, AP (4 or 5) at 60, ISEF finalist at 70, bachelor's at 80, research master's at 100. Local Brain Bee at 40 and national Brain Bee at 60 sit where Biology puts the USABO Open Exam (50) and Semifinal (60) and Science Olympiad (40); no live ladder places Brain Bee, so these stay proposals. APA undergraduate guidelines at 80 fit the bachelor's anchor. `npm run calibration` flags nothing for this ladder. 0 to 30 is fine-grained (rungs at 5, 15, 25) with even steps.
6. **Skill targets.** Rung 10 (attention, emotions and stress, a short practice, a focus log, knowing when to go to an adult) is a sensible top for Mindfulness and Focus, and still reads as a field rung. Rung 15 (memory science plus techniques and spaced self-testing) is a sensible top for Memory Techniques; the dossier rightly warns that a techniques-only skill does not meet it.
7. **Wellbeing rule (WAVE-2 note 8), checked hard.** No rung diagnoses, treats or gives clinical advice; mental health is knowledge only, from 40. Rungs 0, 10, 15, 20, 25, 40, 50, 80 and 100 say where a parent or caregiver goes (pediatrician or family doctor, school counselor or school psychologist, licensed mental health professional, 988, 911). Rung 10 frames the practice as settling attention, not treatment, with stop-and-tell-an-adult. Rung 25 forbids counselling an upset participant and routes it to the supervising adult. Rungs 70 and 80 state that a bachelor's or assistant role does not license assessment or treatment.
8. **Safety Gate at 25 (research with people).** Checked against the Society for Science human participants rules (reopened): assent plus a guardian's written permission for minors, parents see a survey first, a school review board of at least three (educator, administrator, medical or mental health professional), students never diagnose or advise, public no-interaction observation exempt. One error: the gate said studying one's own habits needs no approval, but the rules list "researcher is the subject" as a human participant study, and no exemption covers it (fixed). Deception and sensitive-topic bans are First Rungs' stricter line, which the rules do not forbid but do not require.
9. **Icon.** `icons/psychology.svg` predates this draft and is mapped in `brand/ICON-MAP.csv`: head-and-shoulders figure with a thought cloud in Rung Green, ink at 2.25, round caps, no fills or text. Reads at 24 px; not confusable with another icon.
10. **Automation check.** Sound: AI explanation corrected at 40, statistical output checked a second way at 60, reproducible analysis at 70, tools directed and checked at 100.

## Points checked hardest
- The self-study exemption in the Safety Gate (wrong; fixed).
- Wellbeing wording on every rung touching feelings, stress, memory or mental health (sound).
- Brain Bee placement without eligibility details (reasonable; proposal).
- Whether rungs 10 and 15 are fair skill targets (yes).

## Findings ranked
1. Safety Gate text at 25, 30 and 50 (and the dossier) exempted "studying one's own habits"; Society for Science counts self-as-subject studies as human participant research requiring review board approval (fixed).
2. The Learning Scientists ways-to-learn title named retrieval and spacing, which the home page does not show (made general; fixed).
3. Rung 60 covers the mental and physical health unit with no wellbeing safety entry; acceptable since it is university-level knowledge, but the drafter may add one (follow-up).
4. Crash Course Psychology (cited at 15 to 70) is AP-level and includes disorder and sexuality episodes; a parent may want to pick episodes for younger learners at 15 and 20 (follow-up).
5. TOPSS resource list is marked last updated July 2021; live, but may age (note).

## Fixes made
- `ladders/psychology/rungs/025.md`, `030.md`, `050.md`: gate text now says public no-interaction observation needs no approval, nor does a personal focus or study log, but a study of oneself entered in a science fair goes to the fair's review board first.
- `ladders/psychology/rungs/015.md`: Learning Scientists title made general.
- `docs/dossiers/psychology.md`: self-study line corrected; added "Opened by the Independent Review".

## Safety Gate agreement
Agree with option (a): it mirrors what fairs and schools already require, keeps the hard lines (no deception, no sensitive topics, no diagnosing or advice), and any fair entry already needs review board approval; (b) would block supervised classroom projects.

## Web use
Nine fetches: APA TOPSS resources, Crash Course Psychology, NINDS Brain basics, BrainFacts.org, The Learning Scientists, APA Style, JASP, OSF (answers; script-rendered, no text), Society for Science human participants rules. All live; no broken link. OpenStax Psychology 2e and other reused links not reopened (unverified here).

## Ready to merge
Yes, as a Draft. The rung 25 Safety Gate goes to Jordan with the ladder; it does not block merging a draft. Expert review by a research psychologist and a high school psychology teacher before promotion.
