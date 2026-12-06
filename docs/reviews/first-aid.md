# Review: First Aid 1.0.0 (skill ladder)

Reviewed 4 Dec 2026 by the Independent Review thread (did not write the draft). Pull request #35, branch `ladder/first-aid`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (0 failures), `node tools/check.mjs` (all pass, including the new conflict-marker check after merging main), `node site/build.mjs` all pass.
2. **Format.** 4 named rungs, 21 can-dos (5, 6, 5, 5). Head, hands and heart on every rung. IDs use the rung order (`first-aid-3-hands-1`), as ruled for skill ladders. Every can-do starts with "Can" and has a mentor check. No ages, percentages, points or borrowed brand words in rung text; "kids" throughout (the only "Child" is the title of the KidsHealth article, quoted as published). Version 1.0.0 is right for a first release. Founding maintainer credit matches the other ladders.
3. **Rung logic.** Call for Help (recognise, get safe, call, tiny care with an adult) → Everyday First Aid (safe-scene/call/care order, warning signs, kit, care as taught, Hands-Only CPR from a class) → Certified (current Red Cross or AHA card, knowing its limits, leading a practice emergency) → Wilderness (current WFA plus CPR, trip emergency plan, assessment as trained, group kit, reporting to the leader). Each step is a real step up and the top is a fair finished-skill bar for a trained layperson.
4. **Links.** All 16 URLs resolve: 200 or 301 by curl, and the 403s (heart.org, nols.edu, wildmed.com, scoutshop.org, rei.com) refuse scripted requests but opened in a browser fetch.
5. **Originality.** Can-dos, summaries and bodies are First Rungs' own words; no descriptor text is copied from any source.

## Points checked hardest
- **No procedure is taught: confirmed.** No compression depth or rate, no bandaging or splinting steps, no assessment sequence, no drug or dose. Care can-dos say "the care they were taught in a class" or "as trained". The most specific line is rung 1's "wash a small scrape and cover it with a bandage", with an adult beside the kid, which is fine at that level.
- **Mentor checks at rungs 3–4 defer to the certifying instructor: confirmed.** `first-aid-3-hands-1` and `first-aid-4-hands-1` say so outright and use the current card as evidence; the cert can-dos (3-head-1, 4-head-1) check the card and its expiry. The rung 3 practice scenario is watched by a certified instructor or a mentor with a current certificate, and judges leadership and hand-over, not the CPR itself.
- **BLS only alongside a first aid certificate: confirmed** in the crosswalk note, the rung 3 credential name and the rung 3 body. AHA's page confirms the BLS Provider Course Completion Card (two years) and says nothing of first aid.
- **Merit badge at rung 2: sound.** Scouting America's requirement list (emergency response, kits, wounds, breathing emergencies, heart attack, moving a patient, teaching a skill with EDGE) matches the rung; no CPR card is required. It covers more than the rung (heat and cold, mental health) and does not clearly cover Hands-Only CPR, so keeping it a proposal is right.
- **Course names: accurate.** American Red Cross Adult and Pediatric First Aid/CPR/AED (two years); AHA Heartsaver First Aid CPR AED (two-year card; child CPR AED and infant CPR optional modules; opioid emergencies included: confirmed); AHA BLS; NOLS Wilderness First Aid (16 hours, two years: confirmed); WMA Wilderness First Aid (at least 16 hours in the US, three years: confirmed).
- **WMA URL.** `https://www.wildmed.com/?p=24720` is a WordPress short link, but it is the address search engines index for WMA's WFA page and it opens the right page. Kept.
- **KidsHealth citation (fixed).** The draft cited NAPNAP's licensed copy. The original Nemours KidsHealth article (`https://kidshealth.org/en/parents/911.html`) resolves and has the same content (emergency vs not, getting safe, address, dispatcher questions, no prank calls), so it now cites the original.
- **"Kids always call for adult or emergency help": on every rung,** in each Safety section and in the safety entries.

## Findings, ranked
1. **KidsHealth cited through a licensed copy (fixed).** Swapped to the original URL in ladder.yaml, rung 1 and the dossier.
2. **Dossier said the wilderness card "assumes CPR" (fixed).** NOLS lists no prerequisite and teaches CPR "on some courses". The dossier now says the ladder asks for a current CPR certificate alongside the wilderness card by design. The rung text already did this.
3. **WFA minimum ages (fixed note; for awareness).** WMA's minimum student age is 16; NOLS sets its own in its course policies. The crosswalk note now says so. Rung 4 is therefore in practice for older teens, which fits a top rung. Noted in the Safety Gate entry.
4. **Merge with main (done).** Main's FOR-JORDAN.md conflict-marker cleanup merged in; no markers remain and the First Aid Safety Gate entry survives (now with the review's note).
5. **Hands-Only CPR mentor check (minor, not changed).** The rung 2 check asks whether they practised with an instructor rather than watching it, which is right (no re-testing CPR outside a class). An expert reviewer may want the class named in Evidence.
6. **Spelling (minor).** "recognised", "practised", "dialling"; no house rule yet; leave for Brand.

## Fixes made
- `ladders/first-aid/ladder.yaml`: KidsHealth source URL; WMA crosswalk note gives the minimum student age and points to NOLS's policies.
- `ladders/first-aid/rungs/call-for-help.md`: KidsHealth ways-to-learn URL.
- `docs/dossiers/first-aid.md`: KidsHealth URL; CPR-prerequisite placement note corrected.
- `ops/FOR-JORDAN.md`: merge conflict with main resolved, keeping the First Aid Safety Gate; review note added.
- `ops/LOG.md`, `ops/QUEUE.md`: verdict recorded.

## Ready to merge
Yes, as a Draft. The Safety Gate waits on Jordan in `ops/FOR-JORDAN.md`; as with the other ladders, gates are ratified with the ladder, so this does not block merging a draft. Status stays `draft` until a certified first aid instructor reviews it.
