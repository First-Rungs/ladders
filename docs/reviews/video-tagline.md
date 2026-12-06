# Review: PR 695, video tagline (video/new-tagline vs origin/main)

Verdict: PASS WITH FIXES

## Checks run
- `git diff origin/main...HEAD`; grep of video/, site/public/video/*.vtt and docs/VIDEOS.md for the old tagline and descriptor: none left.
- Frames: visitor 24 s and 94 s, reviewer 31 s. No overflow, clipping or bad wrapping; the two-line `<br>` split reads well.
- Captions: every .vtt cue matches the .json narration for visitor (19 cues) and reviewer (23 cues). The visitor.mp4 length is 95.575 s, which matches timing.json.
- `node site/build.mjs`, `npm test` (241 pass, 0 fail) and `npm run check` all pass.

## Findings
1. Fix: in video/visitor.html, the "why" scene (line 14) shows the descriptor on its own:
   "Prepare your young ones early to go beyond them." It follows "AI and robots are taking
   the first rungs of many careers." and "The work that is left rewards real mastery."
   "Them" has no clear referent here. The nearest plural is "AI and robots", so it can read
   as "go beyond AI and robots". Show the tagline and descriptor together, as in the cta
   and in the reviewer scale scene, then re-render visitor.mp4 and the poster.
2. "Them" is clear wherever the descriptor follows the tagline directly: visitor cta (on
   screen, narration and caption), reviewer scale scene and docs/VIDEOS.md.
3. Note: the narration in the visitor "why" scene still says "...already past the first rungs
   of the field they chose", which differs from the new on-screen text. It contains no old
   wording, so this is a style point only.
