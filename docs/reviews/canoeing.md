# Review: Canoeing 1.0.0 (skill ladder, new draft)

Independent Review (did not write the draft). Pull request #185, branch `parallel-01/canoeing`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 fail), `npm run check` (all pass) and `node site/build.mjs` pass before and after fixes. The branch touches only the allowed paths: `ladders/canoeing/`, `docs/dossiers/canoeing.md`, `ops/parallel-200/batch-01.md`, and now `docs/reviews/canoeing.md`.
2. **Format.** Authored skill ladder, four rungs. After review every rung has 5 or 6 can-dos with head, hands and heart, IDs in pattern, "Can ..." throughout, mentor checks matching the body list, a prerequisites and next chain (Swimming Water Competent before rung 2, Deep-Water Swimmer before rung 3, Paddlesports 25 next), a safety list on every rung, three or more kinds of ways to learn, and the required body headings.
3. **Sources opened in review (4 calls: 3 WebFetch, 1 WebSearch; curl to outside hosts is refused by this session's proxy).**
   - ACA Level 1 Introduction to Canoeing skills course, on americancanoe.org: flat, sheltered water free of wind, waves and outside traffic, within swimming distance of shore; no paddling experience needed; topics are preparing to depart, manoeuvres with trim and balance, carrying, safety and rescue, boat-based rescues and technical knowledge; followed by Level 2 Essentials of Canoe Touring and Level 2 Essentials of River Canoeing.
   - ACA Level 2 Essentials of Canoe Touring skills course, on americancanoe.org: name confirmed; calm, protected water within a short distance of shore; solo and tandem flatwater strokes, transport and carrying, deep-water exits and assisted rescues, trip planning. No prior experience required, so "sets its own entry requirements" is accurate.
   - Scouting America Canoeing merit badge: parts, life jackets, launching and landing with a partner, kneeling and sitting positions, tandem manoeuvres from bow and stern with steering strokes (the J-stroke and stern pry among them), controlled capsize, swamped-canoe recovery, throw bag from shore. Used for topics only.
4. **Links.** The new ACA Level 1 and Level 2 PDFs were opened. The USCG life jacket page, Red Cross swim lessons and YouTube channel, ACA certified instructor policies and Scouting America swimmer test are reused unchanged from the live, reviewed Paddlesports ladder and were not reopened. No link was status-checked by script: left to the nightly link check.
5. **Originality.** Rung text is in First Rungs' own words; only course, badge and stroke names come from the publishers. The merit badge name appears only as a cited credential.
6. **Voice.** "The learner" throughout; no "kid" (only inside a Red Cross URL), ages, percentages, points, Patrol Family words, hype or dates in new text.
7. **Automation check.** Sound; the dossier's note holds.
8. **Icon.** Shares `icons/paddlesports.svg`, which exists on main.

## Points checked hardest
- **ACA Level 1 credential link (fixed).** The draft cited a sample outline hosted by a paddling provider. The ACA's own Level 1 Introduction to Canoeing skills course PDF was found and opened; the credential, source and ways-to-learn entries now point there, and the note says what the outline contains.
- **ACA Level 2 Essentials of Canoe Touring (fixed, now verified).** The drafter could not open it. The ACA's own skills course outline confirms the name and that it follows Level 1; added to sources. It stays a "Ready for" line only, consistent with Paddlesports placing Level 2 touring at rung 30.
- **Rungs 3 and 4 too close to Paddlesports 15 and 20 (fixed).** In the draft, rung 3 copied three Paddlesports 15 can-dos word for word and rung 4 restated Paddlesports 20 with "canoe" for "boat". A skill ladder should add canoe value. Now: rung 2 adds a short shared carry between launch points and loading so the canoe floats level (`canoeing-2-hands-3`); rung 3 adds trim and paddler position (`canoeing-3-head-2`) and asks for a solo course with the canoe trimmed level and a one-sided steering stroke such as the J-stroke; rung 4 asks for paddling from both bow and stern with correction strokes such as the J-stroke or stern pry, plus forward, reverse, sweep, draw and pry. Strokes are named as outcomes only; no technique is taught. Every Paddlesports 15 and 20 can-do is still met: float and swim in guarded water, solo course, guided capsize drill, safety rules, capsize decisions, rescue order, strokes solo and tandem, re-entry drill, rescue bag, noticing a cold partner. The safety-rules, deep-water, capsize-drill and rescue-order can-dos keep shared wording on purpose, since the rescue order is the approved pattern.
- **counts_toward Paddlesports 20, not 25 (agreed).** Paddlesports 25 asks for rowing, a written trip plan, right-of-way rules and a group day trip with kit; none is in this ladder. ACA Level 1 and the Canoeing merit badge sit at Paddlesports 20 on the parent, matching this ladder's top.
- **Safety and the water rescue pattern (fixed).** The draft carried the pattern only at rung 4. It now sits on every rung: rung 1 (reach or throw from the dock or shore, never go in), rungs 2 and 3 (call, reach, throw and row in a life jacket; never go in until certified), rung 4 unchanged. Never alone, fastened life jacket and qualified supervision are on every water rung. The new carry can-do has its own safety line (short, shared, even path; nobody lifts a canoe alone or carries it overhead). Safety Gates on `canoeing-3-hands-3` and `canoeing-4-hands-2` match the gate in the batch file.

## Findings, ranked
1. Rungs 3 and 4 near-duplicates of Paddlesports 15 and 20, without canoe-specific skills. Fixed (trim, carrying and loading, one-sided steering, bow and stern, J-stroke and pry as outcomes).
2. Water rescue pattern missing on rungs 1 to 3. Fixed.
3. ACA Level 1 credential linked to a provider-hosted copy. Fixed (ACA's own PDF).
4. ACA Level 2 Essentials of Canoe Touring unverified. Fixed (ACA's own outline opened, added to sources).
5. Ways-to-learn links reused from Paddlesports not script-checked (curl refused): unverified, not blocking.

The ladder is a sound canoe-specific taster that fully meets Paddlesports 20 and reads as its own path, not a copy of the field rungs.
