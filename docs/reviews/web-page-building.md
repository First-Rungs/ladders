# Review: Web Page Building 1.0.0 (skill ladder)

Reviewed by the Independent Review (a separate agent that did not write the draft). Pull request #141, branch `parallel-08/web-page-building`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `node tools/check.mjs` (78 ladders, all pass) and `node site/build.mjs` (78 ladders, 751 rung pages) pass before and after the fixes.
2. **Format.** 4 named rungs, 17 can-dos (4, 4, 4, 5). Head, hands and heart on every rung. IDs use the rung order (`web-page-building-3-hands-2`), numbered in file order per facet. Every can-do starts with "Can", is observable and has a mentor check that matches the "How a mentor checks it" list. No ages, points, percentages, "kid", hype or Patrol Family words. Changelog version line is the only date.
3. **Sources and links.** Opened: Scouting America Digital Technology merit badge (web page project, backups, careful sharing, malware: confirmed), MDN Curriculum (semantic HTML, CSS, accessibility, tooling in that order: confirmed), MDN Your first website (first site module: confirmed), MDN CSS styling basics and WebAIM Contrast Checker (both new, both confirmed). Every other link (How the web works, Khan Academy, Hour of Code, Web design in 4 minutes, W3C validator, Firefox DevTools, The Odin Project, freeCodeCamp, WCAG 2.2) is reused from the live Web Development or Coding Basics ladders and was not reopened here: unverified in this review.
4. **Originality.** Rung text is First Rungs' own wording. The merit badge is cited as a source and a credential proposal, never used as a rung title.

## Points checked hardest
- **Calibration against Web Development rung 20: sound.** Rung 1 carries every can-do of field rung 0; rungs 2 and 3 together carry field rung 10 (split into HTML and CSS); rung 4 carries all five can-dos of field rung 20 almost word for word. The top rung meets rung 20 in full. It does not reach rung 30 (box model and layout, responsive pages, keyboard use, JavaScript, AI provenance), so `counts_toward: web-development 20` stands.
- **Reuse of the field ladder's can-do text.** The skill ladder is a finer cut of the field ladder's first three rungs, and the shared wording is First Rungs' own. Acceptable; an expert may later give the skill rungs more of their own texture.
- **Safety on publishing.** The field ladder flags rung 20 heart-2 (publishing) in `safety`; the draft's matching can-do had `safety: []` and only a prose note. Fixed.
- **Automation check.** Writing HTML and CSS is now routine for site builders and AI tools. As on field rungs 10 and 20, the ladder keeps hand-writing as the way to learn to read, inspect and judge pages, and leaves the hand-built vs generated comparison to field rung 30. Acceptable for a taster; noted for expert review.

## Findings, ranked
1. **Missing safety entry on the publishing can-do (fixed).** `web-page-building-4-heart-2` now has a `safety` entry and a matching Safety section, aligned with Web Development rung 20.
2. **Rung 3 link mismatch (fixed).** "CSS styling basics (MDN)" pointed at the Curriculum home page; now points at the MDN CSS styling basics module.
3. **Rung 3 tool did not fit the rung (fixed).** The W3C Markup Validation Service checks HTML, not CSS or contrast. Replaced on rung 3 with the WebAIM Contrast Checker, which supports hands-2; the validator moved to rung 2, where the HTML is written.
4. **Spelling (minor, not changed).** This ladder writes "colours" and "favourite"; the Web Development ladder writes "colors". No house rule yet; leave for Brand.
5. **freeCodeCamp title (minor, not changed).** Rung 4 lists it as "responsive web design lessons"; responsive layout belongs to field rung 30. Fine as a next step.

## Fixes made
- `ladders/web-page-building/rungs/share-a-small-site.md`: safety entry and Safety section for heart-2.
- `ladders/web-page-building/rungs/style-with-css.md`: MDN link corrected; WebAIM Contrast Checker replaces the HTML validator.
- `ladders/web-page-building/rungs/first-html-page.md`: W3C Markup Validation Service added as a tool.
- `docs/dossiers/web-page-building.md`: the two new sources listed.

## Safety Gate for Jordan
None. No physical risk. Publishing is covered by the same safety entry already used on Web Development rung 20 (parent and mentor approval, nothing private, comments off or to an adult's address).

## Ready to merge
Yes, as a Draft.
