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
- **Football (flag and tackle) (draft, parallel wave 2 batch 01, PR #740): tackle contact, strength training, helping younger players and leading (rungs 25 to 100).** As drafted: rungs 0 to 20 are flag football for every learner (parent notes only: collisions and falls, CDC HEADS UP, heat and lightning per the Korey Stringer Institute and the program's emergency plan). From rung 25 the learner climbs in flag or tackle; tackle appears only inside a gate (25 hands-2, and the tackle roster can-dos at 30, 40 and 50): whether the learner plays tackle at all is the parent's choice, and flag is a full path to 100; tackle only in an organized program whose coaches hold the training the program and the state association require (USA Football's coach education is one route); helmet and pads fitted by a trained adult; practice contact limited as the league's and state association's current rules set, none restated; the coach teaches every block and tackle step by step with heads out of contact and decides readiness for live contact; a parent knows when contact begins and may ask that it wait; leading with the helmet is never practised; concussion per CDC HEADS UP and the state's concussion law. First Rungs teaches no blocking or tackling technique. Also gated: supervised strength training (35, per the AAP resistance-training guidance); helping at younger players' practices or officiating flag games beside an adult after the program's officials training (30); leading or coaching younger players under the program's athlete-protection rules (50, 100). Options: (a) approve as written; (b) keep tackle out of every rung below 40 (high school), so 25 to 35 are flag or tackle only by the family's choice outside the ladder; (c) split the field into separate flag and tackle ladders. Recommendation: (a); the parent chooses, flag stays a complete path, and tackle follows the Basketball charge and Soccer heading pattern (a qualified adult introduces and decides readiness, a parent may ask that it wait, no technique taught, the governing rules pointed to). Not yet independently reviewed.
- Every held Safety Gate and ruling raised before the 6 Dec approval (274 items: this list and the batch files' "Held for Jordan" sections) was approved as recommended by Jordan on 6 Dec 2026; record in `ops/ratified/held-safety-gates-2026-12-06.csv`. Skiing/Snowboarding gates were ratified earlier with the ladders.
- The gates raised after that approval (skills-wave batch 02: high and triple jump landings, shot put and discus, outdoor bouldering; and the nine Aviation Maintenance gates) were approved as written by Jordan on 6 Dec 2026, 3:49 AM; rows appended to the same record.
- **Education Administration (draft, PR #729, not yet independently reviewed): rung 50, first access to real student records.** The learner sees student records only as an employee, intern or student worker, after the institution's privacy training, with a named supervisor; nothing leaves the office or goes into a personal device, account or AI tool; youth-labor rules decide who may hold the role. Leading students on their own follows the Teaching rung 50 gate (background check, youth protection training). Options: (a) approve as written; (b) also require a parent or guardian's approval of the first job with student records while a minor; (c) keep rung 50 to roles without record access and move records work to 60. Recommendation: (a), the approved Health Administration rung 50 pattern applied to education records. Detail: ops/parallel-200/wave3-batch-05.md, Held for Jordan.
- **Springboard Diving (draft skill ladder, PR #684, merged as Draft): who may open the one-metre board for a minor (rungs 3 to 5).** The draft allows springboard dives only in a diving program's pool, on a board kept to the governing body's standard, with a diving coach on deck who teaches, watches and confirms each new dive; no home, hotel or backyard boards; meets only with the learner's own coach. Rungs 1 and 2 follow your approved Swimming gates. Options: (a) approve as written; (b) also allow a home or community board with a parent present once a diving coach has confirmed rung 3; (c) end the ladder at rung 2 until a diving coach reviews it. Recommendation: (a). Board dives carry a risk of neck injury, and home boards are rarely built to a diving standard. Detail: `ops/skills-wave/batch-04.md`, `docs/reviews/diving.md`.

## Parked (Jordan: not now)
Jordan's answer on 6 Dec 2026 was "not now". Not raised in digests until he brings them back.
- Legal review (no adviser named).
- USPTO trademark search for FIRST RUNGS.
- GitHub repo description.
- An optional First Rungs bot GitHub account.
