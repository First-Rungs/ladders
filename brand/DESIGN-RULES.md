# First Rungs design rules

The rules every page and the app follow, beyond the tokens. The design system page at /design-system/ renders this file in its Rules section, so change the rules here. Tokens live in brand/tokens.json; the layout rule is in `component.layout` there.

## Focus

- Every focusable element shows one focus ring: `outline: var(--border-focus) solid var(--focus-ring)`, offset `var(--border-focus)`. The rule is set once, on `:focus-visible`, in site/styles.css and site/climb-card.css.
- Components do not draw their own focus outline. A component may add to the ring (a border color change on a card, for example) but never replaces or hides it.
- A control built on a visually hidden input (the 1-to-5 scale, file pickers, segmented controls) shows the ring on the visible element next to the input.
- A region that scrolls sideways is focusable (`tabindex="0"`), labelled, and shows the ring.

## Accessibility

- Every page starts with a "Skip to content" link to its main content (`<main id="main">` on the site, `#app` in the app).
- Text for screen readers only uses `.vh`. Never hide text with `display:none` when a screen reader should read it. A `.vh` input (a file picker behind a styled label) stays where it is in the page, so focusing it does not scroll.
- Decorative icons carry `aria-hidden="true"`. An icon that carries meaning has a text label next to it or in `.vh`. Color is never the only signal: a status chip always has a word.
- Every `<nav>` has an `aria-label`. The current page in a navigation list carries `aria-current="page"`.
- Content that changes without a page load (search results, form results, the app's views) sits in a live region (`role="status"` or `aria-live="polite"`).
- One `<h1>` per page. Headings do not skip levels.
- Every control and standalone link answers to at least `--size-touch` (44px) in both directions. Where the visible control is smaller (rung-track dots, chips, breadcrumbs, header links), an invisible `::before` hit area centered on it makes up the difference, so the look does not change; the selector list is under "Tap targets" in site/styles.css. Rung-track dots sit closer together than 44px, so their hit area is 44px tall and `--size-target-min` (24px, the WCAG 2.2 AA minimum) wide, so each dot keeps its own column. On phones the in-between rungs (5, 15, 55 and so on) sit about 15px from their neighbours, too close for any 24px target, so there they are drawn (`.mdot`) but not linked; the ladder page's rung list and Previous/Next on rung pages link every rung. At `breakpoint.xs` (359px) and narrower, the track's side padding shrinks so the linked dots (every 10th rung) stay at least 24px apart on 320px screens (or a 1280px screen zoomed to 400%). `node tools/a11y.mjs` (axe-core, WCAG 2.2 A/AA, a CI step) checks one page of every kind at 375 and 1100 px and in dark mode, and the rung-track pages again at 320 px. Text links inside sentences, lists of text links and table cells are exempt.
- Rung track numbers never overlap. On phones (`sm` and narrower) the track names only 0, 20, 40, 50, 60, 80, 100 and the rung you are on; when you are on an in-between rung (5, 45, 65 …) the numbers less than 10 rungs away are hidden too, so the current number stands alone. Desktop shows every multiple of 10 and the rung you are on. `node tools/track-labels.mjs` (CI) measures every distinct track on the ladder and rung pages, and the demo tracks on /design-system/, at 320, 375 and 1100 px and fails when two labels sit less than 2 px apart, one runs off the screen, or the number of the rung you are on is hidden.
- Text meets WCAG AA contrast in both themes; tests/tokens.test.mjs checks the token pairs.

## Dark mode

- The theme is chosen before the page paints: the visitor's saved choice (`fr-theme` in local storage), then the device setting, then light.
- Without JavaScript the page follows the device setting (the CSS carries both themes under `prefers-color-scheme`) and the theme toggle is hidden.
- Pages use semantic tokens only, so both themes come from the same CSS.
- Icon and logo source files (icons/, the mark and the fallback sun and moon in site/build.mjs) are drawn in the two brand inks, #14181F and #0B7A53, so they also work as standalone files (the favicon, downloads). They are never inlined as drawn: `themeSvg()` in tools/tokens.mjs swaps the inks for `currentColor` and `var(--accent-icon)`, so every inline icon follows the theme. A new inline SVG goes through `themeSvg()` too.

## Motion

- Motion is for feedback only: hover, opening and closing, toggles. Nothing moves on its own, and video never plays automatically.
- Transitions use the motion tokens (`--motion-duration-fast`, `--motion-duration-base`, `--motion-easing-standard`).
- When a device asks for reduced motion (`prefers-reduced-motion: reduce`), every transition, animation and smooth scroll is switched off.

## Print

- Rung and ladder pages are meant to be printed and used as checklists. Each authored ladder also has a mentor guide (`/ladders/<id>/mentor-guide/`): every can-do with its check, ID and Safety Gate on one page, a tick box beside each, and a Print button that appears only when JavaScript runs.
- Print hides the header, footer, skip link, theme toggle, copy buttons, the helpline and back and next links, opens every expandable section, and keeps each can-do on one page.

## Messages: banner, notice or pop-up

- **Banner** (`.banner`): the state of the page itself, shown at the top and always present while it holds. Example: the Draft banner on a ladder.
- **Notice** (`.notice`, `.notice.ok`, `.notice.err`): the result of something the visitor did on the page, such as sending a form. It appears where the action happened, in a live region, and stays.
- **Pop-up message** (`.flash` in the app): a short confirmation that disappears on its own, such as "Saved". Never use it for an error the visitor must act on; use a notice.

## Fields

- Every text field, search field, text area and select uses the one field style: `--input-*` tokens, a hairline border, `--input-radius`, and at least `--size-touch` tall. A search box is a field plus a primary button beside it (`.sbox`); it has no border, corner or type size of its own.
- Every dropdown is the one Select (`/design-system/#c-select`): a native `<select class="f">` inside `<span class="select-box">`, with `appearance: none` and the chevron-down UI icon drawn in the text color. It keeps the native picker on phones and for screen readers. No option is ever cut short: filter rows wrap so each select keeps the width of its longest option, a select beside a button takes the whole row on phones with the button below, and option labels stay short. `npm run check` fails on a bare `<select>`. A type-to-find list of hundreds of choices is a combobox instead (the compare page).

## Buttons

- One button, `.btn`: a pill with a thick border, at least `--size-touch` tall. Two styles: `.btn.primary` (filled, one per view for the main action) and `.btn.secondary` (outlined). Two sizes: regular and `.btn.sm`. `.btn.danger` marks an action that deletes.
- Form submit buttons (`button.send`), the search button and "Show all mentor checks" (`.showall`) are the same button: primary, primary, and small secondary.

## Cards

- Two cards only. The **card** (`--card-*`: surface, hairline border, `--card-radius`, `--card-padding`, `--card-padding-mobile` at `sm`) holds anything that stands on its own: rung examples, paths, people, review rungs, the founder note, the app's choices and prompts. The **field card** (`--field-card-*`: field tint, `--field-card-radius`) holds a field ladder and its rung track. A compact tile in a grid (family links, "made by" items) is a card with the mobile padding.
- Insets inside a page (code, citation lines, form groups, notices, video frames) are panels, not cards: sunken or plain background, hairline border, `--radius-xl`.

## Text width

- One measure. Running text, ledes, lists of steps, notes, search boxes and results, quiz panels, videos (except the full-width home video, `.vid.full`), dialogs and the climb card stop at `--layout-measure` (680px). Anything wider than text (diagrams, stat lines) stops at the content column, `--layout-content`; grids use the whole container. Data tables with action links (the ladders-needing-contributors and institutions tables) use the whole container too; their links never break inside themselves (`white-space: nowrap`), and below `breakpoint.md` their rows stack as cards. The only other widths are graphic sizes: grid tiles (`--size-grid-*`) and chart figures (`--size-chart`), which keep chart labels near body size.

## Tables

- Every table sits in one `.tablewrap` (`tableWrap()` in site/build.mjs; `/design-system/#c-table`): a labelled region with `tabindex="0"` that scrolls sideways on its own. The page itself is never wider than the screen; `html` and `body` clip sideways overflow as a backstop, and `tools/page-width.mjs` (run in CI) fails if a sampled page is wider than a 375px phone.
- Cells keep at least `--size-stat-min`, so text is never squeezed to a word per line. The first column (Rung, or the row label) stays put while the rest scrolls. While more of the table lies to the right, its right edge fades and, on phones, a "Scroll →" pill sits over its top right until the reader scrolls; the fade goes at the end.
- Tables read one row at a time (ladders needing contributors, institutions, the design system's token tables) add `.stack`: on phones their rows become cards instead of scrolling (below `breakpoint.md`; institutions below `breakpoint.sm`). Between there and where they fit, they scroll like any other table.

## Back to top

- Every page but the Climb Card and the mentor guide (a print view) has one back-to-top button, fixed at the bottom right. It appears once the reader is about one and a half screens down. It is a `<button>` with `aria-label="Back to top"` and the arrow-up icon, drawn from tokens in both themes.
- It scrolls smoothly to the top, or jumps there when the device asks for reduced motion, and then moves focus to the logo link.
- It stays clear of the iPhone home bar and toolbar (safe-area insets), steps aside while a form button or the Field of the week close button is under it, is never printed, and never moves the page.

## Page tops and headings

- Every page opens the same way: the breadcrumb, an optional eyebrow (`.eyebrow`, the one small uppercase label above a title), one `h1`, then one lede (`.lede`) before the first section. Ladder and rung pages may set their status lines (reviewers, "counts toward") between the title and the lede. Pages rendered from a repository document (the contributing guide, governance, the code of conduct, the questionnaire method) open with the document's own text instead of a lede. The home page title is the single larger `h1`, followed by one lede sentence pair (a `.lede`), the two buttons and the note (ruled 7 Dec 2026, 5:26 PM); every other page, ladder pages and the app included, uses the standard `h1`.
- Breadcrumbs appear on every page below the top level and on no top-level page. In the app, the views below the app's home carry a Home crumb back to it. On the site the trail leaves out Home, because the logo already goes home.
- Two `h2` levels: the page section `h2`, and the band `h2` that heads a full band of the home page or a ladder's rung list (`.hsec`, `.band`, `.rungs-sec`). One `h3`. Headings take their size from the element. The one heading style class is `.subhead`, the small uppercase label over a short list (people, waiting requests, fields).
