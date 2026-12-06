# Review: Room Design 1.0.0 (skill ladder)

Reviewed by the Independent Review (a separate agent that did not write the draft). Pull request #413, branch `parallel-08/room-design`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (130 pass, 0 fail), `node tools/check.mjs` (334 ladders, all pass), `node site/build.mjs` (334 ladders, 2568 rung pages) pass after fixes.
2. **Format.** Four named rungs, 17 can-dos (4, 4, 4, 5). Head, hands and heart on every rung. IDs use the rung order (`room-design-4-hands-2`) and are numbered in file order per facet. Every can-do starts with "Can", is observable, and has a matching line under "How a mentor checks it". No ages, points, percentages, "kid/kids", hype, exclamation marks or Patrol Family words. Only the changelog carries a date.
3. **Rung logic.** My Space (own space, clear path, homes for things) → Colour, Light and Mood (mood board, lamp placement, others' taste) → Plan Before Moving (measured plan with furniture to scale) → Room Makeover (brief, budget, plan, mood board, costed list, carried out with adults, follow-up). Each is a real step up.
4. **Sources and links.** Opened with WebFetch: CPSC Anchor It (confirmed: anchor all furniture with drawers, doors and shelves, and televisions, to the wall); Illinois 4-H Interior Design (confirmed: colour, lighting, planning a space around needs, floor plans, design boards, design budgets; storage not named); FCCLA Interior Design STAR event PDF (confirmed: designs to meet client needs, floor plans, design boards; no budget named); Minnesota 4-H Home Environment (confirmed: decorating a room, arranging furniture, redecorating plans, home organization). Unverified here: Khan Academy Pixar in a Box, Discover Design, Abrams *Iggy Peck, Architect*, Scouting America Architecture badge, WisTech Open Blueprint Reading, SketchUp for Schools (all reused from live ladders).
5. **Originality.** Rung text is First Rungs' own. Plan Before Moving reuses First Rungs' own Architecture 15 wording, as Floor Plan Drawing's Measured Plans does; nothing is copied from an outside source. The merit badge appears only as a way to learn.
6. **Automation check.** Covered: apps generate layouts and renders, so the ladder centres on interviewing the person, measuring and checking, budgeting, and adjusting after use.

## Points checked hardest
- **Architecture 15 (met at Plan Before Moving): right target, met in full.** Rung 3's four can-dos are Architecture 15's four, one for one. The top rung does not honestly reach Architecture 20: Room Makeover covers 20's client-and-budget reasoning and presenting-then-revising, but not designing a small building with a plan, an elevation and a model, nor naming jobs in architecture. Architecture 25 (site analysis, concept studies, studio critique) is further off. `counts_toward` stays at 15.
- **Overlap with Floor Plan Drawing.** Both ladders meet Architecture 15 with identical rung text (Room Design 3 = Floor Plan Drawing 2). That is acceptable: they are tasters from different directions (arranging rooms for people versus drafting), and scopes point at each other. A learner who holds one holds the other's rung; an expert may later mark them as equivalent.
- **Better home later.** `catalog/catalog.csv` lists an Interior Design field ladder (not yet drafted). Room Makeover is closer to that field than to Architecture and will likely count toward its rung 15 or 20 once it exists.
- **Safety.** Heavy furniture by or with adults (rungs 1, 3, 4); anchoring by an adult (rungs 3, 4); ladders and drills by adults; lamps and cords (rung 2); paint and electrical work (rung 4). No Safety Gate needed: nothing here is solo tool, heat or chemical use.

## Findings, ranked
1. **Anchoring advice narrower than CPSC (fixed).** The draft said "tall furniture"; Anchor It says all furniture with drawers, doors or shelves, which includes low dressers. Rung 3 and 4 Safety sections, rung 4 hands-2 text and the source note now say so.
2. **Paint safety deferred to a ladder that is not live (fixed).** Rung 4 relied on "the Painting a Room ladder's safety"; Painting a Room is only in the catalog. The Safety section now states it: an adult present, a ventilated room, water-based paint, no sanding or scraping old paint (possible lead).
3. **Lamp can-do not in `safety` (fixed).** Rung 2 hands-2 now has an entry (unplug before moving, cords out of walkways and from under rugs, let bulbs cool, an adult changes bulbs); the Safety section adds damaged cords and overloaded extension leads.
4. **Rung 4 safety entry incomplete (fixed).** It now names drilling, paint and electrical work alongside lifting and ladders.
5. **Source notes overstated (fixed).** FCCLA's event page names no budget and Illinois 4-H names no storage; both `used_for` notes now match what the pages say.
6. **`feeds: painting-a-room` points at a ladder not yet live (not changed).** Checks pass; it becomes a real link when that ladder merges.

## Fixes made
- `ladders/room-design/ladder.yaml`: source notes for Illinois 4-H, FCCLA and Anchor It corrected.
- `ladders/room-design/rungs/colour-light-and-mood.md`: safety entry for hands-2; Safety section expanded.
- `ladders/room-design/rungs/plan-before-moving.md`: anchoring wording follows CPSC.
- `ladders/room-design/rungs/room-makeover.md`: hands-2 anchoring wording; safety entry and Safety section cover drilling, paint, cords and electrical work.
- `docs/dossiers/room-design.md`: safety summary and sources opened updated to match.

## Safety Gate for Jordan
None. Heavy lifting, anchoring, ladders, drills, painting and electrical work stay with adults; lamp handling is everyday care.

## Ready to merge
Yes, as a Draft. Follow-ups: when Interior Design is drafted, add Room Design to its feeds and reconsider `counts_toward`; when Painting a Room merges, confirm its back-link.
