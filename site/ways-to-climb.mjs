// Ways to climb: activities that practice a rung's can-dos, from ways-to-climb/<ladder>.json (docs/WAYS-TO-CLIMB.md).
// They are guidance beside the standard, not part of it: finishing one confirms nothing, and they are not in the feed.
import fs from 'node:fs';
import path from 'node:path';

export const waysDir = (root) => path.join(root, 'ways-to-climb');
const rungId = (ladder, rung) => `${ladder}@${rung}`;

export function loadWays(root) {
  const dir = waysDir(root);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort().flatMap((f) => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')).ways);
}

// Every activity by the rung it helps with. One activity may help with rungs on several ladders.
export function waysByRung(ways) {
  const by = new Map();
  for (const w of ways) for (const h of w.helps) {
    const k = rungId(h.ladder, h.rung);
    if (!by.has(k)) by.set(k, []);
    by.get(k).push(w);
  }
  return by;
}
export const waysFor = (by, ladder, rung) => by.get(rungId(ladder, rung)) || [];

const TIME = { 'a weekend': 'A weekend', 'a week or two': 'A week or two', 'a few weeks': 'A few weeks', 'a season': 'A season', ongoing: 'Ongoing' };
const WHO = { family: 'With the family', parent: 'For the parent' };

// One closed line on a rung page, like Ways to learn. Open it for the names; open a name for what to do.
// `h` holds the page builder's own helpers, so escaping and icons stay in one place.
export function waysSection(list, { esc, accordion, plural }) {
  if (!list.length) return '';
  const step = (s) => `<li><b>${esc(s.name)}</b>${s.who ? ` <span class="hint">${WHO[s.who]}</span>` : ''}<ul>${s.do.map((d) => `<li>${esc(d)}</li>`).join('')}</ul></li>`;
  const card = (w) => `<li class="way" id="${esc(w.id)}"><details><summary><b>${esc(w.name)}</b><span class="hint">${TIME[w.time]}</span></summary><p>${esc(w.summary)}</p><ol class="waysteps">${w.steps.map(step).join('')}</ol></details></li>`;
  return accordion('climb', 'next', 'Ways to climb', `<p class="hint">Drafts, written and checked with AI. No expert has reviewed them. A parent or caregiver decides what suits the learner and supervises.</p>
<ul class="waylist">${list.map(card).join('')}</ul>`, `${plural(list.length, 'activity', 'activities')} · Draft`);
}
