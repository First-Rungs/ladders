# Review: Teaching a Skill 1.0.0 (skill ladder)

Reviewed by the Independent Review (a separate agent that did not write the draft). Pull request #267, branch `parallel-08/teaching-a-skill`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `node tools/check.mjs` (200 ladders, all checks passed), `node site/build.mjs` (200 ladders, 1617 rung pages) all pass, before and after the fixes.
2. **Format.** 4 named rungs (Show How, Check and Coach, Plan a Lesson, Teach a Group), 15 can-dos (3, 4, 4, 4). Head, hands and heart on every rung. IDs use the rung order (`teaching-a-skill-2-hands-1`) and are numbered in file order per facet. Every can-do starts with "Can", is observable and has a matching line under "How a mentor checks it". No ages, points, percentages, "kid"/"kids", hype or Patrol Family words. Summaries use "the learner". No dates outside the changelog version line.
3. **Sources and links.** All five URLs are reused from live ladders; none is new. Spot-checked this run: De Gruyter page for Make It Stick (exists; self-testing beats rereading, which supports rungs 2 and 3), Deans for Impact The Science of Learning (exists; landing page describes a summary of cognitive-science research on learning and its teaching implications), Edutopia videos (exists; a general library of classroom-practice videos). Unverified: UF IFAS Targeting Life Skills in 4-H (server error on two tries; already cited on a live ladder) and 4-H programs (not opened; cited on 30 live ladders).
4. **Originality.** No text copied or closely reworded from any outside source. No merit badge title is used as if it were First Rungs' own.
5. **Calibration.** See below. counts_toward Teaching and Tutoring 15 is right.
6. **Safety.** Teach a Group hands-1 is flagged with a clear why and a Safety section. Knives, heat and tools defer to each skill's own ladder and an adult's rules. No Safety Gate is needed.
7. **Automation check.** Passes. Every can-do is in-person demonstrating, watching, coaching and including people; none is work AI now does routinely in the room.

## Points checked hardest
- **Calibration against Teaching and Tutoring 0 to 15.** Rungs 1 to 4 match the field's rungs 0, 5, 10 and 15 almost word for word. The top rung repeats all four can-dos of rung 15 (its feedback can-do asks for more: several people in one session), so it fully meets rung 15. Rung 3 is the field's rung 10 with no change.
- **Leadership 10 to 20.** The top rung does not meet Leadership 20, which asks the learner to recruit and host peers and go first at the hardest part. Listing Leadership under `feeds` and not `counts_toward` is right.
- **"The learner" used for the wrong person.** Show How hands-1 said "facing the same way as the learner", where "the learner" meant the person being taught. In this standard "the learner" is the person climbing. Fixed.
- **Contact and privacy.** Rung 1 did not say who the learner teaches; Plan a Lesson's mentor check accepted "a recording" of a lesson to other children with no rule on keeping it private. Fixed with in-person, family-known people at rung 1 and a family-kept, not-posted recording at rung 3.

## Findings, ranked
1. **Ambiguous "the learner" in Show How hands-1 and its summary (fixed).**
2. **No rule on who is taught at rung 1, and recordings of other children not kept private (fixed).**
3. **The skill ladder duplicates the field's rungs 0 to 15 (open, not blocking).** Both texts are First Rungs' own, so this is not an originality problem. An expert reviewer may give the skill ladder its own examples or a distinct top rung in a minor version.
4. **Deans for Impact source note claimed more than the landing page shows (fixed).** The note now names what the page itself describes; worked examples are in the linked report, not on the page.
5. **Edutopia videos is a weak fit (open, minor).** It is a general classroom-teaching library, not a guide to teaching a practical skill. It stays because Plan a Lesson and Teach a Group need it for a third kind; swap in a better video when one is found.
6. **`feeds: tutoring` names a ladder not yet in the repo (open, minor).** Checks accept it; it resolves when Tutoring lands.

## Fixes made
- `ladders/teaching-a-skill/rungs/show-how.md`: hands-1 now says "from the same side so both see it the same way"; summary says "from the other person's side"; Safety now says teaching is in person, to family or friends the family knows.
- `ladders/teaching-a-skill/rungs/plan-a-lesson.md`: hands-1 mentor check (front matter and body) says "a recording the family keeps"; Safety says a recording stays with the family and is not posted online.
- `ladders/teaching-a-skill/ladder.yaml`: Deans for Impact `used_for` reworded to match the page.
- `docs/dossiers/teaching-a-skill.md`: sources list records what this review opened.

## Safety Gate for Jordan
None.

## Ready to merge
Yes, as a Draft. Findings 3, 5 and 6 are follow-ups for an expert reviewer or the Coordinator and do not block.
