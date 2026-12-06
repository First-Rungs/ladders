# Independent review: PR #420, the First Rungs app (/app/)

Reviewed: branch `app/web` against `origin/main` (site/app/*, site/app.css, site/build.mjs /app/ block, site/app.json, site/design-system.mjs, tests/app-*.test.mjs, vercel.json, package.json).

Run: `npm test` 142/142 pass; `npm run check` passes; `npm run check:tokens` passes; `node site/build.mjs` builds /app/ (no Plausible, no sitemap entry, no page links to it). Production gating works: `VERCEL_ENV=production` with `publish: false` builds no /app/, and a test covers it.

What holds up: signatures over canonical JSON with `proof` removed and `card_proof` kept; `request_hash` over the full request; record checks per MENTOR-CHECKS.md section 6 (request match, open status, dates, received before expiry, revoked keys); replay stopped by marking the request answered; parent checks refused above rung 30 at creation; the fragment is cleared with `replaceState`; the mentor side keeps requests and records in memory only; the only fetches are same-origin `/feed/` and app files; no third-party code.

## Verdict: PASS WITH FIXES

Fixes 1 to 5 must land before merge (previews are public URLs). The rest must land before `publish` turns true.

1. **Stored XSS from a record link (confirmed in Chrome).** `receive()` (app.js:272) stores any JSON with `type: 'mentor-check-record'`, and the inbox list (app.js:279) prints `${x.record.results.length}` without escaping. A `#k=` link whose `results` is `{"length":"<img src=x onerror=...>"}` runs script on the parent side every time the inbox opens. Fix: add `validRecord(rec)` to protocol.js, which checks every type and length (ids and dates are strings; `kid_nickname` is 1 to 24 characters; `mentor.display_name` is a string of at most 60; `mentor.public_key` is an OKP/Ed25519 JWK with a string `x`; `ladder` has string `id`, `version` and `content_hash`; `results` is an array of 1 to 30 entries with unique string `can_do_id`, `result` of `yes` or `not-yet`, and an optional string `note` of at most 280). Call it in `receive()` before storing and at the top of `verifyRecord`. Also escape the count: `${h(x.record.results.length)}`. Give `checkRequest` the same treatment: `can_do_ids` is an array of 1 to 30 strings, the dates parse, and `expires_at` is at most `created_at` + 30 days.
2. **Safety Gates fail open offline.** `verifyRecord` (protocol.js:172) checks gates only `if (ladder)`, and `accept()` (app.js:311) passes `null` when the feed cannot load. A gated `yes` with no gate is then accepted. Fix: in `verifyRecord`, `if (!ladder) problems.push('The ladder could not be loaded to check its Safety Gates. Connect once and open this record again.');`.
3. **Import skips the ceiling and gates.** `readLearnerRecord` calls `verifyParentCheck(pc, lid)` and `verifyRecord(..., { imported: true })` with no ladder (protocol.js:222, 227). A file can therefore bring in parent checks above rung 30 and gated results with no gate (LEARNER-RECORD.md sections 5 and 6; MENTOR-CHECKS.md sections 8 and 11). Fix: give `readLearnerRecord(doc, { ladders })` a Map from id to feed ladder. `importFile()` loads every referenced `ladder.id` first and passes it to both calls. Leave out, with the reason, any item whose ladder cannot be loaded. In `verifyParentCheck`, also require `pc.ladder.id === ladder.ladder.id` and `results` to be an array of 1 to 30 entries.
4. **Import stores unvalidated fields.** `learner: { ...doc.learner }` (protocol.js:230) keeps any extra member, such as a birthdate, which breaks the "store nothing beyond the schema" rule. `mentors` and `cards` are stored unchecked, and a malformed mentor crashes the inbox (app.js:296 `.toLowerCase()`) and the Mentors page. Fix: store `learner: { learner_id, nickname }` only, with type and length checks. Keep only mentors with a string `display_name`, a valid JWK, a `status` of `trusted` or `revoked` and a string `first_seen_at`, and only cards with string `card_id`, `created_at` and `expires_at`.
5. **Revocation is per child.** `inbox()` and `accept()` (app.js:291, 312) take revoked keys from `c.mentors` only. A revoked mentor who never checked this child can still be accepted for them. Fix: `const revokedKeys = () => st.children.flatMap((k) => k.mentors).filter((m) => m.status === 'revoked').map((m) => m.public_key);` and use it in both places.
6. **One record per request.** `readLearnerRecord` and `mergeLearner` accept two records with the same `request_id` (MENTOR-CHECKS.md section 5). Fix: keep the first and report the second as left out.
7. **No Content Security Policy.** In build.mjs, emit `<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'sha256-<THEME_HEAD_JS>' 'sha256-<THEME_JS>'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self'; worker-src 'self'; manifest-src 'self'; object-src 'none'; base-uri 'none'">`, with the hashes computed at build time. Add `X-Frame-Options: DENY` to both /app entries in vercel.json, and a test that checks the meta tag.
8. **Decompression limit.** `unpackRecord` inflates fully before checking 256 KB, so a 64 KB link can inflate to about 50 MB. Fix: read the `DecompressionStream` with a byte counter and cancel past `MAX_RAW`.
9. **Return link on the mentor side.** `mentorDone` (app.js:467) builds the hand-back link from the request's `return.link` without checking it. Fix: in `checkRequest`, require an `https:` URL (or `http://localhost`) with no search or hash. Show the mentor `new URL(link).host` next to the share button.
10. **Offline ladders lost on update.** The service worker stores feed responses in the versioned cache `fr-app-<v>`, and `activate` deletes old versions, so cached ladders vanish with every app update (FAMILY-APP.md section 8). Fix: put `/feed/` responses in a separate `fr-feed` cache that `activate` keeps.
11. **`card_proof` is never checked** (MENTOR-CHECKS.md section 6, SHOULD). Fix: in `verifyRecord`, `if (rec.card_proof && !(await verifySig(rec, rec.mentor.public_key, 'card_proof'))) problems.push('Its card signature does not verify.');`.

## Spec gaps (FAMILY-APP.md), not blocking

Known: QR codes, Climb Cards and the lock. Also missing:

- The rung track (Explore, Commit, Master) on the Child screen, and the highest rung per field on the Children cards.
- "Ask a mentor" sends a whole rung; the spec lets the parent pick can-dos.
- No way to withdraw or extend a request, and requests never move to `expired`.
- Merge does not ask the parent to choose when nicknames differ, and does not set aside differing copies of one ID.
- No `rescale_map` migration.
- FAMILY-APP.md section 7 names `site/public/app/protocol.js`; the code lives in `site/app/protocol.js`.
- The Climb Card viewer does not share the protocol code yet.
- The privacy notice text is not drafted.

Copy: `you'll recognise` (app.js:149) should be "you will recognise" (VOICE.md: few contractions). No "kid" or "kids" in the copy.

## Fixes applied
Fixes 1 to 11 applied before merge, each with a test where it can be tested (tests/app-protocol.test.mjs, tests/app-build.test.mjs). The spec gaps are queued in ops/QUEUE.md.
