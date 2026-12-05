# Independent Review: icons batch 3 and launch copy (PR #108)

Reviewed Sat 5 Dec 2026 by an Independent Review subagent that did not write the work. Branch `brand/icons-batch-3`. Checked against `brand/ICONS.md`, `brand/VOICE.md`, `ops/PACKET.md` and the live copy in `site/build.mjs`. Rendered and viewed: the batch at 64 px and 24 px, every ladder and family icon, and every UI icon. No web use.

## Verdict: PASS WITH FIXES

Four icons were redrawn and four lines of the launch copy corrected on the branch. Nothing left blocks merging.

## Icons

**Style.** All 25 files use `viewBox="0 0 48 48"`, ink `#14181F`, width 2.25, round caps and joins, `fill="none"`, no fills, gradients or text. The one script mark ("Ab" in English as an Additional Language) is a real Latin script mark for a language field, matching the pattern of Mandarin (中), French and Spanish. Each icon has one green idea; secondary lines use opacity .45 to .55. Every `<title>` matches the catalog name in `catalog/catalog.csv`.

**Nothing off-limits.** No weapons, brand logos, characters, religious symbols or flags. Two notes, not blocking: the atom (Physics) is a generic science symbol, though one front-end framework's logo is also an atom; the articulated desk lamp (Industrial and Product Design) is a generic lamp, not a specific product or animated character.

**Findings and fixes**

1. **Psychology vs `ui/facet-head` (fixed).** Psychology used exactly the same head path as the Head facet icon, with a "?" in place of the spark. At 24 px the two were near-identical, and a Psychology ladder page shows both. Redrawn as a person with a green thought cloud: distinct from the facet head and from the person-plus-mark UI icons (mentor-check, nominate) at 24 px.
2. **Electronics vs `family-outdoors` sunrise (fixed).** The LED's green rays over a dome repeated the Outdoors sunrise (dome plus three green rays), and the volcano too. Rays removed; the LED dome itself is now the green element, with ink base and legs. Reads as an LED and no longer as a sunrise.
3. **Journalism vs Web Development (fixed).** Both were a rectangle with a green inner box; at 24 px they matched. The green box is now a green headline rule over grey text lines, and the folded page edge carries the shape.
4. **Aviation (Piloting) star (fixed).** Wings around a five-point star echo military aviator insignia and the "star with bars" national aircraft marking, and repeated the green star of `family-athletics`. The star is now a plain green circle: civil pilot wings, simpler at 24 px.
5. **Earth Science and Geology vs skiing/snowboarding (no change).** The flat-topped volcano is a different silhouette from the zigzag peaks of Skiing and Snowboarding. Its green eruption rays are still a cousin of the sunrise, but the cone and baseline keep it apart at 24 px.
6. **Drawing and Painting vs Writing, Illustration, Tailoring and Sewing (no change, watch).** The brush is distinct from Writing's pencil and wave and from Illustration's easel. Its diagonal with green at the lower left is close in posture to Tailoring and Sewing's needle and Creative Writing's quill; the green paint blob and the inkpot tell them apart at 24 px. Avoid adding another diagonal-tool icon with green at the lower left.
7. **Aviation (Piloting) vs RC Aviation and RC Aircraft Building (no change).** Wings badge vs plane-and-transmitter vs plane-and-screwdriver: clearly different.
8. **Animation (note).** Three fading balls read at 24 px, but only just. Acceptable.
9. **Contact sheet.** `brand/sheets/batch-3.png` re-rendered with the redrawn icons.

**Skill pairings (all nine accepted).** Each skill's first listed parent in the catalog is the field whose icon it takes, matching the existing precedent (Teaching a Skill and Tutoring take Teaching; 3D Printing takes 3D Fabrication though it lists three parents).

| Skill | Icon | Judgment |
|---|---|---|
| basic-circuits | electronics | First step into Electronics; an LED fits. Also counts toward electrical trade and engineering, first parent is electronics. |
| telescope-observing | astronomy | The telescope is the picture. |
| statistics-basics | statistics | Natural first step; bell curve fits. |
| game-design-basics | game-development | Natural first step; controller fits. |
| watercolor | drawing-and-painting | Brush and paint fit exactly. |
| home-recording | audio-production | Mixing faders fit; first parent. |
| songwriting | music-composition | The field is "Music Composition and Songwriting". |
| ground-school | aviation-piloting | The knowledge step toward pilot wings; same precedent as the drone safety test sharing Drone Operations. |
| model-rocketry | aerospace-engineering | Rocket fits. |

`brand/ICON-MAP.csv`: 34 new rows, every icon referenced exists, no duplicates. The ops log's count was off by one (95 ladder icons, not 94: Family History is a ladder icon whose name starts with `family-`); corrected.

## Launch copy (`brand/launch-copy.md`)

Register is formal and plain, third person where it should be, "your child" on parent lines, no hype words, no exclamation marks, no Patrol Family idiom. Page descriptions are 130 to 145 characters. The `#status` and `#programs` anchors exist on /how-it-works. "Opened in December 2026", "every contributor is credited by name", "no account needed", "remains a Draft until named experts review it", "never matches mentors with children", "holds no data about children" and "does not certify" all match `site/build.mjs` and the Terms. The form note asks for no child's name, age, school or photo.

**Findings and fixes**

1. **/how-it-works description (fixed).** "field and skill ladders from 0 to 100" was wrong: skill ladders have 3 to 5 named rungs. Now "field ladders from 0 to 100, short skill ladders, can-dos a mentor can check, and records the family keeps" (130 characters).
2. **Schools share line (fixed).** "one open standard for ladders and Mentor Checks, licensed CC BY 4.0, with permanent can-do IDs" implied everything is CC BY 4.0; code and schemas are Apache 2.0, and can-do IDs are stable within a major version. Now: "Ladders are CC BY 4.0, and can-do IDs do not change within a major version."
3. **Patrol Family named in the file (fixed).** The closing checks list named Patrol Family while saying it was not named. Reworded to name no supporter.
4. **Retired word in the file (fixed).** The checks list quoted "kid" and "kids". Reworded to state the rule without the words.

## Checks run

`node site/build.mjs` and `npm test` (111 pass), `node tools/check.mjs` (all checks passed).
