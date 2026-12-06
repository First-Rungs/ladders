# Review: PR 675, homepage without See a rung; videos show the new categories

Verdict: **PASS WITH FIXES**. Independent reviewer, 6 Dec 2026, against `git diff origin/main...HEAD`.

## Checks run
- `node site/build.mjs` (500 ladders), `npm test` (240 of 240 pass), `npm run check` and `npm run check:tokens`: all pass.
- site/dist/index.html: no `see-rung`, `rungdemo`, `rd-track`, `facet-col`, `fmore` or "See a rung". The visitor video sits right before Browse by category.
- Removed CSS (`.rungdemo`, `.rd-head`, `.rd-track`, `.facets`, `.facet-col`, `.fmore`, `p.more`) is used nowhere else in site/, the design system (built page checked) or tests. `details.check`, `details.more` and `.eyebrow` keep their own rules. `demoLadder`/`demoRung` stay and still feed design-system.mjs.
- render.py `poster_at`: `min(start + poster_at, end - 0.5)`. Without it, the old behaviour stays. visitor.jpg (viewed) shows the 0 to 100 track filled to just past 50 (Foundations, Commit, Master labels), with no skill chips.
- Visitor frames at 30, 34, 40, 44 and 48 s (viewed): first the Foundation ladders tile with its six names, then 16 tiles in a 4 by 4 grid. Two-line labels wrap cleanly, nothing overflows, and the foot line shows at 48 s. The tiles come in on the line that names them, and visitor.vtt matches visitor.json.
- Maintainer frame at 40 s: the fifth duty "Looks after the career page" sits under the four others. The foot line follows, and maintainer.vtt matches maintainer.json.
- docs/VIDEOS.md (about 92 s and 127 s; 24 s and 21 s scenes; five duties) and tools/video/README.md match the timing files and render.py.
- No em dashes in new copy. No retired phrases in video/*.json, *.html or *.vtt.

## Findings
1. Fix: the four new category tiles in video/visitor.html (Education, Hospitality & tourism, Public safety & law, Transportation & logistics) use the generic ladder icon. PR 674 adds `icons/family-education.svg`, `family-hospitality-and-tourism.svg`, `family-public-safety-and-law.svg` and `family-transportation-and-logistics.svg`. As it stands, the video will not match the homepage once 674 lands. Swap those icons in and re-render. The Foundation tile's ladder icon is right: PR 664 falls back to `ladder.svg` too.
2. Merge order: this branch's homepage still shows 12 categories and no Foundation tile. VIDEOS.md says the scene is "as on the homepage and the Ladders page". That is true only once PRs 664 and 674 are merged, so merge this one after them.
3. Minor: the comment at site/styles.css:376 still reads "mastery: see-a-rung track, ...". site/build.mjs keeps a double blank line where the section was removed.
4. Optional: the categories scene shows only its heading for about 6 s (26.5 to 32.4 s) while the first line plays.

## Open
- After 674 merges, re-render visitor.mp4, visitor.jpg and visitor.vtt with the real icons, then view a frame around 44 s again.

## Fixes applied (by the author, after review)
- The four new category tiles use the family icons from PR 674 (branch categories/four-new at 628712a), and the video is re-rendered.
- The stale see-a-rung CSS comment and the extra blank line are removed.
- The sixteen category tiles now come in as the scene's first line plays, so the heading does not sit alone for six seconds.
- Merge after PRs 664 and 674.
