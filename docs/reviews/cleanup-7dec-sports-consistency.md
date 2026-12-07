# Independent Review: Cleanup B, sports consistency (PR #890)

Reviewed Mon 7 Dec 2026 by a reviewer that did not write the change. Branch `cleanup-7dec/sports-consistency`.

## Verdict: PASS

## Checked
1. **Soccer 1.0.1, rung 35 refereeing gate.** This reuses approved text and adds no new gate wording. Every clause comes from text already approved on main: the three core sentences of the ratified Volleyball rung 30 helper and official gate (`volleyball-30-hands-2`): screened adult coach, never counted as an adult and never alone with a younger child, and shouting, threats or abuse reported at once. The preamble follows the Sports Officiating rung 2 pattern. The refereeing route, assignor, mentor and adult responsible for the field, "may leave the field if unsafe" and the safeguarding-training sentence come from Soccer 35's own merged note. The only change is that the note becomes a gate (`tier: gate`), which brings Soccer into line with Basketball 30 and Sports Officiating rung 2. It allows nothing new. This is not a new gate.
2. **Sports Officiating 1.1.0 (minor).** Every can-do ID on main is unchanged. The only additions are the five `sports-officiating-5-*` IDs on the new top rung, so a minor version is right. Rung 5 (trains and assesses other officials) follows ruling 8b and has head, hands and heart can-dos that each start with "Can". Its safeguarding entry is a note that points to the Volleyball 30 gate, not a new gate. `competitive-games-and-a-crew` now links to it through `next`.
3. **Sources.** `ussoccer.com/referees` returns "Page Not Found" (checked 7 Dec). `ussoccer.com/refereeing/become-a-referee` ("Become a Referee") and `ussoccer.com/refereeing/referee-coach` ("Referee Coach Pathway") both resolve. The PR cites them and does not copy their text.
4. **Volleyball 1.0.1.** The `catalog/field-traits.csv` row now matches Tennis's row byte for byte (six sport careers), and `basis.careers` matches. Self-control is placed at rungs 20, 25 and 100, and each of those rungs has a can-do that fits it. No can-do changed.
5. **Feeds back-links.** Soccer, Basketball and Volleyball now feed Sports Officiating, and Running and Athletics feeds Cross Country Running. All four are patch versions with changelog entries.
6. **Voice.** "The learner" throughout. No "kid"/"kids", ages, percentages or Patrol Family wording.
