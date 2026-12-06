# Review: Law 1.0.0 (field ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Branch `parallel-09/law`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (237 pass, 0 fail), `npm run check` (all checks passed), `node site/build.mjs` (484 ladders, 3876 rung pages), before and after fixes. `api/_ladders.js` unchanged. Files touched: `ladders/law/`, `docs/dossiers/law.md`, `docs/reviews/law.md`, `icons/law.svg`, plus the one approved `law` line at the end of `catalog/field-interests.csv` (Jordan approved; left as drafted).
2. **Format.** Fourteen rungs (every multiple of 10 plus 5, 15 and 25), 3 to 5 can-dos per rung (after the fix at 25), head, hands and heart on every rung, IDs `law-<rung>-<facet>-<n>`, every can-do starts with "Can" and has a mentor check, required headings present, prerequisites and next chain 0 to 100. `who_masters` and `workforce_entry` present.
3. **Sources.** Opened with the fetch tool: NFPA home page (names CRP and RP only), NFPA "PACE and PCCE Information" (PCCE leads to CRP and is for early-career and entry-level paralegals; PACE leads to RP and is for experienced paralegals with a full paralegal education and years of practice; both need education and experience), and the Law merit badge page (served a stored event announcement again, not the requirements: placement at 30 stays unverified). Other sources were not reopened (unverified here; the drafter's dossier records them opened or reused from live ladders).
4. **Catalog row.** The six codes in the `law` field-interests line (23-1011.00 Lawyers, 23-1022.00 Arbitrators, Mediators and Conciliators, 13-1041.00 Compliance Officers, 11-1031.00 Legislators, 19-3094.00 Political Scientists, 13-2061.00 Financial Examiners) all exist in `catalog/careers.csv`. Lawyers and mediators fit closely, compliance and legislators fairly; political scientists and financial examiners are the weakest fit and stand in for paralegals, judges, law clerks and law teachers until those careers are added (already in the follow-ups). Not changed.
5. **Originality.** Can-dos and pages are First Rungs' own wording; no merit badge, NFPA, NALA, LSAC or NCBE text reused; the merit badge is cited only as a credential.
6. **Automation check.** Sound: rung 40 checks AI-suggested quotations, rung 70 directs AI drafting and research tools and checks every citation, rung 90 checks the quality of AI-drafted team work, rung 100 improves how an institution uses AI. The catalog note (paralegal and document review highly AI-exposed) is reflected at 50 and 70.

## Points checked hardest
- **Calibration.** 80 independent practice, 90 senior partner, general counsel or trial judge, 100 appellate judge, leading scholar or head of a major legal institution; LSAT at 60; JD, MPRE and bar admission at 70 (base license at the bottom of the 70 to 80 band, as ruled for licensed fields); paralegal path NFPA PCCE 50, NALA CP 60, NFPA PACE 70, each marked "not a law license". Against neighbours: Civics and Government places its first job at 70 and Criminal Justice and Corrections at 60, both entry roles needing more than law's legal-assistant work at 50, which fits FIRST-JOB.md's rule that licensed professions place the paid pre-license role. Rungs 0 to 30 run parallel to Civics and Government and Criminal Justice (rule versus law at 10, rights at 15 and 30, court watching at 25 to 30) without copying them, and to Debate and Rhetoric's assigned-side argument at 25 to 30. Sound.
- **`who_masters`.** Basis careers match the `law` row in `catalog/field-traits.csv` (23-1011.00, 23-2011.00). Leads with the two most distinctive styles (Intellectual Curiosity +0.99, Integrity +0.89) and adds Attention to Detail, Achievement Orientation and Cautiousness, with plain names from `catalog/work-styles.csv`. Each habit names rungs whose can-dos match. "Tend to" framing; no fixed-gift words. Sound.
- **`workforce_entry`.** Rung 50, legal assistant or paralegal, `rung-text`: rung 50's summary, hands-1 and evidence describe the role. Matches FIRST-JOB.md (licensed profession, paid pre-license role). Sound.
- **No legal advice.** The scope, every rung's Safety section and parent notes at 20, 25, 30 and 50 say the ladder never gives legal advice and point to a licensed lawyer, legal aid or the state bar's lawyer referral service. Rung 80's client advice is a licensed lawyer's work. Sound.
- **Legal accuracy.** Mostly correct (criminal versus civil, appeals, offer, acceptance and consideration, negligence, sources of law, first-year subjects, LSAT with Argumentative Writing, MPRE, NextGen roll-out). Four points overstated or US-only as universal; fixed (findings 1 to 4).
- **Rungs 0 to 30 breadth.** Rules and fairness, accounts of events, lawmaking, rights and duties, courts and appeals, agreements, fact versus opinion, rule-to-facts reasoning, mock trial roles, Bill of Rights cases, court watching, interviews and where legal help comes from. Mock Trial has clear targets at 25 and 50. Knowing Your Rights had only 15 and 30 (constitutional rights); a can-do on everyday rights and trusted public sources was added at 25 (finding 5).
- **Safety.** No hands-on risk; no gate. Court visit, interview and paid-office parent notes follow the Criminal Justice and Corrections rung 30 pattern. No Safety Gate entry needed.
- **Voice.** "The learner" throughout, no kid/kids, no ages, percentages or points; one hype word fixed (finding 6).

## Findings, ranked
1. **Lawyer-only advice and representation overstated (fixed).** Rung 50 head-2 said "only a licensed lawyer may give legal advice or represent a client in court". Several states now license legal paraprofessionals for limited advice and appearances, and some agencies admit non-lawyer representatives. Now "with narrow exceptions set by each state, reserved for licensed lawyers"; rung 30's mentor check softened to match.
2. **Bar exam and JD crosswalk implied one national route (fixed).** The bar credential named only the UBE or NextGen; it now names the state's own bar exam, the UBE in most jurisdictions, or NextGen where adopted. The JD note now says most states require an ABA-approved JD and a few accept other routes (state-accredited schools, supervised law office study). MPRE note: "nearly every US jurisdiction". Dossier updated.
3. **NFPA credentials unverified and missing from rung pages (fixed).** PCCE (CRP, entry level) and PACE (RP, experienced) confirmed on NFPA's PACE and PCCE page; crosswalk now links that page, NFPA added to sources, PCCE added to rung 50 credentials and PACE (paralegal path, not a law license) to rung 70 credentials and evidence.
4. **US-only stated as universal (fixed).** Rung 15 (signature or veto), 30 (Bill of Rights) and 40 (state and federal courts) now add the learner's own country's system, as Civics and Government does. The scope already says US law comes first.
5. **Knowing Your Rights had little to count toward on 0 to 30 (fixed).** Added `law-25-head-2`: names everyday settings where rights come up (school, shopping, online, being stopped by police) and finds a trusted public source, with a no-legal-advice parent note.
6. **Hype word (fixed).** Rung 90 Not yet: "Brilliant" became "Strong".
7. **Law merit badge requirements unverified (open, minor).** The issuer page served an event announcement on both fetches; placement at 30 is by known topics and stays a proposal.
8. **Field-interests Holland code (open, Coordinator).** The `law` row in `catalog/field-traits.csv` averages C 4.94, E 4.72, I 4.71, so CEI would follow the data more closely than ECI; the approved row was left as is.

## Fixes made
- `ladders/law/ladder.yaml`: NFPA PCCE and PACE crosswalk entries (names, URL, notes), JD, MPRE and bar exam notes, NFPA source added.
- `ladders/law/rungs/015.md`, `030.md`, `040.md`: own-country wording; rung 30 mentor check.
- `ladders/law/rungs/025.md`: new can-do `law-25-head-2`, parent note, summary.
- `ladders/law/rungs/050.md`: head-2 accuracy; PCCE credential and evidence wording.
- `ladders/law/rungs/070.md`: PACE credential and evidence on the paralegal path.
- `ladders/law/rungs/090.md`: hype word.
- `ladders/law/CHANGELOG.md`, `docs/dossiers/law.md`: review fixes and NFPA source recorded.

## Ready to merge
Yes, as a Draft. No Safety Gate. Findings 7 and 8 go to the Coordinator as follow-ups.
