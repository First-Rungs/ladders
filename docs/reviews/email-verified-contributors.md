# Independent review: email-verified contributors (docs/PEOPLE.md)

Reviewer: a separate fresh reviewer session, 6 Dec 2026. Verdict: **PASS WITH FIXES**. No XSS, token-forgery or email-leak path found; forms unchanged with the switch off; `npm test`, `npm run check` and the site build pass.

Fixed in the same branch:
1. Public text described ranking and acceptance that do not run yet: those lines now depend on the switch; with it off the text says only what is true today.
2. Docs presented the ranking as wired: reworded; wrong tool name fixed.
3. `maintainer_of` came from matching a typed name (anyone could claim it): now set only by a maintainer (`tools/people.mjs set-maintainer`).
4. A later form's "don't name me" did not take effect: the latest form's choice now wins (test added).
5. Manage-link form: timing could reveal known addresses and inboxes could be flooded: fixed answer time and 3 links a day per address.
6. A reused confirm link handed out a fresh manage link: only the first confirmation does (test added).
7. Store over 1 MB would stop working: reads through the blob API past 1 MB.
8. A retried write could return a stale confirm link: state resets on each attempt.
9. A slow store could hold up a form: 4-second deadline, then no confirm link (test added).
10. Rate-limit answers were JSON on HTML forms: now a page with Retry-After.
11. A revoked person could delete and start over: revoked addresses kept as a keyed hash and refused (test added).
12. The site checked only the flag, not the secret: both now.
13. Privacy text overpromised deletion for unconfirmed records: clarified.
14. Migration usage and Resend's daily limit: `--limit`, default 90.
