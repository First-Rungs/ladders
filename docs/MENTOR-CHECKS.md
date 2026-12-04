# First Rungs Mentor Check protocol, draft v0.1

**Status: Draft v0.1 — open for comment.** Nothing here is final. Suggest changes by pull request or at <https://firstrungs.org/contribute/suggest/>. A plain-language summary for parents and mentors is at <https://firstrungs.org/mentor-checks/>.

The key words MUST, MUST NOT, SHOULD and MAY are used in their usual standards sense.

## 1. Purpose

Every First Rungs can-do has a one-line "how a mentor checks it". A **mentor check** is a trusted adult, chosen by a kid's parent, watching or asking and then saying **yes** or **not yet** for specific can-dos. This protocol lets any app a family uses ask a mentor for a check and get back a signed record the family keeps, without the mentor having to learn that app, and without First Rungs ever holding data about a kid.

Mentor checks give the evidence level `mentor-attested` (see the evidence levels in `ops/PACKET.md`).

## 2. Principles

1. **First Rungs holds no kid data.** First Rungs runs no service that receives, stores or forwards requests or records. Everything travels between the parent's app and the mentor's app.
2. **The parent is in charge.** The parent holds the account, chooses the mentor, consents to every check, and can revoke a mentor at any time.
3. **Everything goes through the parent.** No mentor discovery, no social features, no messaging between mentor and kid.
4. **Minimal data.** A request carries a nickname the parent chooses for that request, never a full name, birthdate, photo, school or location.
5. **The family owns the record.** Records are signed, portable files the family can keep, export or delete.
6. **Works offline where possible.** A check can be done on a ski slope or in a workshop with no signal; the record can travel by QR code or file.
7. **Open to every app.** Any app may implement the protocol. No app gets special terms.
8. **Safety Gates still apply.** The protocol records what a qualified adult saw. It never replaces the adult or the gate.

## 3. Roles

| Role | Who | Does |
|---|---|---|
| **Parent app** (issuer and holder) | Any app a parent uses, built by an adopter | Creates and signs check requests; receives, verifies and stores check records; lets the parent revoke mentors and delete records. |
| **Mentor** (attester) | A trusted adult the parent chooses: coach, teacher, neighbour, relative, or another parent | Checks the can-dos and signs the record with a key held on their own device. |
| **Mentor app** | First Rungs' free reference mentor app (later), or any conforming app, including a parent app acting in mentor mode | Opens requests, shows can-dos and mentor-check lines from the public feed, collects yes / not yet, signs and returns the record. |
| **First Rungs** | This project | Publishes ladders and the [feed](FEED.md), this spec, the JSON schemas, and (later) the reference mentor app and a validator. Holds no kid data and runs no relay. |

A parent in one app can also be a mentor for another family's kid. In that role they are a mentor like any other: they get only what that family's request contains, and their own family's data is never part of it.

## 4. The flow

1. **Parent asks.** In their app, the parent picks a ladder, the can-dos to check, a mentor they know, and a nickname for the kid. The app creates a **check request** for those can-do IDs on the current ladder version (`id`, `version`, `content_hash` from the feed) and signs it with its key.
2. **Parent shares.** The parent sends the request to the mentor themselves, by link or QR code, through whatever channel they already use with that adult. The protocol has no delivery service. A link MAY carry the request in its fragment (`#r=<base64url>`, so it is never sent to a web server) or point to a short-lived URL on the parent app's own server.
3. **Mentor opens it.** The mentor's app verifies the request's signature and expiry, then fetches each can-do's text, facet and mentor-check line, and any Safety Gate on its rung, from the public feed by ladder ID. It SHOULD warn if the feed's `content_hash` differs from the request's, and MUST show the wording of the version in the request when it has it cached.
4. **Mentor checks.** For each can-do, the mentor marks **yes** or **not yet**, with an optional short note (280 characters at most). For a gated can-do, the mentor must affirm the gate first (section 8).
5. **Mentor's app returns a signed check record.** It POSTs the record to the request's `return.url` when online, or shows it as a QR code (or saves a file) for the parent's app to scan or import when offline.
6. **Parent confirms and stores.** The parent's app verifies the record (section 6), shows it to the parent, and stores it only after the parent confirms. The kid sees the result through the parent's app.

A mentor app MUST NOT keep requests or records after handing a record back, except an unsent record waiting for the parent to scan it, which it MUST delete once delivered or after the request expires.

## 5. Data model

Two JSON documents, each with a JSON Schema (2020-12) in `schema/`, licensed Apache 2.0:

- [`schema/mentor-check-request.schema.json`](../schema/mentor-check-request.schema.json), example [`docs/examples/mentor-check-request.example.json`](examples/mentor-check-request.example.json)
- [`schema/mentor-check-record.schema.json`](../schema/mentor-check-record.schema.json), example [`docs/examples/mentor-check-record.example.json`](examples/mentor-check-record.example.json)

The examples are really signed with throwaway keys; `tests/mentor-check.test.mjs` checks them against the schemas and verifies the signatures.

### Check request

| Field | Meaning |
|---|---|
| `protocol` | `first-rungs-mentor-check/0.1` |
| `type` | `mentor-check-request` |
| `request_id` | Random UUID. Never derived from anything about the kid. |
| `issuer_app` | `id` (reverse-domain, e.g. `org.example.family-app`), `name`, `public_key` (Ed25519 JWK) |
| `ladder` | `id`, `version`, `content_hash` as published in the feed |
| `can_do_ids` | 1 to 30 can-do IDs, all on that ladder |
| `kid_nickname` | 1 to 24 characters, chosen by the parent for this request |
| `created_at`, `expires_at` | Expiry no more than 30 days after creation; 14 days recommended |
| `return` | `methods` (`https`, `qr`, `file`) and, when `https` is offered, a single-use `url` |
| `proof` | `alg` (`Ed25519`), `created`, `signature` |

### Check record

| Field | Meaning |
|---|---|
| `protocol`, `type` | `first-rungs-mentor-check/0.1`, `mentor-check-record` |
| `record_id` | Random UUID |
| `request_id`, `request_hash` | The request answered, and the sha256 of its canonical JSON (proof included), so a record fits exactly one request |
| `issuer_app_id`, `ladder`, `kid_nickname` | Copied from the request |
| `mentor` | `display_name` (how the mentor wants the family to name them) and `public_key` |
| `results` | One per can-do checked: `can_do_id`, `result` (`yes` or `not-yet`), optional `note`, `checked_at`, and `safety_gate` when the can-do is gated |
| `evidence_level` | Always `mentor-attested` |
| `created_at`, `proof` | When the record was signed, and the mentor's signature |

A record MAY cover fewer can-dos than requested (the mentor only saw some). It MUST NOT include a can-do that was not requested.

## 6. Identity and signing

- **Keys.** Each mentor app generates an Ed25519 key pair on the device the first time it is used. The private key never leaves the device. Each parent app holds its own signing key. Keys are shown as JWKs (`kty: OKP`, `crv: Ed25519`).
- **What is signed.** The signature covers the canonical JSON of the whole document without its `proof` member: object keys sorted, no whitespace, standard JSON string escaping. (Candidate for v0.2: adopt RFC 8785, the JSON Canonicalization Scheme, by name. Not verified for this draft.)
- **Verifying a record.** The parent app MUST check that: the signature verifies with `mentor.public_key`; `request_hash` matches a request it issued and has not yet answered; `issuer_app_id`, `ladder` and `kid_nickname` match that request; every `can_do_id` was requested; `created_at` is before the request's `expires_at`; every gated can-do carries an affirmed `safety_gate`.
- **Knowing the mentor.** The protocol does not vouch for anyone. The parent knows who they sent the request to. A parent app SHOULD remember a mentor's public key after the first record and show a clear warning if a later record from "the same" mentor arrives with a different key.

### Alignment with open credential standards (goal for v0.2)

So records can travel beyond the apps that made them, v0.2 should be able to express a check record as a verifiable credential. What we confirmed in the standards themselves:

- **W3C Verifiable Credentials Data Model v2.0** is a W3C Recommendation (15 May 2025). Its documents start their `@context` with `https://www.w3.org/ns/credentials/v2`, their `type` includes `VerifiableCredential`, they MUST have an `issuer` and a `credentialSubject`, and `validFrom`/`validUntil` are optional. A conforming document must be secured, for example with Data Integrity proofs or with JOSE/COSE. Source: <https://www.w3.org/TR/vc-data-model-2.0/>.
- **1EdTech Open Badges 3.0** (final release; document version 1.4.5, June 2026) builds on VC Data Model 2.0. An `OpenBadgeCredential` (or `AchievementCredential`) says a subject met an `Achievement`'s criteria, and may carry `evidence`. Its examples sign with a `DataIntegrityProof` using the `eddsa-rdfc-2022` cryptosuite (Ed25519) or as a VC-JWT. It discusses recipient privacy and includes a use case where a badge is issued to a parent or guardian's identifier. Source: <https://www.imsglobal.org/spec/ob/v3p0>.

Proposed mapping (not yet tested against either spec's validators):

| Check record | Verifiable credential / Open Badge |
|---|---|
| `mentor` (key) | `issuer` (for example a `did:key` made from the mentor's Ed25519 key) |
| kid (nickname only) | `credentialSubject`, identified by the parent app or by an identifier the family controls, never by the kid's name |
| one `yes` result | one `Achievement` per can-do, `id` = the can-do's feed URL plus its ID, `criteria` = the can-do text by reference |
| `note` | `evidence` narrative |
| `proof` | Data Integrity `eddsa-rdfc-2022` proof, or VC-JWT |

Only `yes` results would become credentials; `not yet` stays in the family's own record. First Rungs would never issue badges itself (it awards nothing).

## 7. Versioning: how records survive ladder changes

A record names the exact ladder `version` and `content_hash` it was made against. The feed's [version contract](FEED.md#the-version-contract) applies:

- **Patch and minor versions:** records stay valid as they are. Can-do IDs do not change within a major version.
- **Major versions:** the parent app migrates credit with the feed's `rescale_map`: a `yes` on `old_id` counts for each `new_id` it maps to; a `new_id` of `retired` keeps the record on file but stops showing it. The original signed record is never edited; the app stores its migration alongside it.
- **Requests in flight:** a mentor app SHOULD still accept a request whose ladder has since had a patch or minor release, and SHOULD tell the mentor to ask the parent for a new request when a major release has replaced it.
- **The protocol itself** is versioned in `protocol`. v0.x may change incompatibly; from v1.0, breaking changes ship as a new protocol version alongside the old one.

## 8. Safety Gates

Some can-dos carry a **Safety Gate** on their rung (`safety` in the feed): a qualified adult should teach the skill, watch it done and confirm it before a kid tries it alone. See <https://firstrungs.org/safety/>.

- Before a mentor can mark a gated can-do, the mentor app MUST show the gate's reason from the feed and ask the mentor to affirm that they meet its qualified-adult condition (for example, a certified lifeguard or climbing instructor).
- The record then carries `safety_gate: { affirmed: true, statement }`, where `statement` is the affirmation the mentor saw.
- A parent app MUST reject a result on a gated can-do without an affirmed gate.
- A mentor check never replaces the gate, the qualified adult, local rules or the adopting program's own safety duties. A `yes` says what one adult saw on one day.

## 9. Revocation and deletion

- **Revoking a mentor.** The parent can revoke a mentor at any time. The parent app then rejects any further records signed with that mentor's key, and invalidates that mentor's open requests (their return URLs stop accepting). The parent chooses whether past records from that mentor stay or go.
- **Withdrawing a request.** The parent can cancel an unanswered request; its return URL stops accepting.
- **Deleting records.** The family can delete any record at any time, and the parent app MUST delete it fully, including copies on its servers, within 30 days.
- **Mentors.** The mentor app holds nothing to delete after hand-off. A mentor can delete their key; records already signed stay valid.
- There is no central revocation list, because there is no central service.

## 10. Privacy and kid-safety requirements

A conforming parent app MUST:

1. Make the parent the account holder, and get the parent's consent before creating any request.
2. Comply with the kid privacy laws that apply to it. That is the adopter's duty, not First Rungs'. For example, in the United States COPPA puts obligations on services aimed at kids under 13 and on services that knowingly collect personal information from kids under 13 (<https://www.ftc.gov/legal-library/browse/rules/childrens-online-privacy-protection-rule-coppa>). This spec is not legal advice.
3. Send only what the schema allows: no full name, birthdate, photo, school, location or contact details for the kid, in the request or anywhere in the hand-off.
4. Offer no way for a mentor and a kid to message each other, find each other or connect, inside or outside the check.
5. Let the parent see, export, revoke and delete, as in sections 9 and 11.
6. Treat records as the family's: export them on request in the schema's JSON, and never sell them or use them for advertising.

A conforming mentor app MUST:

1. Show no ads and run no third-party tracking or analytics.
2. Keep nothing after hand-off (section 4).
3. Offer no mentor directory, profiles, discovery or messaging.
4. Ask only for what a record needs: a display name and an on-device key. No account is required.

## 11. Portability

Records are plain JSON, signed by the mentor, verifiable by anyone with the public key and the ladder feed. A family can export them from one app and import them into another conforming app, which verifies them as in section 6 before accepting them.

## 12. Conformance levels

| Level | Who | Must |
|---|---|---|
| **Reader** | Any app | Read, verify and display records (sections 5–7); never alter a signed record. |
| **Parent app** | Adopter apps | Reader, plus issue requests, receive records by at least `https` and one offline method, and meet sections 8–11. |
| **Mentor app** | Reference app, or a parent app in mentor mode | Open requests, read the feed, enforce Safety Gate affirmation, sign and return records by every method the request offers that the device supports, and meet section 10. |

Self-declared for now. Once the validator exists, a conforming app should pass it.

## 13. What First Rungs will ship later

- **A reference mentor app:** free, open source, deliberately simple, no account, no ads, no tracking; works offline after it has the ladder cached.
- **A validator in `tools/`:** checks requests and records against the schemas, verifies signatures, and checks can-do IDs, gates and versions against the feed.
- **Test vectors:** more signed examples, including gated can-dos and a major-version migration.

## 14. Open questions

1. **Signing format for v0.1:** keep this simple JSON signature, or go straight to VC 2.0 with Data Integrity `eddsa-rdfc-2022`?
2. **Request hand-off:** request in the link fragment only (fully offline, long links), or allow the parent app to host it at a short URL?
3. **Mentor identity:** display name and key only, or allow an optional verifiable credential for gated can-dos (for example, a lifeguard certificate)?
4. **Expiry:** 14 days default and 30 days maximum, or something else?
5. **Note length:** 280 characters, or shorter to discourage personal details?
6. **Reference app platform:** an offline-capable web app first, or native apps?

---
Schemas, examples and this spec: Apache 2.0. Comments and changes welcome by pull request.
