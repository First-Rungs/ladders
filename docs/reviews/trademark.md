# Review: /trademark/ page, "Using the First Rungs name" (site change)

Reviewed by the Independent Review (a separate agent that did not write the change). Branch `site/trademark`, PR #928, 11 Dec 2026.

**Verdict: HOLD. Do not merge.** The page is well built and, after the fixes below, restates only rules the site already publishes. It still must wait for Jordan: a public policy on how others may use the First Rungs name depends on the USPTO search and legal review, and Jordan parked both on 6 Dec 2026 ("not now").

## Why it is held
1. **The dependency was dropped without Jordan.** The 10 Dec log entry (Site & Repo: /news/) said /trademark "waits on the parked USPTO search". This change decided by itself that it no longer waits, because it "claims no registration". Whether First Rungs publishes a name policy before a clearance search is a legal and ownership decision tied to an item Jordan parked. A thread cannot un-park it.
2. **A name policy is a claim, even with no registration.** Telling others what they may not call their programs, and asking people to report misuse, is how a project asserts rights in a name. If the search finds an earlier FIRST RUNGS mark, a published policy like this is the wrong thing to have live. GOVERNANCE.md gives "the trademark" to a steering group that does not exist yet.
3. **The note would not reach Jordan.** The FOR-JORDAN note went under "Parked", which is not raised in digests, and said the page "is live". It is not live, and it was not reported to him.
4. **Little is lost by waiting.** /license/ already says that CC BY 4.0 grants no trademark rights and that the name and logo must not suggest a program is First Rungs or is endorsed by it. /terms/ and /developers/ already forbid claiming endorsement.

When Jordan brings the USPTO item back, this branch is ready to merge (rebase first) as a Draft.

## Checks
1. **Build.** `node site/build.mjs` exits 0 (643 ladders, 5137 rung pages), before and after the fixes. `npm run check`: all checks pass. `node --test tests/design-system.test.mjs`: 13/13 pass. The full `npm test` was not rerun (375/375 reported by the author; this review changed only page wording and ops notes).
2. **Links.** Every internal href and src on site/dist/trademark/index.html and site/dist/license/index.html resolves to a built file, including the anchor /license/#credit (0 broken, 40 references each). /trademark/ is in site/dist/sitemap.xml. /license/ links to it.
3. **Phone and desktop.** Playwright at 375 px and 1100 px: no sideways scroll (scrollWidth equals clientWidth). White background, ink #14181F text, Rung Green #0B7A53 links, Atkinson Hyperlegible Next loaded from the site. The Draft banner wraps its text in a `<p>` beside the status-draft icon, so it reads as one block at 375 px. The only inline style is the shared status-draft icon's stroke, which other Draft banners use too. Top-level crumbs match /license/ and /terms/.
4. **Privacy.** No new requests: the only outside request is the site-wide Plausible script, already disclosed on /terms/. No forms, scripts or data about children.
5. **Content against published rules.**
   - Matches: say you use the ladders (/license/); credit as /license/#credit asks; the "Adapted from First Rungs; changes are ours." line (/license/); the app credit line `FR_CREDIT` (/developers/); a listing on /apps/ is "credit only, not an endorsement" (/developers/ and /apps/); no suggestion of endorsement (/terms/, /developers/, /license/); a rung is not a license, certificate or qualification (/terms/); the steering group looks after the trademark (GOVERNANCE.md, /governance/).
   - New or contradictory, fixed below: the endorsement exception "unless that is true and written down" (/terms/ and /developers/ say "you may not say that it has", with no exception); a ban on names "that could be mistaken for it" and on company, domain and social account names; "give it its own name" for changed copies; a ban on putting the logo on any material at all; the lede "so they stay with First Rungs", an ownership claim; and the credit step left out naming the license.
   - No registered-mark claim, no ® or ™, nothing in Jordan's name, no money or accounts.
6. **Voice and label.** Plain words, short sentences, glossary terms (rung, Mentor Check) used exactly. The Draft banner is honest: "pending legal review", "has not yet been reviewed by a lawyer". VOICE.md asks for few contractions; "don't" is now "do not", matching /license/.

## Fixes made on the branch
- site/build.mjs, /trademark/ text:
  - Lede: "so they stay with First Rungs" is now "CC BY 4.0 does not grant trademark rights, so the license does not cover them. They tell people what really comes from First Rungs." (the /license/ wording).
  - Credit a ladder: adds "and name the license", as /license/#credit asks.
  - Suggest endorsement: removed "unless that is true and written down", to match /terms/ and /developers/.
  - Name your own work First Rungs: now "Do not use “First Rungs” as the name of your program, product or app, or in a way that suggests your work is First Rungs." The added rules on similar names, companies, domains, social accounts and renaming changed copies are gone.
  - Use the logo as your own: now "Do not use the First Rungs logo in a way that suggests your program, product or app is First Rungs or is endorsed by it." (the /license/ rule), in place of a ban on any use, changes or combined logos.
  - "Please don't" and "Don't" are now "Please do not" and "Do not".
- ops/FOR-JORDAN.md: the note under the parked USPTO item no longer says the page "is live". It says the page is held unmerged on PR #928 until Jordan brings the item back.
- ops/LOG.md: the 11 Dec entry records this HOLD and no longer says the page stopped waiting on the USPTO search.

## Not fixed (outside this change)
- The author's follow-up stands: on article pages the Draft banner puts bare text and a link in the flex `.banner`, which splits into columns at 375 px. /terms/ uses the same pattern (bare `<strong>` and text) and should get the same fix. Wrap the text in a `<p>` as ladder pages do.
