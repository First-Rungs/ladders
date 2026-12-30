# Review: Genetics and Molecular Biology 1.0.0 (new field ladder)

Written by the Independent Review (did not write the draft), on branch `ladder/genetics-and-molecular-biology`, 24 Dec 2026. Queue item C43, catalog priority 3, coverage gap rank 16, Sciences & math. Also covers the patch bumps to Lab Safety and Technique 1.0.1 (now counts toward rung 30 here), Chemistry 1.0.3 and Medical Laboratory Science 1.0.1 (scope sentences), the catalog and coverage rows, and the new Safety Gates item in `ops/FOR-JORDAN.md`.

**Verdict: PASS WITH FIXES** (one small format fix: the two neighbour scope sentences edited in Chemistry and Medical Laboratory Science had been left as over-long lines inside their folded `scope:` blocks, and are rewrapped to the files' usual width. The parsed text is unchanged and no can-do changed. The three new or adapted Safety Gates stay held for Jordan, as the draft says, and do not block a Draft.)

## Checks

- `npm test`: 424 of 424 pass on the draft and again after the fix.
- `npm run check`: all checks passed on the draft and after the fix (686 ladders; 48 field ladders still have no first-job marker, not this one).
- `node site/build.mjs`: built 686 ladders and 5,609 rung pages after the fix. GitHub answered 401 to the request and adopt counts, so those were skipped. The build left `api/_ladders.js` and every other tracked file unchanged.
- `node tools/internal-links.mjs`: 414,254 links on 8,886 pages, none broken.
- **Links.** All 52 unique addresses in `ladder.yaml`, the rung files and the dossier were requested with curl (GET, browser user agent, following redirects).
  - 50 answered 200. The Open Library search for *Molecular Biology of the Cell* timed out at first and answered 200 on a retry.
  - `ascp.org` (MB(ASCP)) answered 403 with a bot-check page; the crosswalk note and the dossier already say ascp.org refuses automated link checks, as on Medical Laboratory Science. Not a broken link.
  - Every credential link was among the 52.
- **Line endings.** The three CRLF coverage files (`cip-coverage.csv`, `esco-coverage.csv`, `soc-coverage.csv`) keep the same carriage-return count as on main (2,326, 3,044 and 1,017); every edited row kept its CRLF. No other changed file had carriage returns before or after.

## Points checked hardest

1. **Calibration.** 100 is a highly capable researcher at the depth of a strong research master's graduate (or a doctoral student past candidacy) who designs, carries out and defends original research, with the doctorate and ABMGG clinical certification beyond 100. That is the PACKET's knowledge-field rule, and it is how Biology, Chemistry and Bioinformatics set their tops.
   - **Steps are even:**
     - 0: before the first look at DNA
     - 10: kitchen DNA, inherited versus learned traits, a trait table
     - 20: Punnett squares, a DNA model, two generations of Fast Plants
     - 30: central dogma, pedigrees, a first dye or prepared-DNA gel after the bench sign-off
     - 40: class-lab transformation, PCR and BLAST (high school biotechnology)
     - 50: a student-designed, reviewed investigation with statistics (end of Foundations)
     - 60: introductory college genetics, primer design, sequencing traces
     - 70: bench work in a molecular lab (first job)
     - 80: an independent project at bachelor's breadth
     - 90: a research proposal, judging AI tools, running a project
     - 100: defending original research, leading a small team, owning data ethics

     No leap stands out. 30 to 40 is the biggest step at the bench (first live bacteria and recombinant DNA), and it has its own gate.
   - **Against neighbours.** AP Biology 60, USABO at 50/60/70, ISEF fair award 50 and finalist 70, bachelor's 80, research master's 100 and first job 70 all match Biology. iGEM at 60 matches Bioinformatics. MB(ASCP) at 80 matches Medical Laboratory Science's ASCP categorical certifications (MLS(ASCP) at 80). Science Olympiad Heredity (Division B) at 40 and Designer Genes (Division C) at 50 follow Biology's Division B and C placements.
   - **First job at 70.** The roles (research technician, molecular biology laboratory assistant, biotechnology technician) and the basis (community college biotechnology certificate, BACE) sit honestly at 70; the note says O*NET puts Biological Technicians in Job Zone 4, so many are hired with a bachelor's (80). Biology makes the same call. Reasonable; the dossier leaves it as an open question for an expert.
   - **Credentials checked against fetched pages:**
     - **BACE.** Biotility presents it as industry-recognized and confirming readiness for research, manufacturing and quality control roles. The note is accurate.
     - **ASBMB exam.** Offered to students in accredited programs in their junior or senior year; questions at foundational and advanced levels. Accurate.
     - **Kansas State Genetics M.S. outcomes.** Formulating genetic hypotheses, designing experiments and testing predictions, a defended thesis, authorship on publications. The crosswalk note's summary is accurate and calls it one example, not the standard.
     - **Regeneron ISEF PHBA rules.** Culturing even BSL-1 organisms at home is prohibited; all rDNA studies with BSL-1 organisms, commercial kits included, need prior review and at least a BSL-1 lab under a Qualified Scientist or Designated Supervisor; nothing above BSL-2; toxin genes prohibited. The rung 40 gate and the `sources` note describe these correctly.
2. **Can-dos.** There are 53 (20 head, 20 hands, 13 heart). All start with "Can", each has one mentor check, and every rung has 3 to 6 with head, hands and heart present. IDs follow the pattern and match file, rung and facet (`npm run check`).
   - Each is yes/no observable.
   - Heads are knowledge and judgment: inherited versus learned, Punnett squares, the central dogma, pedigrees, gene regulation, the tools, statistics, college genetics, primary papers, choosing genetic approaches, proposals, judging AI output, a thesis defense.
   - Hands are doing: kitchen DNA, trait tables, models, growing plants, gels, transformation, PCR, BLAST, primer design, trace reading, bench protocols, strain keeping, sample QC, an independent project and its analysis, running a project, leading a team. 90-hands-1 (booking instruments, ordering reagents, keeping strains and data findable) is the most administrative hands can-do, but it is real lab practice at that rung.
   - Hearts are conduct: kindness about inherited differences, honest counts, genetic privacy, respectful debate, consent, honest presentation, the lessons of eugenics and Henrietta Lacks, reporting failures at once, teaching without taking over, raising misuse, fair peer review, responsibility for human genetic data.
   - **Wording.** No ages, percentages, points, "kid"/"kids" or fixed-gift words (grep and check 9). Rung 0 is "Before the first look at DNA", which names rung 10's first achievement. Rung 100 is "Leads and defends original genetics research" (six words, no "master level").
   - **who_masters.** Built from the replaced `catalog/field-traits.csv` row (six careers, basis copied correctly): attention to detail, intellectual curiosity, integrity, cautiousness and innovation. These are the row's top styles plus its two most distinctive ones (curiosity and innovation); dependability (2.53) is left out and integrity (2.18) is listed just ahead of cautiousness (2.2), both small judgment calls. Every how-it-grows sentence matches the rung it names (checked 10, 20, 30, 50, 60, 70, 80 and 90), and habits are framed as practiced, not given.
3. **Originality.** I ran a seven-word overlap scan of `ladder.yaml`, the CHANGELOG and all eleven rung files against seven fetched source pages: Kansas State Genetics outcomes, University of Toronto M.Sc. statement, Learn.Genetics extraction how-to, ISEF PHBA rules, Biotility BACE, ASBMB exam and Amgen Biotech Experience.
   - The only shared runs are names and titles: "Department of Molecular Genetics, University of Toronto", "How to Extract DNA from Anything Living" (a way-to-learn title) and "American Society for Biochemistry and Molecular Biology".
   - The rung 10 kitchen activity names an outcome (white strands appear) and the adult's role; it does not reproduce Learn.Genetics' steps or quantities. The rung 100 can-dos cover the same ground as Kansas State's outcomes in different words and structure.
4. **Automation check** (PACKET authoring order):
   - 60-hands-1 uses primer design software and checks its output for unwanted matches before anything is ordered.
   - 70-hands-3 decides whether a sample is fit to send on from instrument readings.
   - 80-hands-2 checks every step of AI-drafted analysis code.
   - 90-head-2 judges predicted structures, designed guide RNAs and variant-effect scores against experimental evidence and decides when to trust them.
   - 70-hands-1 (following protocols for extraction, PCR, qPCR, gels and sequencing prep) is the one can-do liquid handlers already do in high-throughput labs; in most research and teaching labs it is still hand work, and the can-do's weight is on exactness and records. Passes; noted as a follow-up for the expert reviewer.
5. **Safety.**
   - **Tiers.** There are 11 entries: 8 gates and 3 parent notes.
     - 3 new or adapted gates: 10-hands-1 (kitchen rubbing alcohol), 40-hands-1 (class-lab recombinant DNA, PCR and gels), 80-hands-1 (research genetic engineering and cell work, adapted from Biology 70).
     - 1 applying gate: 40-hands-2 (PCR and a gel, applies 40-hands-1 on the same rung; it is a separate risky can-do, so this is not the "follows another rung's gate" case the PACKET warns against).
     - 4 reused gates: 30-hands-1 (Lab Safety and Technique `ready-for-the-bench`), 70-hands-1 and 70-hands-2 (Biology 70), 90-hands-1 and 100-hands-1 (Biology 100).
     - 3 reused notes: 50-hands-1 (Biology 50), 50-heart-1 (Bioinformatics 35), 100-heart-1 (Bioinformatics 100).

     The dossier, the CHANGELOG and FOR-JORDAN name the same entries and the same three held gates. Only the count of reused entries is off: FOR-JORDAN says 7, the dossier "7 entries on 8 can-dos", but both list eight entries (follow-up 3).
   - **Reused wording.** I checked each claimed "word for word" reuse against the source rung files: the Lab Safety and Technique bench gate, Biology rung 50 note, Biology rung 70 microbe gate, Biology rung 100 research gate, Bioinformatics rung 35 and rung 100 notes. Each is reproduced character for character, followed only by a sentence that names its source or narrows it to this ladder.
   - **Tier choices.** Every gate sits on a hands can-do that does the risky thing (flammable and poisonous alcohol; glassware, heat, chemicals and gel power supplies; live bacteria, plasmids, stains and ultraviolet light; research biosafety). Head and heart can-dos about consent, misuse and ethics carry no gate; the two genetic-data entries are correctly notes. The kitchen gate (10-hands-1) is the cautious choice the PACKET asks for when unsure, and Chemistry gates its own kitchen steps.
   - **No uplift.** No rung page gives a protocol, quantity, organism, construct or condition for hazardous work. Every bench can-do names an outcome a supervisor can watch; organisms are "harmless laboratory strains" chosen by the teacher; the scope and the rung 80 gate stop student work at biosafety level 2 and exclude select agents, toxin and disease-agent genes, human embryo editing and organisms meant for release; no culturing, transformation or gene editing at home at any rung while a minor. The rung 90 heart can-do builds the habit of raising possible misuse with a biosafety committee. The kitchen DNA activity is the standard school and museum activity and carries no hazard beyond the alcohol, which the gate covers.
   - **FOR-JORDAN.** `git diff ops/FOR-JORDAN.md` shows one added line (1 insertion, 0 deletions) and no earlier item touched. It is a concrete question with three options ((a) approve all three, (b) kitchen activity as a note, (c) classroom transformation as teacher demonstration only) and a recommendation, (a), with reasons. I agree with (a).
6. **Neutrality.** `grep -i patrol` finds nothing in the ladder, rungs, CHANGELOG or dossier. Credit is "First Rungs, founding maintainer (drafted with AI)". `npm test` passes, including its neutrality checks. Sponsors: the Amgen Biotech Experience entry names its funder in the title and is a program, not a sponsor of First Rungs; miniPCR is labelled "kit maker". Both `sponsor: false`, which is right.
7. **Icon.** `icons/genetics-and-molecular-biology.svg` was already in the repository (redrawn in icons batch 16), `brand/ICON-MAP.csv` has `genetics-and-molecular-biology,genetics-and-molecular-biology`, and the ladder sets `icon: genetics-and-molecular-biology`.
   - **Style:** viewBox 0 0 48 48, ink `#14181F` at 2.25, round caps and joins, `fill="none"`, `<title>Genetics and Molecular Biology</title>`.
   - **Picture:** an ink double helix tilted on the diagonal with four green base pairs, the one green idea. No text.
   - **Rendered:** at 64 and 24 px beside Bioinformatics, Biology, Microbiology, Chemistry and Medical Laboratory Science. It reads. Bioinformatics also uses a helix, but inside braces and with the helix itself green, so the two are told apart at 24 px. The rotated strand ends come within about 2 units of the top and bottom edges, under the "about 4" in ICONS.md (follow-up 5; not part of this change).
8. **Catalog and coverage.**
   - `catalog/catalog.csv`: the existing row gains CIP codes, youth programs and a note; columns intact.
   - New rows in `field-interests.csv` (ICR, six careers) and `field-riasec.csv`; the `field-traits.csv` row is replaced with the six-career averages. 29-9092.00 Genetic Counselors is added to `careers.csv`, `career-interests.csv` and `career-traits.csv`; all six careers exist in `careers.csv`.
   - SOC: Geneticists and Molecular and Cellular Biologists planned → covered (direct); Biochemists and Biophysicists and Genetic Counselors → covered (partial), with notes that match the scope. ESCO: geneticist (direct) and immunologist (partial). CIP: this ladder becomes the live ladder for 26.0204, 26.0210, 26.0801–26.0807, 26.0899, 26.1201 and 51.0914; 26.0202, 26.0205 and 26.0299 stay with Chemistry. `counseling-and-social-work` exists. All rows keep their column counts.
9. **Neighbour patch bumps.** Each changes only the version, scope sentences, `feeds` or `counts_toward`, and a CHANGELOG entry. No rung file changed, so no can-do or ID changed. Lab Safety and Technique's `counts_toward` rung 30 matches rung 30's prerequisite `lab-safety-and-technique` `ready-for-the-bench`, and `npm run check` accepts it.

## Fixes made

1. **Scope line wrapping** in `ladders/chemistry/ladder.yaml` and `ladders/medical-laboratory-science/ladder.yaml`. The edited sentences ran to about 120 characters on one line inside the folded `scope: >` block; they are rewrapped to the width of the lines around them. Parsing both files before and after gives the same scope text. No version change needed (the patch bumps already in the draft cover it).

## Follow-ups (not blocking a Draft)

1. **Expert placement questions** (also in the dossier): 100 at research master's depth rather than doctoral; first job at 70 against Bioinformatics' 80; Regeneron STS across the science ladders; whether Microbiology, when written, shares rung 40's gate.
2. **70-hands-1 and automation.** A reviewer from a high-throughput or core lab could say whether the can-do should add directing or checking a liquid-handling robot's run, as liquid handlers take over plate set-up.
3. **Reuse count wording.** FOR-JORDAN says "7 other gated or noted entries reuse approved wording word for word"; the dossier says "7 entries on 8 can-dos" but lists eight entries (five gates on five can-dos and three notes). The same eight entries are named in both places, so nothing is wrong in substance; a maintainer could make the count read "8 entries" when the item is next touched.
4. **Chemistry scope (existing):** still says "a future Lab Safety and Technique skill ladder will count toward rung 25", though that ladder now exists and counts toward 25. A later Chemistry patch could update the sentence.
5. **Icon padding (existing):** the tilted helix's strand ends sit about 2 units from the canvas edge. A future icon batch could shrink the helix slightly.
6. **Title echo.** Rung 90 "Plans original research" is the same title as Biology's rung 90, and rung 60 "Reasons like a college geneticist" mirrors Biology's "Reasons like a college biologist". Acceptable as deliberate parallels; a maintainer may prefer field-specific titles.
7. `gaps.csv`, `GAPS.md`, `isco-coverage.csv` and the README totals still show this field as planned until they are next regenerated. QUEUE C43 is still `[~]` until the PR updates it.

## Not verified

- **Not fetched for content:** O*NET summaries (loaded; job zones taken from the dossier's local O*NET 31.0 release), the NIH OSP biosafety page (loaded), Science Olympiad event pages (loaded), USABO, iGEM, InnovATEBIO, ABMGG, EEOC and NHGRI pages (all loaded), the Open Library books and the ways-to-learn tools.
- **Claims resting on the drafter's read:** ASBMB accreditation's "at least 400 hours of lab instruction"; Amgen Biotech Experience's 17 countries; the University of Toronto statement's curriculum list (the page was fetched for the overlap scan, not compared line by line).

## Ready to merge

Yes, as a Draft, once the `checks` run passes. The three held gates ratify with the ladder and do not block a Draft.

## Web use

No web searches and no WebFetch. Curl: 52 link checks plus one retry; 7 text fetches for the claim checks and the overlap scan (Kansas State, Toronto, Learn.Genetics how-to, ISEF PHBA rules, Biotility BACE, ASBMB exam, Amgen Biotech Experience); 1 request to ascp.org's robots.txt, which returned the same bot-check page. No bot blocks were met apart from ascp.org, as the dossier noted.
