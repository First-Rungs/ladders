# Workplace Safety Card (OSHA 10): source dossier (0.1.0 draft)

**Kind and size.** The catalog lists `osha-10` as a reference skill ladder in Leadership & service that counts toward `occupational-safety`. The standard is OSHA's own Outreach Training Program: 10-hour and 30-hour courses for construction, general industry and maritime, and 7.5-hour and 15-hour Disaster Site Worker courses. First Rungs writes no can-dos and places three light rungs, following the CPR, Food Safety and Handling, Lifeguarding and Recreational Drone Safety (TRUST) reference skill ladders: `kind: reference`, `size: skill`, version 0.1.0, rung files with `rung: <order>`, Summary, Evidence and Safety bodies, and `credentials: []`.

**The three rungs.** (1) Knows Young Workers' Safety Rights: OSHA's free Young Workers pages and NIOSH's Talking Safety curriculum; no card. (2) OSHA 10-Hour Card: any 10-hour card (construction, general industry, maritime) or a Disaster Site Worker card. (3) OSHA 30-Hour Card: any 30-hour card.

**Standards mapped side by side.** (a) OSHA Outreach 10-hour and 30-hour courses by industry (rungs 2 and 3). (b) OSHA Disaster Site Worker courses, 7.5-hour and 15-hour (both rung 2: awareness for one kind of work, not training for safety responsibility; OSHA says they do not meet HAZWOPER requirements). (c) OSHA Young Workers pages (rung 1). (d) NIOSH Youth@Work: Talking Safety (rung 1). No course text, topic lists or hour breakdowns are restated.

**Placement and the parents.** Placements match Occupational Safety's crosswalk: 10-hour card at rung 30, 30-hour at rung 50. `counts_toward` is occupational-safety 30, the rung the ladder's namesake card is placed at. As with CPR and TRUST, a course card alone does not meet every can-do of the field rung (rung 30 also asks for a safety project, risk ranking, an incident report, workstation setup and an interview); the line shows where the card counts. Rung 3 (the 30-hour card) sits at Occupational Safety 50 and is named in `next`, not in `counts_toward`, so the skill ladder still lands in the 10 to 30 range the batch aims for. **Difference to note:** Carpentry places the 10-hour Construction card at 50 and the 30-hour at 90; Plumbing at 45 and 90; Electrical Trade, Automotive Technology and Electronics place the 10-hour card at 45. On trade ladders the card sits beside trade skills and the rung number reflects those skills; on the safety ladder it is a safety credential in its own right. The rung pages say so in plain terms. A maintainer may want one shared note on how one credential sits at different rungs of different fields.

**Facts used (from OSHA pages opened).** The program is voluntary, does not satisfy the training requirements of OSHA standards, and none of its courses is a certification; trainers are authorized, not certified. Cards come from the authorized trainer, or from the online provider for online classes, within 90 days; OSHA keeps no records and trainers keep them for five years; replacements only within five years. Construction, general industry, maritime and disaster site cards do not expire. OSHA sets no minimum age. OSHA sets no 10-hour prerequisite for a 30-hour course (the FAQ only describes adding 20 hours to a 10-hour class with the same trainer). Some state laws mandate the training, and some employers, unions and jurisdictions require it; the requiring body decides whether a card meets its mandate. No state is named in the ladder: no state law was opened, so none is cited. OSHA names its authorized online providers and says it cannot validate training from vendors not listed; one listed provider has a youth focus. OSHA warns that a card guarantees no job and that some jobs need separate hazard-specific training.

**Safety and youth labor.** The courses are classroom or online learning only. Every rung's Safety section says the card authorizes no hazardous work, that employers still give hazard-specific training, and that federal youth-labor rules on hazardous occupations apply to minors whatever card they hold. Rung 2 says a parent or guardian helps a young learner choose an authorized trainer or provider and handles accounts, payment and personal details. No ages are stated. A reference ladder has no can-dos for a Safety Gate to attach to, so the note is written on the rung pages and raised for Jordan.

**Automation check.** Online providers already deliver and score the courses automatically. The ladder asks only for the card; the judgement it trains (seeing a hazard and speaking up) belongs to Occupational Safety, whose can-dos ask the learner to judge and act.

**Youth path.** Scouting America's Safety merit badge (through Occupational Safety), NIOSH Talking Safety in schools and job programs, and the youth-focused authorized online provider OSHA lists.

**Neighbours.** Occupational Safety (parent); trade ladders that list the card (Carpentry, Electrical Trade, Plumbing, Automotive Technology, Electronics) are in `feeds`. Construction Management is a catalog parent but not live, so it is not referenced in YAML (follow-up).

**Placement decisions to check hardest.** (1) Disaster Site Worker 15-hour at rung 2, not 3. (2) counts_toward 30 rather than 50. (3) Rung 1 maps two free materials with no card. (4) The OTI Education Centers link is used as a `program` on rungs 2 and 3.

## Sources opened
- OSHA, Outreach Training Program: https://www.osha.gov/training/outreach
- OSHA, Outreach Training Program overview: https://www.osha.gov/training/outreach/overview
- OSHA, Outreach FAQ: https://www.osha.gov/training/outreach/faq
- OSHA, OSHA-Authorized Online Outreach Training Providers: https://www.osha.gov/training/outreach/training-providers
- OSHA, The Facts About Obtaining an OSHA Card: https://www.osha.gov/training/oshacardfacts
- OSHA, Young Workers: https://www.osha.gov/youngworkers

## Not opened (unverified)
- Read as links on the opened OSHA Outreach page, not opened: https://www.osha.gov/training/outreach/construction, https://www.osha.gov/training/outreach/general-industry, https://www.osha.gov/training/outreach/maritime, https://www.osha.gov/training/outreach/disaster-sites, https://www.osha.gov/otiec
- Reused unchanged from the reviewed Occupational Safety ladder and live ladders, not reopened: https://www.cdc.gov/niosh/talkingsafety/, https://www.scouting.org/merit-badges/safety/, https://www.dol.gov/agencies/whd/child-labor/what-jobs-are-off-limits
- Scripted curl to outside hosts is refused by the egress proxy in this session; pages were opened with a fetch tool.

## Review note (Independent Review, 5 Dec 2026)
- Opened in review with the fetch tool: the Outreach, overview, FAQ, training-providers, card facts and Young Workers pages above; https://www.cdc.gov/niosh/talkingsafety/ (free curriculum for teachers and job-placement staff, no certificate); https://www.osha.gov/training/outreach/disaster-sites (names Course #5600 and its audience; the 7.5-hour and 15-hour lengths and the HAZWOPER note come from the main Outreach page); https://www.osha.gov/otiec (a network of OSHA-authorized non-profit training organizations; the page itself does not list Outreach classes).
- Still not opened: the construction, general industry and maritime course pages, the Safety merit badge page and the DOL jobs-off-limits page.
