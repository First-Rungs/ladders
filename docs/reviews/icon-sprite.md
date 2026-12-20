# Independent review: one icon file for the home page and /ladders/

Reviewed 20 Dec 2026 by a separate agent that did not write the change. Branch `site/icon-sprite`, pull request #998.

**Verdict: PASS WITH FIXES.** The code is correct and the pages look the same. One claim was wrong and has been corrected.

## Finding and fix

The pull request said a first visit to either page is smaller. That held for gzip, but Vercel sends brotli, and there a first visit to the home page was 5.6 KB larger. The file carried 83 icons neither page uses. After the review the author trimmed it to the 596 used ones and corrected the wording.

| Brotli bytes, as Vercel compresses | Before | Page after | With the icon file (43,137) |
|---|---|---|---|
| `/` | 160,215 | 117,909 | 161,046 |
| `/ladders/` | 255,127 | 179,372 | 222,509 |

The reviewer's compression settings matched both live pages to the byte. After trimming, the reviewer built the site again and got the same sizes.

## What the reviewer checked (before trimming)

- All 1,340 home and 2,256 `/ladders/` shared icons expand to main's inline drawing at the same place. The reviewer repeated this after trimming, with the same result.
- Build, `npm run check`, internal links, outbound, page weight, page width and accessibility pass. `npm test`: 409 of 410; the one failure was a site build that died while browsers ran beside it, and that file passed 5 of 5 alone.
- Screenshots against main at 375 and 1100 px, light and dark, with theme toggle, print, forced colors, search and the kind filter: no differences beyond the home page's own from load to load.
- The only outside request is the existing Plausible script. `/app/` and the Climb Card are unchanged.
- The new size limits leave room for roughly 145 more ladders on `/ladders/` and 170 on the home page.

## Not checked

- Screenshots after trimming (the drawings are identical).
- Safari and Firefox.
- The headers Vercel sends for the icon file.
- With an old cached page, an icon that was since renamed or removed could show blank.
