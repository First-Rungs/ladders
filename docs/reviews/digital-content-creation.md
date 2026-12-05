# Review: Digital Content Creation 1.0.0 (field ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #295, branch `parallel-10/digital-content-creation`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `npm run check` (225 ladders, all pass) and `node site/build.mjs` (225 ladders, 1815 rung pages) pass after fixes. `api/_ladders.js` is unchanged.
2. **Format.** Field ladder with rungs 0, 5, 10, 15, 20, 25, 30 and every ten to 100; the finer rungs at 5, 15 and 25 follow wave-two note 4 (extra care on 0 to 30). Every rung has 3 to 4 can-dos with head, hands and heart; IDs follow `<id>-<NN>-<facet>-<n>`; every can-do starts with "Can" and has a mentor check. No ages, percentages, points, "kid(s)", Patrol Family words or hype. Required headings present. Livestreaming by minors is left out, as WAVE-2.md directs.
3. **Sources opened (5 pages).** FTC COPPA page: confirmed it is the parents' page ("What Parents Should Know") and that COPPA covers children under 13. YouTube Help: the page is titled "Supervised teen account" (not "Supervised experiences for teens"); it links a teen's account to a parent's, for teens 13 to 17 in most regions, and teens may upload; title corrected. FTC Disclosures 101 for Social Media Influencers: confirmed it covers paid and free or gifted products. HubSpot Academy Content Marketing Certification Course: free, with one certification exam, covering strategy, storytelling, promotion and measurement; the rung 60 crosswalk is fair. Be Internet Awesome for educators: Google's curriculum with iKeepSafe, with the Interland game. Unverified (already live in other ladders, not reopened): Common Sense Media and Education, Creative Commons licences, U.S. Copyright Office Fair Use Index and AI page, Crash Course Navigating Digital Information, Audacity.
4. **Originality.** Can-dos and bodies are First Rungs' own wording; nothing is copied from the FTC, YouTube or HubSpot pages. HubSpot is named only as a credential issuer, with no endorsement implied.
5. **Icon.** `icons/digital-content-creation.svg` meets brand/ICONS.md: 48 viewBox, ink `#14181F`, stroke 2.25, round caps and joins, no fills, one Rung Green idea (the play button), `<title>Digital Content Creation</title>`, padding of 4 or more. Rendered at 64 and 24 px beside Filmmaking (clapper), Broadcasting and Podcasting (microphone), Photography (camera), Web Development (browser) and Digital Illustration (monitor and pen): distinct from all. The play triangle was nudged one unit right so it sits optically centred.

## Points checked hardest
- **Rung 100 calibration: right after a wording fix.** Rung 100 asks for recognised work across formats, standards others adopt, leading a team through change and reach used in the audience's interest: a highly capable early-career creator or content lead, not a long career. Rung 90 (a team of about six, a multi-year plan) and 80 (bachelor's depth in media or communication) step up to it fairly. The summary read awkwardly ("creates at master level for a highly capable early-career professional") and did not name master's depth, which PACKET.md asks of knowledge fields; it now does, in line with Broadcasting and Podcasting 100.
- **Safety entries name real can-dos.** Every `can_do` in a safety list exists on its own page (20-hands-1, 20-heart-1, 30-hands-1, 30-hands-2, 40-head-1, 40-hands-1, 50-hands-1, 50-hands-2).
- **Safety Gate pattern.** The draft follows the Esports and Game Development pattern that WAVE-2.md note 6 names (those entries sit in `ops/parallel-200/batch-08.md` under Held for Jordan, not yet in ops/FOR-JORDAN.md). It was thinner than its sibling Broadcasting and Podcasting rung 35 (a parent approves each episode, comments off or to the parent, a minor guest needs their own parent's agreement) and Web Development rung 20 (a parent approves each page). Those lines are now written in.
- **Automation check.** AI now captions, drafts copy and makes images routinely. Rung 25 already asks the learner to say how AI helped; captions are now "check and correct automatic captions", and rung 60's second hands can-do now asks the learner to judge AI drafts against facts and voice.

## Findings, ranked
1. **Safety Gate thinner than its siblings (fixed).** Rung 20 now has a parent agreeing to each piece before it goes public, another minor appearing only with their own parent's agreement, comments off or to the parent and no private messages, with a second entry on 20-heart-1 (comments). Rung 30 adds collaborators known to the school, club or family (30-hands-2). Rung 40 adds public-only replies and offers routed to the parent (40-hands-1) and a line on state laws about minors' earnings from online content.
2. **Rung 50 had no safety entry (fixed).** Producing for an outside organisation and moderating its messages put a minor in contact with adults and threats. A parent now agrees to each organisation, sees its contact and receives any pay, and a named adult at the organisation handles every escalated threat. This is a safety entry, not a new gate (Photography 50 pattern).
3. **A certificate was a can-do (fixed).** Rung 60 hands-2 required earning an industry certificate, which contradicted the crosswalk's "Readiness, not requirement". It is now a can-do on distribution and measurement plans and judging AI drafts; the certificate stays in `credentials` and the crosswalk, and Summary and Evidence say it is not required.
4. **Rung 30 account wording (fixed).** hands-1 allowed only school, club or parent-managed accounts, while rung 20 also allows a supervised account within the platform's rules; now aligned.
5. **YouTube source title wrong (fixed)** in `ladder.yaml` and rungs 20 and 30.
6. **Rung 25 captions (fixed),** reframed toward checking automatic captions.
7. **Rung 100 summary (fixed),** as above.
8. **Minor, not changed.** Rung 50 heart-1 (account security) is more hands than heart; an expert may move it in a minor version. "organisation" and "licences" spelling: no house rule yet.

## Fixes made
- `ladders/digital-content-creation/rungs/020.md`, `030.md`, `040.md`, `050.md`: safety entries and Safety sections as in findings 1, 2 and 4.
- `ladders/digital-content-creation/rungs/025.md`: captions can-do reframed.
- `ladders/digital-content-creation/rungs/060.md`: certificate can-do replaced; Summary and Evidence.
- `ladders/digital-content-creation/rungs/100.md`: Summary.
- `ladders/digital-content-creation/ladder.yaml`: YouTube source title and note.
- `docs/dossiers/digital-content-creation.md`: rung 60 anchor, the review's safety additions, pages the review opened.
- `icons/digital-content-creation.svg`: play triangle centred.

## Safety Gate for Jordan
**Digital Content Creation (draft, field ladder, PR #295): publishing and money while a minor, at rungs 20, 30 and 40.** As written after review: accounts are made within each platform's own sign-up rules; below its minimum sign-up requirement (often thirteen, because of COPPA) work is shared only through a parent-managed account; a parent sets privacy, comment, message and spending controls and agrees to each piece before it goes public; no personal details; another minor appears only with their own parent's agreement; comments are off or go to the parent, with no private messages or off-platform chats and no meetings with anyone from online (20, 30); collaborators are people the school, club or family knows (30); any sponsorship, gift, affiliate link or income is arranged and held by a parent or guardian, who signs any agreement and follows state law, and is always disclosed (40). Options: (a) approve as written (Esports and Game Development pattern); (b) as (a), plus no public posting at all below the platform's minimum sign-up requirement, even through a parent-managed account; (c) as (a), plus no sponsorship, gifts or income at all while a minor. Recommendation: (a). It is the pattern WAVE-2.md note 6 already names for all online publishing, it matches the Broadcasting and Podcasting 35 and Web Development 20 gates, and it keeps money with the parent as the Entrepreneurship and Illustration gates do. (b) would make rung 20 unreachable for younger learners in a ladder whose skills (Online Video Making, Blogging) count toward it, and every piece already goes public only with a parent's agreement; it is a fine stricter choice for a family. (c) cuts against the money pattern used elsewhere, and rung 40 asks the learner to understand disclosure, not to earn. Suggested question: "Approve the Digital Content Creation publishing and money gate as written, add no public posting below the platform's minimum age, or add no income while a minor?"

## Follow-ups
- Coordinator: move this gate into ops/FOR-JORDAN.md with the Esports and Game Development entries at consolidation.
- `brand/ICON-MAP.csv`: add `digital-content-creation,digital-content-creation`. When Online Video Making gets its own icon, avoid a second play button on a screen.

## Ready to merge
Yes, as a Draft. The Safety Gate waits on Jordan; gates are ratified with the ladder, so this does not block merging a draft.
