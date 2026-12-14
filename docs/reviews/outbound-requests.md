# Independent review: no third-party requests check (`tools/outbound.mjs`)

Branch `site/outbound-requests`. Reviewed 14 Dec 2026 by a separate review agent that did not write the change.

**Verdict: PASS WITH FIXES**

## What I checked

- **Real site.** `node tools/outbound.mjs` on the current `site/dist` passes: 9,027 files, Plausible on 8,359 public pages, none on the private pages (about 25 s). `node --test tests/outbound.test.mjs` passes.
- **Manual sweep.** Grepped every built `.js`, `.css`, `.mjs` and `.webmanifest`, and every loading tag in the HTML, for outside hosts. The only outside loads are the Plausible script. Other outside URLs are comments, SVG namespaces, share-intent links and `SITE` constants, and none of them are requests. So the tool misses nothing on the real site.
- **Injected violations** into a copy of a few dist files (`FR_SITE_OUT=<tmp>`). Each was reported with exit 1: a Google Fonts stylesheet, a YouTube iframe with an unquoted `src`, a jsDelivr script, a Facebook pixel `<img>`, a `srcset` 2x image, a protocol-relative `//` image, dynamic `import()`, `new Image().src`, `alternate stylesheet`, an SVG `<image href>`, `<object data>`, an upper-case `SCRIPT SRC`, Plausible on `/card/` and on `/app/`, `fetch` and `WebSocket` in `app/app.js`, CSS `@import url(...)` and `@font-face url(...)`.
- **Private pages match the build.** `site/build.mjs` removes `ANALYTICS_MARK` for `isCardPath`, `isDesignSystemPath` and `isVideoJoinPath` (`FORMS['video-join'].page` = `videos/join`) and on the 404 page. The `/app/` page is written without an analytics mark (build.mjs: "the app page has no analytics mark"), and the built `app/index.html` has no Plausible. So `/app/` on the private list is consistent. `/videos/join/` is built only with `VIDEO_SIGNUP_OPEN=1`, so in CI that entry is a guard for the future. That is fine.
- **CI wiring.** The workflow step runs after "Build the site", next to the internal-links step. `tests/outbound.test.mjs` is at the end of the `npm test` list, and `npm run outbound` is added.
- **Docs.** The SITE-PLAN.md and THREADS.md lines are accurate and one sentence or two each.
- **Site output.** The diff touches no file under `site/`, so pages, look and phone layout are unchanged.
- **Safety.** No tracking added, no kid data, no secrets, nothing copied from third parties. The Plausible script id was already public in `site/analytics.json`.

## Fixed on the branch

False negatives found by the injection tests, each now covered by a new unit test:

1. A fixed outside host with a templated path, such as ``fetch(`https://api.example.org/${id}`)``, was skipped as "template text". Now it is skipped only when the host itself is templated.
2. `el.setAttribute('src' | 'data' | 'poster' | 'srcset', '<outside URL>')` in scripts.
3. `formaction` on `<button>` and `<input>`. These send form data to another site.
4. Inline `style="…url(&quot;https://…&quot;)"` with entity-encoded quotes.

I also fixed one test name (`checkSite` to `checkOutbound`). The real site still passes after the fixes.

## Known limits (left as is, by design or not worth a regex)

- A URL held in a variable (`const u = 'https://…'; fetch(u)`) is not seen. The header says so.
- CSS `image-set("https://…")` with a bare string, the obsolete `<body background>`, and `<meta http-equiv="refresh">` are not read. The last one is a navigation, not a load.
- In the workflow comment, "never on /card/ or /app/" names only two of the four private prefixes. The tool's header and docs list all four.
