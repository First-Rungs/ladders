# First Rungs Mentor Checks protocol, draft v0.1

**Status: Draft v0.1.** The core choices are decided (ruled 4 Dec 2026, see [Decided](#14-decided)); the details are open for comment until v1.0. Suggest changes by pull request or at <https://firstrungs.org/contribute/suggest/>. A plain-language summary for parents and mentors is at <https://firstrungs.org/mentor-checks/>; an engineer's adoption guide with tested code is at <https://firstrungs.org/developers/mentor-checks/>.

Mentor Checks are one of First Rungs' three pillars: **ladders** (what mastery takes), **Mentor Checks** (someone you trust confirms it) and **portable records** (the family keeps it, in any app). First Rungs holds no kid data.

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
2. **Parent shares.** The parent sends the request to the mentor themselves, by link or QR code, through whatever channel they already use with that adult. The protocol has no delivery service. A link MUST carry the whole request in its fragment (`#r=` followed by the base64url of the request's UTF-8 JSON), and a QR code carries that same link. Browsers never send the fragment to a web server, so it does not reach server logs or the link previews that chat apps fetch, and the mentor app can open it with no signal. A page that reads the fragment MUST NOT load third-party scripts (analytics often record the full address, fragment included) and SHOULD clear the fragment from the address bar once read. (Hosting the request at a short URL on the parent app's server is not part of v0.1.)
3. **Mentor opens it.** The mentor's app verifies the request's signature and expiry (the signature shows the request was not changed after signing; it does not prove which app or parent sent it, because the key travels in the request. The mentor trusts it because it came from a parent they know), then fetches each can-do's text, facet and mentor-check line, and any Safety Gate on its rung, from the public feed by ladder ID. It SHOULD warn if the feed's `content_hash` differs from the request's, and MUST show the wording of the version in the request when it has it cached.
4. **Mentor checks.** For each can-do, the mentor marks **yes** or **not yet**, with an optional short note (280 characters at most). For a gated can-do, the mentor must affirm the gate first (section 8). The mentor app SHOULD remind the mentor that notes go to the parent and should not name the kid, a school or a place.
5. **Mentor's app returns a signed check record.** It POSTs the record (as JSON) to the request's `return.url` when online, or shows it as a QR code (or saves a file) holding the record's JSON for the parent's app to scan or import when offline. One QR code holds under 3 KB, so a record with many notes may not fit; the mentor app then offers a file or waits for a signal.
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
| `created_at`, `expires_at` | Requests are open 14 days by default (`expires_at` 14 days after `created_at`). The parent can extend a request to at most 30 days after its creation: the parent app re-signs it with the same `request_id` and `created_at` and a later `expires_at`, and the parent shares the new link. Only one record per `request_id` is accepted, whichever version it answers. |
| `return` | `methods` (`https`, `qr`, `file`) and, when `https` is offered, a single-use `url` with no query string or fragment, and nothing about the kid in its path |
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
- **Format (decided for v0.1).** A simple Ed25519 signature over canonical JSON, as below. Alignment with W3C Verifiable Credentials and Open Badges 3.0 is the plan for v0.2 (see the end of this section).
- **What is signed.** The signature covers the canonical JSON of the whole document without its `proof` member, encoded as UTF-8: object keys sorted by UTF-16 code units, no whitespace, strings escaped as ECMAScript's `JSON.stringify` does. These documents hold no numbers, so this is the same output as RFC 8785, the JSON Canonicalization Scheme (<https://www.rfc-editor.org/rfc/rfc8785>), and a JCS library can be used. (Candidate for v0.2: name RFC 8785 as the rule.)
- **Verifying a record.** The parent app MUST check that: the signature verifies with `mentor.public_key`; `request_hash` matches a request it issued and has not yet answered, and `request_id` matches that request; `issuer_app_id`, `ladder` and `kid_nickname` match that request; every `can_do_id` was requested; `created_at` falls between the request's `created_at` and `expires_at`, and the parent app itself received the record before `expires_at` (the mentor's clock is not trusted on its own); every gated can-do carries an affirmed `safety_gate` (section 8). A record that fails any check is shown to the parent with the reason, never dropped silently and never stored as valid.
- **Knowing the mentor.** The protocol does not vouch for anyone. The parent knows who they sent the request to. A parent app SHOULD remember a mentor's public key after the first record and show a clear warning if a later record from "the same" mentor arrives with a different key. A request does not name its mentor, so anyone who gets the link can answer it; the parent sees the mentor's display name before confirming, and SHOULD be able to reject a record and send a fresh request. A parent app MAY show a short fingerprint of the mentor's key that the parent and mentor can compare in person.
- **Lost or changed keys.** A mentor who loses or replaces their device gets a new key. Records they already signed still verify, because each carries its own public key; the parent app shows the key-change warning on the next record, and the parent confirms with the mentor in person or by a channel they already trust. A parent app that loses its signing key makes a new one for new requests; open requests can still be answered, because records are matched by `request_hash`, not by the app's key. A parent app that loses its stored requests cannot verify records for them, and sends new requests. If a mentor's key may have been stolen, the parent treats it as revoked (section 9) and decides which past records from it to keep.

### Alignment with open credential standards (decided goal for v0.2)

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
- **Major versions:** the parent app migrates credit with the feed's `rescale_map`: a `yes` on `old_id` counts for each `new_id` it maps to (an `old_id` that was split appears on more than one row); a `new_id` of `retired` keeps the record on file but stops showing it. Move credit by ID only; `wording` is a note for people. `not yet` results are not migrated. The original signed record is never edited; the app stores its migration alongside it. The feed carries only the latest map, so a parent app SHOULD keep each `rescale_map` it sees, to chain them for a record more than one major version behind.
- **Requests in flight:** a mentor app SHOULD still accept a request whose ladder has since had a patch or minor release, and SHOULD tell the mentor to ask the parent for a new request when a major release has replaced it.
- **The protocol itself** is versioned in `protocol`. v0.x may change incompatibly; from v1.0, breaking changes ship as a new protocol version alongside the old one.

## 8. Safety Gates

Some can-dos carry a **Safety Gate**: in the feed, each rung's `safety` list holds `{ can_do, why }` entries, and a can-do is gated when its ID appears there. A qualified adult should teach the skill, watch it done and confirm it before a kid tries it alone. See <https://firstrungs.org/safety/>.

- Before a mentor can mark a gated can-do, the mentor app MUST show the gate's `why` from the feed and ask the mentor to affirm that they meet its qualified-adult condition (for example, a certified lifeguard or climbing instructor).
- The record then carries `safety_gate: { affirmed: true, statement }`, where `statement` is the affirmation the mentor saw.
- A parent app MUST reject a result on a gated can-do without an affirmed gate, and tell the parent why. It MUST treat a can-do as gated if it is gated in the ladder version named in the record or in the current feed, so a record pinned to an older version cannot skip a gate added since. The same applies to any app importing a record (section 11).
- A mentor check never replaces the gate, the qualified adult, local rules or the adopting program's own safety duties. A `yes` says what one adult saw on one day.

## 9. Revocation and deletion

- **Revoking a mentor.** The parent can revoke a mentor at any time. The parent app then rejects any further records signed with that mentor's key, and invalidates that mentor's open requests (their return URLs stop accepting). Because a mentor is known only by a key and a name, revoking also means the parent app stops offering that mentor for new requests; a record from a new key always shows the new-mentor warning. The parent chooses whether past records from that mentor stay or go.
- **Withdrawing a request.** The parent can cancel an unanswered request; its return URL stops accepting.
- **Deleting records.** The family can delete any record at any time, and the parent app MUST delete it fully, including copies on its servers, within 30 days.
- **Mentors.** The mentor app holds nothing to delete after hand-off. A mentor can delete their key; records already signed stay valid.
- There is no central revocation list, because there is no central service.

## 10. Privacy and kid-safety requirements

A conforming parent app MUST:

1. Make the parent the account holder, and get the parent's consent before creating any request.
2. Comply with the kid privacy laws that apply to it. That is the adopter's duty, not First Rungs'. For example, in the United States COPPA puts obligations on services aimed at kids under 13 and on services that knowingly collect personal information from kids under 13, including getting verifiable parental consent first (16 CFR Part 312, <https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-312>; FTC overview: <https://www.ftc.gov/legal-library/browse/rules/childrens-online-privacy-protection-rule-coppa>). Free-text fields (nickname, notes) can still hold personal information, so the parent app should treat them as such. This spec is not legal advice.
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

Records are plain JSON, signed by the mentor, verifiable by anyone with the public key and the ladder feed. A family can export them from one app and import them into another conforming app, which verifies them as in section 6 (signature, can-do IDs, Safety Gates) before accepting them. Be honest about what that proves: the signature shows the record has not changed since the holder of that key signed it. Because the key travels in the record, it does not prove who the mentor is. Only the parent who sent the request knows that. An importing app SHOULD show imported records as mentor-attested, as kept by the family, and MUST NOT present them as credentialed.

## 12. Conformance levels

| Level | Who | Must |
|---|---|---|
| **Reader** | Any app | Read, verify and display records (sections 5–8), including Safety Gate checks; never alter a signed record. |
| **Parent app** | Adopter apps | Reader, plus issue requests, receive records by at least `https` and one offline method, and meet sections 8–11. |
| **Mentor app** | Reference app, or a parent app in mentor mode | Open requests, read the feed, enforce Safety Gate affirmation, sign and return records by every method the request offers that the device supports, and meet section 10. |

Self-declared for now. Once the validator exists, a conforming app should pass it.

## 13. What First Rungs will ship later

- **A reference mentor app:** an offline-capable web app first (decided), free, open source, deliberately simple, no account, no ads, no tracking; works offline after it has the ladder cached. Native apps may follow.
- **A validator in `tools/`:** checks requests and records against the schemas, verifies signatures, and checks can-do IDs, gates and versions against the feed.
- **Test vectors:** more signed examples, including gated can-dos and a major-version migration.

## 14. Decided

Ruled by the maintainer on 4 Dec 2026, and reflected in the sections above:

1. **Signing format:** a simple Ed25519 JSON signature in v0.1 (section 6). W3C Verifiable Credentials 2.0 and Open Badges 3.0 alignment comes in v0.2.
2. **Request hand-off:** the whole request is carried in the link fragment, so it works offline and never touches a server (section 4). No hosted short URLs in v0.1.
3. **Expiry:** requests are open 14 days by default, extendable to 30 days at most (section 5).
4. **Reference mentor app:** an offline-capable web app first (section 13).

## 15. Open questions

1. **Mentor identity:** display name and key only, or allow an optional verifiable credential for gated can-dos (for example, a lifeguard certificate)?
2. **Note length:** 280 characters, or shorter to discourage personal details?
3. **Binding a request to a known mentor:** add an optional `mentor_public_key` to the request, so a parent who already knows a mentor's key can refuse records from anyone else who got the link?
4. **Large records offline:** split a record across several QR codes, or require a file when it does not fit one?

---
Schemas, examples and this spec: Apache 2.0. Comments and changes welcome by pull request.
