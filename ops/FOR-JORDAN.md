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

- **Does First Rungs need an app at all?** (raised by Jordan 6 Dec 2026, 3:49 AM, when he approved the name "First Rungs"). App store builds are on hold. The open question is the minimal web reference app at firstrungs.org/app/, whose job is to show the protocols (Ladders, Mentor Checks, the Climb Card) working end to end; it works on a preview today. Options:
  A. Publish the minimal web reference app at /app/ once a legal review is done (legal review is parked for now), web only, no store builds.
  B. No First Rungs app: keep the protocols, the printable mentor guides and the /apps/ directory, and leave every app to adopters; the preview code stays in the repo as a reference for app makers.
  C. Keep it on hold and decide later.
  Recommendation: A, web only. It proves the protocols work without an account or a server, and it costs nothing in stores; B is the right choice if you want First Rungs to stay a standard with no product of its own.

- **First job marker on unpaid-calling ladders (raised by Parenting, unpaid callings U1).** docs/FIRST-JOB.md says to leave `workforce_entry` unset where a field has no paid entry role of its own and not to borrow another ladder's career. Parenting itself is unpaid, but under ruling 8b its upper rungs are the paid work of supporting parents (family support workers, parenting group facilitators, parent educators), so the draft sets the marker at rung 70 (family support worker, parent group assistant). The same question will come up for the other 49 unpaid callings. Options: A. set the marker where the calling's own paid support work starts, as drafted (Parenting 70); B. leave it unset on every unpaid calling and say why; C. decide ladder by ladder in review. Recommendation: A. It is honest about where paid work in the calling begins and does not borrow another field's job; callings with no paid support role (for example grandparenting) would still leave it unset.

- **Scouting America on the mentor program list (PR #774, held).** brand/VOICE.md says Scouting America appears only as a cited credential issuer. Your 6 Dec brief named merit badge counselors, so the draft /mentor-programs/ list includes "Scouting America: merit badge counselors" and "Exploring (Scouting America)". Options: A. keep both and add a line to VOICE.md allowing Scouting America as a listed mentor program; B. keep merit badge counselors only; C. drop both. Recommendation: A. Both are long-running programs that screen their adult volunteers, and the listing links to them without borrowing their words.

## Promotion beyond Draft
- None yet. Leadership 1.0.0 passed independent review (draft). Skiing and Snowboarding are ratified for adopter use but stay draft until an expert reviews them.

## Money and accounts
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

## Safety Gates
- None open. Every held Safety Gate and ruling raised before the 6 Dec approval (274 items: this list and the batch files' "Held for Jordan" sections) was approved as recommended by Jordan on 6 Dec 2026; record in `ops/ratified/held-safety-gates-2026-12-06.csv`. Skiing/Snowboarding gates were ratified earlier with the ladders.
- The gates raised after that approval (skills-wave batch 02: high and triple jump landings, shot put and discus, outdoor bouldering; and the nine Aviation Maintenance gates) were approved as written by Jordan on 6 Dec 2026, 3:49 AM; rows appended to the same record.
- Every gate held after those two approvals (32 items: Throwing and Catching, Volleyball, Fielding and Catching, Pitching, Hitting, Football, Law Enforcement, Community Volunteering, Intelligence and National Security, Building Maintenance, Soil Science, Health Informatics, Special Education, Hockey Goaltending, Artistic Swimming, Baseball and Softball (two), Nail Art, Wheelchair Basketball, Education Administration, Springboard Diving, Parenting, Para Swimming, Goalball, and the batch-file items Polymer Clay, Candle Making, Cosmetology and Barbering, Hair Braiding, Car Washing and Detailing, Knowing Your Rights, Physician Assistant and Petroleum Engineering) was approved as written by Jordan on 6 Dec 2026, 8:46 AM, except Open-Water Swimming, where he chose option (b): a lifeguard or safety staff on the water for every open-water session (applied in Open-Water Swimming 1.1.0). Rows appended to the same record.

## Parked (Jordan: not now)
Jordan's answer on 6 Dec 2026 was "not now". Not raised in digests until he brings them back.
- Legal review (no adviser named).
- USPTO trademark search for FIRST RUNGS.
- GitHub repo description.
- An optional First Rungs bot GitHub account.
