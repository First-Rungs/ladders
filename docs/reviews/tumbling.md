# Review: Tumbling 1.0.0 (skill ladder)

Written by the Independent Review (did not write the draft), on branch `parallel-02/tumbling`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `npm run check` (all checks passed, 250 ladders) and `node site/build.mjs` (250 ladders, 2018 rung pages) pass before and after the fixes. `git diff --name-only origin/main...HEAD` shows only `ladders/tumbling/`, `docs/dossiers/tumbling.md`, `icons/tumbling.svg` and this review.
2. **Format.** Four named rungs with 6, 6, 6 and 5 can-dos (23 in the files; the hand-off said 22). Head, hands and heart on every rung. Every can-do starts with "Can", is yes/no observable and has a mentor check repeated in the body. IDs use the rung order (`tumbling-3-hands-2`). Required headings present; four kinds of ways to learn on every rung (program, article, website, video). Version 1.0.0, status draft, credit to First Rungs. No ages, numeric targets, "kid(s)", Patrol Family idiom, hype words, exclamation marks, dates or named advisers.
3. **Icon.** Own icon: a figure in a cartwheel or handstand line with a faded arc of motion and a green floor line; one green idea, `<title>` is the ladder name. Own icon rather than the field's is reasonable (a distinct activity a child would draw differently).
4. **Sources.** Opened with WebFetch:
   - USA Gymnastics, Trampoline and Tumbling Development Program page: three events (individual trampoline, tumbling, double mini), Levels 1 to 10 and Open, Levels 1 to 7 compulsory, 8 to 10 and Open optional. Confirmed. The page itself does not describe preparatory levels.
   - USA Gymnastics, T&T Rules and Policies Section V: Levels 1 to 4 described as preparatory, from entering the gym to readiness for age-group competition; safety rules on a registered coach, shock-absorbent surfaces, athlete and spotter agreeing passes, progressions before somersaults, and no tumbling when dizzy or overtired. Confirmed. No per-level skill content, as the dossier says.
   - AAP HealthyChildren.org, Trampolines: advises keeping children off trampolines except in coached settings, against flips and somersaults, one jumper at a time with an adult watching; coached programs are "very different". Confirmed; the source note slightly overstated it as "no flips outside coached settings" (fixed).
   - USA Gymnastics YouTube channel: confirmed as the national governing body's channel.
   - The T&T overview PDF and the Women's Development Program update are already cited on the live Gymnastics ladder: previously checked.
5. **Originality.** Can-dos, summaries and bodies are First Rungs' own words. Skill names are the sport's common vocabulary; level and program names are used as labels only. No USA Gymnastics routine, skill list or judging text is reproduced; no merit badge or trademarked program is presented as First Rungs' own.

## Points checked hardest
- **No back handsprings, saltos or twists taught: confirmed.** Searched every file for handspring, salto, flip, twist, somersault, back tuck and aerial. Every hit is an out-of-scope statement (scope, rung 4's closing safety paragraph, dossier, source note). The hardest skills taught are the round-off, the handstand forward roll, the bridge kickover or back walkover, and the front limber or front walkover, all non-salto skills that sit below the Gymnastics rung 25 notes.
- **Walkovers under a coach with spotting: confirmed after a fix.** The back walkover and kickover can-do and safety line require the coach's spot first and alone only when the coach says so. The front limber and walkover line said only that the coach decides readiness and flexibility is not forced; it now names the coach's spot on mats as well (fixed).
- **Learners never spot each other: confirmed.** Stated in scope, in the shared safety paragraph on every rung, in a safety entry on `tumbling-4-heart-1` and in rung 4's Not yet. The heart can-do invited learners to "show a newer learner a body shape", which could be read as hands-on help; it now says by demonstrating or in words, without holding or supporting them (fixed).
- **counts_toward gymnastics 10, floor strand only: honest.** Gymnastics rung 10 is USA Gymnastics Women's and Men's Level 1 on every event. This ladder covers floor only, so it rests on the one-strand precedent (Map and Compass toward Wilderness Skills 30; Yoga toward Fitness and Strength 20). On the floor, the top rung (round-off, kickover or walkover, front limber, a linked routine) reaches past the first compulsory level, so rung 10 is fully met on that strand and conservative; rung 15 would overstate it because beam, bars and vault are untouched. Carrying field 15 as `next` is the right way to show the reach. The Women's Level 1 floor crosswalk entry and the T&T preparatory levels are both marked as proposals with the level content unread. Rung 10 sits in wave-two note 3's range.
- **Calibration.** Rung 1 matches the Gymnastics rung 5 recreational class (rolls, shapes, two-foot landings, waiting a turn) and is concrete and welcoming. Each later rung is a real step: inverted support and cartwheel, then skills from a run and linked passes, then walkovers and a full routine. Heart can-dos move from following directions to accepting the coach's call, to honest readiness, to helping others safely.
- **No new Safety Gate: agree.** Every rung carries the Gymnastics rung 0 text nearly word for word (qualified coach with USA Gymnastics professional membership a parent can confirm, mats, coach spotting, nothing at home, on a backyard trampoline, furniture or hard ground, never from video alone, lasting pain, head-blow clearance), plus two source-backed lines (dizzy or overtired; learners never spot). Nothing on this ladder reaches the Gymnastics rung 25 gate. If Jordan picks (b) or (c) on the Gymnastics gate, this ladder should follow; with (c), rung 15 holds no flips, so nothing here changes.
- **Online and privacy (wave-two note 6).** `tumbling-4-head-1` used a video of the learner's own pass. It now says the coach or a parent records it in class and does not post it online (fixed).
- **Automation check.** Software can slow and annotate video; the can-do asks the learner to judge form, not produce analysis. Sound.

## Findings, ranked
1. **Front limber and walkover safety line did not name spotting** (fixed).
2. **Helping a newer learner could be read as hands-on support**, close to peer spotting (fixed).
3. **Video of the learner's pass had no recording or posting rule** (fixed).
4. **AAP source note overstated the page** (fixed in ladder.yaml and dossier).
5. **Rung 3 credentials body said the T&T preparatory levels "begin around here"**, which the unread level content cannot support and which contradicts the crosswalk note (fixed).
6. **Can-do count is 23, not 22** as the hand-off said. Informational.
7. **T&T level-to-rung mapping left open** in the dossier. Right for a draft; a coach or the Development Code of Points should settle it.

## Fixes made
- `ladders/tumbling/rungs/walkovers-and-routine.md`: `tumbling-4-hands-2` safety (front matter and body); `tumbling-4-head-1` video wording; `tumbling-4-heart-1` wording. IDs unchanged.
- `ladders/tumbling/rungs/round-off-and-connections.md`: credentials line.
- `ladders/tumbling/ladder.yaml`: AAP source note.
- `docs/dossiers/tumbling.md`: AAP wording; a short list of review changes.

## Ready to merge
Yes, as a Draft. No new Safety Gate; the ladder follows the Gymnastics gate held for Jordan. Follow-ups for the consolidation pass: add `tumbling` to `feeds` on `ladders/gymnastics/ladder.yaml` (already listed there) and on `ladders/dance/ladder.yaml` if the Coordinator keeps the dance link; ICON-MAP row `tumbling,tumbling`; note that counts_toward rests on the one-strand precedent. Status stays `draft` until a USA Gymnastics professional-member coach reviews it.
