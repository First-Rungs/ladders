# Review: Debate and Rhetoric 1.0.0 (field ladder, new draft)

Reviewed 4 Dec 2026 by the Independent Review thread (did not write the draft). Pull request #72, branch `ladder/debate-and-rhetoric`.

**Verdict: PASS WITH FIXES** (as a draft). No rulings needed.

## Checks
1. **Build and tests.** `npm ci`, `npm test` (42 pass, 0 fail), `node tools/check.mjs` (42 ladders, all pass) and `node site/build.mjs` (411 rung pages) pass before and after fixes and after merging main.
2. **Format.** Eleven rungs, 0 to 100 by tens, 55 can-dos (5 or 6 per rung, never more than 6), head, hands and heart on every rung, every can-do starts with "Can" and has a mentor check. IDs `debate-and-rhetoric-<rung>-<facet>-<n>` (plain id; no skill ladder holds the name). New ladder, so 1.0.0 is right. No ages, percentages, points, "children" or borrowed brand words in rung text; no kid data; founding maintainer credit matches the other ladders. Safety: none needed (no physical risk); each page carries the ordinary-care note on recording and youth protection. No conflict markers.
3. **Icon.** `icons/debate-and-rhetoric.svg` (two podiums facing each other with a green exchange arc) follows `brand/ICONS.md`: 48 canvas, ink stroke 2.25, round caps and joins, no fills, one green idea (the arc and its two arrowheads), `<title>Debate and Rhetoric</title>`. Rendered at 64 and 24 px beside Public Speaking (one podium with sound waves), Running a Meeting, Leadership, Teaching and the Language & communication family icon (two speech bubbles): reads at 24 px and is not confusable. `brand/ICON-MAP.csv` row present.
4. **Links.** All URLs answer 200 to curl except the Open Library work for Thank You for Arguing (timed out; same ID an earlier review matched to its title) and ncfl.org/about.html (429 rate limit on the second request; 200 earlier in the run). The nightly link check should confirm both.
5. **Sources spot-checked (page and PDF text).**
   - **CMU MA in Rhetoric:** objectives include using the field's vocabulary, deploying rhetorical theories to describe, explain or critique communication, and applying research methods. Matches rung 100 head-1 and the dossier; wording not reused.
   - **NDT Standing Rules (Nov 2013):** at most 78 qualifying teams; teams at 5-3 or better reach elimination rounds. Matches the rung 90 note and the dossier.
   - **NFHS Level 1 Speech and Debate Credential:** four required courses (Adjudicating Speech and Debate, Implicit Bias, Protecting Students from Abuse, Student Mental Health and Suicide Prevention), two from a coaching list and at least two from a safety list; NFHS speaks of "eight of these courses". Matches.
   - **NSDA Professional Development:** Level 2 coaching endorsement needs three years of coach membership; Level 3 needs five years and 1,500 coaching merit points; Judge Accreditation is self-paced online modules. Matches the 60 and 80 placements and the past-100 note.
   - **UNA-USA Model UN** (added, see findings): Model UN as a simulation where students speak for another country's ambassador on UN policy; UNA-USA and its chapters run Model UN conferences.
6. **Originality.** Can-dos and pages are First Rungs' own words. The WUDC judge picture (rung 80 head-2) and the Common Core argument strands (0 to 50) are paraphrased in a few words, not copied. No NSDA guide text reused.
7. **Automation check.** Sound: case drafting is never the top skill; 40 checks sources, 90 directs AI preparation and checks every claim and citation, 100 explains how AI persuasion changes public argument and proposes rules.

## Points checked hardest
- **Rung 100 depending on tournament results (fixed).** `debate-and-rhetoric-100-hands-1` read "reach elimination rounds at a national or world championship". Elimination rounds depend on bracket, draw, partner and how many teams a school can send, so a fully capable debater can miss them and the can-do became a results gate. Rewritten as capability (prepare a season's topic or any impromptu motion, answer new arguments, hold their own in close rounds against the strongest teams before experienced panels); elimination rounds at NDT, CEDA nationals, APDA nationals (added; it was in the can-do but missing from the credential) or WUDC are now an explicit example credential, not a requirement, in the rung page and the crosswalk.
- **NDT qualification at 90 (fixed the same way).** `debate-and-rhetoric-90-hands-1` read "Can qualify for a national collegiate championship". Rewritten as debating on even terms with national-championship-level teams across a full tournament; NDT qualification stays at 90 as the example credential, and a major international BP break is named as alternative evidence in the mentor check. The 78-team cap makes NDT qualification a fair 90 marker.
- **No duplication with Public Speaking.** Checked against Public Speaking 40, 50, 80, 90 and 100. Its structured-debate can-do (50), public debate before an audience and moderating (80), speaker coaching (80, 90, 100) and fair moderating (80) are not repeated: Debate 50 is a full tournament on both sides plus weighing and the final-speech choice; Debate 80 coaches a debate team through a season on a topic and judges by a format's standard; Debate 90 designs deliberation formats rather than running events; Debate 100 builds a program that lasts rather than coaching individuals to results. Closest pair: Debate 100 head-1 (master's-depth study of a body of public argument with a finding of one's own) and Public Speaking 100 head-1 (master's-depth critique of a speech or speaker's work). Distinct enough for a draft (object of study and original finding differ); an expert may want each to name the other.
- **Public Speaking 40 prerequisite at rung 50.** Uses the exact key `{ladder: public-speaking, rung: 40}`; the ladder and rung exist; the check passes.
- **Model UN at 50 (fixed).** Was named without a source. Cited to UNA-USA's Model UN page in `ladder.yaml` sources, the dossier and a rung 50 ways-to-learn entry. No credential mapped. The un.org Model UN pages answered 403.
- **NSDA Honor Society degrees.** Notes only (ladder.yaml source note, rung 50 credential parenthesis, dossier); not mapped, as Public Speaking's review ruled.
- **Good faith and steelmanning in the heart can-dos.** Strong: one heart can-do on every rung, building from hearing the other side (10) through steelmanning so the opponent agrees (50), conceding a point (60), arguing the opposed side at full strength (70), deciding against one's own view as a judge (80), acting on unfairness (90), to publicly changing a position and never misquoting or inventing evidence (100). Each is observable through a named mentor check.

## Findings, ranked
1. **Rung 100 competing can-do was a results gate (fixed).** As above.
2. **Rung 90 competing can-do was a results gate (fixed).** As above.
3. **Model UN uncited (fixed).** As above.
4. **APDA nationals missing from the rung 100 credential (fixed).** Added to credential name and issuer.
5. **Debate 100 head-1 sits close to Public Speaking 100 head-1 (minor, noted).** Not changed.
6. **Two links unconfirmed this run (minor).** Open Library (timeout) and ncfl.org/about.html (rate limit); nightly link check.

## Fixes made
- `ladders/debate-and-rhetoric/rungs/090.md`: hands-1 text and mentor check; NDT credential marked as an example; evidence and example text.
- `ladders/debate-and-rhetoric/rungs/100.md`: hands-1 text and mentor check; championship credential marked as an example, APDA nationals added; evidence text.
- `ladders/debate-and-rhetoric/rungs/050.md`: UNA-USA Model UN ways-to-learn entry.
- `ladders/debate-and-rhetoric/ladder.yaml`: 90 and 100 crosswalk entries reworded as examples (APDA added); UNA-USA Model UN source.
- `ladders/debate-and-rhetoric/CHANGELOG.md`, `docs/dossiers/debate-and-rhetoric.md`: updated to match.
- `ops/LOG.md`, `ops/QUEUE.md`: verdict recorded.

## Ready to merge
Yes, as a Draft. Nothing blocks merging; no rulings for Jordan.
