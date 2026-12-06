# Review: Marketing 1.0.0 (field ladder, new draft)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #475, branch `parallel-04/marketing`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (168 pass), `npm run check` (all pass), `node site/build.mjs` (377 ladders), before and after fixes. The build notes Marketing has no `catalog/field-interests.csv` row; that is a shared file and sits in the side file's Follow-ups.
2. **Format.** Fourteen rungs (0, 5, 10, 15, 20, 25, 30, then every ten to 100), 3 to 5 can-dos each, head, hands and heart on every rung, mentor checks repeated under "How a mentor checks it". Every can-do starts with "Can" and is observable. No ages, percentages, "kids", Patrol Family words, merit badge titles or hype. One founding year in the dossier removed.
3. **Sources opened (WebFetch, 10 calls).** DECA compete; AMA PCM; AMA PCM Marketing Management; FTC Advertising and Marketing Basics; FTC Disclosures 101 for Social Media Influencers; BBB National Programs CARU; Society for Science human participants rules; and the three the drafter had not opened: Collegiate DECA competitive events, Open Library subjects advertising and marketing (all load).
4. **Unverified (not opened in this review):** https://catalog.depaul.edu/programs/marketing-ms, https://openstax.org/details/books/principles-marketing, https://www.insightsassociation.org/About-Us/Code-of-Standards (opened by the drafter); https://www.ftc.gov/news-events/topics/truth-advertising, https://www.ftc.gov/business-guidance/privacy-security/childrens-privacy, https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business, https://www.commonsense.org/education/digital-citizenship, https://www.khanacademy.org/college-careers-more/entrepreneurship2, https://jausa.ja.org/programs/ja-biztown, https://jausa.ja.org/programs/ja-company-program, https://ocw.mit.edu/ (all reused from live ladders).
5. **Originality.** Wording is First Rungs' own; no DECA, AMA, FTC, CARU, Insights Association, Society for Science or DePaul text copied or closely reworded.
6. **Icon.** Own icon (two target rings, a green customer at the center) follows brand/ICONS.md: 48 grid, about 4 units padding, ink stroke 2.25, one green idea, inner ring at .55, no text, reads at 24 px, distinct from Sales, Entrepreneurship and Economics.

## Points checked hardest
- **Rung 25 Safety Gate: genuinely new?** No. Psychology is live on main with its rung 25 human-participants gate (Society for Science rules, teacher approval, consent and assent, privacy) held for a ruling in wave2-batch-03. Live ladders already carry the stricter parts: Data Science 20 and Statistics Basics (a responsible adult approves, anonymous, nothing sensitive) and UX Design 50 (adult participants only; research with children later). Marketing 25's "adults only at first" is Psychology's option (c). It is the same hazard and the same pattern, so it should not be a separate ruling; moved out of Held in the side file, to follow whatever Jordan rules for Psychology 25. The gate text itself is sound and kept.
- **DECA at 40 and 50.** DECA's page confirms Principles of Marketing is a Principles of Business Administration event for individual first-year members (40), and lists seven marketing series events, three marketing team decision making events and three Integrated Marketing Campaign events (event, product, service) (50). Consistent with Sales (DECA Professional Selling at 40) and Entrepreneurship (DECA entrepreneurship events at 50); Accounting puts FBLA Accounting at 40 and Advanced at 50 in the same way.
- **AMA PCM at 80 and 90.** Marketing Management: no eligibility requirement, suggested background as the note says, 150-question exam on strategy, research and analytics, pricing, customer behavior and positioning: 90 is fair, below a master's. Digital and content tracks are 15 to 30 hour self-paced courses; the page names no exam for them, so the note's "with an exam" was wrong (fixed). 80 is fair as a partial signal.
- **Degrees.** Bachelor's at 70 and master's at 100 match Economics, Civics and Government and Accounting's MAcc at 100. 100 is a true master level (original study under expert review, setting direction, developing others).
- **Legal sources.** FTC basics (truthful, not deceptive or unfair, evidence-based), Disclosures 101 (disclose material connections, clearly, with the endorsement) and CARU (BBB National Programs; advertising and privacy guidelines for children under 13; first FTC-approved COPPA safe harbor; refers to the FTC) all match how the ladder uses them, neutrally. Rung 40 had blurred COPPA into advertising limits (fixed).
- **Reuse, not duplication.** Posting at 40 and 50 reuses Digital Content Creation 20 (the approved Esports and Game Development pattern, adviser-run organization accounts); signs and selling at 15 and 20 reuse Sales 10 and Entrepreneurship 10. No can-do repeats Sales (person-to-person selling), Entrepreneurship (running a venture), Graphic Design (rung 40 asks for brand decisions, not drawing) or Digital Content Creation. The scope sets Advertising and Promotion toward rungs 15 to 25.
- **Calibration 0 to 30.** Finer rungs 5, 15, 25 are real steps (ad aimed at someone; honest sign and pitch; first approved survey). 50 ends Explore; 60 to 80 Commit; 90 and 100 Master. Automation check sound (50, 80).

## Findings, ranked
1. **Rung 25 gate held as new (fixed in side file).** It applies the live Psychology 25 gate and live Data Science, Statistics Basics and UX Design rules; no separate ruling needed.
2. **`related_ladders` cycle (fixed).** Sales and Entrepreneurship already list Marketing in `feeds`; Marketing listed them in `feeds` too. Moved to `builds_on`.
3. **PCM digital and content note claimed an exam (fixed).** Now "self-paced online learning tracks", naming the longer Digital Marketing Expert track.
4. **Rung 40 COPPA wording (fixed).** COPPA governs collecting children's personal information online; CARU sets advertising guidelines. The can-do now names each for what it does.
5. **Rung 25 gate details (fixed).** Added that a science fair survey goes to the fair's review board first (as Psychology 25 says); "money" made "household money" so a price question is not caught.
6. **Minor (fixed).** "a 'Only today'" to "an"; rung 80 lacked a Safety body line; founding year removed from dossier.

## Fixes made
- `ladders/marketing/ladder.yaml`: related ladders; PCM note; scope wording on Psychology 25.
- `ladders/marketing/rungs/025.md`, `040.md`, `080.md`: as above.
- `ladders/marketing/CHANGELOG.md`, `docs/dossiers/marketing.md`: the above and links checked at review.
- Side file `/home/user/work/marketing.batch.md`: Held entry replaced by a "None for Marketing (PR #475)" note with the reasoning; Follow-ups corrected for back-links.

## Ready to merge
Yes, as a Draft. Nothing held for Jordan from this ladder: rung 25 follows the Psychology 25 ruling when it comes. Follow-ups (ICON-MAP row, field-interests row, economics back-link, institutions rows) are correct.
