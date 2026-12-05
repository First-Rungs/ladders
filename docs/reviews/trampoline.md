# Review: Trampoline 1.0.0 (skill ladder)

Written by the Independent Review (did not write the draft), on branch `parallel-02/trampoline`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `npm run check` (all checks passed, 296 ladders) and `node site/build.mjs` (296 ladders, 2295 rung pages) pass before and after the fixes. `git diff --name-only origin/main...HEAD` shows only `ladders/trampoline/`, `docs/dossiers/trampoline.md`, `icons/trampoline.svg` and this review.
2. **Format.** Four named rungs with 6, 5, 6 and 5 can-dos (22). Head, hands and heart on every rung. Every can-do starts with "Can", is yes/no observable and has a mentor check repeated in the body. IDs use the rung order (`trampoline-3-hands-2`). Required headings present; four kinds of ways to learn on every rung (program, article, website, video). Version 1.0.0, status draft, credit to First Rungs. No ages, numeric targets, "kid(s)", Patrol Family idiom, hype words, exclamation marks, dates or named advisers.
3. **Icon.** Own icon: a figure in a star jump above a green trampoline bed on two legs, with a faded line for the take-off. One green idea, ink and line weight to brand/ICONS.md, `<title>` is the ladder name. Distinct from the Tumbling and Gymnastics icons.
4. **Sources.** Opened with WebFetch:
   - USA Gymnastics, Trampoline Development Program compulsory routines (`routines_tr25.pdf`, new to the repo): Level 1 is shape jumps, seat drops, a hands-and-knees drop, a front drop and a jump half twist; Level 2 adds a back drop and a half twist to seat; no full twists at Levels 1 and 2; the first somersault (front somersault tuck) closes the Level 3 routine. Confirmed as the ladder and dossier use it.
   - USA Gymnastics, T&T Rules and Policies Section V: one person on a trampoline unless a coach is physically spotting; no sitting or leaning on the pads or end decks while someone jumps; no one under the trampoline; mount and dismount properly, never jump on or off; control before height; no somersaults before proper progressions under a registered coach; never when dizzy or fatigued; no horseplay; direct supervision by a registered coach; Levels 1 to 4 preparatory. Confirmed.
   - AAP HealthyChildren.org, Trampolines: recommends that children of all ages avoid trampolines and keeps them off except where there are professional coaches and specialised equipment; for families who let older children jump at home, one jumper, an adult always watching, no flips or somersaults, the net zipped shut, plus equipment checks; separate park advice with a minimum age, quieter hours and a parent nearby; coached programs described as different. Confirmed.
   - Already cited on live ladders and counted as previously checked: the T&T Development Program page, the YouTube channel (Tumbling), the T&T overview PDF and the Women's Development Program update (Gymnastics). Section V and the AAP page are also on Tumbling and were re-opened here for the trampoline-specific claims.
5. **Originality.** Can-dos, summaries and bodies are First Rungs' own words. No USA Gymnastics routine is reproduced: the ladder's routine (rung 4 "What it looks like") differs in order and content from the Level 1 and 2 routines and adds a full twist. Skill names are the sport's common vocabulary; level names are labels. The AAP rules are summarised and attributed. No merit badge title or trademarked program presented as First Rungs' own.

## Points checked hardest
- **No somersaults anywhere: confirmed.** Every hit for somersault, flip and salto is an out-of-scope or safety statement. The hardest skills taught are the back drop and the full-twist jump, both feet-down or flat-landing skills below the Gymnastics rung 25 notes.
- **The AAP home-trampoline handling.** Keeping the AAP's home rules is the right call: many families already own a backyard trampoline, the AAP itself gives those rules for them, and dropping them (option b) would leave the learner's family with "not at home" and nothing for the trampoline in the garden. But the draft sentence, "A family that keeps a home trampoline anyway can follow the Academy's home advice", read as permission, and the "without endorsement" that the gate text and dossier promise was not on the rung pages. Rewritten on every rung: the Academy advises children to avoid trampolines outside coached settings; for a family that already has one it lists risk-lowering rules; these are repeated as the Academy's advice, not a First Rungs endorsement of home jumping, and do not make a home trampoline a practice place for this ladder. The scope carries the same line. The ladder still never asks for, counts or describes any home jumping, and `trampoline-1-head-2` asks the learner to explain why practice stays in class.
- **counts_toward gymnastics 10, trampoline strand only: honest.** The top rung covers every skill kind in the T&T trampoline Level 1 and 2 routines (the hands-and-knees drop aside, a minor variant) and adds a full twist, so it fully meets the first compulsory level on this strand. Rung 15 would overstate it (no artistic event touched); carried as `next`. Same one-strand precedent as Tumbling; it sits in wave-two note 3's range.
- **Calibration.** Rung 1 matches Gymnastics rung 5 first classes and is concrete and welcoming (getting on and off, a bounce, a stop). Each step is real: shapes and the seat drop, then front and back drops and twists with links, then a full routine. Heart can-dos move from waiting and speaking up, to stopping when a skill goes wrong, to honest readiness, to helping without sharing the bed.
- **Back drop at rung 3.** It is in the Level 2 routine and is the drop most likely to load the neck; the ladder requires the coach's spot or a standing start first and a bounce only when the coach says so. Right placement; no move to rung 4 needed.
- **Peer spotting and two on a bed.** Learners never spot or share the bed (rung 4 heart can-do, its safety entry and Not yet). Matches Section V.
- **Online and privacy.** The rung 4 video is recorded in class by the coach or a parent and not posted online. Sound.
- **Automation check.** Software can slow and annotate video; the can-do asks the learner to judge form. Sound.

## Findings, ranked
1. **Home-trampoline sentence read as permission** and lacked the non-endorsement the gate promises (fixed on all four rungs and in scope).
2. **Trampoline park classes are treated as coached settings** led by a "trained instructor", while USA Gymnastics' rules call for a registered T&T coach. Acceptable for a draft because a parent can ask the park to confirm training and open jump time is excluded; an expert should say whether park classes count equally (dossier open question; follow-up).
3. **Head-blow and pain lines** follow the Gymnastics gate word for word. No issue.
4. **Dossier** did not record the re-checked routine content (added, with a changes list).

## Fixes made
- `ladders/trampoline/rungs/*.md` (all four): home-trampoline sentence rewritten in the shared safety paragraph. No can-do text or ID changed.
- `ladders/trampoline/ladder.yaml`: scope line on the AAP home rules as advice, not endorsement.
- `docs/dossiers/trampoline.md`: "Changes after Independent Review" section.

## Ready to merge
Yes, as a Draft. The Trampoline Safety Gate is held for Jordan (Independent Review agrees with option (a) as amended). Follow-ups for the consolidation pass: add `trampoline` to `feeds` on `ladders/gymnastics/ladder.yaml`; ICON-MAP row `trampoline,trampoline`; note that counts_toward rests on the one-strand precedent; an expert view on trampoline park classes versus club classes. Status stays `draft` until a USA Gymnastics professional-member trampoline coach reviews it.
