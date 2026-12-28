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
const stepList = (w, esc) => `<ol class="waysteps">${w.steps.map((s) => `<li><b>${esc(s.name)}</b>${s.who ? ` <span class="hint">${WHO[s.who]}</span>` : ''}<ul>${s.do.map((d) => `<li>${esc(d)}</li>`).join('')}</ul></li>`).join('')}</ol>`;
export function waysSection(list, { esc, accordion, plural, reviewUrl }) {
  if (!list.length) return '';
  const card = (w) => `<li class="way" id="${esc(w.id)}"><details><summary><b>${esc(w.name)}</b><span class="hint">${TIME[w.time]}</span></summary><p>${esc(w.summary)}</p>${stepList(w, esc)}</details></li>`;
  return accordion('climb', 'next', 'Ways to climb', `<p class="hint">Drafts, written and checked with AI. No expert has reviewed them. A parent or caregiver decides what suits the learner and supervises.</p>
<ul class="waylist">${list.map(card).join('')}</ul>
<p class="hint">Know this field well? <a href="${esc(reviewUrl)}">Review these activities</a>. No account is needed.</p>`, `${plural(list.length, 'activity', 'activities')} · Draft`);
}

// The same activities on the ladder's review form (/ladders/<ladder>/review/), one closed line per rung, so an expert
// answers keep, change or remove for each. An activity that helps several rungs of the ladder is asked about once,
// at the first of them: `seen` carries the IDs already asked about on this form.
export function waysReview(list, key, seen, { esc, plural }) {
  const fresh = list.filter((w) => !seen.has(w.id));
  if (!fresh.length) return '';
  for (const w of fresh) seen.add(w.id);
  const item = (w) => `<div class="rv-way" data-id="${esc(w.id)}" data-text="${esc(w.name)}"><p><b>${esc(w.name)}</b> <span class="hint">${TIME[w.time]}</span></p><p>${esc(w.summary)}</p>
<details class="rv-steps"><summary>Read the steps</summary>${stepList(w, esc)}</details>
<div class="rv-opts" role="group" aria-label="${esc(w.name)}">${['keep', 'change', 'remove'].map((v) => `<label><input type="radio" name="w-${esc(w.id)}" value="${v}">${v[0].toUpperCase() + v.slice(1)}</label>`).join('')}</div>
<textarea name="wn-${esc(w.id)}" aria-label="Notes on ${esc(w.name)}" placeholder="What to change, or why. Say if anything is unsafe. (optional)" rows="2"></textarea></div>`;
  return `<details class="acc rv-ways" id="ways-${esc(key)}"><summary><b>Ways to climb</b><span class="acc-meta">${plural(fresh.length, 'activity', 'activities')} to review · Optional</span></summary><div class="acc-body">${fresh.map(item).join('')}</div></details>`;
}
