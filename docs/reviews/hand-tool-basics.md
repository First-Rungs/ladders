# Review: Hand Tool Basics 1.0.0 (skill ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Branch `parallel-09/hand-tool-basics`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (224 pass, 0 fail), `npm run check` (all 457 ladders pass), `node site/build.mjs` (457 ladders built), after fixes. `api/_ladders.js` unchanged. Only `ladders/hand-tool-basics/`, `docs/dossiers/hand-tool-basics.md` and this review are touched; no new icon (`icon: carpentry`, which exists).
2. **Format.** Four named rungs, 24 can-dos, 6 per rung, head, hands and heart on every rung. IDs follow `hand-tool-basics-<n>-<facet>-<n>`. Every can-do starts with "Can" and has a Mentor Check; the "How a mentor checks it" and "Safety" body lists match the front matter (checked by script). Prerequisite and next chains are unbroken; the top rung's `next` is Carpentry 15. `counts_toward` names a field ladder only (Carpentry 10); `feeds: [carpentry]`.
3. **Sources (3 WebFetch fetches; curl is refused by the proxy).**
   - CCOHS, general hand tool operation: right tool, inspect before use and redress mushroomed heads, eye protection, well-fitting (not bulky) gloves, edges kept sharp and covered, no cutting towards yourself, stock on a bench or in a vise rather than the palm, carried pointed down, handed over handle first, proper storage. Every rung 1, 3 and 4 claim matches. Confirmed.
   - Colorado 4-H Woodworking: four levels, Measuring Up (Level 1), Making the Cut, Nailing It Together, Finishing Up; Level 1 covers tool recognition, shop safety, measuring and marking, the square, hand drill and hand saw, nails and screws and a butt joint. The rung 4 credential (Measuring Up, Level 1) is honest. Confirmed.
   - OSHA Hand and Power Tools: tools can cause severe injuries when used or maintained improperly; points to the Construction and Woodworking eTools. Confirmed.
   - **Unverified by this review:** CCOHS hand tools index, Scouting America Home Repairs merit badge, SketchUp Free, Essential Craftsman channel. Woodshop for Kids, Kids Workshops (The Home Depot) and This Old House are reused unchanged from the reviewed live Carpentry ladder.
4. **Originality.** CCOHS and OSHA are described in First Rungs' own words, not copied. The Home Repairs merit badge appears only as a way to learn; no merit badge title is used as the ladder's own. Shared wording with Carpentry and Construction Management is deliberate (same can-do, same sign-off).
5. **Calibration.** Rung 1 sits at Carpentry 0 and Construction Management 0/5, rung 2 at CM 10 measuring and drawing, rung 3 at Carpentry 10 tools, rung 4 at Carpentry 10 / CM 10 build plus small home fixes. Breadth on field rungs 0 to 10, as WAVE-2 note 3 asks.
6. **Safety.** No new Safety Gate. Carried entries checked word for word by script (below). Hand-tools-only throughout; any power step points to the Carpentry gates.
7. **Voice.** "The learner"; no ages, percentages or points; no hype; no Patrol Family words. "Kids" appears only inside the proper titles Woodshop for Kids and Kids Workshops, as on live Carpentry.
8. **Wave-two notes 1 to 8.** Skill ladder with four rungs counting toward field rung 10 (note 3); counts toward a live field (Carpentry); no brand as subject (note 7); notes 5, 6 and 8 do not apply.

## Points checked hardest
- **counts_toward (Carpentry 10, confirmed).** Strict rule from docs/reviews/lawn-care.md: every can-do of Carpentry 0 to N. Carpentry has rungs 0 and 10 below 15. Rung 0: `00-head-1` by 1-head-1, `00-head-2` by 1-head-3, `00-hands-1` by 1-hands-1, `00-hands-2` by 1-hands-2, `00-heart-1` by 1-heart-1. Rung 10: `10-head-1` by 2-hands-1, `10-hands-1` by 3-hands-1, `10-hands-2` by 3-hands-2, `10-hands-3` by 4-hands-1, `10-heart-1` by 3-heart-1. All met whole. Rung 15 fails on `15-hands-1` (drill/driver), `15-hands-2` (sander) and `15-hands-3` (first aid). Placement correct.
- **Construction Management 10 (follow-up claim holds).** Read on branch `parallel-09/construction-management`. CM 0: `head-1` by 1-head-2, `head-2` by 1-head-3, `hands-1` by 1-hands-2, `hands-2` by 1-hands-1, `heart-1` by 1-heart-1. CM 5: `head-1` by 2-head-2, `head-2` by 1-head-3 and 1-hands-1, `hands-1` by 1-hands-2, `hands-2` by 2-hands-3, `heart-1` by 4-heart-1. CM 10: `head-1` and `head-2` by 2-head-1, `hands-1` by 2-hands-1, `hands-2` by 3-hands-1 and 4-hands-1, `heart-1` by 2-heart-1. CM 15 fails (hazard walk, one-page plan, drill/driver, first aid). fol09 entry stands.
- **Carried gate text (script).** Carpentry 0 (1-hands-1), CM 0 site fence (1-head-3), Carpentry 10 (3-hands-1), Carpentry 15 drill and Carpentry 35 blade power tools (4-hands-1) are exact substrings of their sources. As drafted the Carpentry 15 sander and 35 jigsaw entries were missing although the scope names sanders and jigsaws as waiting for those gates (finding 1).
- **Hand tools only.** No can-do uses a power tool. "Hand drill" was ambiguous beside power drills (finding 2).

## Findings, ranked
1. **Power-tool pointers incomplete (fixed).** Rung 4 `4-hands-1` now also quotes the Carpentry rung 15 sander entry and the Carpentry rung 35 jigsaw entry word for word, so every power tool the scope names points to its gate.
2. **"Hand drill" ambiguous (fixed).** Now "hand-cranked drill" in `3-hands-2` and the scope, so the pilot-hole step cannot be read as a power drill.

## Fixes made
- `ladders/hand-tool-basics/rungs/a-first-toolbox-project.md`: `4-hands-1` safety entry (front matter and body) adds the Carpentry 15 sander and 35 jigsaw entries word for word.
- `ladders/hand-tool-basics/rungs/cut-drive-and-shape.md`: `3-hands-2` "hand-cranked drill".
- `ladders/hand-tool-basics/ladder.yaml`: scope "hand-cranked drill".
- `docs/dossiers/hand-tool-basics.md`: safety paragraph names the added entries.
- `/home/user/frtools/w2/fol09.md`: safety line names the sander and jigsaw entries. `held09.md` unchanged (still no gate).

## Ready to merge
Yes, as a Draft. No new Safety Gate; nothing held for Jordan.
