# Review: Broadcasting and Podcasting 1.0.0 (new field ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #152, branch `parallel-07/broadcasting-and-podcasting`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 failures), `npm run check` (77 ladders, all pass) and `node site/build.mjs` (77 ladders, 758 rung pages) pass before and after the fixes. `api/_ladders.js` is unchanged. The diff against origin/main touches only `ladders/broadcasting-and-podcasting/`, `docs/dossiers/broadcasting-and-podcasting.md`, `icons/broadcasting-and-podcasting.svg` and this review.
2. **Format.** Fifteen rungs (0 to 100 by tens, plus 5, 15, 25 and 35), 67 can-dos (4/4/4/4/4/5/4/4/5/5/5/5/5/4/5). Every rung has head, hands and heart; every can-do starts with "Can" and has a mentor check. IDs follow `broadcasting-and-podcasting-<rung>-<facet>-<n>` with two-digit rungs. Version 1.0.0, status draft, credits name First Rungs. Required headings are present; every rung has three or more kinds of ways to learn. No ages, percentages or points in rung text.
3. **Sources.** curl to outside hosts is refused by the proxy (403), so the key sources were opened with the web fetch tool:
   - NPR Student Podcast Challenge 2026, read through the GBH republication (npr.org blocks the tool): grades four to twelve, three to eight minutes, no pre-recorded music, an adult of eighteen or older submits, work produced by students. Matches the ladder.
   - Next Generation Radio (nextgenradio.org): run by Next Gen Journalism, competitive, a stipend, about five and a half days, one-to-one mentors. Matches rung 70.
   - SBE certification page: CRO, CTO, CBT and engineer levels are listed with no per-level requirements. The CRO at 50 and CBT at 70 stay tentative, as the drafter marked them.
   - College Broadcasters, Inc. contests page: awards now appear as the NSMC Production Awards covering audio, video, news, sports, storytelling, promotion and digital presence; the audio categories are not listed there. The credential name is corrected (see fixes).
   - NYU Podcasting and Audio Reportage MA (36 credits, three semesters, capstone podcast lab rotating through roles to portfolio quality), the Radio merit badge page, the FCC indecency guide (obscenity barred at all times; indecency and profanity barred 6 a.m. to 10 p.m.) and the RTDNA Code of Ethics (three principles) all match the claims made about them.
   - RCFP Reporter's Recording Guide: the landing page points to consent requirements in its introduction and state pages; the one-party and all-party detail itself was not reread (the claim is standard and modest).
   - **Unverified this review:** the FCC RF safety page (opened by the drafter), Audacity, StoryCorps (YouTube, help page, archive), Khan Academy, Common Sense (Education and Privacy), TED, Coursera, Creative Commons, U.S. Copyright Office, Oral History Association, Library of Congress Veterans History Project, OBS Studio and the Journalism merit badge. Most are reused from live ladders. A link-check run that allows curl should confirm them.
4. **Originality.** Can-dos are written fresh. Concepts are shared with the Radio merit badge, the NPR contest rules and the NYU program description, but no requirement lists or descriptor text are reused. The merit badge is cited as a credential only, never as a rung title.
5. **Calibration.** 0 (listen and record a sentence with an adult) matches Filmmaking 0 and Public Speaking 0. 0 to 30 steps evenly: clean take, family conversation, script and station log, edited episode, first outside interview, a timed piece for a real audience. The Radio merit badge at 40 matches Public Speaking and Filmmaking (their badges at 40); Electronics puts its own badge at 30, and the Radio badge's broadcast option plus live board work fits 40. 50 (reported features, ethics code, a contest finalist) sits with Public Speaking's competitive speaking at 40 to 50. 70 (professional air under an editor) and 100 (a master's capstone at portfolio quality, leading a series, an AI and synthetic-voice policy, mentoring) mirror Filmmaking 70 to 100 closely. The skill placements for Morse Code and Signals and Amateur Radio at 15 to 30 are sound: rung 15 has the station log and signal path, rung 30 the licensing and call-sign comparison.
6. **Safety.** Gates at 25, 35 and 40 onward are clear and reuse approved patterns; supporting entries at 0 to 20, 30, 50, 60, 70, 80 and 100 are proportionate. The FCC statements at 40 are accurate after the alerts fix.
7. **Voice.** No "kid"/"kids", no Patrol Family words, no hype. Dates appear only in the CHANGELOG heading, as on other ladders.

## Findings, ranked
1. **Rung 100 hands-2 overreached (fixed).** "Run the whole operation" read as station management, which the dossier itself places beyond 100. Now scoped to "a series or a small station", in line with Filmmaking 100's production-level lead.
2. **Emergency alerts at rung 40 (fixed).** "Passing on emergency alerts" implied every alert must be relayed; stations must carry required alerts and may choose to carry others. Now "carrying the emergency alerts the station must air".
3. **CBI award name (fixed).** CBI's page now presents the NSMC Production Awards; "National Student Production Award, audio or radio category" named categories that could not be confirmed. Renamed to "student production award, audio category", with a note.
4. **SBE CRO and CBT placements (not blocking).** Still tentative; reopen https://sbe.org/certification/certification-levels/ for per-level requirements before promotion.
5. **No rung 45 (not blocking).** The 40 to 50 step (live board to reported features) is no larger than the other upper steps; no 45 is needed.
6. **Public posting at 35 rather than 30 (not blocking).** Right: contest entries at 30 go through an adult submitter, and rung 30's safety note already applies the rung 35 rules to anything that may be published.

## Fixes made
- `rungs/040.md`: head-1 alerts wording; ways-to-learn title for CBI.
- `rungs/060.md`, `rungs/080.md`: ways-to-learn title for CBI.
- `rungs/070.md` and `ladder.yaml`: CBI credential name and note.
- `rungs/100.md`: hands-2 scoped to a series or small station.
- `docs/dossiers/broadcasting-and-podcasting.md`: "Confirmed in Independent Review" section.
- `CHANGELOG.md`: review line.

## Safety Gate note
- **Rung 25 (interviews with adults outside the family):** agree with (a), approve as written. It follows the Oral History and Filmmaking consent patterns: an adult arranges contact, a public place or that adult present, no one known only online, recording-consent law named.
- **Rung 35 (the learner's voice published online):** agree with (a). It reuses Software Development 50 and Illustration 60: the parent holds the accounts and approves each episode, no full name, school, town or face, minor guests only with their own parent's agreement, comments off or to the parent.
- **Rungs 40 to 100 (transmitters, towers, RF exposure):** agree with (a). Producers stay out of transmitter sites except with the station's engineer; RF areas, racks and towers stay with qualified engineers and certified tower workers, matching Electrical Trade 45 and Technical Theater 45.

## Ready to merge
Yes, as a Draft. The Safety Gates may stay pending with Jordan, as with other drafts.
