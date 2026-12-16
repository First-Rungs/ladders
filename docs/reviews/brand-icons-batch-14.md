# Independent Review: icons batch 14

Reviewed Wed 16 Dec 2026 by an Independent Review subagent that did not draw the icons. Branch `brand/icons-batch-14`, staged and uncommitted work. Checked against `brand/ICONS.md`. The batch gives 2 skill ladders that borrowed another ladder's icon an icon of their own. Rendered and viewed at 64 px and 24 px, with comparison sheets against the old borrowed icons and near neighbours: dentistry, cosmetology, dental-and-optical-technology, family-health-and-care, public-health; family-caregiving, book-reviewing, printing-and-bookbinding, health-administration, health-informatics, family-family-and-home, letter-writing, bookkeeping, reading, book-discussion; disability-awareness, special-education, parenting, babysitting, grandparenting, hospice-volunteering, nursing, first-aid, medical-assisting, casa-advocacy, counseling-and-social-work, crisis-line-volunteering, community-volunteering. Padding measured with stroke included. `node tools/check.mjs` passes. No web use.

## Verdict: PASS

Both icons kept unchanged; none reverted. Nothing blocks merging.

## Icons

**Style.** Both files use `viewBox="0 0 48 48"`, ink `#14181F`, width 2.25, round caps and joins, `fill="none"`, and only `#14181F` and `#0B7A53`. No fills or text. The one secondary line uses opacity .45. Each icon has one green idea (the bristles; the heart). Both `<title>`s match their ladder's `name:` ("Oral Health"; "Caring for a Child with Special Health Care Needs").

**Padding.** Oral Health: the rotated toothbrush spans x 5.6 to 41.0 and y 8.8 to 40.2 with stroke (the transforms were worked through point by point); inside the band, and it sits optically centred on the diagonal. Special Needs Caregiving: x 7.4 to 40.6, y 3.9 to 44.1 with stroke; the cover touches the top and bottom of the band but stays inside, as batch 13 allowed.

**Nothing off-limits.** No brands, characters, flags or religious symbols. Special Needs Caregiving avoids the wheelchair symbol, which fits the ladder's scope (disability and chronic illness alike, disability-affirming, the child never the problem) and keeps it apart from Disability Awareness.

**ICON-MAP and ladder files.** `brand/ICON-MAP.csv` gains 2 `<id>,<id>` rows. Both `ladder.yaml` `icon:` lines match (previously `dentistry` and `family-caregiving`, both borrowed from ladders that are neither the field nor a skill of these ladders, so the change follows the borrowing rule).

| Icon | Result |
|---|---|
| oral-health | Pass. A toothbrush on the diagonal with green bristles: exactly what a child draws for brushing your teeth. Distinct from Dentistry (a tooth with a sparkle, the profession), Cosmetology (a horizontal comb with green wavy hair; the comb's teeth are the only shared idea and the orientation and silhouette differ at 24 px), Dental and Optical Technology (tooth over glasses) and Family Health & Care (heart with pulse). |
| special-needs-caregiving | Pass. A spiral-bound care notebook with a green heart on the cover: the care binder families of children with special health care needs keep (care plan, emergency information, contacts), matching the ladder's coordination and advocacy core. Distinct from Book Reviewing (spine-bound book with green star), Printing and Bookbinding (green spiral, faint lines, no heart), Health Administration and Health Informatics (clipboard / page with a cross), Bookkeeping and Letter Writing, and Family Caregiving (two people). |

**Tried and rejected.** One alternative for Special Needs Caregiving (a child's head and shoulders on the cover holding the green heart) was rendered; at both sizes it read as an address book or contact card, worse than the original. Not kept.

## Weakest at 24 px

Special Needs Caregiving. It is legible (rings, cover, heart all hold up) and not confusable, but its meaning is the most indirect: a parent outside this world may read "journal" or "keepsake book" before "care binder", and nothing in it says "child". The ladder's name beside it carries the rest. Acceptable for Draft; if a later batch finds a child-plus-care picture that does not collide with Parenting, Babysitting or CASA Advocacy, revisit. Oral Health is small on the diagonal at 24 px but reads instantly.

## What changed on the branch

- Nothing in the icons or map. `brand/sheets/batch-14.png` was viewed and matches the staged SVGs, so it was not re-rendered.
- `docs/reviews/brand-icons-batch-14.md`: this review.
