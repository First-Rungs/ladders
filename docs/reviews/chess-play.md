# Review: Chess Play 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Uncommitted draft in the working tree.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 failures), `npm run check` (279 ladders, all pass), `node site/build.mjs` (279 ladders, 2191 rung pages) all pass after the fixes. `npm run calibration` shows only the Chess field ladder's existing rating-class notes, nothing new.
2. **Format.** 5 named rungs, 25 can-dos (5 per rung), head, hands and heart on every rung, IDs by rung order (`chess-play-5-heart-1`), every can-do starts with "Can" and has a mentor check. No ages, points, percentages, "kid(s)" in our own text, Patrol Family idiom or hype. `icon: chess` reuses the field ladder's icon, as allowed for a skill ladder under its field.
3. **Rung logic.** Board and Pieces, Every Rule, Notation and Basic Checkmates, First Tactics, Tournament Play. Each is a real step; the special rules are rightly split from first games, and notation comes before tactics because rung 4 needs a scoresheet as evidence.
4. **Sources (6 fetches).** Scouting America Chess merit badge page: confirmed it covers moves including castling and en passant, notation, opening principles, draws, tactics and mate problems, and that its play requirement can be met with three casual games, a scholastic tournament or organizing one; no rated event is required. US Chess upcoming tournaments: confirmed, lists rated events with state and online filters. US Chess club search: confirmed, searchable by state, distance, under-18 play and school affiliates. US Chess rule book free chapters: confirmed Chapters 1, 2, 9, 10 (online rules) and 11 are free; the page itself does not describe touch-move or clock rules (they sit in Chapter 1, unverified here). ChessKid lessons: confirmed beginner lessons; pricing not shown. Saint Louis Chess Club YouTube: confirmed, lectures by resident grandmasters. Unverified: FIDE Laws (opened by the drafter), ChessKid home page (live on Chess rung 10), Chess in the Schools (opened by the drafter).
5. **Originality.** Can-dos and bodies are First Rungs' own words. No merit badge requirement is copied or closely reworded, and no rung uses the badge's title.
6. **Automation check.** Sound: the engine is a post-game checker only, and the learner must explain the mistake without the screen; using an engine during a game is a Not-yet sign.

## Points checked hardest
- **counts_toward Chess 20, not 10: kept at 20.** Chess rung 10 (First games) is met by this ladder's rung 1 alone, so 10 would understate it. Chess rung 20's summary is "plays rated games by tournament rules and starts to win material on purpose", and its evidence is a Class H or G rating *or* a finished Chess merit badge. The top rung asks for a whole rated or club tournament with a clock and scoresheet, by tournament rules, plus material won on purpose with a tactic shown on the learner's own scoresheet. That meets the rung 20 description in full and asks for more than the merit badge does (the badge accepts three casual games and needs no clock). Since the Chess ladder already admits a non-rating credential at 20, counting a stronger course of play toward 20 is consistent. The honest limit (no rating is promised) was only in the dossier; it is now stated in the ladder's scope: ratings rule, and a learner still rated in Class J or I sits on Chess rung 10 by that rating.
- **Online safety: wording tightened and brought into the approved pattern.** The draft put online play in a heart can-do ("an account a parent set up, without chatting with strangers") with `safety: []`, claiming the same spirit as Geocaching and Blogging; those ladders, Esports and Competitive Programming all carry a `safety:` entry for accounts where strangers can talk to the learner. Chess sites have open chat with adults. Fixed: the can-do now says settings chosen with a parent, no personal details and no private chats with players the learner does not know, and rung 5 has a `safety:` entry and a Safety section in the Esports / Competitive Programming wording (sign-up rules, parent-set privacy, chat, message and spending settings, no off-site chats, no in-person meetings). Online play is named as optional.

## Findings, ranked
1. **Online play lacked a safety entry (fixed).** See above.
2. **Rating caveat missing from the ladder itself (fixed).** Added to `scope`.
3. **Merit badge source note overstated the match (fixed).** It said this ladder's top is "the same level"; it is at or above the badge, which is now stated with the reason.
4. **Dossier listed several sources as not opened (fixed).** Updated with what this review confirmed.
5. **ChessKid is a commercial site with paid tiers (minor, not changed).** Same links are live on the Chess field ladder; Lichess refuses the link checker, so no free alternative is linked yet. A maintainer may add one.
6. **Rung 5 heart-1 bundles manners and online habits (minor, not changed).** Both are observable; an expert may split them in a minor version.

## Fixes made
- `ladders/chess-play/rungs/tournament-play.md`: heart-1 online wording; `safety:` entry on `chess-play-5-heart-1`; Safety section added.
- `ladders/chess-play/ladder.yaml`: scope states that ratings rule over this ladder's placement; merit badge source note corrected.
- `docs/dossiers/chess-play.md`: Safety paragraph corrected; sources opened in review recorded.

## Safety Gate
None. Online accounts follow the approved Esports and Competitive Programming online-activity pattern; over-the-board chess has no physical hazard.

## Ready to merge
Yes, as a Draft.
