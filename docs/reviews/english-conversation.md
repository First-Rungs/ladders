# Review: English Conversation 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #378, branch `parallel-10/english-conversation`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (0 failures), `npm run check` (302 ladders, all pass) and `node site/build.mjs` (302 ladders) pass after the fixes. `api/_ladders.js` is unchanged.
2. **Format.** Four named rungs with four, four, five and four can-dos; head, hands and heart on every rung. IDs use the rung order (`english-conversation-3-hands-3`). Every can-do starts with "Can" and has a mentor check. Required headings present. No ages, percentages, points, "kid(s)", Patrol Family words or hype. `icon: english-as-an-additional-language` shares the parent's icon, as allowed for a field's natural first step.
3. **Rung logic.** Greetings and Introductions → Everyday Conversations → Stories and Opinions → Real-World Conversations. Each is a real step: set phrases and asking for repetition, then everyday exchanges and follow-up questions, then connected past-tense stories, opinions and talking around missing words, then register, calls and longer talk with fluent speakers.
4. **Sources.** Opened at review: ELLLO (not opened while drafting; live, free listening lessons by CEFR level with a Natural Conversations section of named speakers from many countries, run by its founder as elllo productions), USA Learns (free; Sacramento County Office of Education named on the page; written for adults) and the Council of Europe level-descriptions page (live, but its tables did not render in the fetched text, so the CEFR descriptors themselves are unverified at this review). A Council of Europe global-scale page failed to load. Not reopened, already live on English as an Additional Language and other ladders and checked at their reviews: LearnEnglish, VOA Learning English, the Britannica Dictionary, Anki.
5. **Originality.** Can-dos, summaries and bodies are First Rungs' own words; the example phrases are common classroom English.
6. **Automation check.** Sound. Live translation apps can now carry a conversation, so the ladder asks the learner to stay in English, ask for repetition and explain around a missing word rather than hand the talk to an app. Judging register (rung 4 head) and helping a newer learner (rung 4 heart) stay human.
7. **Safety.** One Safety Gate, on rung 4 hands-2 (conversation partners). Clarified at review; held for a ruling (below).

## Points checked hardest
- **counts_toward English as an Additional Language 40, listening and speaking only: right.** The field ladder is a reference ladder with no can-dos, so the claim rests on its rung summaries. Rung 30 is "everyday tasks and routine talk in simple sentences" (CEFR A2, ACTFL Intermediate Low): this ladder's rung 2 sits there. Rung 40 is "most everyday situations and connected talk on familiar topics, at school and in the community" (lower CEFR B1, ACTFL Intermediate Mid): rungs 3 and 4 ask for connected past-tense stories, opinions with reasons, calls and a ten-minute conversation on a familiar topic, which is that summary for listening and speaking. Rung 50 is "longer turns in conversation, paragraphs that hang together, and reading longer texts" (upper B1, Intermediate High): nothing here asks for sustained long turns, so 50 would overclaim. The scope already limits the claim to listening and speaking and leaves reading and writing to the field ladder. Rung 4 points next to rung 50, which is right. As with Hiragana and Katakana and Hangul, the skill ladder counts toward the rung; it does not place a learner on a test level, which the field ladder's own evidence (test results) still does.
- **Rung 4 Safety Gate: concrete, but one gap (fixed).** The draft kept partners to people the school, library or family knows, online partners through "a school, class, library or program a parent approves, never found by the learner on an open site or app", calls with an adult nearby, no personal details, no private messages, and no meeting in person. The gap: a parent could pick an open language-exchange or matching app, which would put the learner in one-to-one live video calls with adult strangers. That is closer contact than any approved pattern: Esports keeps strangers to a game's public channels or a school or club league with a coach and its code of conduct (Esports rung 4, following Software Development rung 50); the held Digital Content Creation gate (ops/parallel-200/wave2-batch-10.md, Held for Jordan) keeps collaborators to people the school, club or family knows and has no private messages. The gate now names an organised program with a named adult in charge and its own conduct rules, and rules out open language-exchange, chat and matching sites and apps even when a parent picks one. This matches the Esports rung 4 pattern. ops/FOR-JORDAN.md has no gate on language partners yet.
- **ELLLO links a separate student community.** The ladder links only the lesson library; the community is not part of any can-do, and the gate covers it.

## Findings, ranked
1. **Safety Gate allowed parent-chosen open exchange apps (fixed).** Tightened to organised programs with a named adult in charge and conduct rules, as above; dossier updated.
2. **Rung 4 hands-2 not yes/no observable** ("understand most of it", mentor check "how it went"; fixed to following the talk and keeping it going without switching languages, with a matching mentor check).
3. **Rung 2 mentor check counted questions with no bar (fixed)** to "note whether they ask follow-up questions without being prompted".
4. **USA Learns is written for adults (fixed in the link titles).** It is free and useful for teens, but the title now says so.
5. **CEFR descriptors unverified at review** (page tables did not render). The calibration rests on the field ladder's rung summaries, which were checked at its review. Not blocking.
6. **Spelling (minor, not changed).** "organisation", "favourite", "practises"; no house rule yet.

## Fixes made
- `ladders/english-conversation/rungs/real-world-conversations.md`: Safety Gate wording (in `safety` and the Safety section); hands-2 can-do and mentor check; USA Learns title.
- `ladders/english-conversation/rungs/everyday-conversations.md`: hands-2 mentor check; USA Learns title.
- `ladders/english-conversation/rungs/greetings-and-introductions.md`: USA Learns title.
- `ladders/english-conversation/CHANGELOG.md`, `docs/dossiers/english-conversation.md`: review fixes and pages opened recorded.

## Held for Jordan
- **English Conversation (draft, skill ladder, wave two batch 10): online conversation partners at rung 4.** Question: may a learner practise English by live call with a fluent speaker online, and through what? As written (after review): only through a school, class, library or organised program a parent approves, with a named adult in charge and conduct rules; never an open language-exchange, chat or matching site or app; calls with a parent or teacher nearby; no personal details, no private messages outside the program; never meeting in person. Options: (a) approve as written (the Esports rung 4 pattern); (b) as (a), but also allow a paid one-to-one tutor booked by a parent through an established tutoring service, with a parent in the room for every session; (c) in-person partners only; online practice limited to recorded lessons. Recommendation: (a). It matches the approved Esports pattern and the held Digital Content Creation gate; (b) is a reasonable looser choice for adopters; (c) shuts out learners with no local conversation club.

## Follow-ups
- Coordinator: copy the Held for Jordan entry above into `ops/parallel-200/wave2-batch-10.md` (Held for Jordan) and later `ops/FOR-JORDAN.md`, grouped with the Digital Content Creation online-contact gate.
- Add `english-conversation` to the English as an Additional Language ladder's `related_ladders` (its scope already names it) in the consolidation pass; ICON-MAP row `english-conversation,english-as-an-additional-language`.

## Ready to merge
Yes, as a Draft. The Safety Gate waits on Jordan; gates are ratified with the ladder, so this does not block merging a draft.
