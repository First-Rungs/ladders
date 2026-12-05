# Review: Hiragana and Katakana 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #345, branch `parallel-10/hiragana-and-katakana`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (0 failures), `npm run check` (276 ladders, all pass) and `node site/build.mjs` (276 ladders) pass before and after the fixes. `api/_ladders.js` is unchanged.
2. **Format.** Four named rungs, four can-dos each, head, hands and heart on every rung. IDs use the rung order (`hiragana-and-katakana-2-heart-1`). Every can-do starts with "Can", is yes/no observable and has a mentor check. Required headings present. No ages, percentages, points, "kid(s)", Patrol Family words or hype. `icon: japanese` shares the parent's icon, as allowed for a field's natural first step.
3. **Rung logic.** Basic Hiragana → Marks and Small Kana → Katakana → Reading and Writing in Kana. Each is a real step: katakana after the hiragana marks is the usual teaching order, because katakana reuses the same marks, combined sounds and small tsu.
4. **Japanese examples.** All checked and correct: ぬ and め as a common confusion; きって (stamp) against きて (come); がっこう typed and the kanji suggestion turned down; おばあさん (grandmother) against おばさん (aunt); シ/ツ and ソ/ン as katakana look-alikes; ケーキ (cake), ジュース (juice), サンドイッチ (sandwich), ボール (ball). Dakuten (ka to ga) and handakuten (ha to pa) are described correctly, and 46 is the standard count of basic hiragana and basic katakana, ん included. Katakana uses (borrowed words, foreign names, many company and product names, sound effects, emphasis) are accurate.
5. **Sources.** Opened at review: Tofugu hiragana guide, the Japan Foundation Learning Materials page, the Tadoku free-books page. NHK World-Japan Easy Japanese was blocked to the reviewer's fetch and is **unverified** here; Irodori, Jisho and Anki were not opened and are **unverified** here, but all four are already live on the Japanese, Mandarin Chinese or Spanish ladders.
6. **Originality.** Can-dos, summaries and bodies are First Rungs' own words; nothing follows the Tofugu or Japan Foundation text.
7. **Automation check.** Sound. Keyboards and apps now convert sounds to kana and kanji; rung 2 asks the learner to choose the right result and rung 4 to check and fix their own kana rather than accept an app's output.
8. **Safety.** None needed; no Safety Gate.

## Points checked hardest
- **counts_toward Japanese 10: right, now stated precisely.** Japanese is a reference ladder with no can-dos, so the claim rests on rung summaries. Rung 10 is "a handful of greetings, numbers and set phrases, and the first hiragana" (ACTFL Novice Low and Mid). Rung 20 is short exchanges with "hiragana, katakana and the first kanji" (JLPT N5, CEFR A1, ACTFL Novice High). This ladder goes past 10 in script but has no kanji, vocabulary or exchanges, so 20 would overclaim. It also does not teach 10's greetings and numbers; since the Japanese ladder places each skill separately, the scope now says the claim is for reading and writing.
- **Tofugu guide: cited for more than it covers (fixed).** The guide teaches reading the basic hiragana, marks, combined sounds and small tsu, and leaves handwriting out on purpose. The source note and the rung 1 link title now say "reading only". Rung 1 still asks for stroke order; no ways_to_learn link is confirmed to teach it (see Follow-ups).
- **Rung 4 kana readers: wording matched to the source (fixed).** Tadoku's low levels mix hiragana-only books with books that use kanji with furigana, and the draft's example "a graded reader about a cat" was not on the page. The example now names a hiragana-only reader, and the head can-do says beginners' books are written "mostly or only in kana, often with spaces between words".
- **Rung 4 writing reaches toward Japanese 20.** A five- or six-sentence entry needs some grammar that belongs to the field ladder. Acceptable for a top rung that counts conservatively at 10; noted for the teacher who reviews it.

## Findings, ranked
1. **Tofugu cited for stroke order it does not teach (fixed).**
2. **counts_toward 10 did not say which skills it covers (fixed in scope and dossier).**
3. **Rung 4 head can-do and example overstated the kana-only readers (fixed).**
4. **Rung 2 heart can-do not yes/no observable** ("listen carefully"; fixed to "tell ... by ear, and ask the speaker when unsure rather than guess").
5. **Evidence lines used "teacher-attested"**, which is not a defined evidence level (fixed to mentor-attested).
6. **Informal wording** in rung 1 heart ("trip them up"; fixed).
7. **No confirmed stroke-order link** (open; Follow-ups).

## Fixes made
- `ladders/hiragana-and-katakana/ladder.yaml`: scope states the Japanese 10 claim is for reading and writing; Tofugu and Japan Foundation source notes corrected.
- `ladders/hiragana-and-katakana/rungs/basic-hiragana.md`: heart can-do wording; Tofugu link title; evidence level.
- `ladders/hiragana-and-katakana/rungs/marks-and-small-kana.md`: heart can-do made observable; evidence level.
- `ladders/hiragana-and-katakana/rungs/katakana.md`: evidence level.
- `ladders/hiragana-and-katakana/rungs/reading-and-writing-kana.md`: head can-do and example matched to the Tadoku readers; evidence level.
- `ladders/hiragana-and-katakana/CHANGELOG.md`, `docs/dossiers/hiragana-and-katakana.md`: review fixes and pages opened recorded.

## Follow-ups
- Add a checked stroke-order resource to rung 1 (for example a Japan Foundation kana sheet or NHK's kana charts, once opened). Not blocking.
- Add `hiragana-and-katakana` to the Japanese ladder's `related_ladders` (it already names the skill ladder in its scope) in the consolidation pass.

## Ready to merge
Yes, as a Draft. No Safety Gate and no ruling needed.
