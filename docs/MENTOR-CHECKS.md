# First Rungs Mentor Checks protocol, draft v0.1

**Status: Draft v0.1.** The core choices are decided (ruled 4 Dec 2026, see [Decided](#15-decided)); the details are open for comment until v1.0. Sections 18 (organization-issued mentor credentials) and 19 (mentor accounts and receipts) are separate Drafts for v0.2, not final, and change nothing in v0.1. Suggest changes by pull request or at <https://firstrungs.org/contribute/suggest/>. A plain-language summary for parents and mentors is at <https://firstrungs.org/mentor-checks/>; an engineer's adoption guide with tested code is at <https://firstrungs.org/developers/mentor-checks/>.

Mentor Checks are one of First Rungs' three pillars: **ladders** (what mastery takes), **Mentor Checks** (someone you trust confirms it) and **portable records** (the family keeps it, in any app). First Rungs holds nothing that identifies a child.

## Conventions

The key words MUST, MUST NOT, REQUIRED, SHOULD, SHOULD NOT, RECOMMENDED, MAY and OPTIONAL in this document are to be interpreted as described in BCP 14 ([RFC 2119](https://www.rfc-editor.org/rfc/rfc2119) and [RFC 8174](https://www.rfc-editor.org/rfc/rfc8174)) when, and only when, they appear in all capitals, as shown here. Lowercase forms of these words carry their ordinary meaning and state no requirement. Terms such as rung, can-do, Safety Gate and Climb Card are used as defined in the [First Rungs glossary](https://firstrungs.org/glossary/). The field name `kid_nickname` predates this wording and is kept unchanged so existing requests, records and cards stay valid; it holds the nickname a parent chooses for the child.

## 1. Purpose

Every First Rungs can-do has a one-line "how a mentor checks it". A **Mentor Check** is a trusted adult, chosen by a child's parent, watching or asking and then saying **yes** or **not yet** for specific can-dos. This protocol lets any app a family uses ask a mentor for a check and get back a signed record the family keeps, without the mentor having to learn that app, and without First Rungs ever holding data about a child.

Mentor Checks give the evidence level `mentor-attested` (see the evidence levels in `ops/PACKET.md`).

## 2. Principles

1. **First Rungs holds nothing that identifies a child.** First Rungs runs no service that receives, stores or forwards requests or records. Everything travels between the parent's app and the mentor's app.
2. **The parent is in charge.** The parent holds the account, chooses the mentor, consents to every check, and can revoke a mentor at any time.
3. **Everything goes through the parent.** No mentor discovery, no social features, no messaging between mentor and child.
4. **Minimal data.** A request carries a nickname the parent chooses for that request, never a full name, birthdate, photo, school or location.
5. **The family owns the record.** Records are signed, portable files the family can keep, export or delete.
6. **Works offline where possible.** A check can be done on a ski slope or in a workshop with no signal; the record can travel by QR code or file.
7. **Open to every app.** Any app MAY implement the protocol. No app gets special terms.
8. **Safety Gates still apply.** The protocol records what a qualified adult saw. It never replaces the adult or the gate.

## 3. Roles

| Role | Who | Does |
|---|---|---|
| **Parent app** (issuer and holder) | Any app a parent uses, built by an adopter | Creates and signs check requests; receives, verifies and stores check records; lets the parent revoke mentors and delete records. |
| **Mentor** (attester) | A trusted adult the parent chooses: coach, teacher, neighbour, relative, or another parent | Checks the can-dos and signs the record with a key held on their own device. |
| **Mentor app** | The First Rungs app (later, [FAMILY-APP.md](FAMILY-APP.md)), or any conforming app, including a parent app acting in mentor mode | Opens requests, shows can-dos and mentor-check lines from the public feed, collects yes / not yet, signs and returns the record. |
| **First Rungs** | This project | Publishes ladders and the [feed](FEED.md), this spec, the JSON schemas, and (later) the First Rungs app and a validator. Holds nothing that identifies a child and runs no relay. |

A parent in one app can also be a mentor for another family's child. In that role they are a mentor like any other: they get only what that family's request contains, and their own family's data is never part of it.

## 4. The flow

1. **Parent asks.** In their app, the parent picks a ladder, the can-dos to check, a mentor they know, and a nickname for the child. The app creates a **check request** for those can-do IDs on the current ladder version (`id`, `version`, `content_hash` from the feed) and signs it with its key.
2. **Parent shares.** The parent sends the request to the mentor themselves, by link or QR code, through whatever channel they already use with that adult. The protocol has no delivery service. A link MUST carry the whole request in its fragment (`#r=` followed by the base64url of the request's UTF-8 JSON), and a QR code carries that same link. Browsers never send the fragment to a web server, so it does not reach server logs or the link previews that chat apps fetch, and the mentor app can open it with no signal. A page that reads the fragment MUST NOT load third-party scripts (analytics often record the full address, fragment included) and SHOULD clear the fragment from the address bar once read. (Hosting the request at a short URL on the parent app's server is not part of v0.1.)
3. **Mentor opens it.** The mentor's app verifies the request's signature and expiry (the signature shows the request was not changed after signing; it does not prove which app or parent sent it, because the key travels in the request. The mentor trusts it because it came from a parent they know), then fetches each can-do's text, facet and mentor-check line, and any Safety Gate on its rung, from the public feed by ladder ID. It SHOULD warn if the feed's `content_hash` differs from the request's, and MUST show the wording of the version in the request when it has it cached.
4. **The mentor checks.** For each can-do, the mentor marks **yes** or **not yet**, with an optional short note (280 characters at most). For a gated can-do, the mentor MUST affirm the gate first (section 8). The mentor app SHOULD remind the mentor that notes go to the parent, and ask them to leave out the child's name, school and any place.
5. **Mentor's app returns a signed check record.** It POSTs the record (as JSON) to the request's `return.url` when online, or shows it as a QR code (or saves a file) holding the record's JSON for the parent's app to scan or import when offline. When the request offers `link`, the mentor app can also give the record back as a link the mentor sends to the parent through the channel the request came by: the request's `return.link` followed by `#k=` and the record's JSON (UTF-8) compressed with raw DEFLATE and encoded as base64url without padding, as a Climb Card link is (section 12). As with requests, the fragment never reaches a server. The page at `return.link` MUST NOT load third-party scripts and SHOULD clear the fragment once read, as in step 2, and MUST refuse payloads over the Climb Card limits (section 12). The mentor app SHOULD tell the mentor that the link carries their notes through the chat or mail service they send it by. One QR code holds under 3 KB, so a record with many notes may not fit; the mentor app then offers a file or waits for a signal.
6. **Parent confirms and stores.** The parent's app verifies the record (section 6), shows it to the parent, and stores it only after the parent confirms. The child sees the result through the parent's app.

A mentor app MUST NOT keep requests or records after handing a record back, except an unsent record waiting for the parent to scan it, which it MUST delete once delivered or after the request expires.

## 5. Data model

Two JSON documents, each with a JSON Schema (2020-12) in `schema/`, licensed Apache 2.0:

- [`schema/mentor-check-request.schema.json`](../schema/mentor-check-request.schema.json), example [`docs/examples/mentor-check-request.example.json`](examples/mentor-check-request.example.json)
- [`schema/mentor-check-record.schema.json`](../schema/mentor-check-record.schema.json), example [`docs/examples/mentor-check-record.example.json`](examples/mentor-check-record.example.json)

The examples are really signed with throwaway keys by `tools/mentor-check-example.mjs`, from a fixed clock (4 Dec 2026); `tests/mentor-check.test.mjs` checks them against the schemas and verifies the signatures. The record has a note, so it also carries a `card_proof` (section 6) and can go on a Climb Card.

### Check request

| Field | Meaning |
|---|---|
| `protocol` | `first-rungs-mentor-check/0.1` |
| `type` | `mentor-check-request` |
| `request_id` | Random UUID. Never derived from anything about the child. |
| `issuer_app` | `id` (reverse-domain, e.g. `org.example.family-app`), `name`, `public_key` (Ed25519 JWK) |
| `ladder` | `id`, `version`, `content_hash` as published in the feed |
| `can_do_ids` | 1 to 30 can-do IDs, all on that ladder |
| `kid_nickname` | 1 to 24 characters, chosen by the parent for this request |
| `created_at`, `expires_at` | Requests are open 14 days by default (`expires_at` 14 days after `created_at`). The parent can extend a request to at most 30 days after its creation: the parent app re-signs it with the same `request_id` and `created_at` and a later `expires_at`, and the parent shares the new link. Only one record per `request_id` is accepted, whichever version it answers. |
| `return` | `methods` (`https`, `qr`, `file`, `link`); when `https` is offered, a single-use `url` with no query string or fragment, and nothing about the child in its path; when `link` is offered, `link`: the parent app's page that opens returned records, with no query string or fragment (added 5 Dec 2026 for the First Rungs app, [FAMILY-APP.md](FAMILY-APP.md)) |
| `proof` | `alg` (`Ed25519`), `created`, `signature` |

### Check record

| Field | Meaning |
|---|---|
| `protocol`, `type` | `first-rungs-mentor-check/0.1`, `mentor-check-record` |
| `record_id` | Random UUID |
| `request_id`, `request_hash` | The request answered, and the sha256 of its canonical JSON (proof included), so a record fits exactly one request |
| `issuer_app_id`, `ladder`, `kid_nickname` | Copied from the request. The nickname is signed into the record, and a record counts on a Climb Card only under the same nickname (section 12) |
| `mentor` | `display_name` (how the mentor wants the family to name them) and `public_key` |
| `results` | One per can-do checked: `can_do_id`, `result` (`yes` or `not-yet`), optional `note`, `checked_at`, and `safety_gate` when the can-do is gated |
| `evidence_level` | Always `mentor-attested` |
| `card_proof` | When any result has a `note`: the mentor's signature over the record's card form (section 6), so the family can show the record on a Climb Card without its notes |
| `created_at`, `proof` | When the record was signed, and the mentor's signature |

A record MAY cover fewer can-dos than requested (the mentor only saw some). It MUST NOT include a can-do that was not requested.

## 6. Identity and signing

- **Keys.** Each mentor app generates an Ed25519 key pair on the device the first time it is used. The private key MUST NOT leave the device. Each parent app holds its own signing key. Keys are shown as JWKs (`kty: OKP`, `crv: Ed25519`).
- **Format (decided for v0.1).** A simple Ed25519 signature over canonical JSON, as below. Alignment with W3C Verifiable Credentials and Open Badges 3.0 is the plan for v0.2 (see the end of this section).
- **What is signed.** The signature covers the canonical JSON of the whole document without its `proof` member, encoded as UTF-8: object keys sorted by UTF-16 code units, no whitespace, strings escaped as ECMAScript's `JSON.stringify` does. These documents hold no numbers, so this is the same output as RFC 8785, the JSON Canonicalization Scheme (<https://www.rfc-editor.org/rfc/rfc8785>), and a JCS library can be used. (Candidate for v0.2: name RFC 8785 as the rule.)
- **The card form of a record (decided).** Notes are for the parent and never go on a Climb Card (section 12). A record's *card form* is the record without `proof`, without `card_proof`, and with the `note` member removed from every result. When any result has a note, the mentor app SHOULD sign the card form first and put that signature in `card_proof`, then sign the whole record, `card_proof` included, as `proof` by the rule above (a record with notes and no `card_proof` stays valid, but cannot go on a Climb Card). The First Rungs app always does. When no result has a note, the card form is the record itself and `proof` already covers it, so `card_proof` is left out. A parent app SHOULD check `card_proof` when it receives a record, so a card made later never fails.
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
| child (nickname only) | `credentialSubject`, identified by the parent app or by an identifier the family controls, never by the child's name |
| one `yes` result | one `Achievement` per can-do, `id` = the can-do's feed URL plus its ID, `criteria` = the can-do text by reference |
| `note` | `evidence` narrative |
| `proof` | Data Integrity `eddsa-rdfc-2022` proof, or VC-JWT |

Only `yes` results would become credentials; `not yet` stays in the family's own record. First Rungs would never issue badges itself (it awards nothing).

## 7. Versioning: how records survive ladder changes

A record names the exact ladder `version` and `content_hash` it was made against. The feed's [version contract](FEED.md#the-version-contract) applies:

- **Patch and minor versions:** records stay valid as they are. Can-do IDs do not change within a major version.
- **Major versions:** the parent app migrates credit with the feed's `rescale_map`: a `yes` on `old_id` counts for each `new_id` it maps to (an `old_id` that was split appears on more than one row); a `new_id` of `retired` keeps the record on file but stops showing it. Move credit by ID only; `wording` is a note for people. `not yet` results are not migrated. The original signed record is never edited; the app stores its migration alongside it. The feed carries only the latest map, so a parent app SHOULD keep each `rescale_map` it sees, to chain them for a record more than one major version behind.
- **Requests in flight:** a mentor app SHOULD still accept a request whose ladder has since had a patch or minor release, and SHOULD tell the mentor to ask the parent for a new request when a major release has replaced it.
- **The protocol itself** is versioned in `protocol`. v0.x may change incompatibly (for example, requests offering `link`, added 5 Dec 2026, fail the earlier request schema, and mentor apps SHOULD update); from v1.0, breaking changes ship as a new protocol version alongside the old one.

## 8. Safety Gates

Some can-dos carry a **Safety Gate**: in the feed, each rung's `safety` list holds `{ can_do, why, tier }` entries. `tier` is `gate` or `note`. A can-do is gated when its ID appears there with `tier: gate` or with no `tier` (entries written before tiers were added). An entry with `tier: note` is a **parent note**: apps SHOULD show its `why` with the can-do, and it is not gated, so no affirmation is needed. A qualified adult should teach the skill, watch it done and confirm it before the learner tries it alone. See <https://firstrungs.org/safety/>.

- Before a mentor can mark a gated can-do, the mentor app MUST show the gate's `why` from the feed and ask the mentor to affirm that they meet its qualified-adult condition (for example, a certified lifeguard or climbing instructor).
- An app MAY ask for one affirmation that covers every standard gate on one version of one ladder. It SHOULD ask again on each check for a high-risk gate: one with `tier: gate` or, for an entry with no `tier`, one whose `why` opens with "Safety Gate.".
- The record then carries `safety_gate: { affirmed: true, statement }`, where `statement` is the affirmation the mentor saw.
- A parent app MUST reject a result on a gated can-do without an affirmed gate, and tell the parent why. It MUST treat a can-do as gated if it is gated (tier `gate` or no tier) in the ladder version named in the record or in the current feed, so a record pinned to an older version cannot skip a gate added since. The same applies to any app importing a record (section 11).
- A Mentor Check never replaces the gate, the qualified adult, local rules or the adopting program's own safety duties. A `yes` says what one adult saw on one day.

## 9. Revocation and deletion

- **Revoking a mentor.** The parent can revoke a mentor at any time. The parent app MUST then reject any further records signed with that mentor's key, and MUST invalidate that mentor's open requests (their return URLs stop accepting, and the parent app refuses any record that answers them, by whatever method it arrives). Because a mentor is known only by a key and a name, revoking also means the parent app stops offering that mentor for new requests; a record from a new key always shows the new-mentor warning. The parent chooses whether past records from that mentor stay or go.
- **Withdrawing a request.** The parent can cancel an unanswered request; its return URL stops accepting, and the parent app refuses any record that answers it, by whatever method it arrives.
- **Deleting records.** The family can delete any record at any time, and the parent app MUST delete it fully, including copies on its servers, within 30 days.
- **Mentors.** The mentor app holds nothing to delete after hand-off. A mentor can delete their key; records already signed stay valid.
- There is no central revocation list, because there is no central service.

## 10. Privacy and child-safety requirements

A conforming parent app MUST:

1. Make the parent the account holder, and get the parent's consent before creating any request.
2. Comply with the child privacy laws that apply to it. That is the adopter's duty, not First Rungs'. For example, in the United States COPPA puts obligations on services aimed at children under 13 and on services that knowingly collect personal information from children under 13, including getting verifiable parental consent first (16 CFR Part 312, <https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-312>; FTC overview: <https://www.ftc.gov/legal-library/browse/rules/childrens-online-privacy-protection-rule-coppa>). Free-text fields (nickname, notes) can still hold personal information, so the parent app MUST treat them as personal information. This spec is not legal advice.
3. Send only what the schema allows: no full name, birthdate, photo, school, location or contact details for the child, in the request or anywhere in the hand-off.
4. Offer no way for a mentor and a child to message each other, find each other or connect, inside or outside the check.
5. Let the parent see, export, revoke and delete, as in sections 9 and 11.
6. Treat records as the family's: export them on request in the schema's JSON, and never sell them or use them for advertising.

A conforming mentor app MUST:

1. Show no ads and run no third-party tracking or analytics.
2. Keep nothing after hand-off (section 4).
3. Offer no mentor directory, profiles, discovery or messaging.
4. Ask only for what a record needs: a display name and an on-device key. It MUST NOT require an account. (Section 19, a Draft for v0.2, replaces this sentence.)

## 11. Portability

Records are plain JSON, signed by the mentor, verifiable by anyone with the public key and the ladder feed. A family can export them from one app and import them into another conforming app, which verifies them as in section 6 (signature, can-do IDs, Safety Gates) before accepting them. Be honest about what that proves: the signature shows the record has not changed since the holder of that key signed it. Because the key travels in the record, it does not prove who the mentor is. Only the parent who sent the request knows that. An importing app SHOULD show imported records as mentor-attested, as kept by the family, and MUST NOT present them as credentialed.

## 12. Climb Card (portable display)

A **Climb Card** lets a child, with their parent in control, show the mentor-checked rungs they have reached across every ladder they've worked on: to a coach, a camp, a program or a grandparent. It is a bundle the parent assembles from check records the family already keeps, signs, and shares as a link or a file. Anyone who opens it can check it in their own browser. First Rungs never receives, stores or relays a card.

Schema: [`schema/climb-card.schema.json`](../schema/climb-card.schema.json). Example: [`docs/examples/climb-card.example.json`](examples/climb-card.example.json) (made-up checks, really signed with throwaway keys by `tools/climb-card-example.mjs` from a fixed clock; one of its records had a note, which the card leaves out). Tampered example: [`docs/examples/climb-card.mismatched.example.json`](examples/climb-card.mismatched.example.json), the same card with a real check made for another nickname slipped in and a summary that claims it. Viewer: <https://firstrungs.org/card/> (demos at <https://firstrungs.org/card/demo/> and <https://firstrungs.org/card/demo/mismatched/>).

### What a card holds

| Field | Meaning |
|---|---|
| `protocol`, `type` | `first-rungs-climb-card/0.1`, `climb-card` |
| `card_id` | Random UUID, never derived from anything about the child |
| `kid_nickname` | 1 to 24 characters, chosen by the parent for this card. The only name on it. Only records signed for exactly this nickname count (see [Verifying a card](#verifying-a-card)) |
| `issuer` | Who signed: `kind` (`parent-app`, or `parent` for a key the parent holds), optional `id` (reverse-domain app ID), `name` (the app's name, or a word like "Family"; never a person's full name), `public_key` (Ed25519 JWK) |
| `created_at`, `expires_at` | When it was made, and when it expires (required): 90 days later by default (decided) |
| `ladders` | One summary per ladder: `ladder` (`id`, `version`, `content_hash` from the feed), `rung_reached` (rung key or `null`), `can_dos_checked`, `can_dos_total`, `last_checked_at`, `record_ids` |
| `records` | The check records the parent chose, each in its card form (section 6) with the mentor's card signature as its `proof` (1 to 100) |
| `proof` | The issuer's signature, made as in section 6 |

The card's signature covers everything but its `proof`, canonicalised as in section 6. A card holds small non-negative integers (the counts); `JSON.stringify` writes those exactly as RFC 8785 does, so the rule is unchanged.

### Privacy rules

- **Off by default.** A parent app MUST NOT make a card until the parent asks for one, and MUST NOT make one automatically or share one on the child's behalf.
- **The parent chooses.** The parent picks which ladders and which records go on the card, the nickname, the expiry, and who gets the link. A parent app MUST put on a card only records whose `kid_nickname` is exactly the card's, so a family that wants a child's checks on one card uses the same nickname in each request (decided). A child MAY ask for a card through the parent app; only the parent can make and share it.
- **Nothing beyond a nickname.** No photos, no full names, no birthdate, school, location or contact details, anywhere in the card. The schema allows no other fields.
- **Mentor names travel, notes never do (decided).** A card carries each record in its card form (section 6): the mentor's `display_name` and the record's `kid_nickname` stay, and every `note` is removed. To put a record on a card, the parent app takes its card form and uses the record's `card_proof` as the embedded record's `proof` (or the record's own `proof` when it has no notes). A record with notes but no `card_proof` cannot go on a card. A card MUST NOT carry `note` or `card_proof` anywhere; the schema refuses both. Before sharing, the parent app MUST show the parent what the chosen records carry, including mentor names. A viewer MAY show mentor display names and MUST NOT show record nicknames (it compares them with the card's, but never displays one that differs).
- **No indexing, no logging.** A viewer page MUST send `noindex` (meta tag or `X-Robots-Tag`) and `Referrer-Policy: no-referrer`, MUST NOT load third-party scripts, and MUST NOT log, store or transmit the fragment or the card. Its only network requests MAY be GETs to the public ladder feed (and the icons it names), without cookies.
- **Withdrawing.** A card is a copy: once shared, it can't be called back. That is why the parent chooses who gets it, and why cards expire. A parent app MUST set `expires_at`, 90 days after `created_at` unless the parent picks another date, and the parent can make a fresh card at any time (decided). A parent app SHOULD keep a list of the cards the parent has made, so the parent can see what is out there.

### Carrying it: link or file

- **Link.** The card goes in the fragment: `https://firstrungs.org/card/#c=<payload>`, where the payload is the card's JSON (UTF-8) compressed with raw DEFLATE (RFC 1951, `CompressionStream('deflate-raw')` in browsers, `zlib.deflateRawSync` in Node) and encoded as base64url without padding. As in section 4, browsers never send the fragment to a server. Any conforming viewer MAY be used in place of firstrungs.org.
- **Size.** Records are about 1 KB each before compression, and repeat well; the example (4 records, 3 ladders, 94 results) is a link of under 4,000 characters. A parent app SHOULD keep links under 8,000 characters, which chat apps and email clients carry safely, and MUST offer a file when a card is larger. A viewer MUST refuse payloads over 64 KB of base64url or 256 KB once decompressed.
- **File.** The same JSON, uncompressed, saved as a `.json` file. The viewer's "Open a card file" reads it locally.
- **QR.** A QR code holds under 3 KB, so only small cards fit; otherwise use the link or the file.

### Verifying a card

A viewer MUST:

1. Check the card against the schema.
2. Verify the card's signature with `issuer.public_key`, and every embedded record's signature (over its card form) with its `mentor.public_key`. A failed card signature is shown as **not verified** across the whole card.
3. Count a record only when its `kid_nickname` is exactly the card's `kid_nickname`: the same characters, compared as they are, with no trimming, case folding or other normalising (decided, 4 Dec 2026). The record's nickname is covered by the mentor's signature, so it can't be changed to match. A record made for another nickname is shown as **Not this card's** and is left out of the rung reached, the counts, `last_checked_at` and any badge. The viewer says how many such checks the card carries, never what nickname they were made for.
4. Count a record only toward the ladder named in its own `ladder` and listed in that summary's `record_ids`. Records are bound to the ladder `version` and `content_hash` they were made against: a record counts only when its major version matches the ladder the viewer shows (section 7); records from before a re-scale are shown as not counted unless the viewer migrates them with `rescale_map`.
5. Apply section 8: a `yes` on a can-do that is gated in the current feed (or, where the viewer has it, in the record's version) counts only with an affirmed `safety_gate`.
6. Show honestly, never silently drop: can-dos whose record failed to verify, checks that aren't this card's, can-dos no longer on the ladder (retired), results from an older major version, a missing Safety Gate, an expired card (shown as **Expired**, clearly, on the card and on every ladder), a ladder updated since the card was made, and a card summary that doesn't match its records, and records that no summary lists. When they differ, the viewer shows what the records support, not the summary.

Be honest about what this proves, as in section 11: the signatures show that nothing changed since the mentors and the issuer signed. They don't prove who the mentors are, or that the requests came from this family; the viewer can't check `request_hash` without the requests. The nickname rule stops one child's checks from being counted on a card for another nickname. It does not bind a record to the card's issuer: anyone who receives a card can still copy its records into a card of their own under the same nickname, signed with their own key. A card is a copy the family hands out, like a photocopy of a report card, which is one more reason the parent chooses who gets it and cards expire. Binding each check to the requesting family app's key is the decided direction for v0.2 (section 17). The card is the parent's word, backed by records the mentors signed. A viewer MUST present it as mentor-attested and shared by the family, never as a credential First Rungs issued (First Rungs awards nothing).

### How rung reached is computed

- A **can-do is mentor-checked** when an included record that verifies, and was signed for the card's nickname, has a `yes` for it, on the ladder's current major version, with any Safety Gate affirmed.
- A **rung is reached** when every can-do on it is mentor-checked. A rung with no can-dos is never reached.
- **`rung_reached`** is the highest reached rung, by `order` on a skill ladder and by rung number on a field ladder (decided). Rungs below it that are not reached stay visible on the track.
- `can_dos_checked` counts distinct mentor-checked can-dos; `can_dos_total` counts every can-do on the ladder version named; `last_checked_at` is the latest `checked_at` among them.
- A later `not yet` does not undo an earlier `yes`: a `yes` records what one adult saw on one day.

Adopters MAY also show partial progress (for example, "3 of 5 can-dos on the next rung"), as long as they keep it apart from the rung reached.

### Embeddable badge

A badge is an SVG made in the browser from one ladder's summary as the viewer computed it (so checks that aren't this card's never reach it), with nothing fetched but the ladder's icon from the feed. It shows the ladder's icon and name, the rung reached, "N of M can-dos mentor-checked" and a small rung track, and wraps everything in a link to the viewer carrying the same card, so a click opens the full card and checks it. Its `<title>` and `aria-label` say the same in words. The nickname is not drawn on the badge. To embed: `<a href="CARD_LINK"><img src="software-development-climb-badge.svg" alt="Software Development: Rung 70 · Ships changes to a production system. 41 of 55 can-dos mentor-checked."></a>` (an `<img>` does not follow links inside an SVG, so the outer link is needed). A badge is a picture of a summary, not proof; only opening the card checks it. A viewer offers badges only for a card that verifies and has not expired.

### Widget for app makers

One script tag and one call:

```html
<script src="https://firstrungs.org/js/climb-card.js"></script>
<div id="climb"></div>
<script>FirstRungs.renderClimbCard(document.getElementById('climb'), cardJson)</script>
```

- `FirstRungs.renderClimbCard(element, card, options)` renders into a shadow root on `element` and resolves to the verification result. `card` MAY be the card object, its JSON text, a card link or its `#c=` fragment. `options`: `feed` (default: the script's own origin plus `/feed/v1/`), `viewer` (the page badges link to), `theme` (`auto`, `light`, `dark`, or `inherit` to use the host page's First Rungs tokens).
- Also available: `FirstRungs.decodeClimbCard`, `encodeClimbCard`, `verifyClimbCard` and `climbCardBadge`.
- The widget makes no network requests except GETs to the feed (index, ladder JSON and icons, on the feed's origin, without cookies or referrer). No tracking, no storage, no third-party code. `tests/climb-card.test.mjs` checks the script for this.
- Signatures are checked with Web Crypto Ed25519 (current Chrome, Edge, Firefox and Safari). Where a browser can't check them, the widget says "not checked" rather than "verified".

### Wallets (with protocol v0.2)

Holding a card in a digital wallet waits for v0.2 (section 17), which aligns records with W3C Verifiable Credentials 2.0 and Open Badges 3.0 (section 6). Then each `yes` can travel as its own credential, and a card can become a verifiable presentation of the ones the parent picks.

### Decided for the Climb Card

Recommended by the coordinator and adopted on 4 Dec 2026, pending the maintainer's override:

1. **Rung reached:** the highest rung with every can-do mentor-checked. Unreached rungs below it stay visible.
2. **Record contents:** cards carry mentor display names, never notes. Records travel in their card form, signed by the mentor through `card_proof` (section 6).
3. **Expiry:** 90 days by default. The parent can make a fresh card at any time; viewers show an expired card as **Expired**.
4. **Who may sign:** the parent's app, or a key the parent holds (`issuer.kind` `parent`).
5. **Records bound to the nickname (ruled by the maintainer, 4 Dec 2026):** a check counts on a card only when the nickname signed into its record matches the card's; other checks show as **Not this card's** and count toward nothing. Binding checks to the family app's key follows in v0.2 (section 17).

## 13. Conformance levels

| Level | Who | Must |
|---|---|---|
| **Reader** | Any app | Read, verify and display records (sections 5–8), including Safety Gate checks; never alter a signed record. |
| **Parent app** | Adopter apps | Reader, plus issue requests, receive records by at least one offline method (`qr` or `file`) and SHOULD offer `https` or `link` for mentors who are not in the room, and meet sections 8–11. (Until 5 Dec 2026 this required `https`; relaxed so a parent app with no server, such as the First Rungs app, can conform.) |
| **Mentor app** | Reference app, or a parent app in mentor mode | Open requests, read the feed, enforce Safety Gate affirmation, sign and return records by every method the request offers that the device supports, and meet section 10. |

Self-declared for now. Once the validator exists, a conforming app SHOULD pass it.

## 14. What First Rungs will ship later

- **The First Rungs app** (replaces the reference mentor app, decided 5 Dec 2026; a minimal reference app, ruled 6 Dec 2026): one free, open-source app with a parent side and a mentor side, an offline-capable web app first, no account, no ads, no tracking. Native apps may follow. Spec: [FAMILY-APP.md](FAMILY-APP.md); the learner record and parent checks it adds: [LEARNER-RECORD.md](LEARNER-RECORD.md).
- **A validator in `tools/`:** checks requests and records against the schemas, verifies signatures, and checks can-do IDs, gates and versions against the feed.
- **Test vectors:** more signed examples, including gated can-dos and a major-version migration.

## 15. Decided

Ruled by the maintainer on 4 Dec 2026, and reflected in the sections above:

1. **Signing format:** a simple Ed25519 JSON signature in v0.1 (section 6). W3C Verifiable Credentials 2.0 and Open Badges 3.0 alignment comes in v0.2.
2. **Request hand-off:** the whole request is carried in the link fragment, so it works offline and never touches a server (section 4). No hosted short URLs in v0.1.
3. **Expiry:** requests are open 14 days by default, extendable to 30 days at most (section 5).
4. **Reference mentor app:** an offline-capable web app first (section 14). (5 Dec 2026: now the First Rungs app, with parent and mentor sides, section 14.)
5. **Climb Card records bound to the nickname (now):** a check counts on a card only when the nickname in its signed record matches the card's; mismatched checks show as **Not this card's** (section 12).
6. **Checks bound to the family app's key (v0.2, soon):** each check will be tied to the requesting family app's key, so only that family can put it on a card (section 17).

Ruled by the maintainer on 28 Dec 2026, for v0.2 (section 19). Each replaces an earlier ruling only as far as it says:

7. **Families use an app that has built in First Rungs.** Parent is not a First Rungs role and has no First Rungs account. Everything about a child is kept by the family's app. This replaces the plan for one First Rungs app with a parent side and a mentor side (5 and 6 Dec 2026, section 14).
8. **Mentors sign with an account.** The First Rungs mentor app requires one. This replaces "It MUST NOT require an account" (section 10) and, for mentors, contributors and maintainers, the 6 Dec 2026 ruling that there are no accounts ([PEOPLE.md](PEOPLE.md)).
9. **First Rungs keeps a receipt for each signed check:** the mentor's account, the day and a fingerprint. This replaces decision 2 only in part: requests and records still never touch a First Rungs server, and the receipt does.
10. **Accounts and receipts are kept in a small private database,** not in the private intake repository (ruled 6 Dec 2026). See [PEOPLE.md](PEOPLE.md#where-the-data-lives).

## 16. Open questions

1. **Mentor identity:** display name and key only, or allow an optional verifiable credential for gated can-dos (for example, a lifeguard certificate)? (Section 18, a Draft for v0.2, proposes organization-issued mentor credentials; it does not yet cover gate qualifications.)
2. **Note length:** 280 characters, or shorter to discourage personal details?
3. **Binding a request to a known mentor:** add an optional `mentor_public_key` to the request, so a parent who already knows a mentor's key can refuse records from anyone else who got the link?
4. **Large records offline:** split a record across several QR codes, or require a file when it does not fit one?

(Former question 5, binding card records to the family, was ruled on 4 Dec 2026: the nickname rule now, the family app key in v0.2. See section 15.)

## 17. Roadmap: protocol v0.2

Decided direction, not yet specified in detail. v0.1 documents stay valid alongside v0.2 ones (section 7).

1. **Bind each check to the requesting family app's key (decided, ruled by the maintainer 4 Dec 2026).** Only the family whose app asked for a check can put it on a card. The direction: the request's `issuer_app.public_key` (or its thumbprint) is copied into the record and covered by the mentor's signature, card form included, and a viewer counts a record only on a card signed by that same key. To work out in v0.2: what happens when a parent app loses or rotates its key (for example, the old key signs a hand-over to the new one, or the parent re-requests checks), and how a card signed by a key the parent holds (`issuer.kind` `parent`) can carry checks the family app requested. The nickname rule (section 12) stays as a second check.
2. **Align records with W3C Verifiable Credentials 2.0 and Open Badges 3.0** (section 6), so each `yes` can travel as its own credential and a card can become a verifiable presentation, held in a wallet. The family app key binding above should map onto the credential's subject and holder, not sit beside them.
3. **Name RFC 8785 as the canonicalisation rule** (section 6).
4. **Mentor accounts and receipts** (ruled 28 Dec 2026; details in Draft). See section 19.
5. **Organization-issued mentor credentials** (proposed 6 Dec 2026; Draft, not final): an organization that screens its own adults signs an "approved mentor" credential for a mentor's key, and each record and Climb Card shows whether the mentor was organization-credentialed or parent-vouched. See section 18.

## 18. Draft v0.2: organization-issued mentor credentials

> **Draft, not final.** This section proposes an addition for protocol v0.2. It is open for comment and may change before v1.0. Nothing in it changes how v0.1 requests, records or Climb Cards work: a v0.1 document is read, verified and shown exactly as sections 4 to 12 say, and conformance to v0.1 (section 13) needs nothing from this section. Proposed 6 Dec 2026, after the maintainer chose (6 Dec 2026) to let First Rungs support mentorships without running sign-ups, matching or background checks itself.

### 18.1 Why, and what First Rungs does not do

Many parents want a mentor who has been screened by an organization they already trust. Many organizations already screen the adults who work with young people: youth programs, mentoring nonprofits, schools, employers and family apps. This section lets such an organization say, in a signed credential, that it has approved one mentor for some ladders. The mentor's app then attaches that credential to the check records the mentor signs, and the family can see which path applied.

First Rungs still runs no sign-up, matching, screening or background check, keeps no list of mentors or of approved organizations, and holds nothing about mentors or children. **Responsibility for a mentor stays where the trust comes from:** with the organization that screened and approved the mentor, or with the parent who chose and vouches for the mentor. A credential is the organization's statement, not First Rungs'. First Rungs does not endorse any organization or person by defining this format.

### 18.2 Two paths

Every v0.2 check record names the path by which the family came to trust its mentor:

| Path | `mentor.path` | Who vouches for the mentor | What the record carries |
|---|---|---|---|
| **Parent-vouched** | `parent-vouched` | The parent, who chose the mentor | The mentor's display name and key, as in v0.1 |
| **Organization-credentialed** | `org-credentialed` | The organization that screened the mentor, and the parent, who still chose to ask | The same, plus the organization's signed credential (`mentor.credential`) |

Parent-vouched is the default and is complete on its own. It is not a lesser check: the parent knows the mentor, and the protocol records what that mentor saw. An organization credential adds a second voice; it never replaces the parent's choice. A parent app MUST NOT require the organization-credentialed path, except where the parent turns that on for their own family.

### 18.3 The issuer and its published key

- An **issuer** is an organization that screens its own adults by its own policy and signs mentor credentials. First Rungs sets no rule for how it screens. The criteria narrative in each credential (18.4) says, in general terms, what the issuer requires.
- **Issuer identity is its web domain.** The issuer's `id` MUST be an `https` URL on a host the organization controls. Fetching that URL MUST return the organization's **issuer document**: an Open Badges 3.0 `Profile` with its `name`, `url` and a `verificationMethod` list of its signing keys, each a `Multikey` holding an Ed25519 public key in `publicKeyMultibase` (W3C Data Integrity EdDSA Cryptosuites v1.0, section 2.1.1). The RECOMMENDED location is `https://<domain>/.well-known/first-rungs/mentor-issuer.json`. (Registering that well-known name, per RFC 8615, is an open question, 18.10.) Schema: `$defs/issuerDocument` in [`schema/mentor-credential.schema.json`](../schema/mentor-credential.schema.json). Example: [`docs/examples/mentor-credential-issuer.example.json`](examples/mentor-credential-issuer.example.json).
- A credential's `proof.verificationMethod` MUST be the issuer `id` followed by `#` and a key identifier listed in the issuer document, so the key and the issuer share one origin. Open Badges 3.0 section 8.5 requires verifiers to dereference a key from an HTTP URL; this rule is one way of doing that.
- An issuer rotates keys by adding the new key to its document. It SHOULD keep a retired key listed for as long as credentials signed with it are still valid, and SHOULD revoke those credentials (18.5) if the key may have been stolen.
- What the parent sees is the issuer's name and its domain. A parent app MUST show both and MUST NOT present a credential as more than "approved by" that organization.

### 18.4 The credential

A mentor credential is a W3C Verifiable Credential (Verifiable Credentials Data Model v2.0, a W3C Recommendation of 15 May 2025, <https://www.w3.org/TR/vc-data-model-2.0/>) and an Open Badges 3.0 `OpenBadgeCredential` (1EdTech Open Badges 3.0, final release, document version 1.4.5 of 29 June 2026, <https://www.imsglobal.org/spec/ob/v3p0>). The First Rungs profile narrows it as follows. Schema: [`schema/mentor-credential.schema.json`](../schema/mentor-credential.schema.json) (draft). Example: [`docs/examples/mentor-credential.example.json`](examples/mentor-credential.example.json), signed for a made-up organization with a throwaway key by `tools/mentor-credential-example.mjs`; `tests/mentor-credential.test.mjs` checks it against the draft schema and verifies its proof. It also passes the Open Badges 3.0 JSON schema as published by 1EdTech (checked 6 Dec 2026; not yet run through the 1EdTech validator).

| Member | Rule |
|---|---|
| `@context` | `https://www.w3.org/ns/credentials/v2`, then the Open Badges 3.0 context, then `https://firstrungs.org/ns/mentor-credential/v0.2` (the context that defines the two First Rungs terms below; to be published with this draft). |
| `id` | `urn:uuid:` and a random UUID, never derived from anything about the mentor. |
| `type` | Contains `VerifiableCredential`, `OpenBadgeCredential` and `FirstRungsMentorCredential`. |
| `name` | The credential's name, for example "Approved mentor". |
| `issuer` | `id` (as in 18.3), `type` `Profile`, `name`, `url`. Nothing else: no address, phone or email. |
| `validFrom`, `validUntil` | Both REQUIRED. `validUntil` MUST NOT be more than three years after `validFrom`, and SHOULD match the issuer's own re-screening cycle. |
| `credentialSubject.id` | The `did:key` of the Ed25519 public key that the mentor's app signs check records with (<https://w3c-ccg.github.io/did-key-spec/>, a W3C Credentials Community Group draft). This binds the credential to one mentor key, not to a person's name or account. |
| `credentialSubject.type` | `AchievementSubject`. |
| `credentialSubject.mentorDisplayName` | How the mentor wants families to name them, 1 to 40 characters. It MUST equal the `mentor.display_name` of every record the credential is attached to. |
| `credentialSubject.mentorScope` | Where the approval applies: `{ "all": true }` for every ladder, or `ladders` (ladder IDs from the feed) and/or `categories` (category slugs). A category slug is the feed's `family` name in lower case, with `&` written as `and` and every run of other characters that are not letters or digits written as one hyphen ("Trades & making" is `trades-and-making`). |
| `credentialSubject.achievement` | `id` (an `https` URL at the issuer's domain), `type` `Achievement`, `name`, `description`, and `criteria.narrative`: how the issuer screens and approves mentors, in general terms. |
| `credentialStatus` | REQUIRED: a `BitstringStatusListEntry` with `statusPurpose` `revocation` (W3C Bitstring Status List v1.0, a W3C Recommendation of 15 May 2025, <https://www.w3.org/TR/vc-bitstring-status-list/>). |
| `proof` | A `DataIntegrityProof` with `cryptosuite` `eddsa-jcs-2022` and `proofPurpose` `assertionMethod` (W3C Data Integrity EdDSA Cryptosuites v1.0, section 3.3, a W3C Recommendation of 15 May 2025, <https://www.w3.org/TR/vc-di-eddsa/>). That suite canonicalises with RFC 8785, the same rule section 6 uses, so a parent app needs no JSON-LD processing to verify it. |

**No personal data beyond the display name.** A credential MUST NOT carry the mentor's legal name, email, phone, address, photo, birthdate, any identifier the issuer uses internally, or the result of any background check, and MUST NOT carry anything about any child. The schema refuses every other member. The issuer keeps its own screening records under its own policies and the law that applies to it; none of that travels.

### 18.5 Issuing, expiry and revocation

1. **Issuing.** The mentor's app shows the mentor's public key (or its `did:key`) to the issuer, for example as a QR code. The issuer screens the mentor its own way, signs a credential for that key, and hands it back as a file, a QR code or a link. The mentor app stores it on the device beside the key. A mentor MAY hold credentials from more than one issuer.
2. **Expiry.** A credential is valid from `validFrom` to `validUntil`. An expired credential is not deleted from records already signed (18.6); it simply no longer applies to new checks.
3. **Revocation.** The issuer revokes a credential by setting its bit in the status list named in `credentialStatus`. Status lists MUST be served from the issuer's own origin, MUST be at least 131,072 entries long (the Bitstring Status List minimum, which gives group privacy), and indexes SHOULD be assigned at random. Fetching the list tells the issuer that someone checked one of its credentials, never which one.
4. **A lost or replaced key** means the issuer revokes the old credential and signs a new one for the new key.

### 18.6 How a check record shows the path

A v0.2 check record (`protocol` `first-rungs-mentor-check/0.2`) carries `mentor.path`, and, when the path is `org-credentialed`, `mentor.credential`: the whole credential, as signed. Schema: `$defs/recordMentor` in the draft credential schema. Everything else in the record works as in v0.1.

- A mentor app MUST set `path` to `org-credentialed` only when it holds a credential whose subject is its own key, that is valid at the time of signing, and whose scope covers the request's ladder; otherwise `parent-vouched`. The mentor app SHOULD let the mentor choose which credential to attach, or none.
- The credential is part of the record, so the mentor's `proof` and `card_proof` (section 6) cover it. It stays in the record's card form.
- A credential adds about 2 KB, so a record that carries one may not fit one QR code (section 4); the mentor app then offers a file or a link.

**Verifying the path.** For an `org-credentialed` record, the parent app MUST, in addition to section 6:

1. check the credential against the schema;
2. fetch the issuer document from the issuer `id` over HTTPS, without cookies, and verify the proof with the key named in `proof.verificationMethod`;
3. check that `credentialSubject.id` is the `did:key` of the record's `mentor.public_key`, and that `mentorDisplayName` equals `mentor.display_name`;
4. check that the record's `created_at` falls between `validFrom` and `validUntil`, and that `validUntil` is no more than three years after `validFrom` (18.4);
5. fetch the status list credential named in `credentialStatus` from the issuer's own origin, verify its proof with a key listed in the issuer document, and treat a revoked credential as not applying;
6. check that the scope covers the record's ladder: `all`, the ladder's ID, or the slug of the ladder's `family` in the feed.

If every check passes, the parent app shows the record as **checked by** the mentor's display name, **approved by** the issuer's name and domain. If any check fails, or the parent app cannot reach the issuer, it MUST NOT drop or reject the record for that reason alone: it shows it as parent-vouched, with the reason ("approval could not be checked", "approval expired", "approval withdrawn by the issuer", "outside the approval's scope"), and the parent decides. A credential never stands in for the parent's confirmation (section 4, step 6) and never satisfies a Safety Gate: a gated can-do still needs the mentor's own affirmation (section 8).

A parent app MAY let the parent keep a list of issuers they trust and MAY flag records from other issuers. First Rungs publishes no such list.

### 18.7 How a Climb Card shows the path

A Climb Card carries records in their card form, so an `org-credentialed` record carries its credential. A v0.2 viewer:

- MUST show each record's path in words: "Checked by Coach Dana, chosen by the family" for parent-vouched, and "Checked by Coach Dana, approved by Example Youth Mentoring Program (mentors.example.org)" for a credential that verifies;
- MAY fetch the issuer document and the status list from the issuer's origin, as GET requests without cookies or referrer. This widens the network rule of section 12, which otherwise allows only the ladder feed. A viewer that does not fetch them, or cannot, MUST show "approval not checked" rather than "approved by";
- MUST show a credential that was valid on the check date but has since expired as "approved by ... at the time of the check", and a revoked one as "approval withdrawn by the issuer";
- MUST count the record toward the rung reached by the same rules whichever path applied (section 12). The path changes what the viewer says about the mentor, not what the record counts for.

A badge (section 12) does not show paths. As with every card, the viewer presents the card as mentor-attested and shared by the family, never as a credential First Rungs issued.

### 18.8 Conformance (draft)

- A **v0.2 mentor app** MUST set `mentor.path` on every v0.2 record, and MUST attach a credential only as 18.6 allows.
- A **v0.2 parent app** MUST verify the path as in 18.6 and show it to the parent before the parent confirms a record.
- A **v0.2 viewer** MUST show the path as in 18.7.
- **Issuers** MUST meet 18.3 to 18.5. An issuer is responsible for its own screening and for the law that applies to it.

### 18.9 Relation to the v0.2 roadmap

Binding each check to the family app's key (section 17, item 1) and expressing each `yes` as its own Open Badges credential (section 17, item 2) are separate pieces of v0.2. Mentor credentials fit beside them: the issuer vouches for the mentor's key, the mentor's key signs the check, and the family's key signs the card.

### 18.10 Open questions for this draft

1. **Cryptosuite.** `eddsa-jcs-2022` keeps verification free of JSON-LD processing. Open Badges 3.0's examples use `eddsa-rdfc-2022`, and its conformance tests are limited to the Data Integrity EdDSA suite; should verifiers also accept `eddsa-rdfc-2022`, and does the 1EdTech validator accept `eddsa-jcs-2022`?
2. **Well-known name.** Register `first-rungs` under RFC 8615 well-known URIs, or let each issuer choose its URL? Should `did:web` (a W3C Credentials Community Group draft) be allowed as an issuer `id`?
3. **Maximum validity.** Three years, or shorter?
4. **Parent requests.** Add an optional request member that asks for an organization-credentialed mentor, or one from named issuers?
5. **Safety Gates.** Can a credential carry the qualification a gate asks for (for example, a lifeguard certificate), so the gate affirmation points to it? (Related to open question 1 in section 16.)
6. **Publishing the context.** `https://firstrungs.org/ns/mentor-credential/v0.2` is named but not yet served; it ships when this draft is accepted.

---
Schemas, examples and this spec: Apache 2.0. Comments and changes welcome by pull request.

## 19. Draft v0.2: mentor accounts and receipts

> **Draft, not final.** The maintainer ruled the direction on 28 Dec 2026 (section 15, decisions 7 to 9). The details below are open for comment. Nothing here changes how v0.1 requests, records or Climb Cards are read or verified. Nothing is switched on: a preview of the mentor app shows it with made-up people, and no First Rungs server keeps a receipt yet. The server code is written and stays off until its database exists.

### 19.1 Why

In v0.1 a mentor is a key on one phone. If the phone is lost, the mentor becomes a stranger, and a check exists only in the family's app. An account gives a mentor a lasting identity. A receipt gives a family a second place that can say "this check was signed, on this day, by this account", without that place knowing anything about the child.

### 19.2 What changes

| Rule | v0.1 | v0.2 |
|---|---|---|
| Account for a mentor (section 10) | MUST NOT be required | A mentor app MAY require one. The First Rungs mentor app does, at the moment of signing |
| Account for a parent or child with First Rungs | None | None. First Rungs MUST NOT offer one |
| What First Rungs receives (section 2) | Nothing | The receipt in 19.3, and nothing else about a check |
| Mentor app after hand-off (section 4) | Keeps nothing | Keeps nothing on the phone. The account lists receipts by day and short code |
| Knowing the mentor (section 6) | Display name and key | The same, and the name on the account when there is a receipt |

Requests and records still travel only between the family's app and the mentor's app.

### 19.3 The receipt

First Rungs keeps exactly these:

| Field | Meaning |
|---|---|
| `mentor` | The mentor's account. Empty once the account is closed |
| `on` | The day, set by First Rungs' own clock, never the phone's, so that a check cannot be dated back |
| `fingerprint` | `sha256:` and the hash of the canonical JSON of the record's card form (section 6) |
| `withdrawn_on` | Only when the mentor withdrew the check |

- The fingerprint covers the card form, so it is the same with or without notes, and a record on a Climb Card has the same fingerprint as the record it came from. It therefore does not cover notes. The record's own signature does.
- To add a receipt, the mentor app sends a **claim**: `type`, `fingerprint`, `public_key` and a `proof` made with the key that signed the record. First Rungs MUST refuse a claim that carries any other member, whose signature does not verify, or whose key belongs to another account. A key that no account holds, such as one on a new phone, joins the signed-in account with its first claim.
- First Rungs MUST NOT ask for, accept or keep the nickname, the results, the notes, the can-dos, the ladder, the family's app, the time of day or the mentor's location with a receipt.
- A mentor MAY sign without a signal. The claim is sent when the phone is next online, and the receipt then carries that day.

### 19.4 Can a receipt be traced to a child?

Not from the receipt. A record holds two random UUIDs, so nobody can find its fingerprint by trying nicknames, ladders and dates. Two checks of one child have unrelated fingerprints, so receipts cannot be grouped by child. What is left:

- **Someone who already holds the record** can match it to its receipt. That is the receipt's purpose, and it tells them nothing new about the child.
- **Someone who sees a mentor's receipts and knows the mentor well** could guess whom they saw on a day. So a mentor's list of receipts is shown only to that mentor, a receipt holds a day and not a time, and it does **not** name the ladder: a rare field with a day and a name would say much more.
- **The question itself** shows First Rungs that some app holds a check. So an app asks with the fingerprint in the body of the request, never in its address, and First Rungs MUST NOT log fingerprints or link questions to an app or a person.

A fingerprint may still count as personal data about a child under some laws, because the family's app can link it to one. First Rungs treats it with that care.

### 19.5 Asking whether a check is genuine

A parent app that holds a record MAY send its fingerprint, and hears one of three answers: `signed` with the day and the name on the account (`null` once the account is closed), `withdrawn` with both days, or `none`. With First Rungs the question is `POST /api/receipt/` with the body `{"fingerprint": "sha256:…"}` and no other member. It is switched off.

- A parent app MUST still verify the record itself (section 6). A receipt adds to that and never replaces it.
- `none` is not a sign of forgery: v0.1 records, other mentor apps and phones that are offline have no receipt. A parent app SHOULD show it plainly and let the parent decide.
- A parent app MAY say "Confirmed by First Rungs" only for `signed`, and MUST NOT suggest that First Rungs has checked the mentor's skill, identity or background. An account shows only that a person controls an email address.
- The parent still chooses the mentor. First Rungs MUST NOT offer a directory, search or public count of a mentor's receipts.

### 19.6 Withdrawing, and closing an account

- **A mentor withdraws a check** signed by mistake. The receipt stays, marked with the day it was withdrawn, so that the history remains true. A parent app SHOULD stop counting a withdrawn check and MUST tell the parent.
- **A parent deletes a record** in their own app (section 9). The receipt then matches nothing that First Rungs or anyone else can read. A family MAY ask First Rungs to delete the receipt as well, by its fingerprint.
- **A mentor closes their account.** Name, email, keys and details are deleted. Receipts keep the day and the fingerprint with no account, so that a family can still confirm that a mentor signed. *This is a recommendation and has not been ruled on. The other choice is to delete the receipts too, which one line decides (`KEEP_RECEIPTS` in `site/app/receipts.js`).*
- **A parent revokes a mentor** exactly as in section 9. First Rungs is not told.

### 19.7 Known limits

- A receipt shows that an account signed a fingerprint. First Rungs never sees the check, so it cannot tell a real one from an invented one. A number of receipts is not a measure of a mentor, and is never shown as one. A daily limit on each account keeps invented ones down.
- The name on an account is what the person typed.
- Receipts depend on First Rungs being there. A record verifies without them, as in v0.1.

### 19.8 Open questions

1. Should the family's app be able to add its own confirmation to a receipt, so that invented ones stand out?
2. Should another mentor app be able to add receipts for its own mentors?
3. How long is a receipt kept?
