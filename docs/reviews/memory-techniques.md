# Review: Memory Techniques 1.0.0 (skill ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Uncommitted working tree in /home/user/ladders.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (130 pass, 0 fail), `npm run check` (328 ladders, all checks pass), `node site/build.mjs` (328 ladders, 2521 rung pages) pass before and after fixes.
2. **Format.** Four named rungs with 5, 5, 6 and 6 can-dos; head, hands and heart on every rung; every can-do starts with "Can", is yes/no observable and has a one-line mentor check. IDs follow `memory-techniques-<n>-<facet>-<k>`. Headings match the skill-ladder pattern. No ages, points or percentages; "the learner" throughout; no "kid(s)"; no Patrol Family idiom; no hype; no company or family app; flashcard apps and AI tools named only by kind.
3. **Calibration (counts toward Psychology 15).** Rung 4 meets all five Psychology 15 can-dos in full, on the rung itself: `-4-head-1` = `psychology-15-head-1` (encoding, storage, retrieval, working vs long-term, why people forget, same mentor check); `-4-head-2` covers `-15-head-2` and adds mixing topics and cramming; `-4-hands-1` covers `-15-hands-1` (on a list for a real subject, still a list recalled days later); `-4-hands-2` covers `-15-hands-2` and adds mixing topics; `-4-heart-1` is `-15-heart-1` word for word. Psychology 20 is correctly not claimed. The step from rung 3 (palaces, pegs, a recited poem, twenty digits) to rung 4 (a spaced, recorded plan for a real test) is even. Restating Psychology 15 nearly whole is the right way to make the claim exact; it is First Rungs' own text, as Tutoring reuses Teaching.
4. **Originality.** No merit badge text or title. Can-dos are First Rungs' own wording; rung 4 reuses Psychology 15.
5. **Automation check.** Sound: `-4-hands-3` asks the learner to choose what to remember versus look up and to check an AI summary or AI flashcards against the source, with a planted-error mentor check.
6. **Safety and wellbeing.** No physical hazard. The wellbeing pointer is now a `safety:` entry on rungs 2 and 4 (see Findings 1).
7. **Icon.** `icons/memory-techniques.svg`: a stack of cards (two back cards at opacity .45, front card in ink) with two text lines in Rung Green; ink 2.25, round caps and joins, no fills or text, about 6 units of padding, title set. Reads as flashcards at 24 px; not confusable with Bookkeeping (one ledger with a tick), Reading (open book) or Collecting (dashed frames and a coin). The ladder has no `icon:` line, like many skill ladders; the ICON-MAP row is a consolidation follow-up.
8. **Links.** Three fetches confirmed the new sources (below); the other sources are reused from live ladders and were checked by their reviews (not reopened here, so unverified in this review).

## Points checked hardest
- Whether rung 4 truly meets every Psychology 15 can-do (it does; see Check 3).
- Wellbeing pointer form: body text versus `safety:` entry.
- New sources: Weinstein, Madan and Sumeracki (Springer, opened via its link.springer.com redirect: the six strategies spaced practice, interleaving, retrieval practice, elaboration, concrete examples and dual coding, as claimed; it does not cover rereading or illusions of familiarity, which the ladder rests on Make It Stick, as the dossier says); retrievalpractice.org /library (100+ free guides on retrieval, spacing, interleaving and metacognition, PDFs; matches the rung 1 tool link) and /students ("Study Smarter" resources for students with flashcard and self-quizzing tips; matches the rung 2 link). All live.

## Findings, ranked
1. **Wellbeing pointer form (fixed).** The draft kept the pointer in the scope and the rung 2 and 4 summaries, with `safety: []`, to avoid a Safety Gate badge. The review moves it to a `safety:` entry on `memory-techniques-2-head-1` and `memory-techniques-4-head-1`, worded exactly as Psychology 15's entry. Reasons: the Psychology ladder puts its wellbeing pointer in a safety entry on every rung touching memory difficulties (its dossier's wellbeing rule), so the parent ladder and this skill match; `-4-head-1` stands in for the gated `psychology-15-head-1`, so a learner credited at Psychology 15 through this ladder should have met the same gate; and WAVE-2 note 8 is satisfied either way. The cost (a Safety Gate badge on a low-hazard ladder) is the same one Psychology 15 already carries. If the coordinator later rules that wellbeing pointers should not be gates site-wide, Psychology and this ladder should change together.
2. **Source note (fixed).** The Springer source said "cited, not opened"; updated to opened, with what it covers.
3. **Rung 3 heart-1 bundles teaching and quizzing a few days later** (left; one observable act with a follow-up, acceptable).

## Fixes made
- `ladders/memory-techniques/rungs/how-memory-works.md` and `study-with-evidence.md`: wellbeing safety entry on head-1 (Psychology 15 wording), a `## Safety` section, and the duplicate pointer removed from each summary.
- `ladders/memory-techniques/ladder.yaml`: scope states the wellbeing rule and the safety entries; Springer `used_for` updated.
- `docs/dossiers/memory-techniques.md`: Wellbeing rule, Safety and placement point 2 rewritten for the change; sources opened by the review recorded.
- `ladders/memory-techniques/CHANGELOG.md`: notes the safety entries.

## Follow-ups
1. ICON-MAP row and `icon:` mapping for `memory-techniques` (consolidation pass).
2. Expert review by a cognitive psychologist or experienced teacher before promotion beyond Draft.

## Web use
Four fetches (Springer article, which needed one redirect fetch; retrievalpractice.org /library; /students). No curl.

## Ready to merge
Yes, as a Draft.
