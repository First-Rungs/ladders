# Review: Hangul 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #365, branch `parallel-10/hangul`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (0 failures), `npm run check` (291 ladders, all pass) and `node site/build.mjs` (291 ladders) pass after the fixes. `api/_ladders.js` is unchanged.
2. **Format.** Four named rungs, four can-dos each, head, hands and heart on every rung. IDs use the rung order (`hangul-3-heart-1`). Every can-do starts with "Can" and has a mentor check. Required headings present. No ages, percentages, points, "kid(s)", Patrol Family words or hype. `icon: korean` shares the parent's icon (`icons/korean.svg` exists), as allowed for a field's natural first step.
3. **Rung logic.** Letters and Sounds → Syllable Blocks → Tense Sounds and Final Consonants → Reading and Writing Hangul. Each is a real step, in the order Hangul is usually taught: basic letters, then blocks from basic letters, then the three-way consonant contrast, compound vowels and finals, then reading connected text with sound changes.
4. **Korean examples.** All checked and correct. 14 basic consonants and 10 basic vowels make the 24 modern basic letters. Consonant shapes from the speech organs (ㄱ the back of the tongue, ㄴ the tongue tip at the ridge behind the upper teeth, ㅁ the closed lips) and vowels from a dot, a flat line and an upright line match both official pages opened. Block rules: upright vowels (ㅏ) to the right, flat vowels (ㅗ) below, silent ㅇ in 아 and 오, final at the bottom in 산. 나무 (tree), 바다 (sea), 우유 (milk) use basic letters only. ㄱ/ㅋ/ㄲ and 가/카/까, 달 (moon), 탈 (mask), 딸 (daughter) are true plain, aspirated and tense sets. The seven final sounds (ㄱ ㄴ ㄷ ㄹ ㅁ ㅂ ㅇ) are right; 꽃 alone is said [꼳]. 읽다 (ㄺ) and 앉다 (ㄵ) have double finals. 한국어 links to [한구거]; 감사합니다 nasalises to [감사함니다]; 김치볶음밥 links to [김치보끔밥]. 빵 (bread), 꽃 (flower), 학교 (school) are right. ㅐ and ㅔ are single vowel sounds written as combined letters; calling them compound vowels in a list of combined letters is acceptable at this level.
5. **Sources.** Opened at review: the National Hangeul Museum Hangeul page, the National Institute of Korean Language consonant-principles page and the Talk To Me In Korean YouTube channel (live; unverified at the Korean review). The Korea.net page the draft cited failed to load twice and did not appear in a search of korea.net, so it was replaced (finding 1). Not opened, already live on the Korean ladder and checked at its review: King Sejong Institute Foundation, KRDict, talktomeinkorean.com. Anki is live on three ladders and not reopened.
6. **Originality.** Can-dos, summaries and bodies are First Rungs' own words. The "easy to learn" line in why_it_matters is a common claim, also made by the National Hangeul Museum, and is not worded like it.
7. **Automation check.** Sound. Keyboards and apps now romanise, pronounce and translate Korean; rung 2 asks for reading without romanisation and rung 4 for checking and fixing one's own reading against audio rather than leaning on an app.
8. **Safety.** None needed; no Safety Gate.

## Points checked hardest
- **counts_toward Korean 10: right, and correctly limited.** Korean is a reference ladder with no can-dos, so the claim rests on rung summaries. Korean 10 is "Hangul, a handful of greetings, numbers and set phrases" (ACTFL Novice Low and Mid, below CEFR A1, no TOPIK level). Korean 20 is short exchanges and short everyday texts (TOPIK 1, CEFR A1, ACTFL Novice High). This ladder covers the alphabet fully and reads text aloud, but teaches no vocabulary, grammar or exchanges, so 20 would overclaim. The scope already says the claim is for reading and writing the alphabet, matching how Hiragana and Katakana counts toward Japanese 10. Rung 4 points next to Korean 20, which is right.
- **Rung 4 reading is decoding, not comprehension.** Reading a menu and a picture-book page aloud with sound changes does not require understanding them; that fits a script ladder at 10. The short note is copied from a teacher's phrases, which keeps grammar with the field ladder.

## Findings, ranked
1. **Korea.net link could not be opened (fixed).** The URL failed twice and was not found on the site; replaced as a source and on rung 1 by the National Hangeul Museum Hangeul page, and the National Institute of Korean Language consonant page added as a source. Both are official and were opened.
2. **Rung 3 heart can-do not yes/no observable** ("listen carefully for"; fixed to "tell 가, 카 and 까 apart by ear, and ask the speaker to repeat rather than guess when unsure").
3. **Rung 1 heart can-do informal** ("trip them up"; fixed to keeping a list of letters the learner still confuses).
4. **Imprecise examples (fixed).** Rung 1: ㄴ is the tongue tip at the ridge behind the upper teeth, as the official pages say. Rung 3: 꽃's final is said like ㄷ "when the word is said on its own" (before a vowel it links, as in 꽃이).
5. **Spelling (minor, not changed).** "romanised", "romanisation"; no house rule yet.

## Fixes made
- `ladders/hangul/ladder.yaml`: Korea.net source replaced by the National Hangeul Museum page; National Institute of Korean Language consonant page added.
- `ladders/hangul/rungs/letters-and-sounds.md`: heart can-do and mentor check; first ways-to-learn link; ㄴ example.
- `ladders/hangul/rungs/tense-sounds-and-finals.md`: heart can-do made observable; 꽃 example.
- `ladders/hangul/CHANGELOG.md`, `docs/dossiers/hangul.md`: review fixes and pages opened recorded.

## Follow-ups
- Add `hangul` to the Korean ladder's `related_ladders` (its scope already names the Hangul skill ladder) in the consolidation pass.

## Ready to merge
Yes, as a Draft. No Safety Gate and no ruling needed.
