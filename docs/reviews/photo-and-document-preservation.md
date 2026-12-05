# Review: Photo and Document Preservation 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #246, branch `parallel-10/photo-and-document-preservation`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 failures), `npm run check` (175 ladders, all pass) and `node site/build.mjs` (175 ladders, 1423 rung pages) pass before and after the fixes. `api/_ladders.js` is unchanged.
2. **Format.** Four named rungs (Handle and Store, Scan and Describe, Rehouse and Rescue, A Preservation Plan), four can-dos each, head, hands and heart on every rung. IDs use the rung order (`photo-and-document-preservation-3-heart-1`). Every can-do starts with "Can", is observable and has a mentor check. No ages, percentages, points, "kid(s)", Patrol Family idiom or hype words. Required headings present; three or more kinds of ways to learn on every rung. `icon: archives-and-records` shares the parent's icon.
3. **Rung logic.** Safe handling and storage, then scanning with masters and descriptions, then rehousing a whole collection and water damage, then a written plan with copies, checks, a next keeper and deposit. Each is a real step, and the order (do no harm before digitising, digitise before rehousing albums that may have to be scanned in place) is sound.
4. **Calibration.** `counts_toward` Archives and Records 25 fits: its four can-dos (why one copy is unsafe, scanning and naming with descriptions, copies on two devices checked to open, asking before sharing) are met at rungs 2 and 4. Family History 20 fits on the preservation strand only (why originals are irreplaceable, what destroys them, careful handling); its document-reading, timeline and storytelling can-dos are not covered, as the dossier says. This falls under the pending ruling on whether a skill must meet every can-do of its target rung; not blocking. The top rung (plan, deposit) points next to Archives and Records 40, which is right. Nothing overlaps Photography (art and camera work) or Building a Family Tree (counts toward Family History 40, research).
5. **Sources.** Opened by the review (6 pages): American Institute for Conservation "How do I care for photographs" (edges, clean dry hands, rigid support; label the enclosure or the back in soft pencil, face down on a rigid surface; PAT-passing enclosures; avoid attics and basements; wet photos dried face up or frozen in sealed bags, conservator for items found wet days later, flaking, vinegar-smelling or nitrate film, mould): confirmed. Image Permanence Institute "Selecting enclosures" (all enclosures for photographs should pass the PAT; no PVC): confirmed. PSAP photographic prints guide (University of Illinois Library; print types with risk and storage): confirmed. National Archives find a conservator, repairing family archives and information by media type: all load and fit their use. Library of Congress care and personal archiving, NEDCC leaflets, SAA donating family records and the Crash Course playlist are already live on other ladders and were not reopened (unverified here).
6. **Originality.** Can-dos, summaries and bodies are First Rungs' own wording; nothing is copied or closely reworded from AIC or IPI.
7. **Automation check.** Sound. AI restoration and colourisation are routine now; rung 2 keeps the master unedited and labels every changed copy, which is the judging role that stays human.
8. **Safety.** No Safety Gate is needed: no rung asks for treatment. Mould, flaking images, vinegar-smelling film and nitrate negatives are set aside for an adult and a conservator; wet-item rescue is done with an adult after electrical hazards are made safe. Both safety entries name can-dos that exist (`-3-heart-1`, `-3-hands-2`) and match Archives and Records 40 and 50. One entry added at rung 4 (see fixes).

## Findings, ranked
1. **Enclosure can-do accepted "labelled acid-free" as an alternative to the PAT (fixed).** IPI says every enclosure for photographs should pass the PAT, and "acid-free" says nothing about plastics. Now names PAT-passing paper envelopes or polyester or polypropylene sleeves, and storage away from attics, basements and garages.
2. **Wet-items can-do left out when not to act (fixed).** "Separate, air-dry or freeze" could lead a learner to pull apart stuck photos. Now: dry face up and apart, seal and freeze what cannot be dried soon, and leave items stuck together, on glass or wet for days to a conservator, as AIC advises. Not yet adds prying stuck photos loose, dry or wet.
3. **Deposit with a repository had no safety note (fixed).** Rung 4 hands-2 has the learner arrange a deposit with an outside institution. Added the Archives and Records 30 pattern: while a minor, a parent or guardian knows of and agrees to the contact and signs any agreement.
4. **Labelling can-do (fixed).** AIC prefers labelling the enclosure and, on the photo, soft pencil on the back with the photo face down on a firm surface; "at the edge" was not the source's advice. Reworded.
5. **"Lightly compressed" master (fixed).** A preservation master should be uncompressed or losslessly compressed; "lightly compressed" invites lossy JPEG masters. Scanning can-do now says resolution goes up for small prints, slides and negatives.
6. **Minor wording (fixed).** "acidic paper and plastic" now "some plastics, such as PVC"; one mentor check now says "the learner".
7. **Family History 20 partial fit (open, not blocking).** Covered by the pending counts_toward ruling.
8. **Crash Course Navigating Digital Information on rung 2 (minor, not changed).** It is about judging online information, a loose fit for scanning; it supports the labelled-changed-copy can-do and keeps three kinds of ways to learn. An expert may swap in a scanning video later.

## Fixes made
- `ladders/photo-and-document-preservation/rungs/handle-and-store.md`: head-1, hands-1 mentor check, hands-2 (PAT enclosures, storage place), heart-1 (labelling).
- `ladders/photo-and-document-preservation/rungs/scan-and-describe.md`: lossless master; resolution note.
- `ladders/photo-and-document-preservation/rungs/rehouse-and-rescue.md`: wet-items can-do; Not yet.
- `ladders/photo-and-document-preservation/rungs/a-preservation-plan.md`: safety entry and Safety section for hands-2.
- `docs/dossiers/photo-and-document-preservation.md`: enclosure, labelling and wet-item notes; rung 4 safety; pages opened by the review.

## Follow-ups
- Archives and Records and Family History: add `photo-and-document-preservation` to `related_ladders` back-links in the consolidation pass.

## Ready to merge
Yes, as a Draft. No Safety Gate or ruling is raised; the Family History 20 fit waits on the existing counts_toward ruling.
