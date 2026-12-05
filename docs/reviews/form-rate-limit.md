# Review: form rate limit and ladder allowlist (PR #107, `site/form-rate-limit`)

Independent review, 2026-12-05.

**Verdict: PASS WITH FIXES** (fixes made on the branch; ready for merge on that basis).

## What was checked

- **Header spoofing.** On Vercel the edge overwrites `x-real-ip` and `x-forwarded-for` with the client address, so a visitor cannot pick their own key by sending these headers. The limit is per function instance (memory), so it is a speed bump, not a hard wall; the site-wide cap is the real ceiling.
- **Site-wide cap.** GitHub's `since` filters on `updated_at`, which is always at or after `created_at`, so every issue created in the last day is included; `sort=created&direction=desc&per_page=100` returns the newest first, and the code then filters on `created_at`. 100 returned means the day cap is hit, so one page is enough. `state=all` counts closed spam too. It fails open (logged) if GitHub cannot be asked; per-visitor limit still applies. Concurrent sends at the edge of the cap can overshoot by a few; acceptable.
- **Allowlist.** Both functions check `isKnownLadder` on every value that becomes a `ladder:<id>` label (review: `d.ladder`; submit: every `type: 'ladder'` field, and the only label source is `values.ladder`). `Set.has` cannot be fooled by prototype keys. A test keeps `api/_ladders.js` in step with the catalog and `ladders/`.
- **Existing sanitising.** Unchanged: mentions and HTML neutralised in bodies and titles; private fields and contact details go only to the intake repo.
- **Vercel runtime.** Functions import only `./_forms.js`, `./_guard.js`, `./_ladders.js` and `node:crypto`; ESM with `"type": "module"`. Nothing outside `api/` is loaded at runtime.
- **Privacy.** No IP is stored or logged; only a salted hash (random per instance salt) is kept in memory for at most a day. No tracking; nothing about children.
- **Checks.** `npm test` (111 pass), `npm run check` (all pass), `node site/build.mjs` (builds; `api/_ladders.js` unchanged, git status clean).
- **Usability.** The client shows the server's `error` text on any non-OK reply, so the 429 messages reach the visitor; they say plainly that answers are saved in the browser.

## Fixes made

1. The per-visitor count now happens after the request is validated (just before the site-wide check), so a refused form (a missing field, a bad link) no longer uses up a visitor's five sends. Invalid requests cost nothing on GitHub, so there is no security loss.
2. IPv6 visitors are counted by /64, not by single address; one connection usually holds a whole /64, which made the limit trivial to sidestep.
3. A hard cap on remembered visitors per instance (20,000, trimmed to half by earliest seen), so cycling addresses cannot grow memory without bound; empty entries are no longer kept.
4. Wait times in plain words ("about a minute", "12 minutes", "about 20 hours") instead of "1 minutes" or "1380 minutes"; the submit message now says "several forms" rather than "several".
5. Tests for all of the above.

## Follow-ups (not blocking)

- If abuse ever gets past the in-memory limit, move it to a shared store (e.g. Vercel KV / Upstash) or Vercel's firewall rate limiting.
- If maintainers remove the `from-website` label from an issue, it stops counting toward the site-wide cap; worth noting in the maintainer guide.
