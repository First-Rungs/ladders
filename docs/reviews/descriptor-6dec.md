# Independent Review: new descriptor everywhere (PR #787)

Reviewed 6 Dec 2026. Verdict: **PASS**.

Ruled line (Jordan, 6 Dec 2026, 10:45 AM): "Explore fields with your child and be their first career mentor before finding the right expert to assist them toward mastery."

- **Old descriptor gone.** A search of the whole branch for "Prepare your young ones early to go beyond them." (and the fragments "young ones" and "beyond them") finds it only in docs/reviews/video-tagline.md, a historical review that is left as it is. The search covered the README, brand, docs, ops, site (meta and share text), api, tools, tests, video JSON, HTML and timing, and both VTT files. The two dossier matches on "go beyond them" are unrelated merit-badge text.
- **Exact text.** All 18 occurrences across 16 files match the ruled line word for word (checked as a fixed string). One constant, `DESCRIPTOR` in site/build.mjs, now serves the hero, the lockup or footer, and the share image. `HERO_DESCRIPTOR` is removed, so the hero and the lockup cannot drift apart.
- **Share image.** Rendered og/default from the branch's `siteSvg`. The headline is 76px over three lines, and the descriptor is 34px over three lines in green. The descriptor is fully legible and sits clear of firstrungs.org and the ladder art.
- **Videos.** visitor.mp4 runs 100.72 s, matching visitor.timing.json. The last VTT cue (89.213 to 99.816 s) is the narrated text word for word (the `text` item with no separate `say`). The audio has speech through about 99.5 s, then silence. All earlier cues are unchanged. The reviewer video's narration does not include the descriptor, so reviewer.vtt and reviewer.timing.json are correctly unchanged. Only its on-screen line changed. Frames checked at the visitor "why" and "cta" scenes and the reviewer "scale" scene: the new line wraps cleanly.
- **Binary sizes.** visitor.mp4 grew by 114 KB (5 s longer), reviewer.mp4 by 18 KB and reviewer.jpg by 6 KB. Same codecs and 1280x720. This is proportionate.
- **No Patrol Family.** No mention is added. The existing founding-supporter credit in the README and on the About page is untouched.
- **Checks.** Main was merged in to clear an ops/LOG.md conflict. `npm run check` passes, and `node site/build.mjs` builds 555 ladders. In the full `npm test` run, 309 of 310 passed. The one failure was a build-spawning test under parallel memory load. Re-run on their own, the 14 test files that touch the descriptor, share images, videos, thanks email and builds all pass. CI `checks` on the PR head was green.
