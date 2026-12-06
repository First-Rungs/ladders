# Independent Review: site launch with Skiing and Snowboarding (PR #1, branch site/launch-ski)

Reviewed 4 Dec 2026 by the Independent Review thread (did not write the change).

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (19/19 pass), `npm run check` (all checks pass, 3 ladders), `node site/build.mjs` (3 ladders, 22 rung pages) all pass, before and after the fixes.
2. **Ratified text.** Compared programmatically against `ops/ratified/skiing-v0.1.md` and `snowboarding-v0.1.md`: 23 of 23 can-dos each, IDs and wording an exact match, in order. Rung names and order match. Safety Gates sit on the right can-dos: lift riding on `skiing-2-hands-2` and `snowboarding-2-hands-3`; trees, powder and steeps on `skiing-5-hands-1` and `snowboarding-5-hands-1`; snowboard jumps (qualified adult) on `snowboarding-4-hands-2`. The ratified one-line mentor check per rung is repeated on each can-do and shown once per rung page; wording unchanged.
3. **Site.** Every page renders. Crawled every internal `href="/..."` in site/dist: no broken links. The Draft banner and tag show on every ladder and rung page. No forms, no scripts, no analytics, no kid data. "children" appears nowhere. The founding supporter appears only on /about ("founding maintainer") and in contributor credits. Other hits for "patrol" are Scouts BSA patrol leader credentials and ski patrol, which are fine.
4. **vercel.json.** It is sound: `node site/build.mjs`, output `site/dist`, `npm ci` (lockfile present), `cleanUrls` plus `trailingSlash: true` match the folder/index.html layout and the `/x/` links, and 404.html is at the root.
5. **Checker.** Skill can-do IDs now use the rung's `order`. `order` is itself checked against the rung's position in ladder.yaml. Fixtures and the bad-id test are updated to match, and the README is updated too.

## Fixes made (one commit)
- Contribute page issue links used `template=review-a-ladder.yml` and similar. The real files are numbered (`5-review-a-ladder.yml` and so on), so all five links would have opened a blank chooser. Fixed.
- Removed the Google Fonts stylesheet. It made every visitor's browser send its IP address to Google, which does not fit "no tracking" or the /about claim that no data is collected. The system font stack already in the CSS takes over.
- How it works: "Missions, lessons and curricula" became "Lessons, activities and curricula", because the packet bans "missions" in First Rungs.
- `.github/ISSUE_TEMPLATE/config.yml` (already on main) said the website has "the same forms, no GitHub account needed". That is false: the site says those forms are coming soon and links back to GitHub. Reworded the link text and added a trailing slash to the URL.

## Not blocking, for the Coordinator
- Leadership (draft) also goes live under "More ladders". It is labelled honestly, but say so if it was meant to stay off the launch.
- To self-host Atkinson Hyperlegible later, put the font files in site/ (it is OFL-licensed) instead of loading them from a third party.
