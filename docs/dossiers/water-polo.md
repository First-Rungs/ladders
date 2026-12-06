# Water Polo: source dossier (1.0.0)

**Kind and scope.** Authored skill ladder in the Athletics family (skills wave, batch 04, line 3), id `water-polo`. Five named rungs, 22 can-dos (4, 4, 5, 5, 4), Head, Hands and Heart on every rung. Scope: water polo from USA Water Polo's non-contact Splashball to club and school matches, in a pool with a lifeguard or qualified coach on deck. Entry prerequisite: Swimming, Deep-Water Swimmer. Shares the parent's icon: Aquatics uses `icon: swimming`, so this ladder does too.

**Relation to the neighbours (read before drafting).** Swimming carries the strokes, the deep-water test and treading; Aquatics carries rescue and lifeguarding. This ladder starts at the deep-water swimmer and adds what belongs to the game: kit and ear guards, the program's own swim test, one-hand ball handling, the eggbeater, head-up swimming, dribbling, passing, shooting, the goalkeeper, fouls and contact, and matches. Springboard Diving (same batch) shares the prerequisite and the water gate wording, not its can-dos.

**Progression.** Kit and ear guards, the program's swim test, one-hand pick-up and pass, the non-contact game and buddy checks (rung 1); why head-up and eggbeater, holding position with hands up, head-up swimming and dribbling, getting out when tired or cold (rung 2); positions and the goalkeeper's role, dry and wet passes, shooting to a corner, a turn in goal, sharing the ball (rung 3); fouls, exclusions and penalties and where the rules live, allowed contact and concussion signs, guarding within the rules, counterattack and recovery, conduct when excluded (rung 4); checking an unfamiliar pool, full matches in an assigned position, helping newer players beside the coach, conduct after the match (rung 5).

## counts_toward

**Aquatics rung 20**, cumulative, by the reading used for Triathlon and Snorkeling.
- Aquatics 0 and 10, and 20-hands-1 (deep-water swim test) and 20-hands-2 (treading and floating) are met by the entry prerequisite, Swimming Deep-Water Swimmer (`swimming-3-hands-1`, `swimming-3-hands-3`). In this ladder's own terms, 1-hands-1 (the program's own swim test) and 2-hands-1 (holding position with the eggbeater) repeat them in water polo's setting.
- 20-head-1 (size up a swimming spot, say no when not right): `swimming-3-head-2`, and 5-head-1 (checking an unfamiliar pool before warming up and raising concerns).
- 20-heart-1 (buddy system for the whole swim): 1-heart-1 (every head count and buddy check in and out of the pool).
- Aquatics 30 is not claimed (emergency order of help, recognising drowning, every major stroke and the Lifeguarding prerequisite swim, CPR, lookout duty). Rung 5's `next` points to Aquatics 30. Inside the 10 to 30 band.

## Originality
Every can-do and mentor check was written for this ladder. A difflib check against every other ladder in the repository found the guarding, foul-conduct and sharing can-dos close to Basketball 10 and 20 (0.66 to 0.69) and nine short mentor checks at 0.67 to 0.82; all were reworded, and after rewording no can-do or mentor check scores above 0.68. No USA Water Polo or NFHS text is used; rules are pointed to and described only in the learner's own words.

## Automation check
Video and stat apps help coaches. Deciding in the water whether to pass, shoot or swim back, staying within the rules on contact, and getting out when tired stay with the player.

## Safety
Gates (`tier: gate`):
- **Deep water (1-hands-1, 1-hands-2, 2-hands-1, 2-hands-2, 3-hands-1, 3-hands-3, 4-hands-2).** Swimming and Aquatics pattern: a lifeguard on duty or a coach on deck with a current lifeguard or water safety certificate the program accepts, watching throughout; deep-water play only after the program's swim test on top of the prerequisite; new players start shallow or by the wall as the coach decides; head counts and buddy checks; a tired or cold player gets out; passing a test is not permission to play unsupervised.
- **Contact (4-hands-1, 5-hands-1).** The coach-run contact sport pattern used for Basketball Shooting and Goalkeeping: contact only as the coach teaches it within the league's rules, no technique taught here; no holding under, pulling caps or suits, kicking, striking or reaching for the face; cap with ear guards fastened, jewelry and goggles off, nails trimmed (NFHS uniform rules for school play); a mouthguard where the program requires one or a dentist advises it (the NFHS rules allow, not require, mouthguards); CDC HEADS UP for any blow to the head, with return only after a licensed health professional clears it; ear pain or ringing reported.
- Parent-facing prose without an entry: lightning and heat at outdoor pools (2-heart-1, 5-head-1, National Weather Service), one shooter at a time (3-hands-2), helping newer players only beside the coach (5-hands-2).

## Ways to learn
Every rung has at least three kinds. The Splashball manual is free to read as a PDF (printed copies are sold by USA Water Polo); USA Water Polo membership and programs have fees (not stated). The NFHS rules book is sold in print or digitally. No video is listed. No sponsors.

## Sources opened
- USA Water Polo, Splashball Manual and Curriculum (PDF): https://s3.us-east-2.amazonaws.com/sidearm.nextgen.sites/usawaterpolo.org/documents/2025/10/28/Splashball_Manual.pdf
- USA Water Polo, Splashball program page: https://usawaterpolo.org/sports/2018/11/28/programs-splashball-html.aspx
- NFHS, Water polo uniform rules 2024-26 (PDF): https://assets.nfhs.org/umbraco/media/1020368/2024-26-nfhs-water-polo-uniform-rules.pdf
- NFHS, High school water polo rules changes address risk minimization: https://www.nfhs.org/articles/high-school-water-polo-rules-changes-address-risk-minimization-pace-of-play-more-scoring-options/ (soft-padded caps; 2020-22 cycle)
- Two web searches.

Opened with WebFetch (the proxy refuses curl to outside hosts), so status codes were not seen directly. Not opened: the NFHS water polo rules page (linked as where the rules book is sold, from search results). Reused from live ladders and not reopened: American Red Cross swim lessons, CDC HEADS UP to Youth Sports, National Weather Service lightning safety.

## Open questions
- A water polo coach should confirm that a turn in goal belongs at rung 3 for every learner, and that modified 10U and 12U games are the usual step between Splashball and full matches.
- The Splashball manual names no cap or ear guard rule for its early sessions; the ladder asks for the cap from rung 1 as a precaution. A coach may judge that too strict for shallow, non-contact sessions.

## Held for Jordan

**Water Polo (draft): deep-water play, who may stand in for a lifeguard, and contact.** Pattern reused: Swimming and Aquatics (Water and boats), with the coach-run contact sport pattern ruled for Goalkeeping. Many club practices run with a coach on deck and no separate lifeguard. The draft accepts either a lifeguard on duty or a coach on deck holding a current lifeguard or water safety certificate the program accepts, watching the water throughout, with the program's own swim test before deep-water play; contact only as the coach teaches it, cap with ear guards, mouthguard where required or advised, and CDC HEADS UP. Options: (a) approve as written; (b) require a lifeguard on duty, separate from the coach, at every session; (c) accept any coach the club has approved, with no water safety certificate. Recommendation: (a). It matches how the approved Swimming and Aquatics gates treat a "qualified adult" and how club pools run, without leaving deep-water play to a coach with no rescue training.

*Independent Review (6 Dec 2026):* covered by the ratified rulings (`ops/ratified/held-safety-gates-2026-12-06.csv`): the Swimming gate (a lifeguard or qualified adult present for all deep water) and the coach-run contact gates (Goalkeeping, Basketball, Soccer). Not a new gate; not sent to Jordan.
