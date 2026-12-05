# Recreational Drone Safety (TRUST): source dossier (0.1.0 draft)

**Kind and size.** The catalog lists `drone-safety-test` as a reference skill ladder in Technology, a "one-step reference" that counts toward `rc-aviation` and `drone-operations`. The standard is the FAA's own: The Recreational UAS Safety Test (TRUST), a single free online test given by FAA-approved test administrators, ending in a completion certificate. It has no levels, so First Rungs writes no can-dos and places three light rungs around it, following the CPR and Lifeguarding reference skill ladders (`kind: reference`, `size: skill`, version 0.1.0, rung files carrying `rung: <order>` so the build's standards table renders).

**The three rungs.** (1) Knows the Recreational Rules: preparation with the FAA's recreational flyer page and B4UFLY; no certificate. (2) TRUST Completion Certificate: the test passed and the certificate saved. (3) Flies as a Legal Recreational Flyer: the full set of conditions of the Exception for Recreational Flyers (TRUST, a recognized CBO's safety guidelines, registration and Remote ID where required or a FRIA, airspace and altitude limits, visual line of sight).

**Standards mapped side by side.** (a) FAA TRUST and the Exception for Recreational Flyers (rungs 1 to 3). (b) The safety guidelines of the four FAA-recognized community-based organizations, any one of which meets the requirement: Academy of Model Aeronautics (National Model Aircraft Safety Code), First Person View Freedom Coalition, Flite Test Community Association, STEM+C (all at rung 3). The FAA page says flyers must follow a recognized CBO's guidelines but need not join.

**What the top means.** A learner who flies recreationally within US law. Flying skill is not part of this ladder.

**counts_toward.** drone-operations 15 ("Passes the FAA safety test and flies outdoors with a qualified adult", branch parallel-07/drone-operations, PR #181) and rc-aviation 20 (where its credential crosswalk places TRUST). Rung 3 meets the rules and test can-dos of drone-operations 15 (B4UFLY site check, registration and Remote ID, TRUST certificate) but not its outdoor flying can-do, and meets the rules can-do and TRUST credential of rc-aviation 20 but not its simulator and buddy-box flying. As with CPR, neither field rung is met in full by a knowledge test alone; the line shows where the certificate counts, as the batch line asks. RC Airplane Flying places TRUST at its rung 3 (Solo Pilot); it is listed in feeds.

**Gate and age.** The FAA TRUST page names no minimum age; rung text gives none. The FAA requires the test before any recreational flight, CBO safety guidelines, registration and Remote ID for drones at or above the registration weight, and altitude and airspace limits. Rung 2 says a parent or guardian helps a young test-taker with the administrator's sign-up and personal details; rung 3 repeats Drone Operations 15's gate (first outdoor flights with a qualified adult at a legal site) and says registration and authorizations go through the FAA's systems, handled by a parent or guardian for a young flyer. A reference ladder has no can-dos for a Safety Gate to attach to, so the gate is written on the rung pages and raised for Jordan.

**First Rungs never restates the test.** No test questions or answers, and no rule numbers beyond what the FAA pages say in plain terms; the registration weight is left to the FAA page so the ladder does not go stale.

**Automation check.** B4UFLY and LAANC already answer "may I fly here" and drones already broadcast Remote ID automatically. The rungs ask the learner to use and check those tools and to judge whether to fly, which no app does for them.

**Youth path.** The Scouting America Aviation merit badge's model aircraft or drone option asks for TRUST; Scouting America and the AMA are among the FAA-approved test administrators. AMA youth programs and the Introductory Pilot Program give mentors and sites.

**Placement decisions to check hardest.** (1) Three light rungs on a one-step standard: rung 1 has no certificate, rung 3 is a bundle of legal conditions rather than a test. (2) counts_toward lands at two different field rungs (15 and 20), matching each parent's own placement. (3) The CBO guidelines are mapped as one object whose publisher is "FAA (recognition) and each CBO (guidelines)". (4) The FPVFC, FTCA and STEM+C guideline URLs were read from the FAA's CBO page, not opened (unverified). (5) The FAA registration page was linked from the opened recreational flyer page but not opened itself (unverified). (6) The AMA Safety Code PDF is marked `kind: book` on rung 3 to give a fourth kind.

**Link checks.** Scripted curl to outside hosts was refused in this session (no response); pages were opened with a fetch tool. Reused unchanged from live or batch ladders and not reopened: B4UFLY, Remote ID, AMA Safety Code, AMA Youth, AMA Introductory Pilot Program, Scouting America Aviation merit badge.

## Sources opened
- FAA, The Recreational UAS Safety Test (TRUST): https://www.faa.gov/uas/recreational_flyers/knowledge_test_updates (free, online, FAA-approved administrators, certificate kept by the flyer and retaken if lost; no minimum age stated; no expiry stated)
- FAA, Recreational Flyers and Community-Based Organizations: https://www.faa.gov/uas/recreational_flyers
- FAA, FAA-Recognized Community-Based Organizations: https://www.faa.gov/uas/recreationalfliers/faa-recognized-community-based-organizations
