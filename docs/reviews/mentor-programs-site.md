# Review: Find a mentor program (/mentor-programs/), Draft

Reviewer: Independent Review thread (did not write the change). Date: 6 Dec 2026. PR #774, branch `site/mentor-programs`. Reviewed for: every program link, accuracy and ownership of each description, the "links, never matches, screens or endorses" note, no Patrol Family words, voice, design tokens and 375 px layout.

## Verdict

**PASS WITH FIXES.** The pages are clear, honest about what First Rungs does not do, and built from tokens. One description was corrected and the held question was decided (below). New pages visible to families, so the PR stays held for Jordan. Not merged.

## What was checked

- **Build.** `node tools/check.mjs`, `node tools/check-tokens.mjs` and `node site/build.mjs` pass after merging origin/main (the merge had a `site/styles.css` conflict with the new /compare/ styles; both sides kept). The build writes /mentor-programs/ plus 17 category pages, and the "Find a mentor program" section on 202 field ladder pages (skill and reference ladders get none, as intended). All 31 programs appear.
- **Links.** All 31 program URLs return HTTP 200 with a browser user agent on 6 Dec 2026, none redirecting elsewhere.
- **Descriptions.** All are short and in our own words; none is copied from a program's site. Spot-checked against the programs' own pages: FIRST (FIRST LEGO League ages 5 to 16, FIRST Tech Challenge 12 to 18; accurate), YoungArts (15 to 18; accurate), Exploring (site lists youth protection training, adult application and background check forms; accurate), SWENext (free; youth protection policy linked; accurate), Scouting America merit badge counselor page (youth protection linked; accurate), EAA Young Eagles (8 to 17), National History Day (grades 6 to 12). **Unverified:** ACS Project SEED (the page returned no content to curl or WebFetch); the description matches the program as widely documented but was not confirmed today.
- **The note.** Every /mentor-programs/ page carries "First Rungs links to programs. It never matches, screens or endorses individuals.", plus that each program screens by its own policy and a listing is not an endorsement either way. Each ladder section carries "It never matches, screens or endorses any person." /mentor-checks/ now says "Find, match or vet mentors" and points to the list.
- **Patrol Family.** Not named anywhere in the change; "a family app" is not needed and does not appear.
- **Voice.** No "kid"/"kids", no hype words, no borrowed idiom; "your child" on parent text; the "parent is the first mentor" line follows the ruled purpose.
- **Tokens and 375 px.** The CSS adds only token variables and the `token(breakpoint.sm)` placeholder; the grid drops to one column. A headless Chrome screenshot of /mentor-programs/technology/ at 375 px shows one column, no sideways scroll, names wrapping cleanly.

## Fixes made (separate commit)

1. **Educators Rising.** The listing said high school only; the program's site also serves middle school students. Ages set to "see program" and the note now says "Middle and high school students".
2. **Held question decided (coordinator, option A; easy to undo; Jordan named Scouting America as a partner at 9:33 AM).** Both Scouting America entries stay (merit badge counselors, Exploring). `brand/VOICE.md` now allows Scouting America as a listed mentor program on /mentor-programs/ under those two names. The question moved from `ops/FOR-JORDAN.md` to `ops/LOG.md` as decided.

## Notes (not blocking)

- "Programs in arts", "Programs in outdoors" read slightly stiffly; a later copy pass could use "Programs for ...".
- The MENTOR entry's note mentions the former National Mentoring Resource Center address; parents do not need that and it could be cut.
- Not listed because their sites refused automated checks: FBLA, American Camp Association, YMCA, AmeriCorps, Science Olympiad. They can be added by hand after a manual check.

## For Jordan

Whether to publish these new pages. Preview: <https://ladders-git-site-mentor-programs-jordan-clives-projects.vercel.app/mentor-programs/>
