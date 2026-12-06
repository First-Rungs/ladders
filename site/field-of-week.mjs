// Field of the week (Jordan, 6 Dec 2026; strategy in docs/GROWTH.md). One field a week, from catalog/field-of-week.csv
// (week_start, ladder_id, who_we_seek, notes). Each row is picked from the top of the "Ladders needing contributors"
// ranking (site/needs-contributors.mjs), skipping fields featured in the 8 weeks before; tools/field-of-week.mjs adds it.
// The home page shows the row whose week has started most recently. Apache-2.0.
import { parseCsv } from './questionnaire.mjs';

export const FOW_COLUMNS = ['week_start', 'ladder_id', 'who_we_seek', 'notes'];
export const FOW_GAP_WEEKS = 8;
export const DATE = /^\d{4}-\d{2}-\d{2}$/;
const DAY = 86400000;
const t = (d) => Date.parse(`${d}T00:00:00Z`);

export function readFow(text) {
  const rows = parseCsv(text).filter((r) => r.week_start);
  return rows.sort((a, b) => a.week_start.localeCompare(b.week_start));
}

// The entry on show: the newest row whose week has started (today is YYYY-MM-DD, UTC). Before the first week, none.
export function currentFow(rows, today) {
  const started = rows.filter((r) => r.week_start <= today);
  return started.length ? started[started.length - 1] : null;
}

// Ladders featured in the FOW_GAP_WEEKS weeks before weekStart (that week itself excluded).
export function recentlyFeatured(rows, weekStart) {
  const from = t(weekStart) - FOW_GAP_WEEKS * 7 * DAY;
  return new Set(rows.filter((r) => t(r.week_start) >= from && t(r.week_start) < t(weekStart)).map((r) => r.ladder_id));
}

// The pick for weekStart: the highest-ranked field ladder in the needs ranking not featured in the last 8 weeks.
export function pickFow(needs, rows, weekStart) {
  const skip = recentlyFeatured(rows, weekStart);
  const r = needs.find((x) => x.ladder.size === 'field' && !skip.has(x.ladder.id));
  return r ? r.ladder : null;
}

// The next Sunday on or after a date (weeks start on Sunday; the Sunday catalog run adds the row).
export function weekStartOn(date) {
  const d = new Date(t(date));
  d.setUTCDate(d.getUTCDate() + ((7 - d.getUTCDay()) % 7));
  return d.toISOString().slice(0, 10);
}

export const reviewHref = (id) => `/ladders/${id}/review/`;
export const YOUTUBE_PATH = '/contribute/youtube/';
export const CONNECT_PATH = '/contribute/connectors/';
export const MAINTAIN_PATH = '/contribute/maintain/';
export const careerFixHref = (id) => `/contribute/suggest/?ladder=${encodeURIComponent(id)}&amp;rung=${encodeURIComponent('Career page')}`;

const fmtDate = (d) => new Date(t(d)).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
const list = (xs) => xs.length < 3 ? xs.join(' and ') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`;

// The home-page section. entry: a CSV row; ladder: its field ladder; skills: its skill ladders; careers: career pages whose
// main ladder it is ({slug, name}); need: its row in the needs ranking (or null when it no longer needs anything).
export function fowSection({ entry, ladder, skills = [], careers = [], need = null, esc, ui }) {
  const name = esc(ladder.name);
  const lower = esc(ladder.name.toLowerCase());
  const minutes = Math.max(10, ladder.rungsData.length * 4);
  const state = need ? [need.review ? 'it has not yet had an expert review' : '', need.maintainer ? 'it has no Ladder Maintainer' : ''].filter(Boolean) : [];
  const skillLinks = skills.map((s) => `<a href="${reviewHref(s.id)}">${esc(s.name)}<span class="vh"> (review)</span></a>`);
  const careerLinks = careers.map((c) => `<a href="/careers/${esc(c.slug)}/">${esc(c.name)}</a>`);
  const asks = [
    ['contribute', reviewHref(ladder.id), `Review the ${name} ladder`, `Go through it rung by rung: keep, change or remove each can-do, and say what is missing. About ${minutes} minutes.${skillLinks.length ? ` Its skill ladders need the same: ${list(skillLinks)}.` : ''}`],
    ['nominate', MAINTAIN_PATH, 'Become a Ladder Maintainer', `If you practice ${lower} at master's level and have reviewed the ladder, help look after it with two or three peers.`],
    ['kind-video', `${YOUTUBE_PATH}?ladder=${encodeURIComponent(ladder.id)}`, 'Offer to appear on the First Rungs YouTube channel', `Tell us you would explain on camera what mastery in ${lower} takes. The channel is not open yet; nothing is recorded without your agreement.`],
    ['external-link', CONNECT_PATH, 'Ask others in the field to review', `Send the ladder to practitioners you know. When a review you brought in is accepted, you are credited as its Connector.`],
    ['first-job', careerFixHref(ladder.id), `Weigh in on the ${name} career pages`, `${careerLinks.length ? `Read ${list(careerLinks)}, then say` : 'Say'} what is wrong or missing in their jobs, pay or entry paths.`],
  ];
  return `<section class="hsec fow" id="field-of-the-week" aria-labelledby="fow-h" data-fow="${esc(ladder.id)}">
<p class="eyebrow">Field of the week · from ${fmtDate(entry.week_start)}</p>
<h2 id="fow-h">${name}</h2>
<p class="sub">First Rungs is looking for <b class="fow-who">${esc(entry.who_we_seek)}</b>.${state.length ? ` The <a href="/ladders/${ladder.id}/">${name} ladder</a> is a Draft: ${list(state)}.` : ''}</p>
<ul class="waysto fow-asks">${asks.map(([icon, href, head, text]) => `<li>${ui(icon, 28)}<span><a href="${href}"><b>${head}</b></a> ${text}</span></li>`).join('')}</ul>
<p class="hint">Each week First Rungs features the field at the top of the <a href="/contribute/ladders-needing-contributors/">ladders needing contributors</a>, skipping fields featured in the last ${FOW_GAP_WEEKS} weeks.</p></section>`;
}
