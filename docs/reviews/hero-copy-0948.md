# Review: home hero copy (dictated 9:48 AM, 6 Dec 2026)

Reviewer: Independent Reviewer (did not draft). PR #772, branch `site/hero-copy-0948`.

## Verdict: pass

## Checks
- **Exact words.** Built `site/dist/index.html` shows, word for word:
  - hero line: "Explore fields with your child and be their first career mentor before finding the right expert to assist them toward mastery."
  - lede, second sentence: "Children need more assistance on an earlier timeline to experiment with fields and then commit to the right one."
  No rewording of Jordan's text.
- **Nothing else changed.** The diff touches only `site/build.mjs`: a new `HERO_DESCRIPTOR` constant used by the home hero, and the lede's second sentence. `DESCRIPTOR` is untouched, so the footer lockup (on the home page too), share images and every other page keep "Prepare your young ones early to go beyond them." (present on all built pages; the new hero line appears only on the home page). og:image and og:description unchanged.
- **Tests.** No test asserts the old hero line or lede sentence, so none needed updating. `npm run check`: all checks passed. CI `checks` run on the branch: success. Local `npm test` showed failures only where the site build child process was SIGKILLed under heavy machine load (several jobs building at once); no assertion failed on the changed text.
- **375 px.** Headless Chrome at 375 px: the hero line wraps to four lines and the lede to eight, no overflow or clipping; chips and buttons sit below as before.
- **Voice.** "your child" and "Children" fit brand/VOICE.md parent-text rules; no "kid"/"kids".
