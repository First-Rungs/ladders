# Independent Review: site/license-json-download (PR #904)

Date: 8 Dec 2026. Reviewer: Independent Review subagent (did not write the change).

**Verdict: PASS WITH FIXES**

## Checks
- **Links.** Every internal link on /license/, /ladders/skiing/, /ladders/medical-imaging/ and /terms/ resolves to a file in site/dist. Every built ladder page (631) has a Download JSON link, and each target file exists. skiing.json and medical-imaging.json parse as valid JSON (keys feed_version, ladder, rungs, ...).
- **Layout.** No horizontal scroll at 375 px or 1100 px. The page uses the same single-column template as /terms/ (lede, h2 sections, the `.cite` box, green links). It matches the look.
- **Privacy and tracking.** The change adds no new requests. The only outside host is plausible.io, which is already on every page through the existing cookieless analytics (site/analytics.json), including /terms/ on main. The change adds no data about children.
- **Accuracy.** The wording matches LICENSE, LICENSE-CODE and README "Licenses". CC BY 4.0 does not license trademark rights (s. 2(b)(2)), and the page says so correctly. It claims no registered mark. The name-and-logo line is a request ("please do not ... suggests ... endorsed") and repeats the no-endorsement rule already on /terms/ and /adopt/. It makes no new trademark policy, so the parked USPTO search and the /trademark page stay with Jordan. The O*NET note is accurate. The voice is plain, with no hype.

## Fix made (site/build.mjs, How to credit)
- CC BY 4.0 s. 3(a)(1)(C) requires a link to the license, not only its name. Changed "name the license," to "name the license and link to it (creativecommons.org/licenses/by/4.0),". Rebuilt with `node site/build.mjs` (exit 0). Not committed.

## Notes (no action needed)
- README limits Apache 2.0 to schema/, tools/, tests/ and .github/. The page also names "the website's code". This fits README's "other code" and the Apache header in build.mjs, but README could list site/ and api/ to match.
