# Digital Forensics: source dossier (1.0.0)

Drafted 28 Dec 2026 by the Ladder Factory (drafted with AI; status draft until Independent Review and practitioners review it: ideally one certified digital forensic examiner (CFCE, CCE or GCFA) who has testified, one professor in a digital forensics master's program, and one junior examiner or eDiscovery analyst in their first years). Queue item C57; coverage gap rank 5 in `catalog/coverage/GAPS.md` (1 O*NET, 1 ESCO and 1 apprenticeship title with no live field ladder: Digital Forensics Analysts; digital forensics expert; Cyber Digital Forensics Analyst).

**Kind and size.** One authored field ladder (Technology), id `digital-forensics` (existing catalog row, priority 3; plain id because no skill ladder holds the name). Rungs 0 to 100 every 10, eleven in all, 53 can-dos (17 head, 24 hands, 12 heart). No finer rung was needed: the step from practice data to real evidence falls at 70, which is also the first job, and its Safety Gates sit on the can-dos that touch real evidence.

## Scope decisions

- **Cybersecurity** keeps protection, detection, incident response and authorized testing. It said nothing about digital forensics except "forensic certifications" past 100. Its scope now names Digital Forensics as the home of examining evidence so that a court or organization can rely on it, and `feeds` lists it (1.0.1). Memory and network analysis and malware behaviour overlap on purpose: Cybersecurity uses them to stop an attack, this ladder to establish what happened in a way that holds up.
- **Forensic Science** keeps physical evidence and the laboratory sciences; its scope already sent "evidence from computers and phones" here. Only `feeds` changed (1.0.1). Chain of custody, validation, bias and testimony appear in both ladders, as they do in FEPAC's standards for every forensic discipline.
- **IT Support and Networking** keeps running computers and networks; its scope now sends examining devices and accounts as evidence here, and `feeds` lists it (1.0.1).
- **Law Enforcement**, **Law** and **Intelligence and National Security** keep policing, the practice of law and intelligence analysis; no change to their scopes.
- **Cyber Hygiene** (skill) supports the lower rungs and is listed under `builds_on`; it was not edited.
- Lower rungs use only the learner's own files, photos and devices, practice platforms and purpose-built practice images. No rung below 70 touches anyone else's device or any real case data.

## How 100 was anchored

- **FEPAC graduate standards (2024), digital evidence emphasis.** A graduate forensic science program with a digital evidence emphasis must require a related bachelor's for entry; cover crime scene investigation, law and evidence, ethics, quality assurance and pattern evidence; include graduate courses in hardware, software, network and mobile device forensics and an advanced course; hold a formal seminar; and finish with an independent research or capstone project written to a publishable standard. Rung 100's research can-do (hands-2), the judgement of research and standards (head-1) and the impartial testimony (heart-1) follow this outline in First Rungs' words.
- **Master's programs (examples, not the standard).** The University of Central Florida's MS in Digital Forensics (core forensics courses, a practice capstone or thesis, links with the National Center for Forensic Science; graduate roles named include forensic examiner, eDiscovery, incident response and malware analysis) and George Mason University's MS in Digital Forensics (memory, mobile and media forensics, courtroom admissibility, labs built on practice cases, and mock investigations).
- **Professional frameworks.** The NICE Framework (NIST SP 800-181 Rev. 1) has digital forensics and digital evidence analysis work roles; the NICCS task list for digital evidence analysis covers imaging, custody, recovery, timelines, malware and intrusion analysis, concealed data, reports and testimony. ISO/IEC 27037 (handling digital evidence) and its companions 27041 (assuring methods), 27042 (analysis and interpretation) and 27043 (investigation processes), SWGDE best practice documents and NIST's Computer Forensics Tool Testing program set the expectations for validation and quality. These are cited by name only; ISO's pages refuse automated requests (confirmed to exist by a search).
- **What a strong 24-year-old has.** A highly capable master's graduate who has worked cases for a year or two leads an examination across several examiners and devices, sets acceptance rules for automated and AI tools, publishes or presents a validation study and has testified at least in moot court, usually also in real proceedings. That is rung 100. Leading a laboratory and its ISO/IEC 17025 accreditation, long records of expert testimony and doctoral research sit past 100.

## How 50 to 90 were anchored

- **50**: file systems and operating system traces at the depth of a first university forensics course, the legal authority every examination needs, a full practice case worked into a report a non-expert can follow, checking an automated or AI report against the data, and CompTIA Security+ as Cybersecurity places it. National Cyber League (which has a forensics category) fits here.
- **60**: memory, network and phone examination in a lab, at the level of a second-year undergraduate or a strong summer program; FEPAC's undergraduate digital evidence topics (acquisition, live analysis, mobile devices) begin here.
- **70**: the coursework of a digital forensics bachelor's (FEPAC's undergraduate digital evidence curriculum includes the legal and evidence interface) or the early stage of the registered apprenticeship; ISO/IEC 27037, SWGDE and authentication of evidence; first supervised work on real evidence. GCFE (Windows examination) sits here. First job.
- **80**: independent casework inside a laboratory's quality system, tool validation against known answers (NIST CFTT and CFReDS), peer review of colleagues' reports, holding to the data under pressure. The GCFA, IACIS CFCE (mentored peer review of four scenario problems, then a hard drive practical and a knowledge test, read 28 Dec 2026), ISFCE CCE and completion of the apprenticeship sit here.
- **90**: complex sources (encryption, cloud and app data, damaged media, many devices), malware behaviour analysis in an isolated lab, testimony under cross-examination, and disclosure of errors and limits. GREM and GASF sit here. How courts test expert evidence is named through Federal Rule of Evidence 702 and the Crown Prosecution Service's expert evidence guidance.

## How 0 to 40 were anchored

Saving and reopening a file, noticing differences and asking before touching others' devices (0); file names, types and dates, finding a file by date and keeping a log (10); bits and bytes, timestamps and deletion, a photo's hidden details and why others' messages are off limits (20, Digital Technology merit badge); file signatures, hashing and beginner forensics challenges such as picoCTF's forensics category (30, Cybersecurity merit badge, as the Cybersecurity ladder places it); the stages of an examination, chain of custody, imaging the learner's own USB stick and working a NIST practice image in Autopsy (40). These follow the CYBER.ORG K-12 standards' progression from personal safety to technical work and the topics of the two merit badges, without copying any requirement text.

## Credentials not mapped

- **EnCase Certified Examiner (EnCE, OpenText):** a long-standing vendor certification at about rung 80. Not mapped this run because OpenText's certification pages refuse automated requests; a reviewer can add it at 80 once the link is confirmed.
- **Cellebrite and Magnet Forensics vendor certifications** (for example CCO, CCPA, MCFE): vendor tool credentials, left out to avoid implying endorsement of one tool; a reviewer may add them at 70 to 80.
- **IACIS advanced certifications and the ISFCE's proficiency tests:** past 100 or beside 80; not mapped.
- **Laboratory accreditation (ISO/IEC 17025 through ANAB or A2LA):** belongs to laboratories, not people; named in the beyond-100 note. ANAB's pages refuse automated requests.

## Calibration against neighbouring ladders

- **Cybersecurity:** first job at 70 (security analyst, SOC analyst), a CAE-designated bachelor's at 70, Security+ at 50, a master's at 100. This ladder matches those placements exactly; its 80 (independent casework, GCFA) sits beside Cybersecurity's 80 (leading an assessment or response, OSCP).
- **Forensic Science:** first job and bachelor's at 80, FEPAC master's at 100. This ladder places the bachelor's and first job at 70, ten lower. The reason is the field's entry routes: digital forensics hires technicians and junior examiners from bachelor's programs and a registered apprenticeship into supervised work, as cybersecurity does, while crime laboratories ask for a completed science degree before any casework. Both 100s are FEPAC master's depth with research and testimony. A reviewer may want the two first-job rungs aligned; the dossier records why they differ.
- **IT Support and Networking:** A+ and the first job at 50, CCNA at 70, CCIE at 100. This ladder's 50 assumes IT knowledge at about that ladder's 50 to 60.

## Automation check

`catalog/automation-exposure.csv` rates Digital Forensics Analysts at higher exposure. Forensic suites and AI tools now image, hash, carve, index, search, build timelines and triage routinely, so no can-do from rung 50 up asks only for running them. Rung 50 checks an automated tool's or AI assistant's report against the data; 70 directs automated processing and checks every flagged item; 80 validates a tool against known answers before the laboratory relies on it; 100 sets how a team checks automated and AI tools, with error rates and acceptance rules, and explains their limits to a court. Imaging and hashing at 30 and 40 are learning steps.

## First job

`workforce_entry` at 70 (digital forensics technician, junior forensic examiner, eDiscovery analyst), method `job-data`: O*NET 15-1299.06 places digital forensics analysts in Job Zone Four (most need a bachelor's degree; checked in the O*NET 31.0 Job Zones file) and reports titles such as digital forensic examiner and computer forensics analyst; the Department of Labor's Bulletin 2023-28 (read 28 Dec 2026) recognizes Cyber Digital Forensics Analyst (RAPIDS 3043, O*NET 15-1299.06) as a time-based apprenticeable occupation, which by rule needs at least 2,000 hours of supervised on-the-job learning, with duties centred on preserving, imaging and reviewing digital evidence. The rung 70 page names the role as a new hire. UCF's program page lists eDiscovery among graduate roles.

## Safety

Two new Safety Gates, held for Jordan in `ops/FOR-JORDAN.md` under Safety Gates:

1. **Real digital evidence** (70-hands-1, applied word for word at 70-hands-2, 80-hands-1, 90-hands-1 and 100-hands-1), under the PACKET's "real legal risk" tier. It follows the approved one rule for testing other people's systems (a supervisor confirms written permission and sets scope; a qualified adult for minors), adapted from testing to examining, and adds that a minor never touches real case evidence.
2. **Illegal and disturbing material** (70-hands-2, 80-hands-1, 90-hands-1, 100-hands-1): adults only; a written procedure with filtering, no copies, reporting (the NCMEC CyberTipline named for the United States) and a wellbeing program.

Reused word for word, each with a closing sentence naming its source: the Cybersecurity rung 80 malware gate (90-hands-2), the Cybersecurity rung 20 parent note on practice platforms (30-hands-1) and the Computer Science rung 30 parent note on AI tools (50-hands-2). New parent notes: own devices only (40-hands-1, reused at 60-hands-3 with a closing sentence for a program's test phone) and purpose-built practice images only (40-hands-2, 50-hands-1). Heart can-dos that refuse or stop (20-heart-1, 50-heart-1, 70-heart-1) carry no entry, as the tiers direct. Rung 100's wellbeing heart can-do is a habit, not a hazard, and is not gated.

## Who masters this field

From `catalog/field-traits.csv` (O*NET 31.0; careers: digital forensics analysts 15-1299.06, information security analysts 15-1212.00, forensic science technicians 19-4092.00, detectives and criminal investigators 33-3021.00, intelligence analysts 33-3021.06, information security engineers 15-1299.05). The row was rebuilt for these six careers with `tools/who-masters.mjs` and only that row was kept (the script's other changes to `field-traits.csv` and `career-traits.csv` were discarded). Distinctive styles: Intellectual Curiosity (+1.14), Integrity (+1.14), Tolerance for Ambiguity (+1.11), Innovation (+0.98), Cautiousness (+0.93). Strongest styles: Integrity, Attention to Detail, Dependability, Cautiousness, Intellectual Curiosity. Interests: Investigative 5.61, Conventional 5.56, Realistic 3.79 (Holland code ICR, `field-riasec.csv` rebuilt with `tools/field-riasec.mjs`, one row added); work values Achievement, Working Conditions and Support. Habits chosen: Honesty in the work, Digging deeper, Attention to detail, Working without a full answer, Thinking before acting. Innovation (Trying new ways) is distinctive but left out; a reviewer may prefer it over Thinking before acting.

## Decisions for the reviewer

- First job at 70 against Forensic Science's 80 (see Calibration).
- The two gates are new; option (b) in FOR-JORDAN would merge them.
- EnCE and vendor certifications not mapped (see above).

## Web use

6 WebSearch calls; 5 WebFetch calls (2 refused for provenance: the IACIS and ISFCE pages, then read with curl); 5 curl reads of page or file text (IACIS CFCE, ISFCE home, O*NET 15-1299.06, the Bulletin 2023-28 document, the FEPAC 2024 standards PDF); 5 Open Library search API calls to confirm work IDs. About 21 in all by the brief's count, plus curl status checks on every link in the ladder and this dossier.

## Sources (read this run unless noted)

- NIST: NICE Framework (SP 800-181 Rev. 1); Computer Forensics Tool Testing program; CFReDS; SP 800-86.
- CISA NICCS: NICE Framework work role task list, Digital Evidence Analysis (stored copy).
- American Academy of Forensic Sciences: FEPAC Accreditation Standards (2024); FEPAC school finder; Digital and Multimedia Sciences section.
- University of Central Florida, MS in Digital Forensics; George Mason University, MS in Digital Forensics.
- ISO/IEC 27037:2012 (catalogue page found by search; the page refuses automated reads); 27041, 27042, 27043 named only.
- SWGDE published documents list.
- IACIS, CFCE certification page; ISFCE, CCE home page; GIAC certification pages for GCFE, GCFA, GREM and GASF (status checked).
- O*NET OnLine 15-1299.06 and the O*NET 31.0 Job Zones file; U.S. Department of Labor, Office of Apprenticeship, Bulletin 2023-28.
- Legal Information Institute, Federal Rules of Evidence 702 and 901; Crown Prosecution Service, expert evidence guidance.
- National Center for Missing & Exploited Children, CyberTipline.
- Youth and learning: picoCTF, National Cyber League, CyberPatriot literature series, Scouting America merit badges (pages refuse automated requests; cited as other ladders cite them), CYBER.ORG standards, GenCyber, Bebras, Code.org, Khan Academy, Common Sense Education, Hello Ruby, CS50 Cybersecurity, CyberChef, ImHex, Autopsy and The Sleuth Kit, Volatility 3, Wireshark, Digital Corpora, SANS posters and FOR500, 13Cubed, DFIR Science, Open Library records (Nate the Great; File System Forensic Analysis; Digital Evidence and Computer Crime; The Art of Memory Forensics), No Starch Press (Practical Malware Analysis), National Academies (Strengthening Forensic Science).

Nothing from these sources is quoted or closely reworded in the ladder.
