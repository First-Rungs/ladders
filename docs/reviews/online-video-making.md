# Review: Online Video Making 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #309, branch `parallel-10/online-video-making`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 failures), `npm run check` (231 ladders, all checks passed) and `node site/build.mjs` (231 ladders, 1850 rung pages) pass before and after the fixes. `api/_ladders.js` is unchanged.
2. **Format.** Four named rungs (Steady, Clear Clips → Plan, Shoot and Edit → Made for Viewers → A Video Series); 17 can-dos after fixes (4, 4, 4, 5), head, hands and heart on every rung. IDs use the rung order (`online-video-making-4-heart-2`). Every can-do starts with "Can", is observable and has a mentor check. No ages, percentages, points, "kid(s)", Patrol Family idiom or hype words; the standard says "the learner". Required headings present. `icon: digital-content-creation` reuses the parent field's icon.
3. **Rung logic.** Clips → a planned short video → a video for real viewers → a team series. Each is a real step. Rung 1 sits near Filmmaking 20 and rung 2 near Filmmaking 30; rung 3 adds audience craft and publishing, rung 4 a series, team and schedule. The top fits an Explore-zone taster on the 0 to 100 scale.
4. **Sources.** Every `ways_to_learn` URL is already live in other ladders (Filmmaking, Video Editing, Digital Content Creation, Broadcasting and Podcasting, Stop-Motion Animation) and was checked at their reviews; not reopened here, so unverified in this review. Two pages opened: the YouTube Help supervised teen account page (real; its title is "Supervised teen account", not "Supervised experiences for teens"; fixed) and the Scouting America Moviemaking merit badge page (real; requirements cover a treatment, storyboard, tripod use, panning, angles and lighting, but not editing; the source note said "planning, shooting and editing"; fixed). The merit badge is cited as Scouting America's program; no rung uses its title as First Rungs' own.
5. **Originality.** No outside text is copied or closely reworded. Several can-dos restate live First Rungs can-dos (Filmmaking 20 shot names and trimming; Filmmaking 30 problem set-up, music permissions); that is reuse of the standard's own wording, not of a source, and keeps the counts_toward match visible.
6. **Automation check.** Automatic captions, cuts and colour are now routine. Rung 2 now asks the learner to check automatic captions word by word and correct them; rung 4 already asks the learner to say how AI was used and check every result. Reading viewing data and judging criticism stay human.

## Points checked hardest
- **counts_toward Filmmaking 30: did not fully meet (fixed).** Filmmaking 30 asks for a problem set up and resolved, the rule of thirds and what eye-level, high and low angles make a viewer feel, a one-page plan shot as planned, tripod work including a smooth pan, an edit with even sound, and credit for everyone who helped and every piece of music. The draft had no pan (the dossier admitted this and pointed to a "pending counts-toward ruling" that does not exist in ops/FOR-JORDAN.md), angles only "on purpose" without their effect, and credits for music and clips but not helpers. Rung 2 now asks for a tripod or stand with one smooth pan, angles chosen for how they make a viewer feel, and credit for every piece and everyone who helped.
- **counts_toward Digital Content Creation 30: did not fully meet (fixed).** DCC 30 asks for a target audience read through simple analytics (met by rung 3 hands-2 and rung 4 head-1), a regular schedule for a term (the draft had only "a shared schedule"), collaboration with roles (met by rung 4 hands-2), and saying no to an unsafe, unkind or misleading challenge, trend or request (not covered; rung 3's honest-thumbnail point is narrower). Rung 4 hands-2 now asks the team to release episodes on a regular schedule over a term, and a new `online-video-making-4-heart-2` asks the learner to turn down an unsafe, unkind or misleading idea, trend or stunt.
- **Safety text against DCC 20 and 30: incomplete (fixed).** The draft's text on the made-for-viewers and a-video-series rungs left out spending controls and the ban on private messages and off-platform chats (both in DCC 20), allowed only parent-managed accounts while the rung examples used school and club channels (DCC 30 allows school, club, parent-managed or supervised accounts with an adult setting controls), and rung 4 lacked DCC 30's collaborators rule. Both rungs now carry the DCC 20 and 30 rules in full, named as the Safety Gate held for a ruling, and rung 4 adds the collaborators entry. The rung 3 example no longer calls a school channel "parent-managed".
- **Tripod and lights safety at rung 2 (added).** The new pan follows Filmmaking 30, so its approved safety note (hot lights set up by an adult, tripod legs out of walkways, adult spotter near roads) now sits on `online-video-making-2-hands-1`.
- **Livestreaming left out:** correct, as WAVE-2.md directs.

## Findings, ranked
1. **Top rung did not fully meet Filmmaking 30** (pan, angle effects, credit for helpers). Fixed.
2. **Top rung did not fully meet Digital Content Creation 30** (term schedule, refusing unsafe or misleading trends). Fixed.
3. **Publishing Safety text weaker than DCC 20 and 30** (spending controls, private messages, school and club accounts, collaborators). Fixed.
4. **No safety note for tripod and pan work** once the pan was added. Fixed, Filmmaking 30 pattern.
5. **Dossier cited a non-existent pending counts-toward ruling.** Removed; the dossier now states the match.
6. **Source titles and notes** (YouTube Help page title; Moviemaking badge does not cover editing). Fixed.
7. **Automatic captions not checked at rung 2** (automation). Fixed.
8. **Scope overlap with the live Video Editing skill ladder** (editing, captions, colour). Scope now gives editing craft in depth to Video Editing and account safety to Social Media Safety.
9. **Spelling (minor, not changed).** "colour", "licence"; no house rule yet.

## Fixes made
- `ladders/online-video-making/rungs/plan-shoot-edit.md`: hands-1 adds tripod or stand, a smooth pan and angles chosen for their effect; hands-2 adds checking and correcting automatic captions; heart-1 credits everyone who helped; tripod and lights safety entry and Safety section; example, summary and Not yet updated.
- `ladders/online-video-making/rungs/made-for-viewers.md`: Safety entry and section aligned with DCC 20 and 30; example no longer calls a school channel parent-managed; YouTube Help title corrected.
- `ladders/online-video-making/rungs/a-video-series.md`: hands-2 asks for a release schedule over a term; new heart-2 on turning down unsafe, unkind or misleading ideas; Safety aligned with DCC 20 and 30, plus the collaborators entry; summary, evidence and Not yet updated.
- `ladders/online-video-making/ladder.yaml`: scope names Video Editing and Social Media Safety as neighbours; source title and Moviemaking note corrected.
- `ladders/online-video-making/CHANGELOG.md`, `docs/dossiers/online-video-making.md`: updated to match.

## Follow-ups
- Held for Jordan: no new gate. The Digital Content Creation publishing-while-a-minor gate in `ops/parallel-200/wave2-batch-10.md` already says it covers Online Video Making; the rung 2 tripod note copies the live Filmmaking 30 note.
- Consolidation pass: `feeds` back-links to `online-video-making` on Digital Content Creation and Filmmaking; ICON-MAP row `online-video-making,digital-content-creation`.
- When Social Media Safety is drafted, check that its scope agrees with this ladder's.

## Ready to merge
Yes, as a Draft, with the fixes above. The publishing Safety Gate waits on the Digital Content Creation ruling and does not block merging a Draft.
