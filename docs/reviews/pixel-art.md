# Review: Pixel Art 1.0.0 (skill ladder)

Reviewed by the Independent Review (a separate agent that did not write the draft). Pull request #348, branch `parallel-08/pixel-art`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `node tools/check.mjs` (277 ladders, all pass), `node site/build.mjs` (277 ladders, 2181 rung pages) all pass after fixes.
2. **Format.** Five named rungs, 21 can-dos (4, 4, 4, 4, 5). Head, hands and heart on every rung. IDs use the rung order (`pixel-art-5-heart-2`) and are numbered in file order per facet. Every can-do starts with "Can" and is observable; mentor checks match the body lists. No ages, points, percentages, "kid", hype or Patrol Family words. "The learner" in every summary.
3. **Rung logic.** First Sprites (grid, limited palette) → Light and Shading (one light source, planned ramp, clean lines) → Moving Sprites (loops, onion skin, frame timing) → Tiles and Game Art (seamless tiles, sprite sheets, one scale and palette, licences) → Game Jam Artist (team jam, release, AI-art judgment). Each is a real step up.
4. **Sources opened.** Lospec palette list (database of palettes for pixel art, many of a few colours): confirmed. Lospec pixel art tutorials (tags for shading, dithering, outlines, animation, tiles and tilesets): confirmed. Pixel Logic (chapters on line art, anti-aliasing, colours, readability, dithering, clean-up, animation; no tiles chapter): confirmed after a redirect. Global Game Jam Next (youth jam at school and community sites, short dated events): confirmed. Unverified: Godot home page, Piskel (verified in the Game Modding review), Khan Academy Pixar in a Box (live on many ladders), Game Development ladder page.
5. **Originality.** Craft can-dos are First Rungs' own wording. The top rung deliberately mirrors Game Development rung 40 (First Rungs' own text) so that it meets it; nothing is taken from Lospec or Pixel Logic.
6. **Automation check.** Rung 5 heart-2 has the learner judge AI-made pixel art for quality, fit, originality and licence and disclose its use. Right for a craft that AI image tools now imitate.

## Points checked hardest
- **counts_toward Game Development 40: fair, kept.** Rung 40's hands-1 explicitly accepts owning the art seat on a jam team, and Game Jam Artist meets each of its four can-dos (plan and cut scope, finish a team game in fixed time, release with credits and approval, keep to the plan and settle disagreements by testing), with art-scoped wording. A lower rung would understate the top rung; rung 30 is about engine scripting and version control, which a pixel artist does not do, so 30 would be a worse fit, not a more honest one. The gap is honest only because "counts toward" is not a prerequisite chain: a pixel artist reaching 40 from the art seat has not met rung 30 and should be told so by a mentor. Game Modding (25) and Game Design Basics (20) sit lower because their tops do not include shipping with a team.
- **Animation comparison.** Moving Sprites covers Animation rung 10 (onion skin, finish on a later day), part of 20 (timing) and the walk-cycle can-do of 25 (loop without a jump), but not storyboarding, sound, reference or character building. No Animation counts_toward is warranted; `feeds: animation` is right.
- **Online jams and public release (approved Game Development pattern).** The draft's jam safety line was narrower than rung 40 (only known teams or adult-run jams) and left out public-channel rules and money. Aligned to the rung 40 pattern: organized site with known adults, or online with a parent's agreement, public channels only, no private messages or off-platform chats; release through a parent-managed account, no personal details, any sales or donations through a parent. AI image tools added under the same online pattern.

## Findings, ranked
1. **Jam safety narrower than and missing parts of the approved pattern (fixed).** Public channels, no private messages, money through a parent.
2. **Pixel Logic link redirected and source note overclaimed tiles (fixed).** Link now points to the creator's store address; note says rungs 1 to 3. It stays on rung 4 as general reading on readability and clean-up.
3. **Global Game Jam Next note (fixed).** Now says it is a youth jam run by schools and community sites, which the page supports.
4. **Rung 5 mirrors Game Development 40 closely (minor, not changed).** Intended, so the top rung meets the field rung; an expert may want more pixel-specific craft at the top (a finished art pack, style guide) in a minor version.

## Fixes made
- `ladders/pixel-art/rungs/game-jam-artist.md`: safety entries and Safety section aligned with Game Development rung 40.
- `ladders/pixel-art/ladder.yaml`: Pixel Logic URL and note; Global Game Jam Next note.
- `ladders/pixel-art/rungs/first-sprites.md`, `light-and-shading.md`, `tiles-and-game-art.md`: Pixel Logic URL.
- `docs/dossiers/pixel-art.md`: source and safety notes, sources opened by review.

## Safety Gate for Jordan
None. Online jams and public release follow the approved Game Development online pattern; no physical hazards.

## Ready to merge
Yes, as a Draft. Follow-up for shared files: add `pixel-art` as a back-link in the `feeds`/skills of Game Development (rung 40) and Animation if those ladders list skill ladders.
