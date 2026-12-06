# Review: Mentor Checks Draft v0.2, organization-issued mentor credentials (section 18)

Reviewer: Independent Review thread (did not write the change). Date: 6 Dec 2026. PR #773, branch `protocol/org-credentials`. Reviewed as a specification, security and privacy review against: the W3C and 1EdTech specs it cites, schema validity, the signed example, v0.1 behaviour, personal data, revocation and expiry, RFC 2119 keyword use, and Draft labelling.

## Verdict

**PASS WITH FIXES.** The draft is accurate to the specs it cites, its example really verifies, and it changes nothing in v0.1. Two small fixes tighten verification (below). It stays a Draft and is held for Jordan: it adds a new section to /developers/mentor-checks/. Not merged.

## What was checked

- `npm ci`, `npm test`, `node tools/check.mjs` and `node site/build.mjs` (results in the PR's `checks` run and below).
- **The signed example verifies, three ways.** (1) `tests/mentor-credential.test.mjs` (10 tests) passes. (2) A separate verifier written for this review, sharing no code with `tools/mentor-credential-lib.mjs`, verifies the example's `eddsa-jcs-2022` proof with the Multikey in the example issuer document. (3) The repo's `verifyJcs2022` verifies the official W3C test vector (Data Integrity EdDSA Cryptosuites v1.0, appendix B.3, Example 39), and its canonical hash of Example 30 matches the spec's Example 32 (`59b7cb62...`). The helper therefore implements the suite as the W3C specifies it, not only as it signs for itself.
- **Open Badges 3.0 JSON schema.** The example passes 1EdTech's published `ob_v3p0_achievementcredential_schema.json` (fetched from purl.imsglobal.org, JSON Schema 2019-09, ajv). The OB 3.0.3 context URL in `@context` resolves (HTTP 200).
- **Draft schema.** Every object has `additionalProperties: false`; the subject allows only `id`, `type`, `mentorDisplayName` (1 to 40 characters), `mentorScope` and `achievement`; the issuer allows only `id`, `type`, `name`, `url`. Tests confirm email, image, identifier, date of birth, issuer email, evidence, a child member and a screening result are all refused.
- **v0.1 unchanged.** Outside section 18 the diff only adds pointers (status line, open question 1, roadmap item 4). No v0.1 schema, example or test changed; a test confirms the v0.1 record schema still refuses v0.2 members. All existing mentor-check tests pass.
- **Revocation and expiry.** `validFrom` and `validUntil` required, three-year maximum, Bitstring Status List entry with purpose `revocation`, list on the issuer's origin, 131,072-entry minimum, random indexes, `statusListIndex` as a base-10 string. The expiry check rests on the record's `created_at`, which section 6 already bounds by the request window and the parent app's own receipt time, so a mentor cannot backdate past an expired credential.
- **Failure handling.** A failed or unreachable approval never drops a record; it falls back to parent-vouched with a reason. A credential never replaces the parent's confirmation or a Safety Gate affirmation. Sound.
- **Keywords.** MUST, SHOULD and MAY are capitalised and used only for requirements. The lowercase "may" (open for comment; may not fit a QR code) and "should" (in open questions) state no requirement. Correct per the Conventions section.
- **Draft labels.** Status line, the section 18 call-out, each subsection title, the schema `title` and `description`, the example tool, and a Draft banner on /developers/mentor-checks/. Clear.
- **Voice and scope.** No "kid"/"kids", no borrowed idiom, no supporter named; "a family app" appears only as one kind of organization. First Rungs is stated to run no screening, keep no list of mentors or issuers and endorse no one.

## Sources

| Source | Opened | Result |
|---|---|---|
| W3C VC Data Model v2.0, <https://www.w3.org/TR/vc-data-model-2.0/> | Yes (curl) | W3C Recommendation 15 May 2025. Accurate. |
| 1EdTech Open Badges 3.0, <https://www.imsglobal.org/spec/ob/v3p0> | Yes (curl) | Final Release, Document Version 1.4.5, issued 29 June 2026. Examples use `eddsa-rdfc-2022`; conformance tests limited to the Data Integrity EdDSA suite; section 8.5 requires HTTP URL key dereferencing. Accurate (see note 1). |
| W3C Data Integrity EdDSA Cryptosuites v1.0, <https://www.w3.org/TR/vc-di-eddsa/> | Yes (curl) | W3C Recommendation 15 May 2025; 2.1.1 is Multikey, 3.3 is `eddsa-jcs-2022`; `publicKeyMultibase` must be base58btc. Section numbers accurate. Test vector B.3 used above. |
| W3C Bitstring Status List v1.0, <https://www.w3.org/TR/vc-bitstring-status-list/> | Yes (curl) | W3C Recommendation 15 May 2025; 131,072-entry minimum for group privacy; indexes SHOULD be random. Accurate. |
| OB 3.0 AchievementCredential JSON schema (purl.imsglobal.org) | Yes (curl) | Example validates. |

## Fixes made (separate commit)

1. **Status list proof.** Section 18.6 step 5 said only "check the status list". A status list is itself a credential; an unsigned or wrongly signed list could hide a revocation. Step 5 now says to fetch the list from the issuer's own origin and verify its proof with a key in the issuer document.
2. **Three-year cap at verification.** The three-year maximum was a MUST on issuers but nothing told a parent app to check it, and JSON Schema cannot. Step 4 now checks it.

## Notes (not blocking; for the open questions)

1. Open Badges 3.0 section 8.5 describes dereferencing a key "in JWK format"; this draft publishes Multikey, which Data Integrity EdDSA requires for its verification methods. Worth adding to open question 1 when the 1EdTech validator is tried.
2. A viewer that fetches the issuer document tells the issuer that some card carrying one of its credentials was opened (not which). The section already makes the fetch a MAY without cookies or referrer; a sentence saying so plainly would help parents.
3. The /developers/ links point to `blob/main/...` files that exist only after merge, so they 404 on the preview. They work once merged.
4. Free-text fields (`achievement.description`, `criteria.narrative`) could still carry a name; the MUST NOT in 18.4 covers this, and the schema caps their length.

## For Jordan

Nothing to rule beyond the PR's own hold: whether to publish this Draft on /developers/mentor-checks/. Preview: <https://ladders-git-protocol-org-credentials-jordan-clives-projects.vercel.app/developers/mentor-checks/#org-credentials>
