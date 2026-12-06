# Independent review: /api/request throttle (PR #788)

Reviewer: independent review subagent, 6 Dec 2026. Branch `api/request-throttle`.

**Verdict: PASS WITH ONE SMALL FIX (a test added by the reviewer).**

## What was checked

- **No raw IP kept or logged.** The throttle keys on `visitorKey()` from `api/_guard.js`: a SHA-256 of a 16-byte salt from `randomBytes` per instance plus the address (IPv6 by its /64), cut to 22 characters. The salt is not hard-coded and needs no env var, so there is nothing to configure and nothing to fall back from. The only log line (`request count failed`) prints the error message only.
- **ID allowlist first.** `isKnown(kind, id)` still answers 400 before `requestDecision` runs, so unknown IDs do no throttle work and never reach GitHub.
- **Limits.** One counted request per `kind:id` per visitor per UTC day (repeats answer 200 `{counted: false}` with no store call); 20 an hour and 100 a day, repeats included; refused presses are not recorded, so a 429 does not extend its own lockout. `Retry-After` comes from the oldest press in the window.
- **429 path never touches GitHub.** It returns before `store.add`. The site-wide `full` answer also undoes the per-page mark.
- **Collapsed writes.** A batch's counts are frozen when it starts (`open.delete` and `addMany` run in the same callback), later presses open a new batch, and batches for a day run in sequence behind the previous one, whose failure is caught. Each batch adds its deltas to a freshly read file on every retry, so a conflict retry neither loses nor repeats an increment. A failed batch rejects all its presses, and each press's mark is undone so the visitor can try again.
- **Button.** 200 (counted true or false) keeps "Requested"; 429 releases the button, shows "Please try again later" and clears the day mark. No automatic retry. The label is routine error text, not new content, so it does not need Jordan.
- **Scope.** Changes stay in the request endpoint, its helpers, the button script (moved verbatim plus the 429 branch) and its tests.

## Fix made by the reviewer

Added a test that 50 presses of an unknown ID answer 400 and leave the throttle empty, and that 429 answers never call the store.

## Notes, not blockers

- Best effort by design: limits live in one instance's memory.
- A batch can pass `DAY_CAP` by up to its own size, because the cap is checked before the batch is added. Small and bounded.
- As before this PR, a write that GitHub accepts but whose answer times out is reported as failed, so a retry could count twice. Rare.

## Results

`npm test`: 323 pass, 0 fail. CI `checks` must be green before merge.
