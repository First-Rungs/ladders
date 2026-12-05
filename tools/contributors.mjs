// Counts the people credited by name for First Rungs, for the homepage stat.
// A contributor is a person credited by name on any ladder (ladder.yaml
// `contributors_and_reviewers` or `maintainers`), plus the founding maintainer.
// The organization's own "First Rungs" credit (work drafted with AI) is not a
// person and is not counted. Names are matched case-insensitively with spacing
// normalized, so one person credited on many ladders counts once.
// Computed at build time from the ladder files, so the stat rises as soon as a
// reviewer is credited on a ladder. Apache-2.0.

// The founding maintainer, credited in README.md and on /about.
export const FOUNDERS = ['Jordan Clive'];
// Credits that name the project or no one, not a person.
export const NOT_PEOPLE = ['first rungs', 'anonymous', 'unknown', ''];

const key = (name) => String(name ?? '').normalize('NFKC').replace(/\s+/g, ' ').trim().toLowerCase();

// ladders: parsed ladder.yaml objects. Returns the distinct names, in first-seen order.
export function contributorNames(ladders, { founders = FOUNDERS } = {}) {
  const seen = new Map();
  const add = (name) => {
    const k = key(name);
    if (NOT_PEOPLE.includes(k) || seen.has(k)) return;
    seen.set(k, String(name).replace(/\s+/g, ' ').trim());
  };
  founders.forEach(add);
  for (const l of ladders) {
    for (const c of l.contributors_and_reviewers || []) add(typeof c === 'string' ? c : c?.name);
    for (const m of l.maintainers || []) add(typeof m === 'string' ? m : m?.name);
  }
  return [...seen.values()];
}

// Expert contributors on one ladder, shown at the top of its page.
// An expert contributor is a person credited by name as the ladder's maintainer,
// or in `contributors_and_reviewers` with a role that names expert review or
// maintenance (the role contains "expert", "review" or "maintain"). Other credits,
// such as a suggested wording fix, count toward the site-wide total but not here.
export const EXPERT_ROLE = /expert|review|maintain/i;
export function expertContributorNames(ladder) {
  const people = [
    ...(ladder.maintainers || []).map((m) => (typeof m === 'string' ? m : m?.name)),
    ...(ladder.contributors_and_reviewers || [])
      .filter((c) => c && typeof c === 'object' && EXPERT_ROLE.test(String(c.role || '')))
      .map((c) => c.name),
  ];
  return contributorNames([{ maintainers: people }], { founders: [] });
}
