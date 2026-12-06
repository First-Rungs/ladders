# Review: questionnaire share gate (PR #461)

**Verdict: PASS WITH FIXES.** `node tools/check.mjs` passes. `npm test` passes (168 of 168).

## api/share-check.js
- No SSRF. Every fetch goes to a fixed host (Bluesky AppView, publish.x.com, t.co HEAD with redirects not followed, graph.facebook.com, graph.threads.net). The pasted URL is sent only URL-encoded. Nothing is sent back or logged.
- Easy to fake (:10, :47). `/firstrungs\.org/i` also matches `notfirstrungs.org`, an X author's display name and Bluesky quoted posts. Fix: anchor it, e.g. `/(^|[^\w.-])(www\.)?firstrungs\.org(?![\w-])/i`, and on X match only inside `<p>`.
- Facebook (:55): pin the version (`/v26.0/oembed_post`). The parameter is `omitscript`, not `omit_script`. Keyless access is confirmed (Meta, 15 Jun 2026), but all visitors share one budget of 1,000 requests per hour.
- Threads (:28): Meta's docs now use `www.threads.com`, so stop rewriting to threads.net. The X endpoint is correct.
- Errors (:84): 401 or 403 (a private post) returns 502 "try again". It should return the `missing` message.
- Rate limit (:78): share checks share the visitor store with the review and submit forms, so each uses up the other's quota. Give share checks their own key.

## site/public/js/questionnaire.js
- The page cannot unlock without a verified post: `unlocked` is set only when the server returns ok (:187).
- Accessibility (:150-152, :186-190): the error is outside the form, and the input has no `aria-describedby` or `aria-invalid`. After a server error, focus stays on a button that was just disabled. Move focus to `#q-post`.

## site/public/js/report-pdf.js
- Overflow (:182): with three credentials and four meeting places, `cardH` comes out about 68 pt but a full card needs about 99 pt, so cards overlap. It can go negative if `y` drops below 116. This code is dormant until catalog/career-data.csv exists.
- Missing data (:129, :194): `money(null)` throws when BLS leaves the top pay figure blank, which breaks the whole PDF. Also guard a zone outside 1-5 and an outlook percentage that is null.

## Privacy and docs
- site/questionnaire.mjs:163: does not mention the t.co lookups or the in-memory salted IP hash used for rate limiting.
- docs/QUESTIONNAIRE.md:38: says "three" work styles, but the PDF prints two (report-pdf.js:196). A comma is missing after "(BLS Employment Projections)".

## Voice
No "kid(s)", no exclamation marks, American spelling, no copied institution text.

## Outside this PR
Not covered yet: Jordan's new request for "characteristics of people who master the field" on every ladder and every PDF field page.

## Fixes applied (coordinator thread)
- Link match anchored to firstrungs.org as its own domain; X checks only the post text (`<p>`) and t.co targets by hostname; Bluesky checks only the post's own text, link facets and external embed, not quoted posts. Tests added for each fake.
- Facebook parameter corrected to `omitscript`; Threads uses www.threads.com. The Graph version is left unpinned for now (unversioned calls use the oldest supported version); pin it when a version is confirmed.
- 401 and 403 from a lookup now give the "could not find that post" message.
- Share checks have their own rate-limit scope (`visitorWait(req, now, 'share:')`).
- The post error sits inside the form, tied to the input with `aria-describedby`, sets `aria-invalid`, and returns focus to the input.
- Field page: missing pay figures, out-of-range zones and missing outlook no longer break the PDF. Career cards fall back to four when the space is short, and on a short card the last lines give way instead of overflowing.
- /privacy names the t.co lookups and the in-memory salted address hash. Docs say two work styles, read from catalog/career-traits.csv.
