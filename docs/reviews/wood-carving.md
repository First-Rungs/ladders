# Review: Wood Carving 1.0.0 (skill ladder)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #296, branch `parallel-05/wood-carving`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `npm run check` (222 ladders, all checks passed) and `node site/build.mjs` (222 ladders, 1782 rung pages) pass before and after the fixes. The diff touches only `ladders/wood-carving/`, `docs/dossiers/wood-carving.md`, `docs/reviews/wood-carving.md`, `icons/wood-carving.svg` and `ops/parallel-200/batch-05.md`.
2. **Format.** Four named rungs with 6, 5, 5 and 6 can-dos. Head, hands and heart are on every rung. IDs use the rung order (`wood-carving-2-hands-1`), as ruled for skill ladders. Every can-do starts with "Can" and has a mentor check. Each rung has three or more kinds of ways to learn. All required headings are present. No ages, percentages, points, "kid" or Patrol Family words, and no hype. Credit is "First Rungs".
3. **Safety IDs.** All ten `safety` entries name can-dos that exist on their own rung. Every Heritage Crafts and Cabinetmaking and Furniture ID on rung 4's Credentials section exists on the live parents. The met and unmet lists cover Heritage Crafts rungs 5 to 30 and Cabinetmaking and Furniture rungs 0 to 20 exactly once each. Heritage Crafts rung 0 is not listed, which matches Leathercraft.
4. **Sources.** 13 distinct URLs. Seven are already used in merged live ladders and count as previously checked: University of Illinois Extension, both Open Library records, the Indian Arts and Crafts Act page, John C. Campbell Folk School, American Red Cross and Paul Sellers. The six new ones were opened, and all six are live:
   - Scouting America, Wood Carving merit badge: hazards and first aid, five tools and sharpening devices, the paring, push, V and stop cuts, wood choice, a carving in the round, and low relief or chip carving. Confirmed.
   - UW–Madison Extension 4-H, Wonders Within Wood: shaping soft materials, then green and dry wood, then a green-wood flower carved with a carving knife, with an adult present at all times. It covers wet-dry paper on a flat wood block and harvesting with the owner's permission. Confirmed, with two small dossier corrections (see fixes).
   - Popular Woodworking, Whittling basics part 1: basswood is cheap, soft and predictable, with a glove at least on the non-dominant hand and a thumb protector. Confirmed.
   - Fine Woodworking, wooden spoons (Peter Galbert): wood from a branch crook, a hook knife for the bowl, a sloyd knife for the shape, and roughing with a bandsaw, hatchet and drawknife. Confirmed.
   - UW–Madison Nordic Folklife, Carving Community: acanthus, flat-plane, chip carving with a gouge, kolrosing and kroting; Vesterheim, North House and Folklore Village. Confirmed.
   - Vesterheim, woodworking and folk art courses: beginner flat-plane figure carving, a sharpening class, a youth whittling club and online classes. Confirmed. These are dated listings, so the link may need a refresh once the season changes.
5. **Originality.** The can-dos, summaries and bodies are in First Rungs' own words. Craft terms (push cut, stop cut, sweep, V-tool, strop, flat-plane) are common vocabulary. The badge's title is cited only as a credential and source and is never used as a rung name. The folk schools and the Indian Arts and Crafts Board are credited by name.
6. **Automation check.** Sound. Rung 4 asks the learner to check a downloaded or AI-drawn pattern against the grain before carving. It also asks them to judge the cut, the finish and the tradition by hand.

## Points checked hardest
- **Rung 2 link to the Heritage Crafts 25 gate: sound.** Rung 2 maps onto Heritage Crafts `25-head-1`, `25-head-2`, `25-hands-1` and `25-heart-1`. It is stricter than that gate: it adds a thumb guard, a fixed or locking blade and seated posture. That supports "clearing either clears both" for the carving-knife part. The leather part (`25-hands-2`) is correctly left to Leathercraft rung 2. This is the same gate-linking pattern Leathercraft uses.
- **Rung 3 Held for Jordan entry (gouges, mallet, chip knife): present and sound.** It names the question (Heritage Crafts 30 puts gouges under the rung 25 gate, but that gate names only knives). It gives three options and recommends (a), following Culinary Arts 15 for knives and Robotics 35 for tools. The rung 3 safety lines match the entry.
- **counts_toward Heritage Crafts 30: right.** This is the "part of a rung" reading, as with Leathercraft and Basketry. The top rung, a finished spoon or figure plus relief and chip carving, meets the carving content of rungs 25 and 30. `30-hands-1` (a second craft) is rightly claimed only conditionally. Rung 40 (a regional tradition to a teacher's standard, with fieldwork) is rightly not claimed. The parent's crosswalk also puts the badge at 30.
- **counts_toward Cabinetmaking and Furniture 20: plausible, thin.** The parent itself puts the Wood Carving badge at 20 for its one shaping can-do. This ladder meets `20-hands-2`, `20-hands-3` and `20-heart-1` (plus `00-hands-2`) and lists the rest as unmet, including the whole rung 15 power-tool Safety Gate. That is honest and does not claim the gate. But it is half of rung 20 and none of rungs 10 or 15, which is the thinnest "part of a rung" claim so far. Leathercraft already sets the precedent of counting past an uncleared part of a gate, so this is not blocking.
- **Rung levels 1 to 4.** No knife at 1; the gated knife at 2; gouges, mallet and chip knife at 3; a planned, finished and credited piece at 4. Each is a real step, and the top sits at the badge level, as both parents expect.

## Findings, ranked
1. **Icon confusable with Sketching (fixed).** The diagonal knife over a square read as a pencil on a pad at 24 px, close to `icons/sketching.svg`. It was redrawn as a horizontal carving knife (straight spine, curved edge, handle) above a block with a carved notch and a green curl. The redraw was checked on a contact sheet beside Sketching and Knife Skills.
2. **Oily-rag rule looser than a parent (fixed).** Rung 4 had the learner seal oily rags. Cabinetmaking and Furniture 20, which this ladder counts toward, has an adult handle them. Rung 4 now has an adult handle the rags or check them. The batch entry and dossier match.
3. **Mentor check reads backwards (fixed).** On rung 2, `hands-2` said "Look at the figure for clean, uncrushed cuts and torn grain". It now says "with no torn grain", in both the front matter and the body.
4. **Dossier source details (fixed).** The 4-H guide uses a carving knife (not a "slim-bladed knife") and wet-dry paper on a flat wood block (not "taped"). Fine Woodworking's straight knife is a sloyd knife.
5. **Cabinetmaking and Furniture 20 claim is thin (open, for the Coordinator, not blocking).** If the Coordinator later sets a minimum share for "part of a rung", this ladder may need to count toward Cabinetmaking and Furniture 10 or drop that parent.
6. **Bundled can-do (minor, not changed).** `wood-carving-4-heart-1` joins labelling with teaching a beginner. Both are observable, and Sewing Basics carries the same pattern.

## Fixes made
- `icons/wood-carving.svg`: redrawn (finding 1). The icon descriptions in `CHANGELOG.md` and the dossier are updated to match.
- `ladders/wood-carving/rungs/a-carved-piece-and-its-tradition.md`: oily-rag safety line, front matter and body.
- `ladders/wood-carving/rungs/safe-cuts-and-a-keen-edge.md`: `hands-2` mentor check, front matter and body.
- `docs/dossiers/wood-carving.md`: 4-H knife and sharpening details, sloyd knife, oily-rag rule.
- `ops/parallel-200/batch-05.md`: the Wood Carving Held for Jordan entry's oily-rag clause now matches rung 4.

## Ready to merge
Yes, as a Draft. The rung 3 gouge and mallet entry waits on Jordan under "Held for Jordan" in batch-05.md; a pending gate does not block merging a Draft. Finding 5 is a Coordinator follow-up.
