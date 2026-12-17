# Independent Review: icons batch 15

Reviewed Thu 17 Dec 2026 by an Independent Review subagent that did not draw the icon. Branch `brand/icons-batch-15`, commit `15abad5`. Checked against `brand/ICONS.md`. The batch redraws one icon, Caring for a Child with Special Health Care Needs, which batch 14 passed as a care binder with a green heart but flagged as the weakest at 24 px (nothing in it said "child"). Rendered and viewed at 64 px and 24 px, with comparison sheets against heart icons and child, parent and care figures: family-health-and-care, crisis-line-volunteering, cpr, ui/facet-heart, hospice-volunteering, community-volunteering, disaster-relief-volunteering, animal-shelter-volunteering, food-security-volunteering, family-leadership-and-service, parenting, babysitting, grandparenting, counseling-and-social-work, family-caregiving, disability-awareness, special-education, casa-advocacy, family-family-and-home, mentoring, youth-ministry, pastoral-care-and-chaplaincy, school-and-parent-group-leadership, first-aid, nursing. All 635 files in `icons/` were also scanned for other closed heart outlines (two-lobe arc paths); the only full-size ones are family-health-and-care and cpr. Padding worked out from the path geometry with stroke included. `node tools/check.mjs` passes. No web use.

## Verdict: PASS

Kept unchanged. The binder should not be restored: the new drawing is a clear improvement.

## Icon

**Style.** `viewBox="0 0 48 48"`, ink `#14181F`, width 2.25, round caps and joins, `fill="none"`, only `#14181F` and `#0B7A53`. No fills, text or opacity. Three shapes: heart, head, shoulders. One green idea (the heart, i.e. care); the child is ink. `<title>` matches the ladder's `name:` exactly.

**Padding.** Heart lobes: arc centres at about (15.2, 18.8) and (32.8, 18.8), radius 9, so with stroke the outline spans x 5.9 to 42.1 and y 8.7 to 43.1 (the round join at the tip). All sides at least 4.9 units from the edge. It sits slightly low, the same way family-health-and-care's heart does; the figure (y 17.5 to 35.1) fills the heart's upper middle so it reads centred.

**Kind and literal; nothing off-limits.** A child held inside a heart is exactly what a child would draw for "caring for a child". No wheelchair or medical symbol, which fits the ladder's scope (disability and chronic illness alike, the child never the problem) and keeps it apart from Disability Awareness and Nursing. No brands, characters, flags or religious symbols.

| Icon | Result |
|---|---|
| special-needs-caregiving | Pass. A green heart with an ink child's head and shoulders inside. Reads at 24 px as "heart with a person in it" (head and shoulders stay open and separate). The figure's head is large against its shoulders (head 8 wide, shoulders 10 wide), the set's child proportion (adult busts such as Counseling and Social Work are head 10, shoulders 18). Distinct from: **Family Health & Care** (family icon: same heart outline, but ink heart with a green pulse line, so colours are inverted and the contents differ; at 24 px green outline vs ink outline is the first thing seen); **CPR** (ink heart, green down-arrow); **Crisis Line Volunteering** (phone with a small green heart); **Disaster Relief Volunteering** (box with heart); **Family Leadership & Service** (two people under a small heart); **Counseling and Social Work** (adult bust over an open green cradle, no heart, not closed); **CASA Advocacy** (green bust in a speech bubble); **Parenting, Babysitting, Grandparenting, Family Caregiving, Mentoring** (side-by-side figures, no heart); **Family & home** (house with green family); **ui/facet-heart** (plain ink heart, UI only, never a ladder icon). |

## Watch items (not blocking)

- **Shares Family Health & Care's heart silhouette.** Not a reuse (contents and colour are different, and the colour inversion separates them at 24 px), but if a later batch adds another heart-outline ladder, it must not use a green outline with a figure inside, and the two should not be shown side by side as the only cue on a card without their names.
- **"Child" is carried by proportion, not by an obvious second figure.** Someone outside this world may read "a loved one" or "person-centred care" before "a child". Much better than the binder, and the ladder name beside it carries the rest; acceptable for Draft.

## What changed on the branch

- Nothing in `icons/` or `brand/ICON-MAP.csv` (the map already reads `special-needs-caregiving,special-needs-caregiving`). `brand/sheets/batch-15.png` was viewed and matches the committed SVG, so it was not re-rendered.
- `docs/reviews/brand-icons-batch-15.md`: this review.
