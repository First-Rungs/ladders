# Review: video-why-7dec (PR #901)

Reviewer: independent review subagent, 7 Dec 2026. Builder: the reviewer of #898/#899. This review is separate from it.

Change: in the visitor (homepage) and reviewer orientation videos, the narration line "AI and robots are taking the first rungs of many careers." becomes "Entry-level work is being automated in many careers.", following Jordan's ruling of 7 Dec 2026 (card 1 wording).

## Checks

| Check | Result |
|---|---|
| Scripts | video/visitor.json, video/reviewer.json, video/visitor.html and video/reviewer.html each change exactly one line, the retired one. docs/VIDEOS.md narration tables match. Nothing else changed in the scripts. |
| Captions | visitor.vtt 19 cues, reviewer.vtt 23 cues. Every cue's text equals the script line word for word, and every start and end equals video/<name>.timing.json to the millisecond. The new cue runs 13.010 to 16.253 s (visitor) and 0.600 to 3.843 s (reviewer). Every later cue keeps its old length and moves 0.426 s earlier, the difference between the old and new line. |
| Voice | Voice af_heart at speed 1.0, unchanged in both scripts. Synthesizing the new line again with the same Kokoro model gives 3.243 s, the cue's exact length. The next line gives 2.475 s, the same as before. The audio after the changed line lines up with the old audio at a shift of 0.4265 s. |
| Video files | ffprobe: H.264 1280x720 at 30 fps, AAC 24 kHz mono. Visitor runs 100.29 s at 2.13 MB (was 100.72 s, 2.15 MB). Reviewer runs 106.94 s at 2.45 MB (was 107.36 s, 2.47 MB). Both decode end to end with no errors. Frames at the changed line show the new sentence on screen. |
| Posters | Unchanged and still right. Each poster is taken at a point inside its scene (visitor: ladders scene + 2.2 s; reviewer: end of the scale scene), so the shorter line does not change the frame. Neither poster shows the old line. |
| Built site | `node site/build.mjs` built 629 ladders. site/dist/index.html has 0 "AI and robots" and 0 "taking the first rungs". |
| Patrol Family wording | None in the diff. |
| Tests | `npm test` 347/347 passed (run under the heavy-command lock). `npm run check` passed. CI `checks` green. |

## Noted, not changed

- /design-system/ still shows "AI and robots" twice. The text comes from the ops/PACKET.md decisions log, which quotes the 4 Dec and 6 Dec rulings as they were made. It is a record of rulings, not a page for families, and it does not contain the retired sentence.
- As the PR says, the /about/ founder's note and the "Why First Rungs" explainer keep "AI and robots now do much of…". They are Jordan's own voice and ruled text, so changing them is his call.

Verdict: pass. Landed.
