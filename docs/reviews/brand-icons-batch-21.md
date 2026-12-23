# Independent Review: icons batch 21

Reviewed Wed 23 Dec 2026 by an Independent Review subagent that did not draw the icon. Branch `brand/icons-batch-21` at `dc34c67` (PR #1026), compared with `origin/main`: 1 redrawn icon (`character-design`) and a new `brand/sheets/batch-21.png`. No new ladders, so `brand/ICON-MAP.csv` is unchanged (`character-design,character-design`). Checked against `brand/ICONS.md` and the ladder's row in `catalog/catalog.csv` (Character Design, a skill under Comics and Cartooning). Rendered and viewed at 64 px and 24 px beside the batch sheet's neighbours and beside 17 likely lookalikes from the 641-icon set (animation, stop-motion-animation, theater-acting, musical-theater, fashion-design, fashion-sketching, mentoring, babysitting, dance, cosplay, makeup-and-costume, comics-and-cartooning, manga-drawing, illustration, 3d-modeling, game-development, electric-motors). Padding measured from a 480 px render with stroke included. No web use.

## Verdict: PASS WITH FIXES

The redraw is a clear improvement: a front view and a faded side view of the same figure, joined by a green arrow underneath, reads as a turnaround. One padding fix was needed; the reviewer applied it.

## Fix applied by the reviewer

1. **Heads ran into the top padding.** Both heads (`r="6"` at `cy="10"`) left only 2.8 units at the top, while the bottom had 4.3. Heads cut to `r="5.5"` and moved down to `cy="11"`; the side view's nose moved down with its head (`M39.5 9.5l2.5 2-2.5 1` became `M39 10.5l2.5 2-2.5 1`). Measured padding is now left 4.8, top 4.3, right 5.3, bottom 4.3 (was 4.8, 2.8, 4.8, 4.3). The picture is unchanged.

`brand/sheets/batch-21.png` was re-rendered after the fix.

## Icon

**Style.** `viewBox="0 0 48 48"`, stroke `#14181F` at 2.25, round caps and joins, `fill="none"`; only `#14181F` and `#0B7A53`; no text. One green idea: the curved arrow under the figures (the turn). The side view is secondary at `.45`. `<title>` is "Character Design", matching the catalog.

| Icon | Smallest padding (after fix) | Reads as | Closest icons in the set | Better than old? | Result |
|---|---|---|---|---|---|
| character-design | 4.3 | One character drawn from the front and from the side, with an arrow showing the turn: a turnaround sheet | Fashion Sketching (ink figure in a dress-like trapezoid beside a green pencil), Stop-Motion Animation (camera and a green stick figure), Mentoring and Babysitting (an ink adult with a faded or green second person). Distinct: the only icon with the same figure twice, front and profile, and a turn arrow | Yes. The old one ran to 2.8 padding left and right, sat low, and its green line across the top read as a bar or ceiling, not as anything about character design | **Fix 1.** Pass |

**At 24 px.** The two heads, the faded second figure and the green swoop hold. The side view's nose is barely visible at 24 px, so the profile reads mainly through its narrower body and the single arm; the arrow carries the "turn" idea. Three shapes (front figure, side figure, arrow), within the rule.

**Off-limits.** Nothing: no weapon, brand, copyrighted character, religious symbol or flag. The figures are plain and friendly; nothing hangs from a line or reads as gallows-like or unkind. No Patrol Family words, colours or marks.

## Watch items (not blocking)

- **Character Design vs Fashion Sketching.** Both have an ink figure with a trapezoid body on the left. Here the second figure and the green arrow separate them; if either is redrawn, keep the dress-shaped body in only one of them.
- **Two-person icons.** Mentoring, Babysitting, Stop-Motion Animation and now Character Design all pair an ink figure with a faded or green one. They differ in pose and accent, but a fifth "two people" icon would need a different idea.
- **The fix is this reviewer's geometry.** It moves and shrinks the heads but does not change the drawing; a re-check can confirm it, but it would not be an independent review of it.
