# First Rungs icons

Every ladder has its own icon, drawn for First Rungs in one style (ruled by Jordan, 4 Dec 2026: a fully custom set). A skill ladder and the field ladder above it share one icon (Skiing and the alpine skiing field ladder use `icons/skiing.svg`); the field ladder points to it with `icon: skiing` in its `ladder.yaml`. Every other ladder's icon is `icons/<ladder-id>.svg`. A ladder without its own icon yet shows `icons/ladder.svg`.

## The style

- **Canvas:** `viewBox="0 0 48 48"`, about 4 units of padding on every side; the drawn ink (with its round caps) never comes closer than 2.5 units to the edge.
- **Line:** `stroke="#14181F"` (ink), `stroke-width="2.25"`, round caps and joins, `fill="none"`. One width for every line, including grips, bases and slots; the only other width is `3.5` for a dot, drawn as a zero-length stroke (`M24 16h.01`). No fills, gradients, shadows or text, except a real script mark where the field is a language or writing system (Mandarin uses 中).
- **One accent:** the single element that says what is special about the field is drawn in Rung Green `#0B7A53` (the skis, the flag, the bookmark, the family's nodes). Never more than one green idea per icon.
- **Secondary elements** may use `opacity=".35"` to `".55"` (a second person, upper rungs).
- **Reads at 24 px:** two or three shapes at most. If it doesn't read on a phone, simplify.
- **Plain, literal, kind:** the thing a child would draw for the field. No weapons pointed at anyone, no brand logos, no copyrighted characters, no religious symbols unless the field is about them, no flags of countries.
- `<title>` holds the ladder name.

## Field families

Each of the seventeen field families (Athletics split from Outdoors & movement, ruled 4 Dec 2026; Education, Hospitality & tourism, Transportation & logistics and Public safety & law added 6 Dec 2026; Family & home added 6 Dec 2026) has its own icon at `icons/family-<slug>.svg` (for example `family-trades-and-making.svg`, `family-food-and-farming.svg`), drawn in the same style. A family icon is broader than any one ladder's icon: it names the whole group (palette for Arts, flask for Sciences & math, two speech bubbles for Language & communication, a medal for Athletics, a sunrise over a trail for Outdoors, a stack of books with an apple for Education, a suitcase for Hospitality & tourism, a road for Transportation & logistics, a six-point badge for Public safety & law, a house with a parent and child for Family & home), so no ladder may reuse it. Its `<title>` is the family name as the catalog writes it (Trades & making, escaped as `&amp;` in the SVG). Family icons are not ladders and are not listed in `brand/ICON-MAP.csv`. The family contact sheet is `brand/sheets/families.png`.

## When a skill shares and when it gets its own

- A skill **shares** its field's icon when the skill is the field's natural first step and the same picture fits both (Bread Baking uses Baking and Pastry's loaf; Sewing Basics uses Tailoring and Sewing's needle; Teaching a Skill uses Teaching's board).
- A skill gets **its own** icon when it is a distinct activity a child would draw differently, or when it counts toward several fields and belongs to none of them (RC Aircraft Building is a plane and a screwdriver, not RC Aviation's plane in flight).
- A ladder never borrows the icon of a ladder that is neither its field nor one of its skills (Water Polo does not use Swimming's swimmer; Computer Science does not use Software Development's brackets). Ten ladders in one picture tell a parent nothing.
- Every pairing is recorded in `brand/ICON-MAP.csv` as `ladder_id,icon`.

## Rendering a contact sheet

`node tools/icon-sheet.mjs brand/sheets/<name>.png [icon names…]` renders 64 px and 24 px rows (all icons when no names are given) with the Playwright that ships with the build environment.

## Process

1. Draw in batches of about 25, highest-priority catalog ladders first (`catalog/catalog.csv`, priority 1, then 2, then 3), plus every ladder about to publish.
2. Render a contact sheet at 64 px and 24 px and look at it before committing.
   Run `node tools/icon-lint.mjs [names…]` too (all icons when no names are given; about 4 s): it checks the canvas, the two inks, round caps, the stroke widths, opacity, fills, text and title, and measures the padding from pixels. CI runs it on every pull request (the "Icon style" step), so a pull request with an icon that breaks these rules does not pass.
3. An Independent Review subagent checks every batch against this page: style, legibility at 24 px, no two icons confusable, nothing off-limits.
4. Pairs share: when you draw a skill ladder's icon, set `icon:` on its field ladder (and the reverse).

## UI icons

`icons/ui/` holds the site's interface icons, so visitors learn a picture once and stop reading labels. They follow the style above, with three differences: they carry no ladder or family meaning and are never used as a ladder's icon; site chrome (search, menu, close, sun, moon, external link, chevrons) is ink only; and an icon's green, where it has one, marks the part that changes meaning (the checks in can-dos, the arrow in next, the gate in Safety Gate). Use exactly `#14181F` and `#0B7A53` and nothing else: the build swaps them for `currentColor` and a CSS accent variable so the set works in dark mode. Every icon sits beside its words (never alone as the only label, except the menu, close, theme, search and back-to-top buttons and the footer's Facebook group link, which carry an `aria-label`). Each file, its meaning and where it is used are listed in `brand/UI-ICONS.csv`; the contact sheet is `brand/sheets/ui-icons.png`.

- **Facets** (`facet-head`, `facet-hands`, `facet-heart`): beside each can-do's facet tag. A head with a spark, an open hand, a plain heart: friendly, never anatomical.
- **Rung sections** (`summary`, `can-dos`, `evidence`, `looks-like`, `not-yet`, `prerequisites`, `next`, `mentor-check`, `safety`, `safety-gate`, `credentials`, `ways-to-learn`): before each repeated heading on a rung page. `safety-gate` marks a gated can-do; `safety` is the section.
- **Ways-to-learn kinds** (`kind-book`, `kind-video`, `kind-course`, `kind-program`, `kind-tool`, `kind-website`, `kind-article`, `kind-audio`): one per `kind` in a rung's ways to learn, in place of the text label's lead word.
- **Ladder kind and status** (`ladder-field`, `ladder-skill`, `ladder-reference`, `status-draft`, `status-under-review`, `status-expert-reviewed`): in tags on ladder cards and ladder pages.
- **Site chrome** (`search`, `menu`, `close`, `sun`, `moon`, `external-link`, `chevron-down`, `chevron-right`, `contribute`, `nominate`, `feed`): header, footer, links and the help-improve-it row.
- **Social** (`facebook`): the one third-party mark in the set, the Facebook "f" in ink only, filled rather than stroked so it reads as Facebook's own glyph. It is used only to link to the public First Rungs Facebook group (footer icon with the `aria-label` "First Rungs Facebook group", and beside "Join the Facebook group" on /contribute/ and /contribute/connectors/). Add LinkedIn the same way once a First Rungs LinkedIn page exists.

Render the sheet with `node tools/icon-sheet.mjs brand/sheets/ui-icons.png $(ls icons/ui | sed 's/\.svg$//; s#^#ui/#')`.
