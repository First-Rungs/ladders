# Review: interview video sign-up held from production (ruling 1A)

Reviewed 6 Dec 2026 by an Independent Review run (did not write the change). PR #789, branch `videos/hold-signup`. Ruling: Jordan's option 1A (6 Dec 2026), draft the sign-up pending legal review, not publish it. PR #781 had left `/videos/join/` live but closed; this change keeps it out of production entirely until `VIDEO_SIGNUP_OPEN=1` is set after legal review.

**Verdict: PASS WITH FIXES**

## Checks
1. **Not built without the switch.** `site/build.mjs` builds `/videos/join/` only inside `if (videoSignupOpen())`, and `videoAsk` returns nothing unless `VIDEO_SIGNUP_OPEN=1` (then still needs `show_on_pages`, a preview build or `VIDEO_SIGNUP_PAGES=1`). A build with `VIDEO_SIGNUP_OPEN`, `VIDEO_SIGNUP_PAGES` and `VERCEL_ENV` unset has no `site/dist/videos/` folder, so the URL returns 404.
2. **No markup, script or links.** Grepping the whole built output found no `videos/join`, no `video-ask`, no `data-kind="video-join"` or `video-page`, and no `parent_email` or `age_band` fields. The only link to `/videos/join/` was in the per-page form, which is no longer built.
3. **Sitemap.** No `videos` entries in `sitemap.xml`.
4. **Release and checklist.** These were never built as site pages; they live only in `docs/video/`. No built page mentions them.
5. **Routes and redirects.** `vercel.json` has no redirect or rewrite to the sign-up. Only the noindex headers for `/videos/join` remain, which expose nothing and stay useful once the switch is set. `api/submit.js` still refuses both forms until the switch is set.
6. **Drafts kept, hold explained.** `docs/VIDEOS.md`, `docs/video/parent-release-draft.md` and `docs/video/on-set-safety.md` remain. VIDEOS.md has a "Held from production" paragraph and the updated launch steps. The `ops/FOR-JORDAN.md` Parked line matches.
7. **Test is meaningful.** `tests/video-signup.test.mjs` builds into a temporary folder twice, with the switch scrubbed from the environment and then set. Without the switch it asserts no `videos/join` folder, and no `/videos/join` or `class="video-ask"` in any html, xml, txt, json or js file. That would fail on main as merged by #781. With the switch it asserts noindex, no analytics, not in the sitemap and no child-identifying fields. It also asserts that the drafts exist.
8. **Log. Fixed.** The PR added two overlapping lines, one undated by year. They are replaced by one dated line that records the ruling as given (draft pending legal review, not publish) and what changed.
9. **Flag note. Fixed.** The `site/video-signup.json` note still said preview builds show the per-page sign-up. It now says that nothing is built without `VIDEO_SIGNUP_OPEN=1`.
10. **Scope.** docs/VIDEOS.md, ops/FOR-JORDAN.md, ops/LOG.md, site/build.mjs and the test, plus the two fixes above. Nothing else changed.
11. **Build and tests.** `node site/build.mjs`, `npm test` (322 pass) and `npm run check` pass. CI `checks` was green on the PR head.
