# Review: One Select for every dropdown; wide ladders-needing-contributors table (PR #871, branch ui/dropdowns)

Reviewer: independent review subagent, 7 Dec 2026. Jordan asked for both changes himself on 7 Dec, so the PR is not held for him.

**Verdict: PASS WITH FIXES.**

## What was checked

- **Every select uses the component.** The built site has 16 `<select>` elements on 12 pages (forms, the review picker, the needs filters, the questionnaire, the institutions sort, the design-system examples). The checker found no problems in any of them: each has class `f` and sits inside `span.select-box`. No source builds a select with `createElement`.
- **Matches the search input.** On /contribute/ladders-needing-contributors/ at 1100 px, the computed height, border width, style and color, radius, background, text color, font size and family, left padding, and the focus outline (color, width, offset) of the Category select are identical to the search field's, both unfocused and focused, in light and dark. The chevron is a mask in `--input-text`, so it follows the theme.
- **Native pickers, labels, keyboard, screen readers.** The control is still a native `<select>` (implicit combobox role, no ARIA overrides), so phones keep their own picker. Every visible select has exactly one associated `<label for>`. Tab moves from the search field to Category; ArrowDown changes the What it needs filter and the live status updates.
- **"All needs".** It is clear in context: it sits under the label "What it needs", beside "All categories", and the lede above says each ladder needs "an expert review, a Ladder Maintainer, or both". Expert review and Maintainer stay listed as their own options, and the filter matches ladders that need both under either option.
- **Truncation at 375, 1100 and 1440 px.** No page scrolls sideways and no table scrolls inside its frame. No "How to help" link or need chip breaks inside itself. Every option of the needs filters fits its select. Some long ladder names in the Ladder column wrap onto two lines at 1100 and 1440 px, as ordinary text should.
- **Check rule.** Runs only on site/ and api/ source. It has no false positives on the current tree. See fix 3.
- **No Patrol Family styles.** Only First Rungs tokens and the First Rungs chevron icon are used. No Patrol Family colors, names or wording.
- `npm test`, `npm run check` and `node site/build.mjs` pass. CI `checks` is green.

## Fixes made on the branch

1. **Stacked cards (below 700 px).** On the cards, the second need chip (Maintainer) dropped into the label column, and the `<br>` between the two How to help links left an empty row. Now both chips sit in the value column, one under the other. The two links stack directly, with no gap row, and each keeps its natural width.
2. **Review picker on phones.** At 375 px the /contribute/ picker shared its row with the Start review button. That left 146 px for the selected name, so 165 of 566 ladder names were cut short once chosen. On phones, a select beside a button now takes the whole row, with the button below it, so only 5 very long names are still shortened (with an ellipsis). The phone's own picker always shows full names. Wider screens are unchanged. This rule is noted in /design-system/#c-select and brand/DESIGN-RULES.md.
3. **Check rule.** The wrapper had to be exactly `<span class="select-box">`. A wrapper with an id, extra attributes or another class would have failed. The rule now accepts any `<span>` whose class list includes `select-box`, and still rejects look-alike classes and wrappers that are already closed. Tests were added.
4. The "Held for Jordan" notes were removed from the log line and the PR description.

## Left as is

- `.select-box.inline` is a small unused helper for an inline select. It is harmless.
