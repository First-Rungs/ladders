# Review: Bugling 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #179, branch `parallel-06/bugling`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (117 pass, 0 fail), `npm run check` (111 ladders, all pass) and `node site/build.mjs` pass before and after the fixes. The `checks` run on the PR head succeeded, so no merge of main was needed. The branch changes only `ladders/bugling/`, `docs/dossiers/bugling.md`, `icons/bugling.svg` and this review. `api/_ladders.js` unchanged.
2. **Format.** Four named rungs (First Sounds, The Open Notes, Learning the Calls, Sounding for Others), 22 can-dos (6, 6, 5, 5), head, hands and heart on every rung. IDs use the rung order (`bugling-3-hands-2`). Every can-do starts with "Can", is yes/no observable and has a mentor check. No ages, percentages, points, "kid", hype or Patrol Family words. Version 1.0.0, status draft, credit "First Rungs". Own icon (natural bugle, bell in Rung Green).
3. **Sources.** Curl to outside hosts is refused by the sandbox proxy, so links were opened by fetch. Confirmed: scouting.org Bugling merit badge (history, how the bugle makes sound, composing a call, a set of calls and when each is used, care, a period of service as bugler; bugle, trumpet or cornet allowed); U.S. Army "From the Historian" (calls mark the day, Taps first heard at Harrison's Landing in July 1862, adapted by Butterfield); U.S. Army Taps anniversary article (replaced a lights-out call; at every military funeral by 1900); Arlington "24 Notes" (the Army Band's special bugler tucks the bugle, salutes and walks off after Taps); Bugles Across America (live volunteer buglers, audition on Taps, arrive early, contact the honors team, dress standard; no mention of youth members); Marine Band Taps page (history, solo and band recordings and sheet music; the page does not say the downloads are free); TonalEnergy (tuner, metronome, recorder; a paid app). musictheory.net, MuseScore and musiciansway.com were confirmed in the Choir Singing review and are reused unchanged. Unverified: musiclab.chromeexperiments.com/Harmonics/ (robots.txt unreachable to the fetcher, as on the live music ladders); the dossier's "drill regulations made Taps mandatory at funerals in 1891" detail from the Marine Band page was not confirmed in the fetch.
4. **Originality.** Can-dos, summaries and bodies are First Rungs' own wording. The badge's list of fifteen calls is not reproduced; the ladder names only Taps (unavoidable for the ceremonial rung) and speaks of "the agreed calls" and "morning, meal and evening calls". No requirement is copied or closely reworded: the badge's "compose a call for your unit" is not used (2-hands-3 is a made-up answer to someone else's call), and its fixed service period is not used (4-hands-1 says "over a period of days or weeks"). The badge is cited as Scouting America's, appears as a credential "about this rung" on rung 4 and as a program for members on rungs 1 and 4, and its title is never used as this ladder's.
5. **Safety.** No can-do needs a qualified adult beyond the learner's own teacher or leader; `safety:` is empty on every rung and no Safety Gate is needed. Safety notes cover mouthpiece hygiene, lip bruising from pressure, hearing in small rooms, a known adult present when sounding for strangers, and a frozen metal mouthpiece. Sound.
6. **Automation check.** Sound. Recordings, electronic ceremonial bugles and notation playback are treated as references; live sounding at the right moment for real people is the top rung.

## Points checked hardest
- **Originality against the Bugling merit badge: clean.** Checked line by line against the badge's six requirements (above). Topics overlap, as they must for any bugling course; wording, structure, steps and the list of calls are the ladder's own.
- **counts_toward Music Performance 20: correct, kept.** Rung 10 is met whole: 10-head-1 by 1-head-1, 10-head-2 by 2-head-2, 10-hands-1 by 1-hands-2, 10-hands-2 by 2-hands-2, 10-heart-1 by 1-heart-1 and 1-heart-2. Rung 20 is met whole: 20-head-1 (staff notes in the instrument's clef, dotted notes and rests) by 2-head-2; 20-hands-1 (a short piece from notation at a steady tempo with few slips) by 3-hands-2; 20-hands-2 (a made-up answer to a phrase) by 2-hands-3; 20-hands-3 (hold a part while others play a different one) by 3-hands-3; 20-heart-1 (practice alone with a plan, say what improved) by 2-heart-1. Rung 30 is not met (dynamics and expression markings, writing down one's own piece, music ownership). Rung 4's `next` to Music Performance 30 is right. Same target as Choir Singing.
- **2-hands-3 and 3-hands-3, added to meet rung 20: fair for a bugler, kept.** An answer call on the open notes is a natural exercise on an instrument with five usable notes, and making up calls is part of the tradition (the badge itself asks for an original call). Bugle duets, two-part fanfares and rounds are ordinary bugle and drum-and-bugle teaching material. Neither is a stretch; the dossier still asks an expert to confirm.
- **Taps protocol for those present (4-head-1): tightened (fixed).** The draft asked only in general terms because no source was found. The U.S. Air Force Materiel Command article on customs and courtesies states that at a military funeral people in uniform salute during Taps and civilians remove non-religious headwear and place a hand over the heart. 4-head-1 now names this, the article is added to sources and to rung 4's ways to learn, and the dossier says so. The Arlington page gives the bugler's own conduct only, not the audience's.
- **Chrome Music Lab link (fixed).** Now points to the Harmonics experiment (`/Harmonics/`), titled for what it shows; unverified by fetch, as above.

## Findings, ranked
1. **4-head-1 vague on what those present do (fixed).** Now names the salute and hand-over-heart custom, with an Air Force source.
2. **Chrome Music Lab pointed at the home page (fixed).** Now the Harmonics experiment.
3. **Army historian source note overstated (fixed).** The article says the British took up the bugle as handier than drum and fife for field signalling, not that it replaced them; ladder.yaml and dossier corrected.
4. **TonalEnergy not labelled as paid (fixed).** Title now says "paid", as live ladders label paid resources.
5. **Marine Band downloads not stated as free (open, minor).** The page offers them to listen to or download; the title does not claim "free", so kept.
6. **Chrome Music Lab and the 1891 detail unverified (open).**

## Fixes made
- `ladders/bugling/ladder.yaml`: Army historian source note corrected; Air Force Materiel Command source added.
- `ladders/bugling/rungs/sounding-for-others.md`: 4-head-1 reworded (ID unchanged); Air Force article added to ways to learn.
- `ladders/bugling/rungs/first-sounds.md`: Chrome Music Lab link and title now the Harmonics experiment.
- `ladders/bugling/rungs/the-open-notes.md`: TonalEnergy labelled paid.
- `docs/dossiers/bugling.md`: protocol paragraph, sources list and reviewer notes brought in line.

## Ready to merge
Yes, as a Draft. No Safety Gate, no ruling. Follow-ups for the Coordinator: Music Performance's `feeds` does not yet list `bugling`; Bugles Across America and the Air Force Materiel Command may want institutions.csv rows if issuers or sources are tracked there.
