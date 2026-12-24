# Independent Review: icons batch 22

Reviewed Thu 24 Dec 2026 by an Independent Review subagent that did not draw the icon. Branch `brand/icons-batch-22` (uncommitted changes on `04896d8`), compared with `HEAD`: 1 redrawn icon (`cheer-stunting`), a new `brand/sheets/batch-22.png` and a new top entry in `ops/LOG.md`. No new ladders, so `brand/ICON-MAP.csv` is unchanged (`cheer-stunting,cheer-stunting`). Checked against `brand/ICONS.md` and the ladder's row in `catalog/catalog.csv` (Cheer Stunting, a skill under Cheerleading). Rendered and viewed at 64 px and 24 px beside the batch sheet's neighbours and beside 13 likely lookalikes (cheerleading, gymnastics, tumbling, mentoring, babysitting, stunt-and-circus-performance, trampoline, dance, parkour, team-sports, yoga, folk-and-social-dance, stop-motion-animation, character-design). Padding measured from a 480 px render with stroke included, and by hand from the path geometry. No web use.

## Verdict: PASS WITH FIXES

The redraw is a clear improvement: two bases with shoulders, arms raised to a shared platform, and a green flyer standing on it reads as a stunt, where the old stick bases and stick flyer read as a molecule at 24 px. Two fixes were needed; the reviewer applied both.

## Fixes applied by the reviewer

1. **Ran into the padding on three sides.** The shoulders started at `y = 44` and `x = 5` / `43`, and the flyer's head (`r="3.25"` at `cy="7.5"`) reached `y = 3.1` with stroke. Measured padding was left 3.8, top 3.1, right 3.8, bottom 2.8. Shoulders now start at `x = 5.5` / `42.5`, `y = 42.75`; flyer's head cut to `r="3"` at `cy="8.25"`, body starts at 11.25, arm tips at `y = 9` (were 8.5). Measured padding is now left 4.3, top 4.1, right 4.3, bottom 4.1.
2. **Base heads fused with their shoulders.** Head bottoms (35.5) and shoulder tops (36.5) were 1 unit apart, less than one stroke, so each head sat merged into its shoulder arc, unlike every other person in the set (Mentoring, Babysitting leave a clear gap). Heads cut to `r="3"` and raised to `cy="30"`; shoulders are now `a6.5 5.5` arcs topping out at 36.5, a 3.5-unit gap. Each arm now continues from the end of its shoulder line in one stroke (`…10.5-4.33L20.5 25`) instead of starting a unit away from it, which tidies the junction. The picture is unchanged.

`brand/sheets/batch-22.png` was re-rendered after the fixes.

## Icon

**Style.** `viewBox="0 0 48 48"`, stroke `#14181F` at 2.25, round caps and joins, `fill="none"`; only `#14181F` and `#0B7A53`; no fills, no text. One green idea: the flyer (the person lifted, which is what stunting is). No opacity used. `<title>` is "Cheer Stunting", matching the catalog.

| Icon | Smallest padding (after fix) | Reads as | Closest icons in the set | Better than old? | Result |
|---|---|---|---|---|---|
| cheer-stunting | 4.1 | Two people holding a platform overhead with a third, green, standing on top: a cheer stunt or pyramid | Gymnastics (ink figure in a V over a green beam), Trampoline (figure over a green curve), Mentoring and Babysitting (ink adult with a second person), Cheerleading (megaphone and green star). Distinct: the only icon with three people and a figure held up by others | Yes. The old one's head-on-stick figures read as atoms and bonds at 24 px; the bases now match the set's people | **Fixes 1 and 2.** Pass |

**At 24 px.** The green flyer, the platform and the two heads-and-shoulders hold; the arms thin out but the A-shape still says "held up". Three ideas (two bases, platform, flyer), within the rule. The arms and platform make an A-frame; with the bases' heads either side it does not read as a ladder or easel.

**Off-limits.** Nothing: no weapon, brand, copyrighted character, religious symbol or flag. The flyer is upright with arms raised, not falling; nothing unkind. No Patrol Family words, colours or marks.

## Log entry

The new top entry in `ops/LOG.md` is accurate: 1 icon redrawn, the old icon's problem and the new drawing are described correctly (still true after the fixes), all ten "viewed and left" icons exist, the counts (621 ladder icons + 17 family icons; 728 / 728 covered) are unchanged from batch 21, as they should be for a redraw, and the weekly-cadence question is still open in `ops/FOR-JORDAN.md`. It does not yet carry the review result; batch 21's entry did ("Independent Review PASS WITH FIXES (docs/reviews/brand-icons-batch-21.md: …)"), so the drafter should add the same here before committing.

## Watch items (not blocking)

- **Three-person icon.** Batch 21 warned that a fifth "two people" icon would need a different idea. This one is three people in a lift, which is a different idea, but people-icons now make up a large group; future redraws of people-based fields should lean on an object where they can.
- **Cheer Stunting vs Gymnastics.** Both put a figure above a horizontal bar. Here the bar is held by two people and the figure is green; in Gymnastics the beam is green and the figure ink. Keep that colour split if either is redrawn.
- **The fixes are this reviewer's geometry.** They move and resize the heads and shoulders but do not change the drawing; a re-check can confirm them, but it would not be an independent review of them.
