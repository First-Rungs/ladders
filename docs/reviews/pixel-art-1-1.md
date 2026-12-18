# Review: Pixel Art 1.1.0 (check the export)

Reviewed 18 Dec 2026 by the Independent Review thread (did not write the draft). Queue item 70, branch `ladder/pixel-art-1-1`, from website suggestion [issue 977](https://github.com/First-Rungs/ladders/issues/977) (Trey, Founder of SpriteAI.io).

**Verdict: PASS WITH FIXES**

The change does what item 70 asks. Two steps in the drafted file check did not work as written; both are fixed below.

## Checks
1. **Build and tests (after the fixes).** `npm run check` passes (668 ladders; the usual notice about 48 field ladders without `workforce_entry`). `node site/build.mjs` builds 668 ladders and 5400 rung pages. `node tools/internal-links.mjs`: 391271 links on 8608 pages, none broken. `npm test`: 399 tests, 399 pass, 0 fail. No unrelated generated files are left changed.
2. **Item 70.** Real size, zoomed in, light and dark, clear corners and one changed pixel are all in the mentor check and the rung page. The paper route stays open. Export for a game engine stays at Tiles and Game Art.
3. **File route, tested.** Three small PNGs were made (a clear 16 by 16, the same sprite enlarged ten times, one with a solid white box) and opened in Chromium. The correct, transparent file showed a grey box behind it, because the browser draws one when an image is opened on its own. The drafted check ("open the saved PNG… the empty squares should show the background, not a solid box") would therefore fail a correct sprite. The enlarged file, zoomed, has the same picture as the small one, so zooming in cannot show that a file is too large; its width and height in pixels can. See Fixes.
4. **Paper route.** Two copies, one with white empty squares and one with dark, seen from across the room, test the same thing (does the shape hold on both). It needs no file, screen or art knowledge. Judged by reading, not tried.
5. **Can-do quality.** Starts with "Can" and is yes/no observable. Heart is genuine: the can-do is about continuing to revise, and the check still opens with the early and later versions. No ages, percentages or points; no "kid" or "kids".
6. **Step size.** Still a first rung: one small sprite, a few colours, two backgrounds, one more change. The light and dark test does raise the bar slightly, since a dark sprite may need a lighter edge, but the example shows that a small change is enough.
7. **Agreement and IDs.** All four mentor checks match between front matter and body, compared by script. All IDs are unchanged.
8. **Other rungs and calibration.** No duplication: rung 2 teaches outlines and shading on purpose, rung 4 teaches sprite sheets for an engine. Game Development 40 is met by the top rung, which is untouched, so `counts_toward` stands.
9. **Originality.** The idea is the contributor's; the sentences are First Rungs' own. The issue's "silhouette", "transparent corners" and exercise order are not copied. No text from Lospec, Pixel Logic or Piskel was seen in the change; Pixel Logic's full book was not opened.
10. **Automation.** Image tools can make a sprite, but this can-do asks the learner to judge and improve their own, with an earlier version to show. No reframing needed.
11. **Safety, neutrality, icon.** No hazard, so no safety entry; the existing note on editors and accounts covers the rest. No sponsor or supporter wording. `icons/pixel-art.svg` (a heart on a pixel grid) is still right and unchanged.
12. **Credit and version.** The credit is as signed, and the issue says they agreed to be named. A minor version follows the queue item and the Piano First Steps 1.1.0 precedent. Existing records stay valid under docs/MENTOR-CHECKS.md.
13. **Links on the rung.** Piskel, Lospec tutorials and Pixel Logic each answer 200 with the expected page title. Piskel's page says it is free.
14. **The contributor's editor.** Opened: the page says the editor is free with no account. It sits beside an AI image generator with paid plans; accounts use Google sign-in, and the terms set a minimum age and ask for a parent's agreement for minors. Leaving it out is the right call under item 70, as Piskel already covers the tool.

## Fixes made
1. **Background step** (`first-sprites.md`, mentor check in front matter and body). "Open the saved PNG… on a light and then a dark background" became "place the saved PNG, without enlarging it, on a white page and then a black one, such as in a slides or drawing program". The example now says "Placed", not "Opened".
2. **Size step** (same lines). Counting the picture's width by zooming in became reading its width and height in pixels, in the file details or by reopening it in the editor. Zooming in stays, for edges and corners. The example gained one sentence: the file details say 16 by 16.
3. **Changelog.** The mentor check line matches fixes 1 and 2. The reason for not listing the contributor's editor said its cost, account and AI features "could not be confirmed"; they can be read on its site, so the line now gives what the page says.

## Unverified
- Placing a 16 by 16 PNG in particular slides or drawing programs was not tried. Some may enlarge or smooth a small picture.
- Piskel's own export and reopen steps were not tried, and its default export size was not confirmed (one source file request answered 404).
- Real size varies on high-density and phone screens, which draw one picture pixel with several screen pixels. This does not change the verdict of a mentor looking by eye.
- The contributor's editor was read about, not used.

## Follow-ups
1. At expert review, ask a pixel artist or teacher whether the heart mentor check, now long, should be split, with the file check moved to a hands can-do. That would add a can-do, so it is not a review fix.
2. `docs/dossiers/pixel-art.md` and the 1.0.0 changelog entry say the ladder shares the Game Development icon. It now has its own. Update the dossier at the next edit.

## Ready to merge
Yes, as a Draft. No rulings needed from Jordan: no Safety Gate, no promotion, nothing sent in his name, no money.
