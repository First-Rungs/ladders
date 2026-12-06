# Review: Who masters this field, backfill batch "Language and heritage"

Reviewed by the Independent Review (did not write the change). Branch `who-masters/backfill-language-heritage`, commit 24b39be ("Who masters: backfill Language and heritage (23 field ladders)").

**Verdict: PASS WITH FIXES**

## Ladders covered (23)

american-sign-language, archaeology, archives-and-records, broadcasting-and-podcasting, creative-writing, debate-and-rhetoric, digital-content-creation, english-as-an-additional-language, family-history, french, heritage-crafts, history, japanese, journalism, korean, latin-and-classical-greek, literature, mandarin-chinese, museum-curation, public-speaking, reading, spanish, writing.

## Checks

1. **Grounding.** The 17 ladders on `method: onet-careers` all give `onet_release: "31.0"`, and their `careers` match their row in `catalog/field-traits.csv` exactly, in the same order. Every habit comes from the row's `distinctive` or `styles` column, and each `work_style` ID matches its habit in `catalog/work-styles.csv`. Six ladders use `authored`: french, spanish, japanese, korean, mandarin-chinese and english-as-an-additional-language. docs/WHO-MASTERS.md names languages as a field with no honest O*NET match. Their career rows mix interpreters and language teachers with travel agents, intelligence analysts and customer service, so `authored` is justified. american-sign-language stays on `onet-careers`. Its careers (interpreters, audiologists, teachers of the Deaf, foreign language teachers) do describe that field.
2. **Accuracy.** Every cited rung exists in the ladder's `rungs:` list. Each claim was checked against the cited rung's summary, can-dos and example. The overstated claims are fixed (below).
3. **Framing.** Every block uses "tend to" and describes habits that grow with practice. No fixed-gift words. Every summary ends by saying the habits are built on the rungs.
4. **Voice.** Formal, plain, third person. No kid/kids, hype, exclamation marks, Patrol Family idiom, percentages, scores or ages ("point" appears only as "concedes a point" and "another reader's point"). No O*NET definitions are copied.
5. **Quality.** The work values are described correctly. The five spoken-language ladders shared one summary word for word except for the language name, and the english-as-an-additional-language summary was close to it. All six are rewritten from what each ladder covers. writing's summary was close to creative-writing's and has been varied as well.
6. **Diff hygiene.** The batch commit adds lines to 23 `ladder.yaml` files and changes nothing else. The fixes edit only lines inside the new `who_masters` blocks.

## Fixes applied

1. **french, spanish, japanese, korean, mandarin-chinese: summaries rewritten** so each describes its own language as the ladder does. French covers its varieties and moves into translating and interpreting at the top. Spanish names its varieties. Japanese covers the three scripts, kanji and the polite, plain, honorific and humble forms. Korean covers Hangul, spoken and written styles and honorifics. Mandarin covers tones, characters and simplified or traditional script.
2. **english-as-an-additional-language: summary rewritten.** It now covers English at school and in the community, choosing formal or informal register (rung 70) and the move from first words to academic English.
3. **french, spanish, mandarin-chinese: "Fitting speech to the listener" overstated.** Rung 80 (university study and demanding work) does not practise fitting speech to a listener. The habit now cites rung 100 only ("fitted to any audience, live and on the page"). The French "from Quebec to West Africa" and the Spanish "across the varieties the learner meets" were dropped, because rung 100 does not say them.
4. **english-as-an-additional-language: "Working without a full answer".** Rung 80 (reading and writing on complex topics with ease) does not practise this habit. It now cites rung 40 (handles most everyday situations) and rung 60 (handles the unexpected).
5. **american-sign-language: habits re-cited.** "Noticing what others need" claimed that at rung 20 the learner "learns to offer the same" patience. Rung 20 says only that the learner relies on the other signer's patience. The habit now cites rung 80 (teaching beginners) and rung 100. "Reaching out to people" now cites rungs 40 and 50. "Working well with others" now cites rungs 60 (work tasks with Deaf colleagues) and 90. "Attention to detail" said "interpreting precisely" at rung 70, but rung 70 is only a first look at interpreting. It now cites rungs 10, 70 and 100, where rung 100 names precise interpreting. The summary's work-value wording now names co-workers and service to others.
6. **archaeology.** Rung 80 designs fieldwork, and the research question belongs to rung 100. The habit now says "designs fieldwork as a professional at rung 80". The summary named perseverance ("keep going through slow, demanding fieldwork"), which is not one of the block's habits. It now names honest reporting of finds and remains instead.
7. **archives-and-records: "Working without a full answer".** Rung 90 plans digital preservation to a standard but does not deal with an unknown future. The habit now cites rung 100 (setting an archive's direction through technological and funding change).
8. **broadcasting-and-podcasting: "Trying new ways".** Rung 20 (plan and edit a first episode) is not trying new ways. The habit now cites rung 60 (designing ambient sound, music and silence) and rung 90 (a narrative series placed within its tradition).
9. **writing.** In "Starting without being asked", rung 10 (keep writing past an unknown spelling) is perseverance, not initiative. It is replaced with rung 70 (getting a piece accepted by an editor outside school). The summary is varied from creative-writing's and now matches the block's habits.

## After the fixes

`npm run check` prints "All checks passed." with the notice "118 field ladders without who_masters yet". `node --test tests/check.test.mjs tests/who-masters.test.mjs` passes all 37 tests with 0 failures.

## For the author

- Every summary in the batch ends with the same closing sentence ("These habits are built on the rungs through practice, not given at the start."). That meets the rule, but on a site that shows many fields together, a little variety would read better.
- The "Trying new ways" habit for journalism, literature and reading leans on trying new formats or kinds of book. That is a fair reading of the rungs but a loose fit for innovation, so a closer rung could be cited in a later pass.
