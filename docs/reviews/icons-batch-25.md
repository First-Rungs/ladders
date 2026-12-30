# Independent Review: icons batch 25 (PR #1081, branch brand/icons-batch-25)

Reviewed 30 Dec 2026 against brand/ICONS.md. Scope: one redrawn icon, `icons/technical-writing.svg`, the contact sheet `brand/sheets/batch-25.png`, and the new top line of `ops/LOG.md`.

## Verdict: PASS WITH FIXES

## Style (brand/ICONS.md)

- Canvas `0 0 48 48`, `fill="none"`, round caps and joins, one stroke width (2.25), inks `#14181F` and `#0B7A53` only. The furthest ink (the cog's lower tooth, y 43.74 + half the stroke = 44.87) stays inside the 2.5-unit margin.
- One green idea: the cog (body plus hub). The page and its lines are ink. The three text lines use `opacity=".45"`, inside the .35 to .55 range.
- `<title>Technical Writing</title>` is right.
- `node tools/icon-lint.mjs technical-writing`: 1 icon checked, 0 with problems (before and after the fix).

## Legibility at 24 px

Rendered at 64 and 24 px beside mechanical-engineering, writing, letter-writing, screenwriting, editing-and-publishing, industrial-maintenance, engineering-design-process, mechatronics, creative-writing, journalism and handwriting, and looked at with the 24 px row magnified. The six teeth and the hub still show at 24 px, so it reads as a cog and no longer as a sun (the 28 Dec problem is fixed). The hub's gap is tight at 24 px but still open. Two shapes: page and cog.

## Confusability

- **Mechanical Engineering** (a large ink cog and a small green cog, no page): it also has a green cog, but technical-writing's main shape is the page, which tells them apart at both sizes. Accepted.
- **Editing and Publishing** (the only other dog-eared page, with green lines and a mark): its green is inside the page and it has no cog. Distinct.
- Writing, letter-writing, screenwriting, journalism, handwriting and creative-writing all use other main shapes (pencil, envelope, clapper, newspaper, framed script, quill). No clash.

## Fixes made by the reviewer

1. `icons/technical-writing.svg`: removed six zero-length `L` segments the drawing tool repeated after each arc (`A… 39.05 32.80L39.05 32.80`). No visible change. Lint still passes, and a re-render looks the same.
2. `ops/LOG.md`: the line said the cog sat "beside the same page", but the page's right edge was shortened (v15 to v13) to clear the larger cog, and a third faded line was added. Reworded to say so. Everything else in the line checks out: 619 non-family SVGs plus family-caregiving, family-history and family-life (which are ladder icons) = 622 ladder icons, and 17 family icons. The contact sheet holds the six icons the line names, and lint passes.

## Follow-ups

None.
