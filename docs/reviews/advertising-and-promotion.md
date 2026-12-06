# Review: Advertising and Promotion 1.0.0 (skill ladder, new draft)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #490, branch `parallel-04/advertising-and-promotion`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** origin/main (with Marketing, PR #475) merged into the branch first. `npm ci`, `npm test` (0 fail), `npm run check` (all pass), `node site/build.mjs` (396 ladders), before and after fixes.
2. **Format.** Four rungs, 4 or 5 can-dos each, head, hands and heart on every rung, every can-do starts with "Can" and has a mentor check. No ages, percentages, dates, "kids" (the one use is the title of a Common Sense Media article, a proper name), Patrol Family words, merit badge titles or hype. The ladder says "the learner" throughout.
3. **Sources opened (8 WebFetch calls, 1 WebSearch).** FTC Admongo for teachers (served; three questions about an ad; lessons for grades 5 and 6); a search confirming the Admongo pages are still served and indexed on consumer.ftc.gov; News Literacy Project Checkology (free for educators, grades 5 to 12; its InfoZones lesson includes advertising); Common Sense Media article on resisting advertising; BBB National Programs CARU (under thirteen; not deceptive, unfair or inappropriate; first FTC-approved COPPA safe harbor); FTC Disclosures 101 (financial relationships include free products; disclose with the endorsement, in plain words); FTC Truth In Advertising (truthful, not misleading, backed by evidence where appropriate); Creative Commons licenses (every license requires credit). Disclosures 101, Truth In Advertising and Creative Commons came back as stored copies dated within the last few weeks, and their content matches how the ladder uses them.
4. **Unverified (not opened in this review):** https://ftc.gov/business-guidance/advertising-marketing/advertising-marketing-basics, https://www.deca.org/compete (both opened in the Marketing review); https://www.ftc.gov/business-guidance/privacy-security/childrens-privacy, https://www.commonsense.org/education/digital-citizenship, https://openstax.org/details/books/principles-marketing, https://jausa.ja.org/programs/ja-biztown (reused from live ladders).
5. **Originality.** Wording is First Rungs' own. Admongo's three questions are restated, not quoted; no Common Sense Media, CARU or FTC phrases reused.
6. **Icon.** Own icon (a megaphone, two green sound arcs) follows brand/ICONS.md: 48 grid, about 4 units of padding, ink stroke 2.25, one green idea, no text, reads at 24 px (contact sheet rendered). Cheerleading also draws a megaphone, but its green burst and different angle keep the two apart; the dossier now says so.

## Points checked hardest
- **counts_toward Marketing 20, can-do by can-do against the merged rung.** head-1 (four Ps with a product they know well): rung 4 head-1, using the learner's own event. hands-1 (one-page four-Ps plan, a choice and a reason for each): rung 4 hands-1, word for word in substance. hands-2 (look back with simple counts, one change): rung 4 hands-2. heart-1 (*set* a price fair to buyers and seller, explain the weighing): rung 4 said "set or check", which a learner could meet without setting a price; changed to "set a price, agreed with the adult in charge". Marketing 20 has no gate; its safety note (selling under Sales 10, an adult in charge of the cash) is carried into rung 4. Marketing 20 was not renumbered or changed in review, so the placement holds. `next: marketing 25` is still right.
- **Marketing 25 survey gate.** Not triggered: rung 4 measures only counts of things (people who came, items sold, flyers handed out, code words said), with no names, contact details, photos, answers about people, surveys or sign-up sheets and nothing about other children. Rung 3's "try slogans on two or three family members or classmates" is an informal choice among friends with nothing recorded, not a survey.
- **Safety reuse.** Online posting: Digital Content Creation 20 (an existing gate). Posters: permission of whoever runs the space, asked by a parent or teacher (Marketing 15). Recording: people only with their agreement, other children with a parent's too. Selling: Sales 10 and Entrepreneurship 10, adult holds the money; food under Food Safety and Handling. No paid ads, sponsorships or gifts arranged by the learner. AI tools within their sign-up rules, with adult agreement. Nothing genuinely new, so nothing held for Jordan; the drafter's empty Held section is right.
- **Sources match claims.** Admongo: live and matches rung 1. CARU: under thirteen, COPPA safe harbor, matches. Rung 2 head-2 blurred the FTC truthfulness rule (all ads) into the "extra rules" for children's ads; now separated. Checkology: the source note said the page does not name advertising; it does (InfoZones); corrected.
- **No duplication.** Graphic Design and Logo and Poster Design own layout and type (rung 3 asks only for the five facts on a readable poster and sends craft there); Digital Content Creation and Online Video Making own filming and publishing (rung 3 allows a read-aloud or recorded script and points there); Selling and Sales own talking with a buyer (no can-do asks for a pitch to a buyer or a close); Marketing owns segments, positioning and surveys. Overlap with Marketing 15 and 20 is intended: this ladder is the skill route to them.
- **Calibration.** Rung 1 (telling ads from content, techniques, three questions) is a real first step from home; rung 2 adds claims, targeting and disclosure; rung 3 makes honest ads; rung 4 runs a promotion. Each a real step, all within Marketing 0 to 20, as WAVE-2 note 3 asks.

## Findings, ranked
1. **Rung 4 heart-1 did not fully meet Marketing 20 heart-1 (fixed).** "Set or check a price" became "set a price, agreed with the adult in charge".
2. **Rung 2 head-2 legal wording (fixed).** FTC truthfulness is for every ad; CARU (under thirteen) and COPPA are the extra layer for children.
3. **Checkology source note wrong (fixed).** The page lists advertising in its InfoZones lesson.
4. **Moot follow-ups (fixed in side file).** Marketing is on main and already lists this ladder in `feeds`; the "not yet on main" and "add to Marketing's related ladders" follow-ups are dropped. Dossier updated to match.
5. **Minor.** Dossier asked the reviewer to confirm Admongo and open Checkology; both done and recorded. Icon note now mentions Cheerleading's megaphone.

## Fixes made
- `ladders/advertising-and-promotion/rungs/runs-a-promotion.md`: heart-1.
- `ladders/advertising-and-promotion/rungs/reads-claims-and-targeting.md`: head-2.
- `ladders/advertising-and-promotion/ladder.yaml`: Checkology used_for.
- `ladders/advertising-and-promotion/CHANGELOG.md`, `docs/dossiers/advertising-and-promotion.md`: the above, Marketing now merged, sources confirmed.
- Side file `/home/user/work/advertising-and-promotion.batch.md`: "None held" note with reasoning; two moot follow-ups dropped.

## Ready to merge
Yes, as a Draft. Nothing held for Jordan. Follow-ups (ICON-MAP row, optional back-links from Logo and Poster Design, Online Video Making and Selling, institutions rows) are correct.
