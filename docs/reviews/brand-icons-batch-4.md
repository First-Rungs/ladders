# Independent Review: icons batch 4 and launch announcement draft

Reviewed Sun 6 Dec 2026 by an Independent Review subagent that did not write the work. Branch `brand/icons-batch-4` (uncommitted changes against main). Checked against `brand/ICONS.md`, `brand/VOICE.md`, `catalog/catalog.csv`, `README.md` and `site/build.mjs`. Rendered and viewed: the batch at 64 px and 24 px, plus comparison sheets against the trades, house, safety, ball-sport, hand-and-heart, music and script icons already in `icons/`. No web use.

## Verdict: PASS WITH FIXES

Three icons were redrawn and one sentence of the announcement corrected on the branch. Nothing left blocks merging.

## Icons

**Style.** All 25 files use `viewBox="0 0 48 48"`, ink `#14181F`, width 2.25, round caps and joins, `fill="none"`, no fills or gradients. Heavier strokes are used only for dots, a slot and a racket handle (3 to 3.5), as earlier icons do. Each icon has one green idea (laces, ballot with its check, sound lines, motion arcs and so on); secondary lines use opacity .4 to .55. Every `<title>` matches the catalog name, including "Football (flag and tackle)", "Fielding and Catching", "Drywall and Plastering", "Structural Ironworking" and "Personal Safety and Crime Prevention". The one script mark is 人 in a practice grid (Chinese Characters), a real script mark, and distinct from Mandarin's 中 in a speech bubble.

**Nothing off-limits.** No weapons, brand logos, characters, religious symbols or country flags. Flag Football's two flags are belt flags.

**Findings and fixes**

1. **Boilermaking vs `family-hospitality-and-tourism` (fixed).** A rounded box with two vertical bands, legs and a pipe on top read as the Hospitality suitcase at 24 px, and ICONS.md reserves that picture for the family. Redrawn as a horizontal pressure vessel with rounded ends, rivet seams, saddle legs and a green pressure gauge on top.
2. **Community Volunteering vs Planning a Service Project (fixed).** A hand with a green heart beside a hand holding a green heart: same idea, near-identical at 24 px, and Planning a Service Project now also stands for Nonprofit and Community Service. Redrawn as a green raised hand with three short marks: "I'll help". Distinct from Goalkeeping's framed glove, Fielding's glove and ball, and Self-Defense Basics' figure.
3. **Roofing vs Flooring and Insulation (fixed).** Both were a house outline with horizontal lines inside; at 24 px only the colour of the lines differed. The walls are gone: Roofing is now a gable roof with green shingle rows and a grey chimney, a silhouette no house icon uses.
4. **Concrete Finishing vs Composite Layup (no change).** A raised slab with green trowel swirls against a flat grid with a green roller; the slab edge and swirls keep them apart at 24 px.
5. **Personal Safety vs Emergency Communications (no change).** A phone with a green call glyph against a headset. Distinct. The phone is a fair picture of "know how to call for help".
6. **Sports Officiating (no change).** A whistle with green sound lines. Nothing else in the set is a whistle; Cheerleading's megaphone is clearly different.
7. **Volleyball vs Basketball and Soccer (no change).** Curved panels with one green seam against basketball's lines and soccer's pentagon. Distinct.
8. **Cross Country Running vs Hiking (no change).** Rolling ground with a green course marker against a boot. Distinct; it shows the course rather than a runner, which is acceptable.
9. **Avalanche Safety (note).** A slope with a small green slide line and tumbling snow. It reads at 24 px, but only just; distinct from Skiing's peaks and Climbing's wall. Watch if it is ever shown small without its name.
10. **Masonry vs Brick Building (note).** Both have bricks; the green trowel against green studs tells them apart at 24 px. Avoid adding another brick icon.
11. **Contact sheet.** `brand/sheets/batch-4.png` re-rendered with the redrawn icons (same order: the 25 new icons, then the four existing icons the new shares point to).

## Shares (all eight accepted)

| Ladder | Icon | Judgment |
|---|---|---|
| hitting | baseball-and-softball | Natural skill of its field. The icon arrives in open PR #701; the map row is descriptive only (the design system lists users of an icon), so nothing breaks if this merges first. |
| volleyball-passing-and-setting | volleyball | Skill of its field; the ball fits. |
| volleyball-serving | volleyball | Same. |
| tennis | tennis-strokes | Reference field ladder takes its skill's racket and ball (Skiing precedent). |
| leatherwork | leathercraft | Leathercraft's first parent is Leatherwork; its natural first step. |
| composites-fabrication | composite-layup | Composite Layup's first parent; the first step of the trade. |
| painting-and-finishing | painting-a-room | The roller fits the trade. Painting a Room's catalog parent is Construction Management, not this field; consider adding painting-and-finishing to its parents in the catalog. |
| nonprofit-and-community-service | planning-a-service-project | The service project is the field's natural first step. The skill keeps its own icon (it counts toward Leadership too); the field borrowing it follows the Skiing pattern. |

`brand/ICON-MAP.csv`: 33 new rows, no duplicate ladder IDs, every icon exists except `baseball-and-softball` (PR #701). None of the sharing ladders has a `ladders/<id>/` folder yet, so no `icon:` field could be set; when they are drafted, each needs `icon:` set to the mapped icon (ICONS.md, Process step 4).

## Launch announcement (`ops/FOR-JORDAN.md`, "To send in your name")

Correctly placed: it is sent in Jordan's name, marked draft and not sent, with options and a recommendation, and it waits on the conduct@ mailbox under Money and accounts. Register is formal and plain: no exclamation marks, hype words, "kid" or "kids", no Patrol Family words and no mention of Patrol Family. The first-person founder voice fits a note signed by Jordan. The purpose sentence restates the ruled purpose line, which is First Rungs' own text; nothing is copied from anyone else.

Claims verified as of 6 Dec 2026: 509 ladders, 201 field and 308 skill (`grep -h '^size:' ladders/*/ladder.yaml`), all 509 with `status: draft`; ladders under CC BY 4.0 (README); /contribute/ exists in `site/build.mjs`; field ladders run 0 to 100.

**Findings and fixes**

1. **"A parent picks a ladder ... checks each step" (fixed).** The ruled purpose has the young person choose the field, and "checks each step" sidestepped the glossary's rung. Now: "A young person chooses a field, a mentor the family trusts confirms each rung, and the family keeps the record."
2. **Counts will drift (note).** Open ladder PRs (for example #701) will change 509/201/308 before sending; the item already says to update them on the day.

## Checks run

`node tools/check.mjs` (all checks passed, 509 ladders), `node site/build.mjs` (ok), `npm test` (244 pass, 0 fail).
