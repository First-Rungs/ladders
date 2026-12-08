// Field of the week (Jordan, 6 Dec 2026; strategy in docs/GROWTH.md). One field a week, from catalog/field-of-week.csv
// (week_start, ladder_id, who_we_seek, notes). Each row is picked from the top of the "Ladders needing contributors"
// ranking (site/needs-contributors.mjs), skipping fields featured in the 8 weeks before; tools/field-of-week.mjs adds it.
// The home page shows the row whose week has started most recently. Apache-2.0.
import fs from 'node:fs';
import path from 'node:path';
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

// The needs-only pick (the fallback when demand is low; tools/field-of-week.mjs rankCandidates puts demand first).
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
export function fowSection({ entry, ladder, skills = [], careers = [], need = null, esc, ui, id = 'field-of-the-week', cls = 'hsec fow' }) {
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
  return `<section class="${cls}" id="${id}" aria-labelledby="fow-h" data-fow="${esc(ladder.id)}">
<p class="eyebrow">Field of the week · from ${fmtDate(entry.week_start)}</p>
<h2 id="fow-h">${name}</h2>
<p class="sub">First Rungs is looking for <b class="fow-who">${esc(entry.who_we_seek)}</b>.${state.length ? ` The <a href="/ladders/${ladder.id}/">${name} ladder</a> is a Draft: ${list(state)}.` : ''}</p>
<ul class="waysto fow-asks">${asks.map(([icon, href, head, text]) => `<li>${ui(icon, 28)}<span><a href="${href}"><b>${head}</b></a> ${text}</span></li>`).join('')}</ul>
<p class="hint">Each week First Rungs features the field people ask for most, then the field at the top of the <a href="/contribute/ladders-needing-contributors/">ladders needing contributors</a>, skipping fields featured in the last ${FOW_GAP_WEEKS} weeks.</p></section>`;
}

// ---------- Field of the week, redesign (Jordan, 7 Dec 2026) ----------
// A slim announcement bar under the header on every page, a short home-page section with a scrollable row of every
// week so far (newest first), and /field-of-the-week/ with this week's full feature, the same row, and an anchor per week.
// A week's status comes from the repo's maintainer data: its ladder's `maintainers` (site/needs-contributors.mjs).
export const FOW_PATH = '/field-of-the-week/';

// Pause switch (Jordan, 7 Dec 2026): site/field-of-week.json {"paused": true} hides the bar, the home section and
// /field-of-the-week/ on every build. Nothing is deleted: catalog/field-of-week.csv keeps its rows and the Sunday run
// keeps adding them. FR_FOW_PREVIEW=1 shows it anyway, for previews. Lift the pause by setting "paused": false
// (or deleting the file); only an explicit false lifts it while the file is there.
export function fowPaused(root, env = process.env) {
  if (env.FR_FOW_PREVIEW === '1') return false;
  const f = path.join(root, 'site', 'field-of-week.json');
  if (!fs.existsSync(f)) return false;
  // A file that is present but unreadable fails closed (paused), so a bad edit never brings the call back by accident.
  try { return JSON.parse(fs.readFileSync(f, 'utf8')).paused !== false; } catch (e) { return true; }
}
export const FOW_DISMISS_KEY = 'fr-fow-dismissed';

// Every week that has started by `today`, newest first (the row's order).
export function fowWeeks(rows, today) {
  return rows.filter((r) => r.week_start <= today).sort((a, b) => b.week_start.localeCompare(a.week_start));
}

// "Week of December 6, 2026".
export const weekLabel = (d) => `Week of ${new Date(t(d)).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}`;

// The announcement line. found: the field has a named Ladder Maintainer.
export const bannerLine = (name, found) => `Field of the week: ${name}. ${found ? 'Maintainer found. Thank you!' : 'We’re looking for a maintainer.'}`;

// Runs in <head> before first paint, so a dismissed bar never shows and never shifts the page.
export const fowHeadJs = (week) => `(function(){try{if(localStorage.getItem('${FOW_DISMISS_KEY}')===${JSON.stringify(week)})document.documentElement.classList.add('fow-off')}catch(e){}})();`;

// The bar. Dismissal is remembered for this week only (the stored value is the week's start date).
export function fowBanner({ entry, ladder, found, esc, ui }) {
  return `<div class="fowbar" id="fowbar" role="region" aria-label="Field of the week announcement" data-fow-week="${esc(entry.week_start)}"><div class="wrap">
<p><span class="fowbar-line">${esc(bannerLine(ladder.name, found))}</span> <a href="${FOW_PATH}">See how to help<span aria-hidden="true"> →</span></a></p>
<button type="button" class="fowbar-x" data-fow-dismiss aria-label="Dismiss the Field of the week announcement">${ui('close', 16)}</button></div></div>`;
}

const CHECK_SVG = '<svg viewBox="0 0 48 48" fill="none" stroke="#14181F" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M13 25l7 7 15-15"/></svg>';
export const FOUND_TEXT = 'Maintainer found';
export const SEEKING_TEXT = 'Seeking a maintainer';

// One week in the row: an h3 with the week, then the field's own ladder card (the same card as /ladders/), with a
// large check badge over its top-right corner once a maintainer is lined up, or a "Seeking a maintainer" pill on the
// same corner. Both are absolutely placed, so the status never changes a card's height.
export function fowItem({ entry, ladder, found, card, esc, anchor = false, level = 'h3' }) {
  const status = found
    ? `<span class="fow-badge" role="img" aria-label="${FOUND_TEXT}" title="${FOUND_TEXT}">${CHECK_SVG.replace('<svg', '<svg aria-hidden="true" focusable="false" width="28" height="28"').replace('#14181F', 'currentColor')}</span>`
    : `<span class="fow-pill">${SEEKING_TEXT}</span>`;
  return `<li class="fow-item${found ? ' found' : ''}"${anchor ? ` id="${esc(entry.week_start)}"` : ''} data-week="${esc(entry.week_start)}" data-status="${found ? 'found' : 'seeking'}">
<${level} class="fow-week">${weekLabel(entry.week_start)}</${level}>
<div class="fow-cardwrap">${card(ladder)}${status}</div></li>`;
}

// The scrollable row: scroll-snap, a focusable region (arrow keys scroll it), and previous/next buttons on desktop.
export function fowRow({ weeks, card, esc, ui, anchor = false, id = 'fow-row', level = 'h3' }) {
  return `<div class="fow-rowwrap" data-fow-row>
<div class="fow-arrows"><button type="button" class="fow-arrow prev" data-dir="-1" aria-controls="${id}" aria-label="Newer weeks" disabled>${ui('chevron-right', 20)}</button><button type="button" class="fow-arrow next" data-dir="1" aria-controls="${id}" aria-label="Earlier weeks">${ui('chevron-right', 20)}</button></div>
<div class="fow-row" id="${id}" role="region" aria-label="Fields of the week, newest first" tabindex="0"><ul>${weeks.map((w) => fowItem({ ...w, card, esc, anchor, level })).join('')}</ul></div></div>`;
}

// The home-page section: a heading, the row, and a link to every week.
export function fowHomeSection({ weeks, card, esc, ui }) {
  return `<section class="hsec fow-home" id="field-of-the-week" aria-labelledby="fow-h"><h2 id="fow-h">Field of the week</h2>
<p class="sub">Each week First Rungs asks practitioners in one field to review its ladder and help look after it.</p>
${fowRow({ weeks, card, esc, ui })}
<p><a href="${FOW_PATH}">All fields of the week<span aria-hidden="true"> →</span></a></p></section>`;
}

// The bar's dismiss button and the rows' arrow buttons. localStorage is wrapped in try/catch (private modes throw).
export const FOW_JS = `
(function(){
  var bar=document.getElementById('fowbar');
  if(bar){var x=bar.querySelector('[data-fow-dismiss]');if(x)x.addEventListener('click',function(){try{localStorage.setItem('${FOW_DISMISS_KEY}',bar.getAttribute('data-fow-week'))}catch(e){}document.documentElement.classList.add('fow-off');bar.hidden=true;var m=document.getElementById('main');if(m&&m.focus){m.setAttribute('tabindex','-1');m.focus()}})}
  [].forEach.call(document.querySelectorAll('[data-fow-row]'),function(w){
    var row=w.querySelector('.fow-row'),btns=w.querySelectorAll('.fow-arrow');
    function step(){var li=row.querySelector('li');return li?li.getBoundingClientRect().width:row.clientWidth}
    function sync(){var max=row.scrollWidth-row.clientWidth-1;btns[0].disabled=row.scrollLeft<=0;btns[1].disabled=row.scrollLeft>=max;w.classList.toggle('fits',max<=0)}
    [].forEach.call(btns,function(b){b.addEventListener('click',function(){row.scrollBy({left:Number(b.getAttribute('data-dir'))*step(),behavior:'smooth'})})});
    row.addEventListener('scroll',sync,{passive:true});window.addEventListener('resize',sync);sync();
  });
})();`;
