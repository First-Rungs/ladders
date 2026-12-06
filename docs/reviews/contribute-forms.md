# Review: contribute without GitHub (branch `site/contribute-forms`)

Independent review, 4 Dec 2026. Reviewer did not write the change.

**Verdict: PASS WITH FIXES.** Fixes are committed on the branch.

## What was checked

- `npm test` (29 pass), `npm run check` and `node site/build.mjs` pass. Crawled all 43 built pages: no broken internal links (one `/maintainers` link without its trailing slash, fixed).
- **api/submit.js.** Fed it every form, plus hostile input. Private fields (a nominee's name, contact and how you know them, and the sender's email) reach only the private intake repo; the nomination title is `[Nomination] An expert for <ladder>`, with no name. Mentions and HTML are neutralised in the public body and stripped from titles. Ladder IDs are checked and capped at 43 characters, so `ladder:<id>` labels stay within 50. Unknown forms, `__proto__`, `constructor`, the hidden field and the time guard all behave as expected. If the private save fails on a form with private fields, the public issue is closed and an error is returned. Errors never show internals.
- **Forms in a browser** (Playwright, built pages over a local server, `/api/submit/` stubbed). All four forms load with no script errors. `?ladder=skiing&rung=2` pre-fills the ladder and rung. Answers come back from localStorage after a reload and are cleared after sending. Every posted payload, replayed into api/submit.js, files correctly with no private text in the public issue.
- **Docs pages** (/contribute/guide/, /governance/, /conduct/, /maintainers/, /developers/, /about/, ladder changelogs). Headings, lists and tables render, with no raw markdown. Repo links go to on-site pages or, for file-format docs, to GitHub. The pages say "kids", and the only borrowed brand words are the founding-maintainer line on /about.

## Fixes made

1. **Crash on odd-typed input.** A JSON body such as `{"why":{"toString":1}}` or `{"elapsedSeconds":{"valueOf":1,"toString":1}}` made `String()` throw, which caused an unhandled 500. Now only strings and numbers count as text, so these get a plain 400. Tests were added.
2. Docs links to `firstrungs.org/...` now keep their trailing slash (`/maintainers/`).
3. The "Size" select on the new-ladder form now starts blank. Before, `required` did nothing and every proposal defaulted to "Field ladder".
4. Changelog entries on ladder pages are now `h3` under the `h2`. They were `h4`, which skipped a level.

## Follow-ups (not blocking)

- Any well-formed ladder ID is accepted. A spammer could therefore create stray `ladder:<id>` labels on the public repo. Checking against the published ladders (a list generated at build time) would close this. The review form has the same gap.
- Text in the private intake issue is not neutralised. The repo is private, so this is low risk.
- If the intake save fails for a form that only has an email, the submission still succeeds and the email is lost. Nothing leaks.
- Wording: "Each form goes to the maintainers of that ladder" is a promise, but no ladder has maintainers yet. Until some do, the forms go to the founding maintainer.
- The forms work only once `GITHUB_TOKEN` is set in Vercel and has Issues write access to both First-Rungs/ladders and First-Rungs/intake. Until then they reply "not switched on yet".
