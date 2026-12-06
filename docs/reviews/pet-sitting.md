# Review: Pet Sitting 1.0.0 (skill ladder)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #528, branch `parallel-04/pet-sitting`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (198 pass, 0 fail), `npm run check` (all pass), `node site/build.mjs` (406 ladders) pass before and after the fixes.
2. **Format.** Five named rungs, 28 can-dos (6, 6, 6, 5, 5). Head, hands and heart on every rung; IDs use the rung order; every can-do starts with "Can" and has a mentor check. No ages, percentages, points, dates, "kid(s)", hype or Patrol Family words; no merit badge title used. Scope: only the ladder folder, its dossier, review and icon.
3. **Sources opened (10 web calls: 9 fetches, 1 search).** Pet Sitters International, Finding the right pet sitter: an in-person meeting to see the sitter with the pets, a pet-sitting services agreement, checking references (confirmed; nothing on keys). AVMA emergency care hub: links to the 13-emergencies list and to planning care while the owner is away (confirmed). AVMA 13 animal emergencies (older URL, linked from the hub): severe bleeding, labored breathing, inability to urinate, toxins, seizures, heatstroke, unconsciousness (confirmed; rung 3's call-now list matches in substance). AVMA dog bite prevention: stress signs, ask the owner before greeting, stand still if a dog approaches (confirmed). CDC Healthy Pets: a hub that confirms diseases spread between animals and people; it does not itself name handwashing, bites or Salmonella species, so a CDC hygiene page was added (handwashing after touching or feeding animals, handling supplies and cleaning up waste, confirmed). ASPCA General pet care: an index only, not the claims it was cited for; the ASPCA people-foods page was added and confirmed (chocolate, xylitol, grapes and raisins, macadamia nuts). ASPCA Animal Poison Control: phone line and "a consultation fee may apply" (confirmed; supports the adult making that call). Utah State 4-H Companion Animals: live program page (confirmed).
4. **Originality.** Can-dos are in First Rungs' own words. Rungs 1 to 3 deliberately restate Animal Training and Care rungs 5 to 15 and 35 (First Rungs' own text) so the counts_toward claim can be checked. No sentence from PSI, AVMA, CDC or ASPCA is reused.

## Points checked hardest
- **counts_toward entrepreneurship 20: honest.** Rung 0 (spot a need, do something for someone, tell the truth about it) is met through the ladder's service and 5-heart-1. Rung 10: costs with an adult (4-head-1), price, payment and change (4-hands-2), count-up (4-hands-2), politeness to a no (4-heart-1), giving what was promised (5-hands-2). Rung 20: price covering costs and time (4-head-1), repeat customers and reasons (5-head-1), a written record of every job (5-hands-1), showing up and finishing to the agreed standard (5-hands-2), owning up and offering to fix or refund (5-heart-1). Rung 30 is not claimed.
- **counts_toward animal-training-and-care 15: honest after a small fix.** Rungs 0, 10 and 15 are met can-do by can-do (1-head-1, 1-head-2, 1-hands-1, 1-hands-2, 1-heart-1, 1-heart-2, 2-hands-1). Rung 5 head-1 asks the learner to explain why an eating, sleeping, hurt, toy-chewing or nursing animal is left alone; the draft only had the behaviour (1-heart-1). 1-head-2 now asks for the explanation.
- **Is entering another family's home covered by an approved rule? No; it is a new gate.** Animal Training and Care 35 governs the animal (calm, vaccinated pets, watched sessions, a parent in paid arrangements). Entrepreneurship 20 says only that a parent knows where, for whom and when and agrees to each customer; its own example is dog walking, which needs no house entry. Neither rule speaks to a minor alone inside an empty house with its keys: who holds the keys, what to do on finding a door open or a stranger inside, which rooms, friends, daylight, check-ins. The drafter's rung 4 additions are exactly those rules, which makes them new content that needs a ruling, not a reuse. Review marked the rung 4 entry as a Safety Gate held for a ruling, added "a door open that should be shut or anything disturbed", "only the rooms the instructions name" and "no friends brought along", and moved "no overnight stays alone" into it. The draft also left a gap: rung 3's example has the learner visiting alone, before rung 4's home rules. The gate now applies to every visit without an adult beside the learner from rung 3 on, and rung 3's safety section says so. Held for Jordan in the side file with options (a), (b), (c); recommendation (a), following the Babysitting rung 3 pattern.
- **Health and safety lines.** Bites and scratches washed and told to an adult at once, rabies for unknown-vaccine animals the same day (1, 3); rabies, ringworm, roundworms and Salmonella with the habit that blocks each (2-head-2); handwashing after every cleanup (1); reptiles, amphibians and poultry only with an adult; pregnancy and cat litter; no medicine, food or home remedies from the learner, and medicated pets left to an adult or turned down (1, 3); an adult makes poison-line calls (fee). Dog walks keep Dog Care rung 4 limits word for word in substance.
- **Privacy and paid work.** No owners' names, addresses, travel dates or photos of homes online; pet photos only to the owner; the record holds only initials and nothing about owners' children; any listing through a parent-managed account (Esports and Game Development pattern). Paid work points to YouthRules only, with no rule restated.
- **Icon.** House outline in ink with a Rung Green paw print: house style, one green idea, reads at 24 px. It shares Home Repairs' house silhouette; the green paw against the green wrench keeps them apart, and the title sits beside it. Acceptable.

## Findings, ranked
1. **Home entry while the owner is away was a new gate presented as covered (fixed: marked as a Safety Gate, held for Jordan).**
2. **Rung 3 visits without an adult came before rung 4's home rules (fixed: the gate applies from rung 3 on).**
3. **Animal Training and Care 5 head-1 (explain why to leave an animal alone) not met (fixed in 1-head-2).**
4. **ASPCA General pet care cited for claims it does not make (fixed: relabelled; ASPCA people-foods page added and used on rung 1).**
5. **CDC Healthy Pets hub cited for handwashing and bite care it does not itself state (fixed: CDC hygiene page added; bite first aid credited to Animal Training and Care 35).**

## Fixes made
- `rungs/a-simple-service.md`: rung 4 safety entry is now a Safety Gate held for a ruling, with open-door or disturbed-home, rooms-only, no-friends and no-overnight lines, applying from rung 3 on.
- `rungs/signs-of-trouble.md`: safety entry and section point visits without an adult to the rung 4 home rules.
- `rungs/family-pet-first.md`: 1-head-2 adds why a pet is left alone; ASPCA link changed to the people-foods page.
- `ladder.yaml`: scope names the home-entry gate; ASPCA and CDC source notes corrected; two sources added.
- `CHANGELOG.md`, `docs/dossiers/pet-sitting.md`: gate and review notes.
- Side file: "None" replaced by the Held for Jordan entry.

## Unverified
- https://www.merckvetmanual.com/dog-owners, https://4-h.org/, https://www.dol.gov/agencies/whd/youthrules, https://www.khanacademy.org/college-careers-more/entrepreneurship2, https://openlibrary.org/works/OL3522354W (all reused from live ladders and checked in their reviews; not reopened)
- CDC's specific pages on Salmonella from reptiles, amphibians and poultry and on cat litter in pregnancy (the claims match CDC guidance used on Animal Training and Care; not reopened here)

## Ready to merge
Yes, as a Draft. The rung 4 Safety Gate is held for Jordan in the side file; a pending gate does not block a Draft merge.
