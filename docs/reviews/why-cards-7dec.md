# Review: homepage "Why First Rungs" cards (#899, brand/why-cards-7dec)

Reviewer: independent review subagent, 7 Dec 2026. Ruling: Jordan Clive, 7 Dec 2026, 5:36 PM (relayed by the Coordinator; not held).

## Result: pass, with one follow-up

- **Cards match the ruling word for word** in the built homepage:
  1. "Entry-level work is being automated." / "The beginner tasks that used to teach a trade are going first."
  2. "What's left rewards mastery." / "Judging and improving what machines do takes deep skill."
  3. "So start early, with mentors." / "A young person who climbs a field early starts work past entry level."
- **Page copy:** /how-it-works/ (zones section) and /about/ (first paragraph) no longer say "AI and robots are taking the first rungs". The reviewer also changed the thesis line in ops/PACKET.md, which /design-system/ renders, to "entry-level work is being automated in more careers every year".
- **Follow-up, not fixed here:** the narrated visitor and reviewer videos still say "AI and robots are taking the first rungs of many careers." That line is in the spoken audio, the captions (`/video/*.vtt`) and the transcripts on the homepage, /design-system/ and /contribute/. Changing the transcripts alone would no longer match the audio, so the fix is a re-render (`video/visitor.json`, `video/reviewer.json`, then tools/video/render.py). It also needs replacement wording for the narration line, so it goes back to the Coordinator.
- **No Patrol Family wording.** Voice is formal and plain, with no "kids".
- **Checks:** CI `checks` green; `node site/build.mjs` built. Earlier in this review run, under the heavy-command lock, `npm test` (347/347) and `npm run check` passed on a tree with the same card text and near-identical how-it-works and about edits.
