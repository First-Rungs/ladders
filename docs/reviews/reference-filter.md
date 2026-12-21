# Independent review: Reference filter on /ladders/, and /ladders.json as a rewrite

Reviewed 21 Dec 2026 by a separate agent that did not write the change. Branch `site/reference-filter`, pull request #1006.

**Verdict: PASS WITH FIXES.** The filter works and the configuration is valid. One line of wording was fixed. The CORS header on `/ladders.json` can only be confirmed after deploy.

## Fixed

- The legend on `/ladders/` said "placed on our rungs". It now says "placed on the rungs of a field or skill ladder". This keeps "we" and "our" for the places `brand/VOICE.md` allows, and says that a reference ladder is also a field or skill ladder, which is why it appears under two filters.

## What the reviewer checked

- **Build and checks.** The site builds. Internal links, outbound, page weight, page width, accessibility and `tools/check.mjs` pass. Seven related test files pass, 49 of 49. The full `npm test` was left to CI.
- **The filters**, in Chromium at 375 and 1100 px, light and dark: all five, each with no words and with three searches, one of which matches nothing. Reference shows exactly the 34 ladders whose `ladder.yaml` says `kind: reference`, and the count says 34. No empty category or sideways scroll appeared, every visible icon drew, and there were no script errors.
- **Category links.** In every case the links shown were the categories shown. All 18 came back when the filter and search were cleared.
- **Keyboard and shared links.** Arrow keys move through all five filters with a visible focus ring, and the count updates. `?kind=reference&q=piano` opens with both applied.
- **Shared script.** Search still works on the home page and `/reviewers/`. `/careers/` has its own search script, which this change does not touch, and its page still filters.
- **`vercel.json`** is valid against Vercel's published schema. The header rule matches the address asked for, `/ladders.json`, so it should apply to a rewrite. `trailingSlash` leaves an address with a file extension alone: live, `/feed/v1/index.json` answers without a slash.
- **Users of the old redirect.** Nothing else in the repository uses it. Every address inside the feed is absolute, so serving it from another path breaks no link. The old address still returns the same feed.
- **Privacy.** No tracking, data collection, form or function changed. The only outside request is the existing Plausible script.

## Not confirmed

- The live answer of `/ladders.json`. The Vercel preview deployed but asks for a sign-in, which was not worked around. After deploy, `curl -sI -H 'Origin: https://example.org' https://firstrungs.org/ladders.json` should show `200`, `content-type: application/json` and `access-control-allow-origin: *`. If it does not, correct the `/ladders.json` row in `docs/SITE-PLAN.md`.
- Safari and Firefox.
