# Waiting on Jordan

Only five kinds of items belong here: rulings; promotion beyond Draft; anything sent in his name; money and accounts; Safety Gates. Each is a concrete question with options and a recommendation. When Jordan answers, move the item to `ops/LOG.md` with the date and his answer.

## Replies to website contributors
Replies post under Jordan's GitHub account, so each needs his yes. Options: (a) post as written; (b) edit the wording; (c) don't reply.

- **#563, review of User Experience Design (reviewer: Jordan Clive, i.e. you).** Draft: "Thank you for reviewing all 57 can-dos. We removed ux-design-70-heart-1 as you suggested (PR #625, version 2.0.0) and added a new heart can-do at rung 70 so every rung keeps head, hands and heart. Your idea of one UI/UX field ladder is adopted: the ladder is now UX and UI Design (version 2.1.0, PR #803)." Recommendation: (c) no reply, since the review is yours; PR #625 already says "Closes #563".

## To send in your name

- **Launch announcement (draft, not sent; Brand, 6 Dec 2026).** About 150 words, for a post or email from you once the repo is announced (the conduct@firstrungs.org mailbox now exists). Counts are as of 6 Dec 2026; update them on the day you send. Options: (a) send as written; (b) edit the wording; (c) hold. Recommendation: (b), add one sentence in your own voice about why you started it.

  > **First Rungs is open.**
  >
  > AI and robotics are taking over the entry-level work that used to be the first rungs of a career. I started First Rungs so that young people can climb past those rungs in the field they choose, and start work already past entry level.
  >
  > First Rungs is an open standard of capability ladders. Each field ladder runs from 0 (knows nothing) to 100 (master level), rung by rung, and points to the institutions that already set the bar in that field. Shorter skill ladders count toward a rung of a field. As of 6 Dec 2026 there are 509 ladders (201 field, 308 skill). Every one is a Draft until named experts in its field review it.
  >
  > A young person chooses a field, a mentor the family trusts confirms each rung, and the family keeps the record. The ladders are free to use under CC BY 4.0.
  >
  > If you are an expert in a field, please review its ladder: firstrungs.org/contribute/
  >
  > Jordan Clive

## Rulings
- None open.

## Promotion beyond Draft
- None yet. Leadership 1.0.0 passed independent review (draft). Skiing and Snowboarding are ratified for adopter use but stay draft until an expert reviews them.

## Money and accounts
- **Create the First Rungs YouTube channel and Kit newsletter account, under First Rungs' own email (Jordan, 7 Dec 2026).** Episode 1 features one confirmed Ladder Maintainer; the video buttons and interview prompt wait on both accounts and legal review (docs/GROWTH.md, docs/VIDEOS.md).
- Facebook group: done, 7 Dec 2026. The footer, /contribute/ and /contribute/connectors/ link to the public First Rungs Facebook group you created (https://www.facebook.com/groups/1682104017051578); the old social-links PR #376 is closed as superseded. LinkedIn waits until a First Rungs LinkedIn page exists. Nothing to do.
- Hosting: Vercel (Jordan's personal team, project `ladders`), DNS at Namecheap; live since 4 Dec. Nothing to do.
- **Check one Vercel setting for the thank-you email (Resend is set up, 6 Dec).** Replies to thank-you emails go nowhere until `THANKS_REPLY_TO` is set. Steps:
  1. vercel.com → project **ladders** → **Settings** → **Environment Variables**. If `THANKS_REPLY_TO` is listed for Production with the value `conduct@firstrungs.org`, stop here: nothing to do.
  2. Otherwise: **Add New** → Key `THANKS_REPLY_TO`, Value `conduct@firstrungs.org`, Environment **Production** only → **Save**.
  3. **Deployments** → the ⋯ menu on the newest Production deployment → **Redeploy**.
- Branch protection on main: done 4 Dec (pull request + `checks` required, no approvals).
- **Nightly refresh of request counts (one Vercel setting; PR site/request-counts).** You approved "I want this" buttons on 6 Dec, 10:41 AM. Requests are counted for free in the private intake repo with the existing `GITHUB_TOKEN` and also sent to Plausible as the event "Request" with properties kind and id (goal and properties already created). Nothing else is needed for counting. Counts on pages refresh whenever the site rebuilds (every merge). For a nightly refresh too, a Vercel Cron job is ready and needs a deploy hook. Options: (a) add the hook (about two minutes); (b) skip it: counts refresh only on merges. Recommendation: (a). Steps:
  1. vercel.com → project **ladders** → **Settings** → **Git** → **Deploy Hooks** → Name `nightly`, Branch `main` → **Create Hook** → copy the URL it shows.
  2. Same **Settings** → **Environment Variables** → Key `DEPLOY_HOOK_URL`, Value = the URL, switch **Sensitive** on, Environment **Production** only → **Save**.
  3. **Deployments** → the ⋯ menu on the newest Production deployment → **Redeploy**.

## Safety Gates
- None open. Every held Safety Gate and ruling raised before the 6 Dec approval (274 items: this list and the batch files' "Held for Jordan" sections) was approved as recommended by Jordan on 6 Dec 2026; record in `ops/ratified/held-safety-gates-2026-12-06.csv`. Skiing/Snowboarding gates were ratified earlier with the ladders.
- The gates raised after that approval (skills-wave batch 02: high and triple jump landings, shot put and discus, outdoor bouldering; and the nine Aviation Maintenance gates) were approved as written by Jordan on 6 Dec 2026, 3:49 AM; rows appended to the same record.
- Every gate held after those two approvals (32 items: Throwing and Catching, Volleyball, Fielding and Catching, Pitching, Hitting, Football, Law Enforcement, Community Volunteering, Intelligence and National Security, Building Maintenance, Soil Science, Health Informatics, Special Education, Hockey Goaltending, Artistic Swimming, Baseball and Softball (two), Nail Art, Wheelchair Basketball, Education Administration, Springboard Diving, Parenting, Para Swimming, Goalball, and the batch-file items Polymer Clay, Candle Making, Cosmetology and Barbering, Hair Braiding, Car Washing and Detailing, Knowing Your Rights, Physician Assistant and Petroleum Engineering) was approved as written by Jordan on 6 Dec 2026, 8:46 AM, except Open-Water Swimming, where he chose option (b): a lifeguard or safety staff on the water for every open-water session (applied in Open-Water Swimming 1.1.0). Rows appended to the same record.
- The 13 gates held after those approvals (Family Caregiving 7, Mentoring 4, Home Education 2) were approved as written by Jordan on 6 Dec 2026, 10:45 AM; rows appended to the same record.
- The 106 gates held after those approvals were approved as written (option (a)) by Jordan on 7 Dec 2026, 9:13 AM: Faith Leadership and Ministry 5, Fatherhood 2 (with the added line in the reused gate), and the gates that followed them in Motherhood 2, Religious Education Teaching 3 and Pastoral Care and Volunteer Chaplaincy 5; Coaching 5; Youth Group Leadership 2; Firefighting 1; Foster, Adoptive and Kinship Parenting 3; Dementia Caregiving 2 and Caring for a Child with Special Health Care Needs 2 (added lines in reused gates included); Search and Rescue 3; Disaster Relief Volunteering 2; Crisis Line Volunteering 2 and Election Work 3, as gates (not parent notes); Food Bank and Meal Service 1; the career-gap ladders (Food and Beverage Service 2, Supply Chain and Logistics 1, Retail and Customer Service 1, Office Administration 1 (as a gate), Ground Transportation Operations 2, Manufacturing Technology 2, Medical Assisting 1, Heavy Equipment Operation 3, Hospitality and Food Service Management 1, Pharmacy 3, Painting and Finishing 3, Insurance and Risk 1, Real Estate 1); the wave-left ladders (Commercial Maritime Operations 3, Logging and Forest Operations 4, Leather and Footwear Production 3, Process and Plant Operations 3, Glass and Ceramics Production 4, Plastics and Rubber Processing 4, General Construction and Site Work 6, Funeral Service 3, Taxidermy 3, Appliance and Equipment Repair 4, Rail Operations 2); and the new elements in Partnership and Marriage (rung 5) and Animal Shelter Volunteering (rung 3). Rows appended to the same record.

- **Butchery and Meat Cutting (draft field ladder `butchery`, career gaps G16): 7 new Safety Gates on 8 can-dos, and 9 more can-dos that apply them. Held for Jordan.** Question: should the butchery gates be approved as written? (1) 20-hands-1, boning and chef's knives on raw meat at home (cutting up a chicken): a qualified adult beside the learner until a mentor has watched it done safely several times, modelled on the ratified Culinary Arts rung 15 knife gate; 20-hands-2, 30-hands-2 and 40-hands-1 and -2 (trimming, filleting fish, seam boning, whetstone sharpening) apply it. (2) 30-hands-1, home meat grinders: an adult beside the learner until a mentor has watched several batches, unplugged before opening or cleaning; home machines only. (3) 50-hands-1, hand cutting in a shop, school meat lab or training program: trained first, a qualified meat cutter or instructor, a cut-resistant glove, hand knives only for a minor and the job checked against youth-labor law. (4) 60-hands-1 and 60-hands-2, power-driven meat machines (band saws, grinders, slicers, tenderizers): adults only, as federal youth-labor rules require, after training on each machine, guards on and locked out for cleaning; 70-hands-2, 90-hands-1 and 100-hands-2 apply it. (5) 70-hands-1, breaking carcasses from the rail: a trained adult, mesh glove and apron, hook and rail procedures, a hoist or partner for heavy lifts, nobody alone in the cold room. (6) 80-hands-1, smokehouses and curing agents: a trained adult, curing salts weighed and stored apart from table salt; 90-hands-2 (dry curing) and 100-hands-1 (the master's order) apply it. (7) 80-hands-2, humane slaughter: only as a trained adult employee of an inspected plant under its humane handling program and a qualified supervisor. Options: (a) approve as written; (b) as (a) but keep a qualified adult beside the learner for all boning-knife work until rung 50, not only until a mentor signs off; (c) remove the home grinder can-do at rung 30 and leave grinding to adult rungs. Recommendation: (a). The home gates follow the approved Culinary Arts and Knife Skills knife pattern, and the workplace gates restate federal youth-labor rules and the employer's training. Full text: ladders/butchery/rungs/; dossier docs/dossiers/butchery.md.

## Parked (Jordan: not now)
Jordan's answer on 6 Dec 2026 was "not now". Not raised in digests until he brings them back.
- Legal review (no adviser named).
  - Video release for minors and sign-up form need a Utah lawyer's review before launch.
  - Interview video sign-up switches, all off until that review clears (ruling 1A; branch videos/hold-signup): `VIDEO_SIGNUP_OPEN=1` in Vercel, then a redeploy, builds `/videos/join/` and accepts sign-ups (unset, the page is not built and returns 404); `site/video-signup.json` `show_on_pages` adds the per-page sign-up on field ladder and career pages once the switch is set. The newsletter box stays a no-op until a separate First Rungs Kit account exists and `KIT_API_KEY` and `KIT_FORM_ID` are set.
- USPTO trademark search for FIRST RUNGS.
- GitHub repo description.
- An optional First Rungs bot GitHub account.
