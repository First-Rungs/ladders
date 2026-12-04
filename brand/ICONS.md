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

## Process

1. Draw in batches of about 25, highest-priority catalog ladders first (`catalog/catalog.csv`, priority 1, then 2, then 3), plus every ladder about to publish.
2. Render a contact sheet at 64 px and 24 px and look at it before committing.
3. An Independent Review subagent checks every batch against this page: style, legibility at 24 px, no two icons confusable, nothing off-limits.
4. Pairs share: when you draw a skill ladder's icon, set `icon:` on its field ladder (and the reverse).
