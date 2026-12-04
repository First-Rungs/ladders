# First Rungs icons

Every ladder has its own icon, drawn for First Rungs in one style (ruled by Jordan, 4 Dec 2026: a fully custom set). A skill ladder and the field ladder above it share one icon (Skiing and the alpine skiing field ladder use `icons/skiing.svg`); the field ladder points to it with `icon: skiing` in its `ladder.yaml`. Every other ladder's icon is `icons/<ladder-id>.svg`. A ladder without its own icon yet shows `icons/ladder.svg`.

## The style

- **Canvas:** `viewBox="0 0 48 48"`, about 4 units of padding on every side.
- **Line:** `stroke="#14181F"` (ink), `stroke-width="2.25"`, round caps and joins, `fill="none"`. No fills, gradients, shadows or text, except a real script mark where the field is a language or writing system (Mandarin uses 中).
- **One accent:** the single element that says what is special about the field is drawn in Rung Green `#0B7A53` (the skis, the flag, the bookmark, the family's nodes). Never more than one green idea per icon.
- **Secondary elements** may use `opacity=".35"` to `".55"` (a second person, upper rungs).
- **Reads at 24 px:** two or three shapes at most. If it doesn't read on a phone, simplify.
- **Plain, literal, kind:** the thing a kid would draw for the field. No weapons pointed at anyone, no brand logos, no copyrighted characters, no religious symbols unless the field is about them, no flags of countries.
- `<title>` holds the ladder name.

## Field families

Each of the eleven field families has its own icon at `icons/family-<slug>.svg` (for example `family-trades-and-making.svg`, `family-food-and-farming.svg`), drawn in the same style. A family icon is broader than any one ladder's icon: it names the whole group (palette for Arts, flask for Sciences & math, two speech bubbles for Language & communication), so no ladder may reuse it. Its `<title>` is the family name as the catalog writes it (Trades & making, escaped as `&amp;` in the SVG). Family icons are not ladders and are not listed in `brand/ICON-MAP.csv`.

## When a skill shares and when it gets its own

- A skill **shares** its field's icon when the skill is the field's natural first step and the same picture fits both (Bread Baking uses Baking and Pastry's loaf; Sewing Basics uses Tailoring and Sewing's needle; Tutoring and Teaching a Skill use Teaching's board).
- A skill gets **its own** icon when it is a distinct activity a kid would draw differently, or when it counts toward several fields and belongs to none of them (RC Aircraft Building is a plane and a screwdriver, not RC Aviation's plane in flight).
- Every pairing is recorded in `brand/ICON-MAP.csv` as `ladder_id,icon`.

## Rendering a contact sheet

`node tools/icon-sheet.mjs brand/sheets/<name>.png [icon names…]` renders 64 px and 24 px rows (all icons when no names are given) with the Playwright that ships with the build environment.

## Process

1. Draw in batches of about 25, highest-priority catalog ladders first (`catalog/catalog.csv`, priority 1, then 2, then 3), plus every ladder about to publish.
2. Render a contact sheet at 64 px and 24 px and look at it before committing.
3. An Independent Review subagent checks every batch against this page: style, legibility at 24 px, no two icons confusable, nothing off-limits.
4. Pairs share: when you draw a skill ladder's icon, set `icon:` on its field ladder (and the reverse).
