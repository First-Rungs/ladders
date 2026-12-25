# Genetics and Molecular Biology: source dossier (1.0.0)

Drafted 24 Dec 2026 by the Ladder Factory (drafted with AI; status draft until Independent Review and review by people in the field, ideally a research geneticist or molecular biologist who trains graduate students, a community college biotechnology instructor, a high school biotechnology teacher and an institutional biosafety officer). Queue item C43; coverage gap rank 16 in `catalog/coverage/GAPS.md` (score 14: 4 O*NET and 2 ESCO titles with no live field ladder).

**Kind and size.** One authored field ladder (Sciences & math), id `genetics-and-molecular-biology` (existing catalog row, priority 3; plain id because no skill ladder holds the name). Rungs 0 to 100 by tens, eleven in all, 53 can-dos. No finer rung was needed: the bench Safety Gate that Biology holds at its finer rung 35 is reached here through rung 30's prerequisite (the Lab Safety and Technique skill ladder's top rung, or Biology 35), and the kitchen (10), class-lab recombinant DNA (40) and research lab (70, 80) steps each fall on a ten and carry their own gate.

## Scope decisions

- **Research science, not clinical service.** The ladder follows O*NET's Geneticists and Molecular and Cellular Biologists (both Job Zone 5) and the CIP 26.02 and 26.08 programs. Clinical molecular and cytogenetic testing of patient specimens stays with Medical Laboratory Science (which names molecular diagnostics and cytogenetics), and genetic counselling, which joins genetics to counselling skills and needs an accredited master's and board certification, is a neighbouring route (Counseling and Social Work and the licensed health fields). Its SOC row is marked covered (partial).
- **Shared lower rungs with Biology.** Biology already names this ladder in its scope and `feeds`. Rungs 0 to 20 here run beside Biology's 10 to 30 (heredity, DNA, a fair test of a prediction), but with genetics' own can-dos (kitchen DNA, Punnett squares, two plant generations). Rung 30's gel work needs the same bench sign-off as Biology's rung 35 gate: rung 30 lists the Lab Safety and Technique skill ladder's top rung as a prerequisite and its gate is that rung's wording word for word, saying the Biology 35 sign-off counts the same. From rung 40 the can-dos are this field's own (gene regulation, the molecular toolkit, transformation and PCR, BLAST). Biology is not changed.
- **Lab Safety and Technique counts toward rung 30.** The skill ladder already counts toward Chemistry 25 and Biology 35 with the same gate; it now counts toward this ladder's rung 30 too (1.0.1, `counts_toward` and `feeds`).
- **Bioinformatics.** Its scope names this ladder as its own; no change. Rung 40's BLAST can-do and rung 80's analysis can-do overlap Bioinformatics 15 to 30 and 50 on purpose (a geneticist needs them); depth (pipelines, algorithms) stays there. `feeds: [bioinformatics]` here.
- **Neighbour scope sentences.** Chemistry (1.0.3) pointed living things' chemistry to "future biochemistry ladders" and now names this ladder for biochemistry and molecular biology; Medical Laboratory Science (1.0.1) pointed research biology and chemistry to Biology and Chemistry and now names this ladder for research genetics. Each is a patch bump with no can-do changed.
- `builds_on`: biology, chemistry, lab-safety-and-technique. `feeds`: bioinformatics, medical-laboratory-science, medicine.
- **Out of scope:** microbes as organisms (Microbiology, not yet written), the brain (Neuroscience), DNA casework (Forensic Science), plant and animal breeding in farming (Botany and Plant Science, Animal Science), and any protocol for hazardous work.

## Biosafety and dual use

No rung page gives a protocol; every bench can-do names an outcome a teacher or supervisor can watch, and the how stays with the teacher, course or lab. No rung asks for work above biosafety level 2, and the rung 80 gate says students never work above level 2 or with select agents. The top rungs are about rigor, design, judging tools, leadership, data and consent; the rung 90 heart can-do asks the learner to recognize research that could be misused and raise it with the biosafety or ethics committee before going on (the NIH Office of Science Policy's biosafety and biosecurity page is cited, not summarized). Genetic privacy runs through the heart can-dos at 10 (no teasing about inherited traits), 30 (why genetic information is private), 50 (consent for anyone's DNA, with the Bioinformatics 35 note), 60 (eugenics and Henrietta Lacks) and 100 (responsibility for human genetic data, with the Bioinformatics 100 note).

## How 100 was anchored

- **The packet's scale rules here, not doctoral practice.** PACKET.md sets 100 at master's-degree depth for knowledge fields, and Biology, Chemistry and Bioinformatics all put a research master's at 100 with the doctorate beyond it. This ladder does the same: 100 is a highly capable researcher at the depth of a strong research master's graduate, or a doctoral student past candidacy, who designs, carries out and defends original research. The Coordinator's brief suggested a PhD-level independent geneticist; that sits beyond 100 in the scope note, with ABMGG clinical laboratory genetics certification (which follows a doctorate and fellowship). Flagged in the report for the Coordinator.
- **Research master's outcomes.** Kansas State University's Genetics M.S. learning outcomes (read): knowledge of genetic processes and the main experimental methods with their limits; formulating genetic hypotheses, designing experiments and testing predictions; critical reading of the literature; publishing and explaining genetics to people outside the field; a defended thesis. The University of Toronto Molecular Genetics M.Sc. educational statement (read) is a second check. Rung 100's five can-dos: defending a thesis (head-1), explaining genetic testing, gene therapy and genome editing to the public without overstating (head-2), a project from design to accepted results with data and materials shared (hands-1), leading a small team (hands-2) and responsibility for human genetic data (heart-1). Both outcome lists are cited, never copied.

## How 50 and 0 were anchored

- **50, the end of Foundations.** A student-designed molecular investigation, reviewed before it starts, with controls, repeats and a fitting test (the Regeneron ISEF Cellular and Molecular Biology and Biochemistry categories, read; Science Olympiad Designer Genes, read: classic, evolutionary and molecular genetics for high school teams). Matches Biology 50 (designs an investigation) and Bioinformatics 50 (first independent analysis).
- **0.** "Before the first look at DNA", naming rung 10's first achievement (seeing DNA pulled from a strawberry).

## How the other rungs were anchored

- **10 and 20:** Learn.Genetics (University of Utah) for heredity basics and the kitchen DNA extraction; Wisconsin Fast Plants for two plant generations; Khan Academy and DNA from the Beginning for Punnett squares and DNA structure. The kitchen activity's rubbing alcohol gets its own gate.
- **30:** the central dogma, pedigrees and a first dye or prepared-DNA gel in class (PhET's Gene Expression Essentials and HHMI BioInteractive as ways to learn).
- **40:** a high school biotechnology lab (Amgen Biotech Experience, read: kit-based labs and teacher professional learning in 17 countries); Science Olympiad Heredity (Division B, read: classic and molecular genetics), placed at 40 with Biology's Division B events. The Regeneron ISEF potentially hazardous biological agents rules (read) shape the gate.
- **60:** introductory college genetics (MIT OpenCourseWare 7.03), primer design and sequencing traces, iGEM teams (placed at 60 as on Bioinformatics), AP Biology at 60 and the USABO Semifinal at 60 as on Biology.
- **70:** the first job (below). ISEF finalist and USABO National Finalist at 70 as on Biology.
- **80:** the bachelor's degree with a research project or thesis, at 80 as on Biology, Chemistry and Bioinformatics. ASBMB accreditation (read: outcomes-based, at least 400 hours of lab instruction, independent research) and the ASBMB exam (read: offered to accredited programs' juniors and seniors). MB(ASCP) at 80, the clinical molecular route, as Medical Laboratory Science places ASCP's categorical certifications; ascp.org refused automated requests, as it did for Medical Laboratory Science.
- **90:** a research proposal, judging AI tools, running a project's lab work, peer review, and raising possible misuse (the automation can-do sits here, 90 head-2).

## First job (workforce_entry)

Rung 70, roles "research technician", "molecular biology laboratory assistant" and "biotechnology technician", method credential: the entry credentials that sit at 70 are a community college biotechnology certificate or associate degree (programs found through InnovATEBIO, the NSF-funded national biotechnology education center) and Biotility's Biotechnology Aptitude and Competency Exam (BACE, read: a University of Florida credential of readiness for entry roles in research, manufacturing and quality control; computer-based exam; valid five years). O*NET puts Biological Technicians in Job Zone 4 (local release 31.0), so many research technicians are hired with a bachelor's (rung 80). Biology and Neuroscience put their research technicians at 70 on the same reasoning; Bioinformatics puts its first job at 80 because its entry roles ask for the degree. Medical Laboratory Science's first job sits at 50 because phlebotomy and specimen processing are entry roles of their own, which this field does not have.

## Calibration

- **Biology:** AP Biology 60, USABO and ISEF at 50, 60 and 70, bachelor's 80, research master's 100, first job 70: all match. Biology's rung 35 gate is reached through rung 30's prerequisite here.
- **Chemistry:** bachelor's at 80 and master's at 100 on both.
- **Bioinformatics:** iGEM at 60, bachelor's at 80 and master's at 100 on both.
- **Medical Laboratory Science:** ASCP categorical certifications at 80 on both.
- `npm test` (which includes the calibration tests) was run; see the PR for its result.

## Automation check

Sequencers, liquid-handling robots, automated colony pickers, primer and guide design software, protein structure predictors and variant-effect scores now do much routine molecular work. Rung 60 asks the learner to check designed primers for unwanted matches before ordering; rung 70 to decide whether a sample is fit to send on; rung 80 to check every step of AI-drafted analysis code; rung 90 head-2 to judge AI and automated predictions against experimental evidence and decide when to trust them. Designing questions, choosing approaches, defending results and the ethics of genetic information are work no tool does routinely.

## Who masters this field

From `catalog/field-traits.csv` (O*NET 31.0, values 30.2; `tools/who-masters.mjs` and `tools/field-riasec.mjs` were run and only this ladder's rows kept, because a full rerun rewrites many other rows). Six careers: Geneticists, Molecular and Cellular Biologists, Biochemists and Biophysicists, Biological Technicians, Medical Scientists (Except Epidemiologists) and Genetic Counselors (29-9092.00, added to `catalog/careers.csv`, `career-interests.csv` and `career-traits.csv`). The old two-career traits row is replaced. Strongest styles: attention to detail, intellectual curiosity, dependability, cautiousness, integrity, achievement orientation, innovation; distinctive: intellectual curiosity (+1.61), innovation (+1.25), tolerance for ambiguity. Interests I 6.48, C 4.46, R 4.29 (code ICR). Values: achievement, recognition, independence. Habits chosen: attention to detail, digging deeper, honesty in the work, thinking before acting, trying new ways.

## Safety

- **New or adapted, held for Jordan (3):**
  1. `10-hands-1`, kitchen DNA extraction: new (rubbing alcohol is flammable and poisonous; the adult buys, chills, measures, pours and puts it away; never tasted; no lab chemicals, cultures or kits at home). Option (b) in FOR-JORDAN offers it as a parent note; kept as a gate because the tiers put chemicals under gates when unsure, and Chemistry 20 gates its own kitchen stove step.
  2. `40-hands-1`, class-lab transformation, PCR and gels: new, built on Biology 35, Lab Safety and Technique 5 and the ISEF rules (teacher-chosen kits and harmless lab strains, advance review, nothing leaves the lab, no home culturing or gene-editing kits, no genes from toxins, disease agents or the learner's own cells, disinfection before disposal, safer stains, power off before opening gel boxes, shielded ultraviolet or blue light, heat gloves). Applied at 40-hands-2.
  3. `80-hands-1`, research genetic engineering and cell work: adapted from the approved Biology rung 70 gate (biosafety committee protocol, NIH Guidelines, biosafety, chemical hygiene and bloodborne pathogens training, biological safety cabinet for cells and level 2 work, never above level 2 or with select agents, no editing of human embryos or organisms meant for release).
- **Reused word for word (7 entries on 8 can-dos):** 30-hands-1 (Lab Safety and Technique rung 5 gate, with a closing sentence), 70-hands-1 and 70-hands-2 (Biology rung 70 gate; the first with a closing sentence), 90-hands-1 and 100-hands-1 (Biology rung 100 gate; the first with a closing sentence), and the notes 50-hands-1 (Biology rung 50), 50-heart-1 (Bioinformatics rung 35) and 100-heart-1 (Bioinformatics rung 100).
- **Decided not to gate:** rungs 0 and 20 (pictures, models and plants); head and heart can-dos that explain hazards or describe conduct (the consent, misuse and ethics can-dos); computer work at 40-hands-3, 60 and 80-hands-2; sample quality checks at 70-hands-3 (instrument reading under the rung 70 gate's lab); team leadership at 100-hands-2.
- Every rung from 30 up with a safety entry closes its Safety section with a sentence that nothing is legal advice and that biosafety, research-ethics, genetic-privacy and youth-labor rules differ by place.

## Icon

`icons/genetics-and-molecular-biology.svg` already exists and `brand/ICON-MAP.csv` maps it: an ink double helix tilted on the diagonal with four green base-pair rungs (the one accent), 48 by 48 viewBox, ink stroke 2.25, round caps and joins, `<title>` "Genetics and Molecular Biology". It meets brand/ICONS.md (one green idea, two shapes, no text or brand marks). A contact sheet at 64 and 24 px beside Bioinformatics (braces around a green helix), Biology (magnifier and leaf) and Microbiology (petri dish) shows it is not confusable at 24 px. The ladder sets `icon: genetics-and-molecular-biology`. Nothing redrawn.

## Catalog and coverage

- `catalog/catalog.csv`: CIP codes add 26.0204, 26.0801, 26.0802, 26.0807 and 26.1201; youth programs "Science Olympiad (Heredity; Designer Genes); Amgen Biotech Experience; iGEM"; notes filled in.
- `catalog/field-interests.csv`: new row, ICR, six careers. `catalog/field-riasec.csv` new row, `catalog/field-traits.csv` row replaced, `catalog/careers.csv`, `career-interests.csv` and `career-traits.csv` gain 29-9092.00.
- `soc-coverage.csv`: 19-1029.03 Geneticists and 19-1029.02 Molecular and Cellular Biologists planned → covered (direct); 19-1021.00 Biochemists and Biophysicists → covered (partial, with Chemistry and Biology); 29-9092.00 Genetic Counselors → covered (partial, with Counseling and Social Work). `esco-coverage.csv`: geneticist → covered (direct); immunologist → covered (partial). `cip-coverage.csv`: this ladder is now the live ladder for 26.0204, 26.0210, 26.0801 to 26.0807, 26.0899, 26.1201 and 51.0914 (26.0202, 26.0205 and 26.0299 stay with Chemistry; plant, cell and medical research codes stay with their ladders). `gaps.csv` and `GAPS.md` left for the coverage refresh, as previous ladder PRs did.

## Credentials considered and not placed

- **Genetic counselling (ACGC-accredited master's, ABGC certification):** a master's-level clinical route that needs counselling skills this ladder does not hold; named in scope as a neighbouring route.
- **ABMGG certification and ACMG fellowship:** follow a doctorate or medical degree and a fellowship; beyond 100 (ABMGG named; acmg.net refused automated requests).
- **Cytogenetics, CG(ASCP):** left with Medical Laboratory Science, which names cytogenetics as a specialty route.
- **Regeneron Science Talent Search:** no other ladder places it yet; left for a consolidation pass rather than set a new precedent here.
- **England's Laboratory technician apprenticeship (ST0248):** the version opened is retired; not placed. No merit badge or 4-H project in genetics was found that fits a rung.
- **Laboratory animal work:** this ladder's can-dos use plants, bacteria and cells; animal research follows Biology's rung 70 animal gate and is not repeated.

## Sources opened this run

Read (curl text or search): Biotility BACE; ASBMB accreditation and exam; Science Olympiad Designer Genes and Heredity; ABMGG home; O*NET 19-4021.00 and 19-1029.03 summaries (job zones from the local O*NET 31.0 release); Kansas State University Genetics M.S. outcomes; University of Toronto Molecular Genetics M.Sc. educational statement; Skills England ST0248 (retired version); Regeneron ISEF categories; Regeneron ISEF potentially hazardous biological agents rules; iGEM; Amgen Biotech Experience. Checked for loading (200): Learn.Genetics pages, DNA Learning Center, DNA from the Beginning, NHGRI glossary, genetic discrimination and eugenics pages, Khan Academy, PhET, HHMI BioInteractive, Fast Plants, BLAST, Primer-BLAST, miniPCR, TED, MIT OpenCourseWare 7.03, InnovATEBIO, NSF REU, protocols.io, Addgene, CITI Program, Ensembl, AlphaFold DB, PubMed, NIH OSP biosafety page, EEOC genetic information page, USABO, AP Biology, r4ds, DNA Learning Center YouTube channel and five Open Library searches. Could not open or refused automated requests: ascp.org (403; the MB link follows the pattern Medical Laboratory Science uses), acmg.net (403; not linked), NCBI Bookshelf (bot check; books linked through Open Library instead), CDC BMBL and OSHA (403; not linked here, Biology already cites BMBL), the HHS Belmont Report page (403; not linked).

Web use this run: 1 search and 15 page reads (curl text); link checks by curl not counted.

## Open questions for review

- Is 100 right at research master's depth (the packet and Biology) rather than the doctoral level the brief suggested?
- Should the first job sit at 70 (Biology, Neuroscience) or 80 (Bioinformatics), given O*NET's Job Zone 4 for Biological Technicians?
- Is the kitchen DNA gate right as a gate (option (b) would make it a note)?
- Should classroom transformation stay hands-on at 40 (option (c) would make it a teacher demonstration)?
- Should Regeneron STS be placed across the science ladders in one consolidation pass?
- Should Microbiology, when written, share rung 40's transformation gate?
