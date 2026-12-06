# Review: Hockey Stickhandling and Shooting 1.0.0 (skill ladder)

Written by the Independent Review (did not write the draft), on branch `parallel-02/hockey-skills`.

**Verdict: PASS WITH FIXES**

## Checks

- `npm test`: pass (fail 0). `npm run check`: all checks passed (314 ladders). `node site/build.mjs`: built 314 ladders. Re-run after fixes: all pass.
- `git diff --name-only origin/main...HEAD`: only `ladders/hockey-skills/`, `docs/dossiers/hockey-skills.md` and this review. No icon file: `icon: ice-hockey` shares the parent's icon, which fits (puck skills are the field's natural first step after skating).
- Format: four named rungs, 23 can-dos (5, 6, 6, 6), head, hands and heart on every rung, IDs `hockey-skills-<order>-<facet>-<n>`, every can-do starts with "Can", one mentor check per can-do repeated in the body, required headings present, three or more kinds of ways to learn on every rung, version 1.0.0 draft, credit to First Rungs. Prerequisite slugs on Ice Skating (`glide-and-stop`, `edges-and-crossovers`) exist.
- Voice: "the learner" throughout; no "kid(s)", Patrol Family idiom, hype, exclamation marks, emoji, dates or named advisers in rung text. Years and age-group labels ("8U", "10U") appear only in source titles and URLs in ladder.yaml, as on live ladders.

## Points checked hardest

1. **counts_toward ice-hockey 30, can-do by can-do.** The field's puck strand is 10 hands-2/3/4, 15 hands-2/3/4, 20 hands-2/3, 25 hands-2/3, 30 hands-2/3. Compared each against the skill ladder:
   - 10 hands-2 and hands-3 = rung 1 hands-2 and hands-3 (same text; rung 1 adds a soft blade). Same checks.
   - 10 hands-4 = rung 2 hands-3 (low shot from close in, coached drill, then a lifted shot). Met.
   - 15 hands-2 = rung 2 hands-1 (identical). 15 hands-3 = rung 2 hands-2 (field check is "one shift in a game"; skill check is "one shift in a small-area game", which is the game form at that stage; accepted). 15 hands-4 skater part = rung 2 hands-3. Met.
   - 20 hands-2 = rung 3 hands-2, with "in a game or scrimmage" written into the can-do text, stricter than the field. 20 hands-3 = rung 3 hands-1 (identical). Met.
   - 25 hands-2 = rung 3 hands-3 (identical). 25 hands-3 skater part = rung 3 hands-4. Met.
   - 30 hands-2 = rung 4 hands-1, with the check stricter (a game is required, not a drill alone). 30 hands-3 skater part = rung 4 hands-2 (identical, same full-game shot count). Met.
   The ice-hockey review's condition (count toward 30 only if the top rung includes game or scrimmage use) is met: rung 4 hands-1, hands-2 and hands-3 are all shown in games or small-area games. The scope says plainly that only the puck strand counts, that goaltenders are not covered, and that skating, rules and conduct at those rungs are not met. Sound under the one-strand precedent (Tumbling, Yoga).
2. **Home shooting.** The rules are good: a shooting pad, a net with a backstop, eye protection, a parent agrees to the spot, never in the street, never at a person, nobody in net without goaltending gear, nothing behind the net. Two gaps: rung 2 heart-2 *required* a home shooting setup, which shuts out families with no yard and pushes them to improvise; and no adult was named for puck shooting (only for ball stickhandling). Fixed (below). "Solid wall" as a backstop was dropped: pucks damage walls and garage doors and rebound hard.
3. **Stick-fit rule.** "About the chin in skates" was stated in the can-do as a fact. None of the four opened sources mentions stick length. Now presented as a common coaching rule of thumb that the coach adjusts, in the can-do and in What it looks like; the dossier keeps it as an open question for a coach.
4. **Safety Gate.** Agree that none is needed. The helmet with full facemask, neck laceration protector and mouthguard are already on every Ice Hockey field rung's gear line; on-ice shooting is coach-run; body checking is excluded and stays behind the field's rung 40 gate; board battles are taught by the coach first. Home practice under a parent-set space follows the Culinary Arts 15 home-practice pattern, with no first time without an adult.
5. **Sources.** Opened this review: ADM stickhandling feature (862038: head up, changing settings, defenders not only cones, practice at home with small balls, skills started early and used at game speed later); ADM home training feature (1100368: tennis, golf or lacrosse ball; no home shooting safety guidance, as the drafter said; it does **not** mention household items); USA Hockey 8U parent guide (cross-ice play, more puck touches, quicker decisions); Hockey Canada puck control overview (stationary, moving, 1 on 0, 1 on 1, 2 on 1, puck protection). Previously checked on live ladders (Ice Hockey, Figure Skating): USA Hockey rulebook PDF, neck laceration protector article, playing rules and casebook, rulebook online rule 604, Learn to Skate USA. Nothing unverified.
6. **Originality.** No text copied from USA Hockey or Hockey Canada; their programs are named as labels and order only. The puck can-dos reuse First Rungs' own Ice Hockey wording, which is intended so the mapping is exact.
7. **Calibration and wave-two notes.** Rung 1 is concrete and reachable in a first learn-to-play season; the steps between rungs are real (standing, then moving and shooting, then three shots and contact-free protection, then game use). Top at field 30 is within the wave-two range. Governing-body pathways are named, not copied.
8. **Automation.** Rung 4 head-2 asks the learner to judge shot-tracking readings against a coach's eye, not to operate the device. Good.

## Findings ranked

1. **Home shooting was required at rung 2** (heart-2), and no adult was named for puck shooting at home. Fixed: the can-do now accepts a family's choice to keep pucks at the rink and stickhandle a ball at home; safety lines add an adult at home and say home shooting is never required.
2. **Stick-fit rule presented as fact.** Fixed: framed as a common coaching rule of thumb that the coach adjusts.
3. **Source overclaim:** "household items" attributed to the ADM home-training feature, which names only balls. Fixed in ladder.yaml `used_for` and the rung 1 ways-to-learn title.
4. **Rung 3 safety wording** "No hitting from behind or near the boards" was unclear, since puck protection happens at the boards. Rewritten: body position and stick on puck only, no hit from behind, no push into the boards, no body checking.
5. **Rung 4 shot-tracking app:** added "a parent has set up", in line with the wave-two online-activity pattern (no account or sharing by the learner).
6. Minor, not changed: rung 2's small-area game shift stands in for the field's "one shift in a game"; accepted as the game form at that stage.

## Fixes made

- `ladders/hockey-skills/rungs/stick-and-puck.md`: head-1 stick fit as a rule of thumb; What it looks like to match; ways-to-learn title for the home article.
- `ladders/hockey-skills/rungs/passes-and-first-shots.md`: heart-2 text and mentor check (home shooting optional); safety lines (backstop only, adult at home, never required); What it looks like.
- `ladders/hockey-skills/rungs/shots-and-puck-protection.md`: hands-3 safety wording in front matter and body.
- `ladders/hockey-skills/rungs/puck-skills-in-games.md`: head-2 app set up by a parent.
- `ladders/hockey-skills/ladder.yaml`: source `used_for` no longer claims household items.
- `docs/dossiers/hockey-skills.md`: home safety line and stick-fit open question updated.

## Ready to merge

Yes, as a Draft. No Safety Gate. Follow-ups for the consolidation pass: add `hockey-skills` to `feeds` on `ladders/ice-hockey/ladder.yaml`; a hockey coach to confirm the stick-fit rule of thumb; a Goaltending skill ladder remains an open option for the field's goaltender alternatives at 15, 25 and 30.
