// Connectors (ruled by Jordan Clive, 6 Dec 2026): people who introduce an expert in
// their network to review their field's ladder. A connector is credited once for each
// expert they referred whose review was accepted. Only names with consent to be listed
// (community/contributors.yaml, docs/MAINTAINERS.md) are shown; everyone else is left
// out of the public list. Apache-2.0.

import { nameKey, reviewsFor } from './contributors.mjs';

// Reviewer records from the consented people in community/contributors.yaml (loadPeople,
// which keeps referred_by only when the referrer consented too) and the ladder credits.
// A review is accepted once a Ladder Maintainer credits it on the ladder: a
// contributors_and_reviewers entry with can_dos_reviewed (tools/contributors.mjs reviewsFor).
export function reviewerRecords(people, ladders) {
  return (people || []).map((p) => ({ name: p.name, referred_by: p.referred_by, accepted: reviewsFor(p, ladders).reviewed > 0 }));
}

// records: reviewer records, each { name, referred_by, accepted }.
// Returns one entry per accepted review that names who referred the reviewer.
export function acceptedReferrals(records) {
  const out = [];
  for (const r of records || []) {
    if (!r || r.accepted !== true) continue;
    const by = typeof r.referred_by === 'string' ? r.referred_by.replace(/\s+/g, ' ').trim() : '';
    if (!by || !r.name) continue;
    out.push({ connector: by, expert: String(r.name).replace(/\s+/g, ' ').trim() });
  }
  return out;
}

// Ranks connectors by the number of distinct experts they referred whose review was
// accepted. An expert with several accepted reviews counts once for the same connector.
// consented: names that agreed to be listed. Anyone else is not returned.
// Ties go to the name, alphabetically.
export function rankConnectors(records, { consented = [] } = {}) {
  const ok = new Map(consented.map((n) => [nameKey(n), String(n).replace(/\s+/g, ' ').trim()]));
  const by = new Map();
  for (const { connector, expert } of acceptedReferrals(records)) {
    const k = nameKey(connector);
    if (!ok.has(k)) continue;
    if (!by.has(k)) by.set(k, { name: ok.get(k), experts: new Map() });
    const ek = nameKey(expert);
    if (!by.get(k).experts.has(ek)) by.get(k).experts.set(ek, expert);
  }
  return [...by.values()]
    .map((c) => ({ name: c.name, count: c.experts.size, experts: [...c.experts.values()] }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}
