# Waiting on Jordan

Only five kinds of items belong here: rulings; promotion beyond Draft; anything sent in his name; money and accounts; Safety Gates. Each is a concrete question with options and a recommendation. When Jordan answers, move the item to `ops/LOG.md` with the date and his answer.

## Replies to website contributors
Replies post under Jordan's GitHub account, so each needs his yes. Options: (a) post as written; (b) edit the wording; (c) don't reply.

- **#563, review of User Experience Design (reviewer: Jordan Clive, i.e. you).** Draft: "Thank you for reviewing all 57 can-dos. We removed ux-design-70-heart-1 as you suggested (PR #625, version 2.0.0) and added a new heart can-do at rung 70 so every rung keeps head, hands and heart. Your idea of one UI/UX field ladder is now queue item 67 for a scope decision." Recommendation: (c) no reply, since the review is yours; PR #625 already says "Closes #563".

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
- **First Rungs YouTube channel (no account yet; nothing to do today).** Options: (a) create it now under First Rungs' own email, not Patrol Family's; (b) wait until the new interest form (/contribute/youtube/) has five offers. Recommendation: (b).
- Hosting: Vercel (Jordan's personal team, project `ladders`), DNS at Namecheap; live since 4 Dec. Nothing to do.
- **Turn on the contributor thank-you email (Resend account; recommended: yes, free plan).** The forms now send one thank-you message, with the maintainer orientation video, to every contributor who gives an email (code in `api/_thanks.js`). It stays off until two settings exist in Vercel. Options: **A (recommended) Resend, free plan** (3,000 emails a month, 100 a day; the forms already cap themselves at 100 a day; Pro is $20 a month if ever needed). B Postmark. C Amazon SES (cheapest at volume, more setup). Steps for A, on your personal accounts, the same ones that hold the First Rungs Vercel and GitHub:
  1. Go to resend.com/signup and sign up with your personal email.
  2. In Resend: Domains → Add Domain → type `firstrungs.org` → Add. Resend shows three or four DNS records.
  3. In a second tab: namecheap.com → Domain List → Manage next to firstrungs.org → Advanced DNS → Add New Record, once for each record Resend shows (same Type, Host and Value; leave TTL Automatic) → the green tick to save each. Back in Resend, press Verify DNS Records; it can take a few minutes.
  4. In Resend: API Keys → Create API Key → name `firstrungs-forms`, permission Sending access, domain firstrungs.org → Add → copy the key (shown once).
  5. vercel.com → project `ladders` → Settings → Environment Variables. Add `RESEND_API_KEY` = the key you copied (tick Sensitive), Environment Production. Add `THANKS_FROM` = `First Rungs <thanks@firstrungs.org>`, Environment Production. Save.
  6. Deployments → the ⋯ menu on the newest Production deployment → Redeploy.
  Replies go nowhere until `THANKS_REPLY_TO` is set. conduct@firstrungs.org now exists (done 6 Dec 2026), so add `THANKS_REPLY_TO` with that address, or another firstrungs.org mailbox you prefer, the same way.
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

- **Faith Leadership and Ministry (draft field ladder `religious-ministry`, unpaid callings U5, PR pending): five new Safety Gates at rungs 50 to 90. Held for Jordan.** (Gates at 20, 30, 40, 50 hands-1 and 70 hands-3 apply the ratified Community Volunteering, Teaching and Tutoring and Mentoring gates, so they are not new.) (1) 50-hands-2, visiting people who are sick, grieving or homebound: only through the faith community's trained visiting team, each visit assigned by a named leader, home visits in pairs or with the leader, hospitals and care homes on their own volunteer rules, no lifting, personal care, medicines or money; a minor visits only with a parent's agreement and never alone (extends the ratified Gerontology rung 50 visiting gate from agencies to faith communities). (2) 60-hands-3, disaster spiritual care: only as a trained member of a recognized response organization (for example NDIN-trained or Red Cross), with the endorsement the training requires, under its supervisors, never self-deploying; no pressing anyone toward a belief; minors only in roles the organization allows (extends the ratified Emergency Management rung 35 gate to spiritual care of survivors). (3) 70-hands-1, supervised spiritual care of patients, residents or clients (a CPE unit, internship or chaplaincy volunteer program) as patient care: the program's orientation, a named supervisor, the person's wishes followed. (4) 80-hands-1, crisis spiritual care only with an institution's or response organization's authorization and access to supervision. (5) 90-hands-1, a community leader puts written safeguarding policies in place (screening, background checks, youth protection training, two-adult rules, reporting to authorities, allegations against a leader handled outside that leader's line of authority) before any youth program, visiting ministry or overnight trip. Options: (a) approve as written; (b) as (a) but minors make no home visits at rung 50, only visits in hospitals or care homes inside the facility's own volunteer program; (c) as (a) but minors in disaster spiritual care serve only at shelters and reception centers, never at field sites. Recommendation: (a). Home visits in pairs with an adult team member are how many communities bring young people into visiting, and the Gerontology gate already allows it through agencies; the disaster gate defers to the response organization's own rules for minors, as Emergency Management does. Full text: ladders/religious-ministry/rungs/050.md to 090.md; dossier docs/dossiers/religious-ministry.md.

## Parked (Jordan: not now)
Jordan's answer on 6 Dec 2026 was "not now". Not raised in digests until he brings them back.
- Legal review (no adviser named).
  - Video release for minors and sign-up form need a Utah lawyer's review before launch.
  - Interview video sign-up switches, all off until that review clears (ruling 1A; branch videos/hold-signup): `VIDEO_SIGNUP_OPEN=1` in Vercel, then a redeploy, builds `/videos/join/` and accepts sign-ups (unset, the page is not built and returns 404); `site/video-signup.json` `show_on_pages` adds the per-page sign-up on field ladder and career pages once the switch is set. The newsletter box stays a no-op until a separate First Rungs Kit account exists and `KIT_API_KEY` and `KIT_FORM_ID` are set.
- USPTO trademark search for FIRST RUNGS.
- GitHub repo description.
- An optional First Rungs bot GitHub account.
