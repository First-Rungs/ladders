# From contributor to maintainer

Status: Draft. This page sets out how a person goes from contributing to a ladder to maintaining it. It adds detail to [GOVERNANCE.md](../GOVERNANCE.md) and [CONTRIBUTING.md](../CONTRIBUTING.md). Where they differ, those documents win until they are amended.

The key words MUST, MUST NOT, SHOULD and MAY are used as described in RFC 2119 and RFC 8174.

## Why maintainers matter

Every ladder is drafted, checked and reviewed before anyone relies on it. The last step on the path is **Expert maintained**: named experts in the field look after the ladder and approve changes to it under the review rules in CONTRIBUTING.md. A ladder that is maintained stays accurate as the field, its credentials and its safety practice change.

| Step | What it means |
|---|---|
| 1 to 4 | Researched, drafted, reviewed by a separate reviewer, and published as Draft (see [How it works](https://firstrungs.org/how-it-works/)) |
| 5. Expert reviewed | Named experts review it rung by rung; only then does the Draft label come off |
| 6. Expert maintained | Named experts become its maintainers and keep it current |

## Roles

| Role | Who | What they do |
|---|---|---|
| **Contributor** | Anyone | Suggests a change, maps a credential, proposes a ladder, or nominates an expert through the forms on firstrungs.org or on GitHub |
| **Reviewer** | A practitioner in the field | Reviews a whole ladder rung by rung: keep, change or remove each can-do |
| **Connector** | Anyone | Introduces an expert in their network to review their field's ladder; credited by name on [/contribute/connectors/](https://firstrungs.org/contribute/connectors/) for each referred expert whose review is accepted, once both have agreed to be named (`referred_by` in community/contributors.yaml) |
| **Maintainer** | An expert added under this page | Approves changes to the ladders of one field and keeps them accurate and safe |
| **Emeritus** | A former maintainer | Keeps credit and thanks by name; no longer approves changes |
| **Founder and Lead Maintainer** | Jordan Clive, the founder (becomes President when First Rungs has its own legal home) | Recruits Ladder Maintainers and keeps each ladder in the hands of the field's most qualified people; see [GOVERNANCE.md](../GOVERNANCE.md) |

A person MAY hold different roles on different ladders.

## Criteria

A maintainer MUST meet all of the following:

1. **Practice.** Works, or has worked, at the top of the ladder: rung 80 or above on a field ladder, or the last rung of a skill ladder. Evidence is a public professional record, such as a portfolio, published work, a license or certification, or a record of employment or teaching in the field. A degree is not required where the ladder does not require one.
2. **Contribution.** Has completed at least one full rung-by-rung review of a ladder in the field, or has had changes of equal weight accepted.
3. **Agreement.** Accepts the [Code of Conduct](../CODE_OF_CONDUCT.md), the CC BY 4.0 license for ladder content, the writing and voice rules ([brand/VOICE.md](../brand/VOICE.md)), and the rule that no data about children is ever collected or published.
4. **Disclosure.** Declares any interest that could bias a decision, for example selling a course, credential or product that a ladder names. A declared interest does not bar anyone. The maintainer MUST step out of decisions it touches.
5. **Time.** Can acknowledge review requests within 14 days and take part in the six-monthly activity check.

A maintainer SHOULD also have experience teaching, mentoring or supervising newcomers in the field, because the lower rungs are written for learners who are exploring.

## Steps

1. **Nomination.** Anyone may nominate a person, or themselves, through [Nominate an expert](https://firstrungs.org/contribute/nominate/), or a maintainer may suggest someone. A nominee's name and contact details go only to a private intake that maintainers can see, and are never published.
2. **Fit check.** The field's maintainers, or the steering group where the field has none, check the public professional record against the criteria above. The notes stay private.
3. **Trial review.** The nominee reviews the ladder they would maintain, rung by rung, through [Review a ladder](https://firstrungs.org/contribute/#review). The review is handled in the open like any other, and is credited only if the nominee agrees. If credited, the nominee is counted as an expert contributor on that ladder.
4. **Decision.** The field's current maintainers vote; a simple majority adds the nominee. Where the field has no maintainers yet, the steering group decides.
5. **Invitation.** A person, never an automated process, sends the invitation. It names the ladders, the duties on this page, and exactly what would be published about the maintainer.
6. **Consent to be listed.** Maintainers are named publicly on the ladder page and cannot be anonymous. Nothing about a maintainer is published until they have given consent in writing (see below).
7. **Onboarding.** The maintainer is added to the `maintainers` field of each ladder they look after, and, if they use GitHub, to the ladder's maintainer team so that review requests reach them. They receive a short welcome: this page, CONTRIBUTING.md, the voice guide, the Safety Gates on their ladders, the career page of each field ladder they maintain, and the open issues for their ladders.
8. **Expert maintained.** A ladder is Expert maintained when its status is Expert reviewed and its `maintainers` field lists at least one active maintainer who has completed steps 1 to 7. A ladder whose maintainers have all become emeritus is no longer Expert maintained.

## Consent to be listed

Maintainers are featured on the page of each ladder they maintain and cannot be anonymous. Consent MUST be given in writing before anything about a maintainer appears in this repository or on firstrungs.org.

Required to become a maintainer, agreed together:

- their name as it should be shown, on the ladder page, the maintainers page and in the ladder's files;
- the ladders they maintain.

Optional, each agreed separately; the maintainer MAY agree to some and not others:

- a GitHub username, and membership of the ladder's maintainer team (both are public on GitHub);
- a link to a public professional profile, where the site shows one;
- a short summary of their background, in wording they have approved, where the site shows one;
- a photograph, where the site shows one.

A person who does not want to be named can still review and contribute, credited or anonymously, but cannot be a maintainer.

The steering group keeps the record of consent privately, never in this public repository. A maintainer MAY withdraw consent at any time. Withdrawing consent to an optional item removes only that item. Withdrawing consent to be named ends their role as maintainer, and all their details are then removed from current files and from the next release of the site. The history of this public repository cannot be rewritten, so earlier versions keep the name.

Contributors who are credited by name follow the same rule: no name is published without consent.

## Duties for each ladder

A maintainer of a ladder:

- MUST review changes to it under the approval rules in [CONTRIBUTING.md](../CONTRIBUTING.md), and MUST NOT approve their own change;
- MUST acknowledge suggestions, reviews and credential mappings for it within 14 days, even if the decision takes longer;
- MUST keep its Safety Gates in place, and MUST NOT remove or weaken one without the steering group;
- MUST check every rung, link and named credential at least once a year, and record the check in the ladder's CHANGELOG.md;
- for a field ladder, MUST look after its career page (what reaching 100 opens up), and SHOULD ask professionals in the field to review it and contribute, so that the careers it describes stay accurate;
- MUST confirm or reject each credential shown as a proposal on the ladder, at the latest at the yearly check;
- MUST keep can-do IDs stable and follow the versioning rules (patch, minor, major);
- SHOULD check that its rungs line up with neighbouring ladders at the same rung;
- SHOULD credit every contributor who agrees to be named, and welcome new contributors;
- MUST point to the institutions whose standards the ladder relies on, and MUST NOT copy or closely reword their text;
- MUST NOT use the role to sell their own services, collect data about learners, or arrange mentoring through First Rungs.

Changing a ladder's status (draft, under review, expert-reviewed) needs two maintainers of that ladder, as CONTRIBUTING.md sets out.

## Founding maintainers

The first maintainers of a field have no one to vote them in, so the steering group adds them. Steps 1 to 3 MAY be combined into one conversation, but the trial review, the invitation and the written consent, including consent to be named, MUST still happen. A field MAY start with one founding maintainer. Until it has a second, a member of the steering group who did not write the change and has no declared interest in it gives the second approval wherever two are needed. This rule takes effect once GOVERNANCE.md and CONTRIBUTING.md are amended to include it. The field SHOULD reach two or three maintainers.

## Staying a maintainer

Every six months each field's maintainers confirm they are still active, as GOVERNANCE.md describes. A maintainer who has not reviewed, written or replied in that time, or who asks to step back, becomes emeritus. Emeritus maintainers MAY return by the same vote that adds a new maintainer.
