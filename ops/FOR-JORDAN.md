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

- **Family Caregiving (draft field ladder, unpaid callings U2, branch ladder/family-caregiving): seven new Safety Gates at rungs 30 to 80. Held for Jordan.** (Independent Review made the drafted rung 40 medicine-chart gate a parent note: reminders and a chart carry no hands-on risk; rungs 50 and 60 keep the medicine rule inside their gates.) (1) 30-hands-2, short shifts alone with a relative who needs care: the main caregiver agrees and stays reachable, written notes, current first aid and CPR, no lifting, bathing or medicines on these shifts, a named backup nearby. (2) 40-hands-1, lifting and transfers: only the method a nurse or physical or occupational therapist taught for that person and watched; no full-weight lifts; mechanical lifts only after training; guide a falling person down and call for help. (3) 50-hands-1, weeks of main care: another adult shares the care and stays reachable, the care team knows who gives care, rung 40 gates apply, a minor never carries main care alone overnight. (4) 60-hands-2, care in advanced illness only as the hospice or home health nurse directs after showing and watching. (5) 70-hands-1, respite care for another family's relative only through an established program after its background check and training, with a named supervisor (Community Volunteering pattern). (6) 70-hands-2, co-leading caregiver support groups only within an organization, trained leader present. (7) 80-hands-1, leading caregiver classes only as staff, contractor or trained volunteer of an organization approved to run the program, after its background check. Options: (a) approve as written; (b) as (a) but restore the rung 40 medicine-chart gate; (c) as (a) but bar minors from the rung 30 short shifts. Recommendation: (a). Many young people already care for relatives, and these gates make that safer without shutting them out; handling medicines stays gated at rungs 50 and 60. Full text: ladders/family-caregiving/rungs/030.md to 080.md; dossier docs/dossiers/family-caregiving.md.

- **Mentoring (draft field ladder, unpaid callings U3, PR #768): four new Safety Gates at rungs 50 to 80. Held for Jordan.** (Independent Review: the drafted gates at 20, 30 and 40 hands-1, mentoring a younger child inside an organized program in sight of staff, are the ratified Teaching and Tutoring gate for other people's children in programs, so they are not new; rung 60 was tightened to Scouting America's youth protection rules.) (1) 50-hands-1, mentoring in a structured program: the program's background check, screening, training and meeting rules; with a minor mentee no private one-to-one contact beyond what the program's youth protection rules allow with the parent's written agreement, and messages copied to a parent or staff; a learner who is still a minor mentors only younger students under the rung 20 gate. (2) 60-hands-1, one-to-one skill mentoring of a learner outside the family: with a minor mentee, a parent agrees and knows every meeting; no one-to-one private contact (meetings in view of other adults or with a parent or second adult present); every message, call or online session includes or copies a parent; an adult mentor completes youth protection training first; plus the skill ladder's own gates. (3) 70-hands-1, match support as staff: an established organization's background check and training on youth protection, confidentiality and mandated reporting, a named supervisor. (4) 80-hands-1, running a program: screening, background checks, youth protection and reporting policies in place before any match. Options: (a) approve as written; (b) as (a) but require that rung 60 skill mentoring of a minor also happen inside a program, never privately arranged; (c) as (a) but allow community-based one-to-one outings at rung 50 only where the program itself runs them (as Big Brothers Big Sisters does), not by the mentor's own arrangement. Recommendation: (a). Rung 60 is where most real skill mentoring of self-driven young people happens (a carpenter, a coder, a musician), often outside any program; the parent's agreement, no private contact and parent-copied messages keep it safe without closing that door. Full text: ladders/mentoring/rungs/050.md to 080.md; dossier docs/dossiers/mentoring.md.

## Parked (Jordan: not now)
Jordan's answer on 6 Dec 2026 was "not now". Not raised in digests until he brings them back.
- Legal review (no adviser named).
- USPTO trademark search for FIRST RUNGS.
- GitHub repo description.
- An optional First Rungs bot GitHub account.
