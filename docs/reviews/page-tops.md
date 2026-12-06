# Review: one page top and heading scale (HEAD b2131c1, branch site/page-tops)

**Verdict: PASS WITH FIXES.** The build, the 239 tests and `check:tokens` pass, nothing overflows at 390px, and the home, ladder, rung and app tops look right. But the rule is stated more strongly than the code delivers. Four findings, listed first, would make DESIGN-RULES false as written.

## Checks run
- `node --check site/build.mjs`: OK. `node site/build.mjs`: builds 484 ladders and 3877 rung pages. Every `crumbs` string and `HOME` template literal is well formed. The `page()` helper strips `${HOME} / ` and drops a bare `HOME`, so top-level pages get no trail.
- `npm test`: 239 pass, 0 fail. `npm run check:tokens`: OK.
- `over.mjs` at 390px on /, /ladders/, /ladders/welding/, /ladders/welding/20/, /ladders/3d-modeling/, /how-it-works/, /glossary/, /about/, /contribute/, /contribute/suggest/, /app/, /card/demo/, /404.html, /safety/ and /questionnaire/: scrollWidth 390, no overflowing elements.
- Screenshots: home at 1280 and 390, welding ladder, welding rung 20, 3d-modeling at 390, `.rungdemo` and `.fblock`. The rung demo `.rd-head` h3 at the standard h3 size reads well. The `.fblock` h3 is fine. No oversize headings in small containers.

## Findings

### 1. [Fix] Heading-size override classes still exist, against the "no override classes" rule
- `site/styles.css:532` `.phd` is an `h3` (`build.mjs:545,547,787,788`) restyled to 14px uppercase muted. It is a second h3 style.
- `site/styles.css:92` `.subhead` is used on `<h2>` throughout `site/app/app.js` (lines 200, 226, 249, 250, 270, 312, 377, 464-472, 532-536). It makes those h2s 12px uppercase, so they are not section h2s.
- `site/app.css:104` `.childhead{font-size:var(--font-size-xl)}` is an h2 size override (`app.js:191`).

Fix, either of these (the first is simpler and keeps the rule honest):
- (a) Turn them into labels, not headings. Change `h3.phd` to `<p class="eyebrow">` and `h2.subhead` to `<p class="eyebrow">` where it is only a label. Delete `.phd`, `.subhead` and `.childhead{font-size}`. Make `.childhead` an `h3` at the standard size.
- (b) Reword the rule in DESIGN-RULES to "no class changes a heading's size except the label classes `.subhead` and `.phd`". Add them to the test's allowed list.

### 2. [Fix] The app's top-level views still use `p.crumbs` with Home, against the breadcrumb rule
- `site/app/app.js:209` and `:210` (#/invite) and `:234` (#/add) are top-level views. Remove `<p class="crumbs"><a href="#/">Home</a></p>` from all three.
- `app.js:248` (#/child/id): the trail is only Home, and Home is meant to be left out. Remove it.
- The remaining app crumbs (`:269`, `:273`, `:282`, `:373`, `:414`) are below the top level and name no Home, so they are fine.

The app is skipped by the test, so nothing catches this. See finding 5.

### 3. [Fix] Pages with no lede
- `/conduct/`, `/governance/` and `/contribute/guide/` (`docPage`, `build.mjs:1162-1166`). Add an optional 5th argument `lede` to `docPage` and emit `<p class="lede">${esc(lede)}</p>` after the h1. Pass one line each, e.g. "How we treat each other in this project." and "How decisions are made and who makes them."
- `/questionnaire/method/` (`site/questionnaire.mjs:~151`). Add a one-sentence lede after its h1.
- 74 `/ladders/<id>/opportunities/` pages (`build.mjs:839`) open with the banner and h1 and go straight into the article. Emit `<p class="lede">${esc(l.article.data.description || ...)}</p>` after the h1. If the article front matter has no description, reuse the `desc` string already passed to `page()` ("Jobs, pay, growth and how AI is changing the first rungs: what the ${l.name} ladder opens up.").
- If these are intentionally exempt, say so in DESIGN-RULES. Today it says every page has a lede.

### 4. [Minor] Ladder page top is not the pattern
- `build.mjs:802` and the rung heads: a draft `.banner` sits between the breadcrumb and the h1, and the kind label is a `.kchip` chip row, not `.eyebrow`. This looks fine, and an eyebrow plus a chip is arguably the same slot. Either note in DESIGN-RULES that a status banner and the kind chip may sit in the eyebrow slot, or move the banner below the lede.
- App ladder head (`app.js:283`) uses `<p class="hint">Field ladder · Draft · Ladder page</p>` beside the h1 as its eyebrow. Use `<p class="eyebrow">` for it for consistency.
- Leftover `h-sm`: `site/public/js/questionnaire.js:223` still emits `<h2 class="h-sm">Saved on this device</h2>`. The class has no CSS now, so the heading is full size. Change it to `<h2>`. The test misses it because it scans only built HTML and CSS, not injected JS.

### 5. [Test and docs] Accuracy of DESIGN-RULES (`brand/DESIGN-RULES.md:65-69`) and the test (`tests/design-system.test.mjs:139-158`)
- The test is meaningful for crumbs, one h1 and legacy class names. It does catch the removal of `.tagline`, `.fkind` and `h-sm` from built HTML and CSS.
- It does not check the lede, the order (crumb, eyebrow, h1, lede) or heading-size classes in general. The final CSS regex only blacklists a few known selectors, so `.phd`, `.subhead` and `.childhead` pass. Add: (a) `/class="lede"/` present on every page except an explicit allowlist, (b) the first h1 in `<main>` is preceded only by crumbs, banner, eyebrow or the ladder head, (c) no `h[1-3].<class>{...font-size` rule in `styles.css` or `app.css`, with the section and band selectors in an allowlist.
- It skips `/app/` and `/design-system/`, so the app breakage in finding 2 and any design-system page issue go unseen. The app is a SPA, so test `site/app/app.js` as source instead: every `crumbs` string beginning `<a href="#/">Home</a>` fails, and so does any `class="subhead"` on an h2 once finding 1 is resolved. The design-system page is not a normal page, but it can still be checked for one h1 and no removed classes (it already is, by the CSS check).
- The test builds only if `dist/index.html` is missing, so a stale dist can pass. Always rebuild, or compare mtimes.
- Rule text: "The trail leaves out Home" is true on the site, false in the app (finding 2). "Every page opens ... one lede" is false for the pages in finding 3. "No class exists only to change a heading's size" is false until finding 1 is resolved. The home page also has a `.descriptor` between h1 and lede. Allow for it in the text.

## Not an issue
- Home h1 is the only larger h1 (`.hero2 h1`, 8xl/6xl). Rung and ladder h1 use the standard h1. `.lhead.skill h1` override is gone.
- `.hsec>h2,.band>h2,.rungs-sec>h2` share one rule and one mobile rule. `.trust h3`, `.fblock h3`, `.rd-head h3`, `dialog h2` and `details.acc>summary h2` now inherit the standard sizes.
- `.hero2 .eyebrow` keeps its spacing. `.eyebrow` colour is `!important` in the old rule and still wins.
- No leftover `.tagline` or `.fkind` in CSS, HTML, `design-system.mjs` or tests. The only remaining `tagline` words are the brand lockup, adopter data and og.mjs parameters, which are unrelated.
- The 404 lede is correct.

## Fix applied

- `.phd` folded into `.subhead`, the one heading style class (a small uppercase label over a short list); `.childhead` no longer sets a size; `questionnaire.js` drops `h2.h-sm`.
- The 74 opportunities pages gain a lede. Pages rendered from a repository document keep the document's own opening, and the rule says so.
- App crumbs kept: views below the app's home carry a Home crumb back to it, since the app has no site nav. The rule now says so.
- DESIGN-RULES text corrected (Home left out of site trails only; ladder status lines may sit between title and lede; the home descriptor line).
- Test now rebuilds the site every run, checks a lede between the h1 and the first section, fails on any heading rule that sets its own size (except the band h2 and home title), and scans app.js and questionnaire.js for old label classes.
- Not changed: the ladder kind chip and the app ladder head's `.hint` status line stay; they are status lines, not eyebrows.
