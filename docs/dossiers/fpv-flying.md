# FPV Flying: source dossier (1.0.0 draft)

**Scope.** First-person-view (FPV) flying of small multirotor drones, and FPV fixed-wing models where the same skills apply, as a US recreational flyer: simulators, line-of-sight acro, goggles flights with a visual observer, gate courses and club racing, basic repair and Betaflight setup, and beginner freestyle. Building, soldering and parts choice belong to RC Aircraft Building and Soldering; work flying and Part 107 to Drone Operations and Remote Pilot Certificate; fixed-wing flying by sight to RC Airplane Flying.

**What the top rung means.** This is a skill ladder, so its top is where most club FPV pilots aim, not master level. Race and Freestyle Pilot flies consistent laps at a club or league race under the organizer's rules, flies a short freestyle line with an observer, calls out on a busy course, spots for others and accepts the race director's calls. With rung 4 it keeps its own drone flying (repairs with propellers off, Betaflight setup, failsafe, crash diagnosis).

**counts_toward, and why.**
- **Drone Operations 30** ("Flies FPV with a visual observer and repairs a small drone", drafted in this batch, PR #181). Its four can-dos are met by rung 3 (modes and the observer's role; outdoor gate course in acro with an observer; briefing an observer and landing on the call) and rung 4 (replacing a propeller, arm or motor, checking motor direction with propellers off, hover test). Drone Operations 35 (LiPo charging, soldering, bench tests) is not fully met: soldering is left to the Soldering ladder, so the top rung points to 35 as next.
- **RC Aviation 30** ("Solos a trainer"). RC Aviation's scope takes in multirotors where the same skills apply. Its rung 30 asks for loss-of-signal and flyaway judgment (rung 4 failsafe), a full preflight with range or failsafe check and battery (rungs 2 and 4), a solo takeoff, circuit and landing (rung 2 by sight, rung 5 in goggles with a spotter), and calling out on a busy flight line (rung 5). The balance-point and runway items are fixed-wing specific; a multirotor pilot meets their intent through the preflight and the landing pad. RC Aviation 40 (choosing matched power systems, building, loops and rolls in a sport plane, LiPo care) is not met. Independent Review kept RC Aviation 30: RC Aviation's scope names multirotors where the same skills apply and names FPV as its own skill ladder, and every rung-30 can-do is met in its multirotor form.

**How the rungs were anchored.**
- Rung 1 (simulator): every FPV community, including MultiGP's simulator series (STAR, flown on a commercial racing simulator), starts pilots on a simulator; common choices named in the body text are Liftoff, Velocidrone, Uncrashed and the DRL Simulator (named, not linked, as products).
- Rung 2 (line of sight): the FAA recreational rules (fly for fun, keep it in sight or use a co-located observer, register and broadcast Remote ID at or above the FAA's registration weight, TRUST, airspace), and AMA propeller and LiPo guidance. Acro by sight before goggles follows common club practice and the AMA FPV document's buddy-box and line-of-sight emphasis.
- Rung 3 (goggles with an observer): FAA rule that a recreational flyer keeps visual line of sight or uses a visual observer who is physically next to them and in direct communication; AMA document 550 (updated 2021) requires an FPV spotter beside the pilot for the whole flight, limits range to line of sight, and says some video systems need FCC licensing because of power or amateur-band frequencies.
- Rung 4 (repairs and tuning): Betaflight, the open-source flight control software most FPV drones run, and its wiki and browser app; AMA safety handbook for propellers and damaged packs.
- Rung 5 (race and freestyle): MultiGP (chapters, race classes including whoop and spec classes, rule book, the Collegiate Drone Racing Association). AMA-sanctioned FPV racing and the Drone Racing League's education work are mentioned in the scope and safety text only; their pages were not opened in this session.

**Safety notes and gates.**
- Rung 2: outdoor flights after TRUST at an allowed site, adult present for first real flights; LiPo charging and storage watched by an adult before solo charging (Robotics 35 pattern).
- Rung 3: visual observer for every goggles flight (FAA, AMA 550), adult present for first goggles flights; amateur radio license for analog video transmitters. In the US most analog FPV transmitters work in the 5.8 GHz amateur band (Part 97) and are not certified under Part 15, so lawful use needs a Technician-class or higher license and in-band channels; certified license-free systems are used only in their license-free settings, and some of their higher-power modes need a license. The rung text gives no channel list or power figure, because those depend on the device's certification.
- Rung 4: battery unplugged and propellers off for bench work and while connected to the configurator; soldering under the Soldering ladder's gate (Robotics 35 pattern).
- Rung 5: race events under organizer rules (spotters, safe pilot area, race director's control of video channels); freestyle only at approved sites with an observer, new sites approved by a qualified adult.

**Automation check.** Angle mode, GPS hold and auto-return now fly much of a consumer drone; FPV acro is hand flying by design. Tuning is increasingly assisted by presets and log-analysis tools, so rung 4 asks the learner to judge and test settings one change at a time, back them up and diagnose crashes, rather than to type values. Judgment about whether to fly a damaged drone, where it is legal to fly and when to land stays with the pilot.

**Calibration.** Against RC Airplane Flying (five rungs, top counts toward RC Aviation 40 with sport aerobatics and an entry-class sequence), this ladder's top is a club racer who repairs and tunes but does not build, so it sits one step lower on RC Aviation (30). Against Drone Operations, it fills the FPV rung (30) that the field ladder names.

## Sources opened
- Academy of Model Aeronautics, Uncrewed Aircraft Operations Utilizing First Person View (document 550): https://Modelaircraft.Org/system/files/documents/550.pdf
- Federal Aviation Administration, Recreational Flyers and Community-Based Organizations: https://www.faa.gov/uas/recreational_flyers
- MultiGP home page (chapters, classes, rule book link, CDRA, STAR): https://www.multigp.com/ and the rule book page https://www.multigp.com/organizer-resources/rule-book/
- Betaflight home page (wiki and app links): https://www.betaflight.com/
- HamRadioPrep, FPV drones using a ham radio license (background on Part 15 vs Part 97 and Technician class; used to check the rung 3 wording, not cited in rung text): https://hamradioprep.com/fpv-drones-using-a-ham-radio-license/

Reused from live or batch ladders (already checked there): FAA TRUST page, AMA Member Safety Handbook, AMA free online ground school, RealFlight, Flite Test, ARRL Technician page, FCC Amateur Radio Service page.

Not opened directly (taken from links on opened pages): https://www.multigp.com/star/, https://www.multigp.com/chapters, https://www.multigp.com/cdra, https://betaflight.com/docs/wiki, https://app.betaflight.com/. Link check note: this session's proxy refused direct curl checks to every host; pages were opened through a fetch tool.
