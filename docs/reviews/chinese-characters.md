# Review: Chinese Characters 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Branch `ladder/chinese-characters` (working-tree changes; no pull request yet).

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm run check` (645 ladders, all pass), `node site/build.mjs` (645 ladders, 5152 rung pages; GitHub counts skipped on a 401, as expected) and `npm test` (375 tests, 0 failures) pass after the fixes. The four rung pages, mentor guide and review page build under `/ladders/chinese-characters/`.
2. **Format.** Four named rungs, five can-dos on rungs 1 to 3 and six on rung 4, head, hands and heart on every rung. IDs use the rung order (`chinese-characters-3-hands-2`) and are unique. Every can-do starts with "Can" and has a mentor check. Required headings present. No ages, percentages, points, "kid(s)", borrowed idiom or hype. Ladder credits name "First Rungs"; no founding-supporter words anywhere.
3. **Rung logic.** Strokes and Components → First Characters → How Characters Are Built → Reading and Typing Chinese. Each is a real step, in the order beginner courses teach: strokes and stroke order, then a first set of characters read and written, then character structure and lookup, then connected reading, handwriting and typing. Steps are even; none is a leap.
4. **Chinese examples.** All checked and correct. Stroke-order rules as stated are the standard ones; 木 (horizontal, vertical, left-falling, right-falling) and 国 (frame, inside, closing stroke) are right. 妈/马 share the syllable ma in different tones. 日 and 山 are pictures, 上 and 下 signs, 休 a combined meaning; 妈, 吗, 清 and 晴 are meaning-plus-sound compounds, and 青 is the sound part in 清, 晴, 请 and 情. 门/門, 马/馬, 学/學, 说/說 and 面/麵 are true simplified and traditional pairs; the regions named for each script are right. 鹅 is found under 鸟. 在/再, 的/得 and 他/她/它 are true sound-alikes on a pinyin keyboard.
5. **Head, hands and heart.** Head can-dos explain (strokes, rules, pinyin, formation, the two scripts, why input methods err); hands can-dos do (write, read aloud, look up, type, handwrite); heart can-dos are habits of care (checking stroke order before practising, a steady review record, a family notebook, not accepting machine output, reading on past unknowns). The rung 4 heart can-do about fixing machine-made text has a hands side, but its point is the refusal to accept the machine's pick; acceptable.
6. **Originality.** Can-dos, summaries and bodies are First Rungs' own words. Stroke names and stroke-order rules are common teaching knowledge in plain English. Nothing is worded like the Peking University course page or the other sources.
7. **No official lists (the catalog's check).** Passed. No can-do or body names a character count, a level's list or a syllabus. Example characters are a few of the most common teaching examples, each chosen to show a rule, component or sound-alike, and are not grouped or ordered like any HSK or YCT list. Rung 2's topic words ("numbers, family, days, food and school words") are generic topics, not a list, and the page says the learner's own course, teacher or book chooses the characters. HSK and YCT appear only as context and as a credential.
8. **Automation check.** Sound. Pinyin keyboards, handwriting recognition, camera text recognition and voice typing are named and used as tools; recognition alone is never the top of a rung. Rung 3 pairs handwriting lookup with radical lookup, rung 4 asks the learner to choose among sound-alikes and to find and explain the wrong characters in machine-made text.
9. **Safety.** None needed; no Safety Gate or parent note. Typing and dictionary tools need no account.
10. **Icon.** `icons/chinese-characters.svg` (brand batch 4) meets brand/ICONS.md: 48 viewBox, ink stroke 2.25, round caps and joins, a practice grid in ink with a faded dotted centre cross, and one green idea (the character 人, a real script mark allowed for a writing system). Distinct from Mandarin Chinese's speech bubble with 中. `brand/ICON-MAP.csv` has `chinese-characters,chinese-characters`.
11. **Links.** All 16 URLs are https and returned 200 with a browser user agent (no bot-blocked 403s).

## Points checked hardest
- **counts_toward Mandarin Chinese 20 (reading and writing only): kept.** Hangul and Hiragana and Katakana claim rung 10 because a script ladder there teaches decoding: reading aloud without understanding. Chinese characters carry meaning, so this ladder is a vocabulary ladder in reading and writing, not a decoding one. Mandarin Chinese is a reference ladder; its rung 10 is "the first tones and characters" (HSK 1, ACTFL Novice Low and Mid), which this ladder's rung 2 already covers. Its rung 20 is HSK 2 and ACTFL Novice High, and the field ladder says the four skills are placed separately. Rung 4 asks for reading an unseen beginner text and retelling it, and handwriting a short note of a few sentences without pinyin: that is Novice High reading and writing (short, predictable texts read for meaning; simple notes and messages), and in practice needs a few hundred characters, about HSK 2. Rung 10 would undersell it; 30 (HSK 3, Intermediate Low, creating with language) would overclaim. The scope limits the claim to reading and writing, and rung 4 points next to Mandarin Chinese 30, which is consistent. The `counts_toward` field cannot carry the skill limit itself; the scope sentence does.
- **Grammar boundary.** The scope leaves grammar to the field ladder, while retelling and a short note need a little of it. The level asked for is the minimal sentence-making any Novice High text needs; acceptable, and not a second count toward listening or speaking.
- **Concordia Language Villages: confirmed and fixed.** Its Chinese page names Sēn Lín Hú (森林湖), its Chinese Language Village in Minnesota, teaching Mandarin. The rung 4 link now goes to that page instead of the home page.

## Findings, ranked
1. **Concordia link was the generic home page and the offer unconfirmed (fixed).** Confirmed; link and title now name the Chinese village.
2. **why_it_matters ranked learners (fixed).** "the learner who matters is the one who can tell..." implied some learners matter more (brand/VOICE.md: ladders do not grade people). Now "what counts is being able to tell when the machine chose the wrong one."
3. **"Camera translation" imprecise (fixed).** A camera translation produces English, not wrong characters; the error the rung means is camera text recognition. Rung 4 heart can-do now says "a camera app reading a sign or page", and the body "a camera app's reading of a sign".
4. **Pronoun (fixed).** Rung 2 Not yet said "a character it reads"; now "a character they can read".
5. **Spelling (minor, not changed).** "memorise", "practise", "centre"; no house rule yet, and the siblings do the same.

## Fixes made
- `ladders/chinese-characters/ladder.yaml`: why_it_matters sentence reworded.
- `ladders/chinese-characters/rungs/reading-and-typing-chinese.md`: Concordia title and URL (`https://www.concordialanguagevillages.org/languages/chinese/`); heart can-do and body wording on camera apps.
- `ladders/chinese-characters/rungs/first-characters.md`: pronoun in Not yet.
- `ladders/chinese-characters/CHANGELOG.md`, `docs/dossiers/chinese-characters.md`: review fixes and the Concordia check recorded.

## Follow-ups
- Add `chinese-characters` to Mandarin Chinese's `related_ladders` in the consolidation pass, together with Hangul on Korean and kana on Japanese.
- `ops/parallel-200/README.md` still lists `chinese-characters` as waiting on "the reference-ladder ruling". Hangul and Hiragana and Katakana already count toward reference fields, so the precedent stands; the Coordinator may want to clear that line.
- A Chinese language teacher should confirm rung 4 against Mandarin Chinese 20 at expert review.

## Web use
One page read (Concordia Language Villages Chinese page, plus its home page searched for Chinese) and 16 link checks with curl. No searches.

## Ready to merge
Yes, as a Draft. No Safety Gate and no ruling needed.
