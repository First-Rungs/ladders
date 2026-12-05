# Review: Morse Code and Signals 1.0.0 (new skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #170, branch `parallel-07/morse-code`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test`, `npm run check` (102 ladders, all pass) and `node site/build.mjs` pass before and after the fixes. `api/_ladders.js` is unchanged. The diff against origin/main touches only `ladders/morse-code/`, `docs/dossiers/morse-code.md`, `icons/morse-code.svg` and this review.
2. **Format.** Five named rungs (First Signals, Letters by Ear, Flags Lights and Codes, Sending and Copying Messages, Signals Operator), 5/5/5/5/5 can-dos, head, hands and heart on every rung. Every can-do starts with "Can" and has a mentor check. IDs use the rung order number (`morse-code-<order>-<facet>-<n>`). Version 1.0.0, status draft, credits "First Rungs". Required headings are present. The icon is drawn to the house style (key, wire, dot and dash marks).
3. **Sources.** The proxy refuses curl, so key pages were opened with a fetch tool:
   - ARRL, Learning Morse Code: confirms learning by sound, Koch (the G4FON trainer starts with two characters at the target speed and adds two at a time), Farnsworth timing, practice oscillator build guides and W1AW code practice. Matches rung 2 head-1 and the dossier.
   - ITU-R M.1677-1, International Morse code: in force.
   - CWops CW Academy: free, open to anyone, no membership needed; beginner and improving classes. Matches the dossier.
   - Long Island CW Club youth page: K to 12, Morse, procedures and license preparation, no license needed. Matches.
   - **Unverified in review:** scouting.org merit badge page, lcwo.net, snapcircuits.net, Khan Academy Cryptography (the drafter reports opening the first three; Khan loaded only its shell).
4. **Originality.** Can-dos are written fresh. The merit badge is cited as a program and as a "related, not equivalent" credential, never as a rung title. No requirement text is reused.
5. **Facts.** Procedure signals and Q codes (CQ, K, AR, SK, QTH, QRS) are used correctly; distress in threes is right; "anyone may listen, sending needs a license" is right for amateur bands.
6. **Voice.** No "kid"/"kids" in text (the LICW URL path is the publisher's own), no hype, no Patrol Family words, no ages, dates or percentages in rung text. "licence" was normalised to "license" to match the rest of the repo.

## Calibration: counts_toward
- **Electronics 5: confirmed.** Rung 2 meets all four Electronics 5 can-dos one for one (complete path and switch; kit build of battery, key and buzzer; fault-finding connection by connection; put away with battery out). Electronics 10 is not met (conductors and insulators, LED and resistor, series and parallel, breadboard), and adding those would turn a signals ladder into a circuits ladder; Basic Circuits covers that ground.
- **Broadcasting and Podcasting: agree it is left out.** Its rung 5 is wholly about voice recording and recording consent, rung 10 an interview, rung 15 a script read and a station log. Only the listening log touches rung 15. Bending Morse can-dos into voice recording would be off scope; Morse's natural second parent is Amateur Radio (drafted later in this batch), which should list this ladder as a feeder.
- A five-rung ladder counting only to field rung 5 is low on paper, but the skill depth (conversational Morse by ear) sits in a domain the parent fields barely measure. That is a reason to count it toward Amateur Radio, not to inflate the circuit work.
- 0 to 30 stepping inside the ladder is gentle: chart-based name sending, then letters by ear, then flags, light and ciphers.

## Findings, ranked
1. **counts_toward is right but thin (follow-up).** When Amateur Radio is drafted, consider whether Signals Operator meets an early Amateur Radio rung, and add that to `counts_toward` in a 1.1.0.
2. **Parent scope lines are stale (follow-up, not ours to edit).** Electronics' scope implies Morse counts at about rungs 20 to 30, and Broadcasting and Podcasting's scope says Morse counts at about 15 to 30. The consolidation pass should correct both to "Electronics 5; not Broadcasting".
3. **Signal mirror note was ambiguous (fixed).** Rung 1 says lights never at aircraft; rung 5 said mirrors at "searchers". Now: practise at a fixed target, never at people, drivers or aircraft; in a real emergency aim at searchers, including search aircraft.
4. **Spelling (fixed).** "licence" to "license" across the ladder and dossier.

## Fixes made
- `ladders/morse-code/ladder.yaml`, `rungs/sending-and-copying.md`, `rungs/signals-operator.md`, `docs/dossiers/morse-code.md`: "licence" to "license".
- `rungs/signals-operator.md`: clearer signal mirror safety line.

## Safety Gate
Agree with the drafter: no Safety Gate. All keying stays off the air, the only circuit is a battery sounder from a kit (soldered kits wait for the Electronics soldering rung, which carries its own gate), and the plain notes on lights, mirrors, lasers, coin cells and false distress calls cover the real hazards.
