# Review: Software Development 1.0.0 (new field ladder)

Reviewed 4 Dec 2026 by the Independent Review thread (did not write the draft). Pull request #29, branch `ladder/software-development`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (33/33), `node tools/check.mjs` (all pass, 9 ladders), `node site/build.mjs` (9 ladders, 77 rung pages) pass, before and after the fixes. All 47 URLs answer 200 except scouting.org (403 to scripts, loads in a browser, same as other ladders). automatetheboringstuff.com fails only for a bare curl, not with a browser user agent.
2. **Format.** 11 rungs, 55 can-dos (4/4/5/5/5/5/6/5/5/5/6). Every rung has head, hands and heart, 3–6 can-dos, and every can-do starts with "Can" and has a mentor check. IDs follow the pattern. New ladder, so 1.0.0 is correct. No ages, percentages or points. "Kids" is used and "children" never appears. No borrowed brand words. Credits read "First Rungs, founding maintainer", the same as every other ladder in the repo. No kid data.
3. **Sources spot-checked.**
   - CMU MSE: the page lists the program's areas (AI, specifications, requirements, management, quality, design) and says over half of graduates are senior engineers after five years. The dossier's claim matches.
   - GitLab Senior: the expectations are clear communication, vague requirements, quality for the team, coaching and mentoring, and leading process improvement. Rung 100 matches, and no wording is reused.
   - NY DOL apprenticeship: covers requirements, security threats in design, testing and deployment, and explaining to non-technical users. It runs about 1,000–2,000 hours, which fits rung 60 as "ready for a first job or apprenticeship".
   - U.S. DOL 1129CB: competency-based, an estimated 1 year, all under supervision. See finding 2.
   - OpenSSF LFD121: free, with a certificate of completion through the Linux Foundation.
   - College Board AP pages, CS2023 and the CSTA PDF all resolve.
   - ACM Code of Ethics: fetched again in review and blocked again, so it is still not cited (noted in the dossier).
4. **Originality.** Can-dos are written fresh. Concepts are shared with CSTA, AP and the apprenticeship work processes, but no lists or descriptor sentences are reused.
5. **Automation check.** Good. 50 heart owns AI-suggested lines, 90 sets the team's bar for AI code, and 100 judges code from people or AI. No typing-speed or syntax recall above 30.

## The placements asked about
- **First accepted open source contribution at 50, with Safety.** Right. It sits with team pull-request work and needs a public account and dealings with maintainers. Placing it at 30–40 would put younger kids among strangers for little gain. The safety entry had a gap: it did not cover private messages or moving to Discord, email or other chats, which is where the real risk of contact with strangers lies. It also said the mentor "can see" public conversations, but anyone can. **Fixed** (see below). The gate in `ops/FOR-JORDAN.md` has a concrete question, three options and a recommendation. It now also names the PR and the private-channel rule, and option (c) is labelled honestly as a change of timing only.
- **AP CSP at 40, AP CSA at 50.** Right. CSP is broad and introductory, while CSA is a first college programming course. Rung 50 asks a little more than CSA (maps, sets, trees, running-time growth), and the credential note says CSA is "about this rung for programming knowledge", which is honest. This is consistent with Reading (AP Lit at 60) and Leadership (55–60), because software's 100 sits far above school level.
- **Apprenticeship completion and bachelor's both at 70.** Keep both at 70. Rung 60 is "ready for a first job or apprenticeship", and completing one shows 70's production shipping under supervision. The bachelor's is credited for knowledge depth only, and the note says so. See finding 2.
- **Rung 60's six can-dos: move secure coding to 70?** No. Rung 60 is the first rung where the learner deploys a service for real users. Input validation, parameterized queries and keeping secrets out of code must come before that, not after (the rung's title says "safely"). Moving it would also give 70 six can-dos. Six is within the limit.
- **100 = senior, not staff/principal.** Mostly right, and staff and principal work is correctly placed in Beyond 100. Two places lean toward tech lead: 100 hands-2 (leads a group to ship on a plan they set) and 100 heart-1 (people they mentored now "lead work"). Both are within GitLab's senior expectations for a very capable senior, so I left them. StaffEng as a ways-to-learn link at 90 is harmless reading.

## Findings, ranked
1. **Safety gap at 50 (fixed).** Private and off-platform contact with strangers was not covered.
2. **The apprenticeship is about a year of supervised work (fixed in the note).** At 70 it stands for supervised production shipping, not 70's design note or substantial open source change. The credential note now says so. Expert reviewers may still put a one-year completion nearer 65.
3. **60 heart-2's mentor check required a disclosure to exist (fixed).** It now asks what they would do and who they would tell, and looks at a real report only if one exists. The example no longer has a kid emailing a site owner alone; they tell their mentor and use the site's security contact.
4. **The scale is steep above 70 (not blocking).** 50 to 70 covers college, and 70 to 100 covers about two years of work plus master's depth. This is the intended shape of a master-level 100 and matches the Reading note.
5. **ACM Code of Ethics still uncited (not blocking).** Add it to sources for the heart can-dos at 60, 80 and 100 when it can be opened.

## Fixes made
- `rungs/050.md`: the safety text (front matter and body) keeps contact with strangers on the project's public channels and says the mentor checks in.
- `rungs/060.md`: the heart-2 mentor check (front matter and body) and the "What it looks like" disclosure example.
- `ladder.yaml`: the apprenticeship credential note.
- `ops/FOR-JORDAN.md`: the Safety Gate entry now names PR #29, has the updated wording and sharper options.
- `docs/dossiers/software-development.md`: added that the ACM Code of Ethics is still uncited.

## Ready to merge
Yes, as a Draft, once Jordan rules on the Safety Gate (or the Coordinator merges with the gate pending, as with Smoothie Making).
