# Review: Theater Acting 1.0.0 (field ladder, new draft)

Reviewed 4 Dec 2026 by the Independent Review thread (did not write the draft). Pull request #56, branch `ladder/theater-acting`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (0 failures), `node tools/check.mjs` (all ladders pass), `node site/build.mjs` (25 ladders) all pass, before and after fixes. `tools/linkcheck.mjs` on this ladder alone: 25 links, all resolve.
2. **Format.** Eleven rungs (0 to 100 by tens), 57 can-dos, 4 to 6 per rung (within the 3 to 6 limit), head, hands and heart on every rung. IDs follow `theater-acting-<rung>-<facet>-<n>` (plain id; no skill ladder holds the name). New ladder, so no base-branch IDs to protect; 1.0.0 is right. Every can-do starts with "Can" and has a mentor check. No ages, percentages, points, "children" or borrowed brand words; no kid data. Founding maintainer credit matches the other ladders. No conflict markers.
3. **Scope.** Technical theater (lighting, sound, sets, costumes, stage management) is excluded and named as its own ladder (catalog row `technical-theater`); stage hazards appear only to keep actors safe. Musical theater singing, dance, public speaking and filmmaking are kept out. Sound.
4. **Icon.** `icons/theater-acting.svg` checked against `brand/ICONS.md` and rendered at 64 and 24 px beside Filmmaking and Public Speaking: 48 canvas, ink stroke 2.25, round caps and joins, no fills or text, one green idea (the front comedy mask), back tragedy mask at opacity .45, `<title>` Theater Acting, listed in `brand/ICON-MAP.csv`. Reads at 24 px, not confusable with neighbours or the Arts family palette. Pass.
5. **Sources spot-checked.**
   - Scouting America, Theater merit badge (fetch tool; 403 to curl, as on other ladders): three play reviews seen live or read, recordings not counting; an original one-act; safety; Requirement 3 options including a major role or parts in three one-acts, directing a short play, and design and technical options; a pantomime. Matches the crosswalk note.
   - EdTA, International Thespian Society: Junior Thespians (middle school) and Thespians (high school) inducted on a points system covering performance and production. Matches the "acting-focused member" notes.
   - EdTA, Thespys how to enter: open to inducted (or on-track) Thespians and Junior Thespians; chapter qualifiers feed regional events and a final round at the International Thespian Festival; a Superior rating advances an entry. Matches.
   - Actors' Equity, how to join: Equity contract, Open Access with proof of professional work, or a sister union (Four A's). Matches the rung 100 note.
   - SAFD: see finding 1.
6. **Originality.** Can-dos, summaries and pages are First Rungs' own wording; no merit badge, Core Arts Standards, ITS, university or SAFD text is reused beyond short names of disciplines and ranks.
7. **Automation check.** Sound: AI likeness and voice consent at 80; live presence, directing and coaching carry the top.

## Points checked hardest
- **Directing at 60, coaching at 70.** Directing a short play or scene with peers at 60 (a high school senior directing a ten-minute festival piece) is reasonable; the merit badge offers a directing option at 40, but as one choice among many, so the ladder's 60 asks more (cast, block, run rehearsals, present) and is a fair place for every actor to have done it. Coaching a younger actor with playable notes at 70 (college second year) fits; full directing and teaching a class come at 90 and 100. Sound.
- **Theater merit badge and Thespian induction at 40.** Both verified; both carry honest notes (acting route only; induction also earnable by tech work). Sound.
- **Thespys Superior at 50, finals Superior at 60.** Verified. The rung 60 credential only said "Superior rating", the same as 50; fixed (finding 2).
- **NAST BFA and SAFD Actor Combatant at 80.** USU's BFA outcomes (styles, voice and speech with dialects and verse, movement with basic stage combat, literature, professional practice and showcase) support 80 for a strong graduate. Actor Combatant at 80 for the combat can-do only, with a note that it says nothing about the rest of the craft, is right.
- **Actors' Equity at 100.** Framed as evidence of professional work and standing, not the rung by itself. Sound.
- **Stage combat Safety Gate.** The FOR-JORDAN entry states the rule from rung 40 (fight director stages any combat), the contact, directing and training steps at 50 to 80 (only certified teachers teach), and intimacy and youth protection at 90 to 100, with three options and a recommendation; it matches the rung pages. Well framed. Reviewer agrees with (a) and added one line for (c): many school shows have no fight director on hand, so under (a) they leave out slaps, falls and fights.

## Findings, ranked
1. **SAFD links and wording (fixed).** The two inner SAFD pages the drafter read (`/ask/faqs/ac-status`, `/train/training-with-the-safd`) answer 404 to scripts; the site has been redesigned and the ladder linked only the home page. Working pages found: `https://safd.org/faq/` and `https://safd.org/training/`. The current FAQ confirms Actor Combatant is an active member who has passed Skills Proficiency Tests in three disciplines, which must be unarmed, single sword or rapier and dagger, and one more (the draft said only "one unarmed"); each test follows at least 30 hours with an SAFD Certified Teacher, whose students alone may test, and is judged by an SAFD adjudicator. The rank is now "Certified Teacher" (the draft said "Certified Stage Combat Instructor") and the FAQ does not limit adjudication to Fight Masters. Fixed in ladder.yaml (crosswalk, source), rungs 70, 80 and 100, the dossier and the FOR-JORDAN entry.
2. **Finals Thespys Superior not distinct at 60 (fixed).** Rung 60 credential renamed to the final-round Superior at the International Thespian Festival, and a matching crosswalk entry at 60 added.
3. **Rung 50 safety entry on the wrong can-do (fixed).** The scene-contact entry was attached to `theater-acting-50-hands-3` (voice); moved to `theater-acting-50-hands-2` (scene partner work).
4. **Rung 40 play-review wording (fixed).** "saw or read live (not on screen)" read oddly; now "saw live or read (not recordings)", matching the badge.
5. **YAML colon (fixed in passing).** The new Actor Combatant credential name is quoted so the YAML parses.

## Fixes made
- `ladders/theater-acting/ladder.yaml`: Actor Combatant name, URL and note; SAFD source entry; Thespys finals entry at 60.
- `ladders/theater-acting/rungs/040.md`, `050.md`, `060.md`, `070.md`, `080.md`, `100.md`: as above.
- `ladders/theater-acting/CHANGELOG.md`, `docs/dossiers/theater-acting.md`: SAFD facts and links; review note.
- `ops/FOR-JORDAN.md`: "Certified Teacher" wording and reviewer note in the Theater Acting entry (all other entries untouched).
- `ops/LOG.md`, `ops/QUEUE.md`: "awaiting review" replaced with this verdict.

## Ready to merge
Yes, as a Draft. The stage combat Safety Gate waits on Jordan in `ops/FOR-JORDAN.md`; as with Carpentry and Swimming, gates are ratified with the ladder and do not block merging a draft.
