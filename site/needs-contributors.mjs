// Ladders needing contributors (Jordan, 6 Dec 2026): every ladder that is not yet Expert reviewed, or that has no
// named Ladder Maintainer, ranked by how many career pages list it (main, Foundations and Life Skills, or supporting),
// most first; ties by category, then name. Built from repo data only: the same careerProfiles() data the career pages use.
import { careerProfiles } from './careers.mjs';
import { NOT_PEOPLE } from '../tools/contributors.mjs';

const named = (m) => String(typeof m === 'string' ? m : m?.name || '').replace(/\s+/g, ' ').trim();
export const hasMaintainer = (l) => (l.maintainers || []).some((m) => !NOT_PEOPLE.includes(named(m).toLowerCase()));
export const needsReview = (l) => l.status !== 'expert-reviewed';

// Every ladder a career page lists: its main field ladder, its Foundations and Life Skills ladders, its supporting ladders.
export const careerLadders = (c) => new Set([c.primary, ...c.foundations.map((e) => e.ladder), ...c.supporting.map((e) => e.ladder)]);

export function careerCounts(careers) {
  const count = {};
  for (const c of careers) for (const id of careerLadders(c)) count[id] = (count[id] || 0) + 1;
  return count;
}

export function ladderNeeds({ root, ladders, byId }) {
  const data = careerProfiles({ root, byId });
  const careers = data ? data.careers : [];
  const count = careerCounts(careers);
  return ladders
    .filter((l) => needsReview(l) || !hasMaintainer(l))
    .map((l) => ({ ladder: l, review: needsReview(l), maintainer: !hasMaintainer(l), careers: count[l.id] || 0, category: l.family || '' }))
    .sort((a, b) => b.careers - a.careers || a.category.localeCompare(b.category) || a.ladder.name.localeCompare(b.ladder.name))
    .map((r, i) => ({ ...r, rank: i + 1 }));
}

// The table, shared by /contribute/ (top ten) and /contribute/ladders-needing-contributors/ (all).
export function needsTable(rows, { esc, ui, caption }) {
  const badges = (r) => [
    r.review ? `<span class="kchip draft">${ui('status-draft', 16)}Expert review</span>` : '',
    r.maintainer ? `<span class="kchip">${ui('nominate', 16)}Maintainer</span>` : '',
  ].filter(Boolean).join(' ');
  const actions = (r) => [
    r.review ? `<a href="/ladders/${r.ladder.id}/review/">Review this ladder<span class="vh">: ${esc(r.ladder.name)}</span></a>` : '',
    r.maintainer ? `<a href="/contribute/maintain/">Become a Ladder Maintainer<span class="vh"> of ${esc(r.ladder.name)}</span></a>` : '',
  ].filter(Boolean).join('<br>');
  return `<div class="tablewrap needs" role="region" aria-label="${esc(caption)}" tabindex="0"><table>
<caption class="vh">${esc(caption)}</caption>
<thead><tr><th scope="col">Rank</th><th scope="col">Ladder</th><th scope="col">What it needs</th><th scope="col">Career pages</th><th scope="col">Category</th><th scope="col">How to help</th></tr></thead>
<tbody>${rows.map((r) => `<tr><td class="num">${r.rank}</td><th scope="row"><a href="/ladders/${r.ladder.id}/">${esc(r.ladder.name)}</a></th><td class="needs-b">${badges(r)}</td><td class="num">${r.careers}</td><td>${esc(r.category)}</td><td>${actions(r)}</td></tr>`).join('')}</tbody>
</table></div>`;
}
