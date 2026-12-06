# Review: Knowing Your Rights 1.0.0 (skill ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Branch `parallel-09/know-your-rights`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 failures), `npm run check` (all checks passed), `node site/build.mjs` (504 ladders built), before and after fixes. `api/_ladders.js` unchanged. Only allowed files touched: `ladders/know-your-rights/`, `docs/dossiers/know-your-rights.md`, `docs/reviews/know-your-rights.md`, `icons/know-your-rights.svg`.
2. **Format.** Five named rungs, 30 can-dos, 6 per rung, head, hands and heart on every rung. IDs follow `know-your-rights-<n>-<facet>-<n>`. Every can-do starts with "Can" and has a Mentor Check; the "How a mentor checks it" lists match the front matter. Prerequisite and next chains are unbroken; rung 5's `next` is Law 15 and Civics and Government 10. `counts_toward` names field ladders only; `feeds: [law, civics-and-government]`.
3. **Sources (2 WebFetch fetches; curl is refused by the proxy).**
   - ACLU, Stopped by Police: resolves. The overview advises staying calm and not showing hostility and also states the organization's own views on policing (responsibility for de-escalation rests with officers). The ladder repeats none of those views; the link is now labelled as an advocacy organization (finding 3).
   - FTC Cooling-Off Rule: three business days to cancel certain sales at home, work, a dormitory or a seller's temporary location, with thresholds and exclusions (online, mail, phone, the seller's permanent store). "A cooling-off period for some sales made at home" is accurate.
   - **Unverified by this review:** LSC legal help finder, iCivics game, National Archives transcription (all opened by the drafter); iCivics, Annenberg Classroom, 4-H, Khan Academy, Center for Civic Education, Street Law, Common Sense Education and the FTC verification-code alert (reused from reviewed live ladders).
4. **Originality.** Can-dos and pages are First Rungs' own wording; no merit badge (Law, Citizenship) title or text is used; the ACLU, FTC and LSC pages are pointed to, not reworded.
5. **Calibration.** Rungs 1 to 5 track Law 0 to 10 and Civics and Government 0 to 5, with rung 5 reaching Law 25's rights can-do. Breadth on rungs 0 to 30 (WAVE-2 note 3): met.
6. **Safety.** No hands-on hazard; parent notes only. See points checked hardest.
7. **Voice.** "The learner" throughout; no kid/kids, no ages, percentages or points, no hype, no data about children, no dated plans.
8. **Automation check.** Sound: AI summaries of terms and rights questions are met by checking publisher and date, the official text and the school's handbook, and by handing real problems to licensed people.
9. **WAVE-2 notes 1 to 8.** Note 6 (online pattern) now complete with the no-personal-details line (finding 4); note 7 (no brand as subject) met; note 8 (no legal advice, where to go for help) met on every rung.

## Points checked hardest
- **counts_toward (kept at Law 10 and Civics and Government 5).** Strict cumulative rule from docs/reviews/lawn-care.md, checked can-do by can-do against the parent rung pages. Law 0, 5 and 10: every can-do met (0 by 1-head-1, 2-hands-1, 1-heart-1; 5 by 1-head-3, 5-hands-2, 3-hands-2, 1-heart-2; 10 by 1-head-1 with 1-head-2, 2-head-2, 4-hands-1, 5-heart-1). Law 15 fails on `law-15-head-1` (how an idea becomes a law). Civics 0 and 5: every can-do met; `civics-and-government-00-hands-1` (taking part in a show-of-hands choice and going along with it) was met only by combining two can-dos, so 3-heart-1 now names it (finding 5). Civics 10 fails on elected leaders' titles, a tax-funded public place and caring for a shared space.
- **No-legal-advice note on every rung.** Present as a `note`-tier safety entry and a parent note on all five rungs, each saying where a family goes for help (licensed lawyer, legal aid office, state bar lawyer referral service; rung 4 adds a government consumer protection office).
- **Police stop, rung 5.** Calm, polite, hands visible, no running or arguing, "Am I free to go?", tell a trusted adult; role-play only, never a real stop sought out. Respectful of officers (a police officer is named among public workers who can help) and of the learner. Nothing is stated as universal; the rung says rules differ by country and state. Added "never resist, even if the stop seems unfair (a concern is raised later, with a parent)" (finding 2). It does not teach staying silent or declining a search; that is a reasonable choice for general education but a policy call, so it is held for Jordan as a ruling (not a Safety Gate: there is no physical hazard to gate).
- **Sensitive areas.** Immigration status, juvenile or family court and a real charge appear only in the rung 5 parent note, pointed to a licensed lawyer, legal aid or the state bar's referral service. The rung 5 eviction example sends the friend's parent to the LSC legal aid finder without stating any law. Sound.
- **School rights, rung 3.** Speech kept with limits, rules on dress, phones and searches, handbook as the authority, details differ by place. Accurate in general for US public schools; private schools are not bound by constitutional limits in the same way, which the draft did not say (finding 1).
- **Consumer and online, rung 4.** Store policy versus law, the Cooling-Off Rule, scam signs (FTC), privacy settings and terms with a parent. Accurate; a broken product is mainly a warranty question, which the draft left out (finding 1).
- **Political neutrality.** No can-do takes a side; rung 2 heart values rights for people the learner disagrees with. The only police-stop link was an advocacy group's page presented without that label (finding 3).

## Findings, ranked
1. **School and consumer rights incomplete in ways that could mislead (fixed).** 3-head-1, its Mentor Check, the summary and parent note now say public and private schools differ; 4-head-1 and its Mentor Check add that a warranty may cover a product that breaks soon, and the example says so.
2. **Police-stop conduct missed "do not resist" (fixed).** 5-head-1 now says never run, argue or resist, even if the stop seems unfair, with a concern raised later with a parent; "Not yet" adds resisting.
3. **Neutrality of the police-stop source (fixed; follow-up).** The ACLU way-to-learn is labelled as an advocacy organization, one example, read with a parent beside the state bar's guide. A neutral state bar or court youth guide link is a follow-up.
4. **Online pattern missing "no personal details posted" (fixed).** Added to the 4-hands-2 safety entry and parent note (WAVE-2 note 6).
5. **Civics 0 hands met only by combination (fixed).** 3-heart-1 now names taking part in a group vote such as a show of hands.
6. **Police-stop scope (open, for Jordan).** Ruling held in hand-off file held15: approve as written, add silence and search in general terms, or drop the stop.

## Fixes made
- `ladders/know-your-rights/rungs/rights-at-school.md`: 3-head-1, 3-heart-1 and their Mentor Checks; summary; safety entry and parent note.
- `ladders/know-your-rights/rungs/rights-as-a-shopper-and-online.md`: 4-head-1 and Mentor Check; example; 4-hands-2 safety entry and parent note.
- `ladders/know-your-rights/rungs/police-stops-trusted-sources-and-real-help.md`: 5-head-1; ACLU way-to-learn title; "Not yet".
- `ladders/know-your-rights/CHANGELOG.md`, `docs/dossiers/know-your-rights.md`: review changes recorded.

## Ready to merge
Yes, as a Draft. The police-stop ruling waits on Jordan and does not block merging a draft.
