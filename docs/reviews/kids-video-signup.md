# Review: interview videos with children and teens, parent sign-up (Draft, pending legal review)

Reviewed 6 Dec 2026 by an Independent Review run (did not write the change). PR #781, branch `videos/kids-signup`. Ruling: Jordan's option 1A (draft the parent sign-up as pending legal review).

**Verdict: PASS WITH FIXES**

## Checks
1. **Closed by default (server).** `api/submit.js` refuses any form with `openWhen` unless `VIDEO_SIGNUP_OPEN` is exactly `1` (503, before any field is read or anything is filed). Tests in `tests/submit-api.test.mjs` cover both forms closed and open.
2. **Closed by default (build output). Fixed.** As drafted, `/videos/join/` on production drew a live form: a parent could type a name and email, the page saved them in the browser (localStorage) and posted them to `/api/submit/`, where the function then refused them. Nothing was stored server-side, but the form still accepted and sent data with the switch off. Now `site/build.mjs` builds any form with a switch closed unless the switch is set at build time: every field in a disabled fieldset, a disabled "Not open yet" button, a plain notice, no honeypot and no script, so nothing is saved or sent. The per-page form gets the same treatment (it is also hidden on production by `site/video-signup.json`). Confirmed in the built HTML of `/videos/join/`, of `/ladders/accounting/` and of a career page with `VIDEO_SIGNUP_PAGES=1` (202 field ladder pages carry the closed form in preview mode; none in a production build). New test in `tests/video-signup.test.mjs`. Setting the switch now needs a redeploy (noted in docs/VIDEOS.md).
3. **Plain status.** Both forms carry "Draft — pending legal review" and "Sign-ups are not open yet."
4. **Release and checklist.** `docs/video/parent-release-draft.md` is headed "Draft — pending legal review. Not for use.", says it is not legal advice and lists the questions for a Utah lawyer; `docs/video/on-set-safety.md` is headed Draft, not legal advice. Neither presents itself as final.
5. **Parent consent; nothing from the child.** Both forms address the parent or legal guardian; `/videos/join/` requires a guardian confirmation. No field asks for the child's name, birthdate, photo, school, town or contact details (test-checked).
6. **Minimal data.** Join: parent name and email, track, age band, interests, availability. Per page: parent email, age band, page id, newsletter box. Private intake repo only, with a retention note; no public issue, no thank-you email, no credit record. Track and age band must match (server check).
7. **Newsletter.** Unticked by default; counted only when sent as `true`; the Kit hook is a no-op until a separate First Rungs Kit account and its two settings exist.
8. **Tracks.** Fields 8 to 10 and 11 to 12; General careers 11 to 12 and 13 to 14; Specialized careers 15 to 16 and 17 to 18; adjacent bands paired. Same in the form, the page and docs/VIDEOS.md.
9. **Name and brand.** Nothing is sent in Jordan's name; the page says he leads the interviews, per the ruling. No mention of Patrol Family.
10. **Noindex and links.** Meta robots and `X-Robots-Tag` noindex, no analytics, not in the sitemap, linked from no page except the (hidden) per-page form's "How filming works". Breadcrumb follows the site convention ("Interview videos", no parent page). All header and footer links resolve.
11. **Scope.** Forms, build, career page hook, vercel headers, tests, the two drafts, docs/VIDEOS.md, FOR-JORDAN Parked line, LOG. In scope.
12. **Build and tests.** `node site/build.mjs`, `npm test` (all pass) and `npm run check` pass.
