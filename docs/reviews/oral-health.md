# Review: Oral Health 1.0.0 (skill ladder, new draft)

Reviewed 5 Dec 2026 by the Independent Review thread (did not write the draft). Pull request #303, branch `expert-ladders/dentistry`, drafted with the Dentistry field ladder (see `docs/reviews/dentistry.md` for the shared checks, sources and icon).

**Verdict: PASS** (as a draft). No fixes needed in the skill's own files. No new Safety Gate.

## Checks
1. **Build and tests.** `npm test`, `BASE_REF=origin/main npm run check`, `node site/build.mjs` and `node tools/calibration.mjs` pass (results in the Dentistry review).
2. **Format.** Five named rungs with `order` 1 to 5, 22 can-dos (4 or 5 per rung), head, hands and heart on every rung, IDs by order number (`oral-health-4-hands-2`), every can-do starts with "Can", front-matter mentor checks and safety notes match the bodies word for word (checked by script), 3 or more kinds of ways to learn per rung, none sponsored. No ages, percentages, points, "kid"/"kids", Patrol Family words, hype or data about children. Shares `icon: dentistry`, correctly: the skill is the field's natural first step and the tooth fits both (brand/ICONS.md).
3. **Sources.** Shared with Dentistry rungs 0 to 20. The Dentistry merit badge page was opened (fetch, outline only). MouthHealthy, NIDCR, CDC sealant and fluoridation pages, AAP HealthyChildren, KidsHealth, Health Canada and OpenStax were not opened by this review (curl reached no outside host); unverified here, read by the drafter.

## counts_toward Dentistry 20
Right target. Every can-do of Dentistry 20 is met by a skill can-do (tooth drawing and acid, rung 2; fluoride and sealants, rung 5, with tobacco and vaping, rung 4; the food and drink record, rung 2; mouthguard and knocked-out tooth, rung 4; teaching a younger child, rung 5), and Dentistry 15 is repeated word for word at rung 3, so one Mentor Check covers both. Dentistry 30 (careers, a certificate, an interview, access to care) is not met, so 30 would be wrong. One small gap against the dossier's claim that "every can-do of Dentistry 0 to 20 is met in full": `dentistry-0-head-1` (which teeth bite and which chew) has no matching skill can-do; it is plainly within rung 2's tooth drawing, so this is noted for the maintainer, not fixed.

## Calibration and the bottom
Rungs 1 to 5 run from daily habits to teaching others, an even climb for young learners. Rung 2's "how often matters as much as how much" and rung 5's telling reliable sources from advertisements add real depth over the field ladder's lower rungs without leaving the learner's own mouth.

## Safety
- Nothing goes in anyone's mouth but the learner's own brush. An adult decides toothpaste amounts and supervises any child the learner helps (rungs 1 and 5).
- Knocked-out tooth: tell an adult, keep the tooth unscrubbed, get to a dentist; no treatment by the learner; a head or jaw blow may need a doctor (rung 4). Consistent with Dentistry 20 and First Aid.
- The food and drink record is about teeth only: no weighing, calories or body shape, kept by the learner and family, never compared (rung 2). Good care around eating.
- Fluoride and sealant decisions stay with the dental team and the community; the learner explains, never advises (rung 5).

## Originality
Own wording. Overlaps with the merit badge are in topic only (tooth drawing, food log, mouthguards, toothpaste advertisements); no requirement text is restated and the badge title is not used as a rung name. The badge is mapped at rung 5 as readiness, with careers left to Dentistry 30.

## Fixes made
None in the skill's files.

## Open items for Jordan
None. No new Safety Gate; the skill follows the Dentistry ladder's rules and the Culinary Arts style of adult decisions on anything risky.

## Questions for expert reviewers
1. Is the rung 4 knocked-out-tooth line ("find and keep the tooth without scrubbing it") the right amount for a young learner, or should it stop at "tell an adult"?
2. Should rung 1 name a time or method for brushing, or is deferring to the learner's dentist better?
3. Is rung 5's fluoride can-do balanced for communities where fluoridation is debated?
