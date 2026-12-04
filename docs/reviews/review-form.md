# Independent Review: website review form (PR #3, branch site/review-form)

Reviewed 4 Dec 2026 by the Independent Review thread (did not write the change).

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (24/24 after fixes, one test added), `npm run check` (all pass, 3 ladders), `node site/build.mjs` (3 ladders, 22 rung pages) all pass.
2. **Security and privacy of `api/review.js`.**
   - Email never reaches the public issue. It goes only to the private intake issue. With "don't credit me" ticked, the name is left out of the public body and title.
   - `@` gets a zero-width space after it and `<` is escaped in the body, so a submission can't ping anyone or add HTML. Markdown links and images still work, which is fine for a public issue that maintainers moderate.
   - Size limits: the whole payload is capped at 60 KB, every field is cut to a set length, and there are at most 40 rungs with 12 can-dos each. Can-do IDs and verdicts are checked against a strict pattern before they are used.
   - Token: it appears only in the outgoing header. It is never sent back to the browser, and GitHub's error text goes only to the server log. The browser gets plain messages.
   - Fuzzed with a stubbed `fetch` (bad JSON, null, numbers, arrays, null rungs or can-dos, an object as a name, `__proto__`, oversized IDs). **Before the fixes:** null rungs or can-dos, or an object name, threw an error, which the visitor would see as a Vercel 500 (nothing leaked). **Fixed.**
   - The `ladder:<id>` label is safe in content, because the ID pattern allows only lowercase letters, digits and hyphens. **But** IDs up to 80 characters were allowed, and GitHub limits labels to 50, so a long ID would have failed the whole submission. IDs are now capped at 43. Any ID that fits the pattern can still create a new label: low risk, noted below.
   - The spam guards (a hidden field and 20 seconds minimum) run in the browser, so they only stop simple bots. There is no rate limit.
3. **Vercel.**
   - The layout works as it stands. A root `api/` folder is deployed as Node functions even with `framework: null` and a static `outputDirectory`.
   - `"type": "module"` with `export default async function handler(req, res)` is supported.
   - The Node runtime parses `application/json` bodies into `req.body`. The string fallback covers other content types.
   - `trailingSlash: true` may send `/api/review` to `/api/review/` with a 308 redirect. That is harmless, because fetch follows a 308 and keeps the POST.
   - You have to set `GITHUB_TOKEN` (fine-grained, Issues read/write on `ladders` and `intake`) in Vercel. `INTAKE_REPO` is optional. Until the token is set, the form says reviews aren't switched on yet (503).
4. **Page.**
   - The script passes a syntax check.
   - Tested in Chrome with Playwright, loaded from a local server with a faked clock: the form fills, saves and restores, and sends. The intercepted POST matches what the API expects (ladder, ladderName, name, expertise, email, credit, overall, website, elapsedSeconds, and rungs with label, title, pitch, missing and canDos of id, text, verdict, note). All 23 Skiing can-do IDs are present. Sending that payload through the handler gives the expected public issue. No console errors.
   - Wording is plain, "children" doesn't appear, and "email never published" matches the code.

## Fixes made
- API: rungs and can-dos that aren't objects are skipped, and fields that aren't strings are ignored, so odd input no longer crashes the function.
- API: ladder IDs are capped at 43 characters, so `ladder:<id>` stays within GitHub's 50-character label limit.
- API: `@`, `<`, `>` and line breaks are removed from issue titles, since the ladder name and reviewer name come from the browser.
- Page: **consent bug.** The "Credit me by name" box wasn't saved when unticked, so after a reload it came back ticked without the reviewer noticing. It is now saved either way. Confirmed in Playwright.
- Page: the experience field now says "This is shown with your review", because it is published even for anonymous reviews.
- Contribute page: "Review a ladder" now links to the new on-site forms, with GitHub as the fallback. "Coming soon" now refers only to the other forms.
- Added a test for odd input, label length and title safety.

## Not blocking, for the Coordinator
- With a token that can set labels, any submission can create a new `ladder:<anything>` label (up to 43 characters). The fix would be to check the ID against a list of real ladders produced at build time.
- No rate limit: a script can get past the browser-side guards and open many public issues. Watch for this, and add Vercel firewall rate limiting or a captcha if it happens.
- After the first real submission, check that the labels showed up. GitHub silently drops labels when a token can't set them.
- The public body includes the client-supplied can-do text (escaped). A maintainer should check it against the ladder before acting on it.
