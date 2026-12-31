// Builds firstrungs.org as static HTML from the ladder files in ../ladders.
// Usage: node site/build.mjs  → writes site/dist/
// Apache-2.0. No accounts, nothing that identifies a child. Cookieless Plausible analytics (site/analytics.json), never on /card/ or /design-system/.
import { words, RECEIPT } from './accounts.mjs';
import { ladderNeeds, needsTable, needsFilters, NEEDS_JS, NEEDS_PAGE_SIZE } from './needs-contributors.mjs';
import { readFow, fowSection, fowWeeks, fowBanner, fowHeadJs, fowHomeSection, fowRow, FOW_JS, FOW_PATH } from './field-of-week.mjs';
import { hasMaintainer } from './needs-contributors.mjs';
import { careerProfiles } from './careers.mjs';
import { creditSection, CREDIT_LINE, MAINTAIN_CREDIT } from './credit.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';
import matter from 'gray-matter';
import { FORMS, COMMON } from '../api/_forms.js';
import { tokensCss, applyPlaceholders, themeSvg, semantic } from '../tools/tokens.mjs';
import { buildQuestionnaire } from './questionnaire.mjs';
import crypto from 'node:crypto';
import { institutionTable } from '../tools/institutions.mjs';
import { writeLadderIds, writeCareerIds } from '../tools/ladder-ids.mjs';
import { siteSvg, ladderSvg, renderPng, OG_W, OG_H } from './og.mjs';
import { loadNews, newsDate, newsAtom } from './news.mjs';
import { lastmodFinder, sitemapXml } from './sitemap.mjs';
import { addCsp } from './csp.mjs';
import { ldScript, breadcrumbs, siteLd, ladderLd, rungLd } from './structured-data.mjs';
import { contributorNames, expertReviewerNames, maintainerNames, loadPeople, domainMaintainers, nameKey, reviewsFor, FOUNDERS, LEAD_MAINTAINER } from '../tools/contributors.mjs';
import { loadContributions, contributionsFor, topTenPercent } from '../tools/contributions.mjs';
import { rankConnectors, reviewerRecords } from '../tools/connectors.mjs';
import { refreshRequestCounts, loadRequestCounts, requestsFor, formatRequests, REQUEST_JS } from '../tools/request-counts.mjs';
import { buildRungIndex, RUNG_HITS_HTML, RUNG_INDEX_SRC, RUNG_SEARCH_JS } from './rung-search.mjs';
import { buildLadderIndex, fillResults, uniqueWords } from './ladder-search.mjs';
import { loadWays, waysByRung, waysFor, waysSection, waysReview } from './ways-to-climb.mjs';
import { refreshAdoptCounts, loadAdoptCounts, adoptTotal, adoptersLine } from '../tools/adopt-counts.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
// FR_SITE_OUT lets tests build into a temporary folder.
const out = process.env.FR_SITE_OUT ? path.resolve(process.env.FR_SITE_OUT) : path.join(here, 'dist');
const REPO = 'https://github.com/First-Rungs/ladders';
// The public First Rungs Facebook group, for experts and parents (created 7 Dec 2026). No LinkedIn page yet.
const FACEBOOK_GROUP = 'https://www.facebook.com/groups/1682104017051578';
const SITE_URL = 'https://firstrungs.org';
// The one-line description of First Rungs (also the GitHub repo description): the homepage and the site share image.
const SITE_LINE = 'Open capability ladders from 0 to 100, so young people start work already past the first rungs of the field they choose.';
// The purpose line (Jordan, 6 Dec 2026): used word for word wherever copy says why First Rungs exists.
const PURPOSE = 'AI and robotics are taking over the entry-level work that used to be the first rungs of a career. First Rungs helps young people climb past those rungs in the field they choose, so they start work already past entry level.';
// Keep the forms' ladder-ID allowlist (api/_ladders.js) in step with the catalog and ladders/.
writeLadderIds(root);
writeCareerIds(root);
const FEATURED = ['skiing', 'snowboarding'];
// The ruled lockup (brand/VOICE.md): tagline and descriptor travel together, word for word.
const TAGLINE = 'Automation is taking out the first career rungs.';
// One line for the lockup, footer and share images (ruled 6 Dec 2026, 10:45 AM; left the homepage hero 7 Dec 2026, 5:26 PM).
const DESCRIPTOR = 'Explore fields with your child and be their first career mentor before finding the right expert to assist them toward mastery.';
// The homepage hero (Jordan, 7 Dec 2026, 5:26 PM): the H1, then one lede sentence pair, the buttons and the note.
const HERO_H1 = 'Get past the first rungs before the first job';
const HERO_LEDE = 'Many entry-level jobs will be automated before your child grows up. Be their first career mentor: explore fields together, then find the expert who takes them to mastery.';
// The homepage and share-preview title, and the default share description (ruled 7 Dec 2026, 12:27 PM).
const HOME_TITLE = `First Rungs · ${HERO_H1}`;
// Whether the First Rungs web app is published (site/app.json); /how-it-works/ and /apps/ say "coming soon" until it is.
const APP_LIVE = JSON.parse(fs.readFileSync(path.join(here, 'app.json'), 'utf8')).publish === true;
const APP_SOON = APP_LIVE ? '' : ' (coming soon)';
const SHARE_DESC = 'Many of today\'s entry-level jobs are being automated. Open capability ladders from 0 to 100 help parents and expert mentors get young people past the first rungs of the field they choose.';
// Zones on every 0–100 field track (Jordan, 4 Dec 2026; Explore renamed Foundations, 6 Dec 2026): build the foundations of the chosen field,
// commit to it, climb to master level. The key 'explore' stays as the CSS and token name.
const ZONES = [['explore', 'Foundations', 0, 50], ['commit', 'Commit', 50, 80], ['master', 'Master', 90, 100]];
const zoneOf = (n) => (n >= 90 ? 'Master' : n >= 50 ? 'Commit' : 'Foundations');
const ZONE_TEXT = 'Zones: foundations from 0 to 50, commit from 50 to 80, master from 90 to 100.';

// ---------- helpers ----------
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const inline = (s) => esc(s)
  .replace(/\[([^\]]+)\]\(((?:https:\/\/|\/)[^)\s]*)\)/g, '<a href="$2">$1</a>')
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  .replace(/\*([^*]+)\*/g, '<em>$1</em>')
  .replace(/`([^`]+)`/g, '<code>$1</code>');
function md(text, shift = 1) {
  const blocks = []; let list = null; let para = [];
  const flush = () => { if (para.length) { blocks.push(`<p>${inline(para.join(' '))}</p>`); para = []; } if (list) { blocks.push(`<ul>${list.map((l) => `<li>${inline(l)}</li>`).join('')}</ul>`); list = null; } };
  for (const raw of String(text || '').split('\n')) {
    const line = raw.trimEnd();
    if (!line.trim()) { flush(); continue; }
    const h = line.match(/^(#{2,4})\s+(.*)$/);
    if (h) { flush(); const lv = Math.min(h[1].length + shift, 4); blocks.push(`<h${lv}>${inline(h[2])}</h${lv}>`); continue; }
    if (/^\|.*\|$/.test(line.trim())) { flush(); (md._t ||= []).push(line.trim()); continue; }
    if (md._t) { blocks.push(table(md._t)); md._t = null; }
    const li = line.match(/^\s*[-*]\s+(.*)$/);
    if (li) { if (para.length) { blocks.push(`<p>${inline(para.join(' '))}</p>`); para = []; } (list ||= []).push(li[1]); continue; }
    if (list) flush();
    para.push(line.trim());
  }
  flush();
  if (md._t) { blocks.push(table(md._t)); md._t = null; }
  return blocks.join('\n');
}
function table(rows) {
  const cells = (r) => r.replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
  const body = rows.filter((r) => !/^\|[\s:|-]+\|$/.test(r));
  const [head, ...rest] = body;
  return tableWrap(`<table><tr>${cells(head).map((c) => `<th scope="col">${inline(c)}</th>`).join('')}</tr>${rest.map((r) => `<tr>${cells(r).map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</table>`, `Table: ${cells(head).map((c) => c.replace(/[*_`\[\]]|\([^)]*\)/g, '')).filter(Boolean).join(', ')}`);
}
// Wide tables (/design-system/#c-table, brand/DESIGN-RULES.md "Tables"): every table sits in one .tablewrap, a labelled,
// focusable region that scrolls sideways on its own, so the page is never wider than the screen. The first column stays
// put while the rest scrolls; SITE_UI_JS fades the right edge while there is more to see. `stack` marks the tables whose
// rows become cards on phones (ladders needing contributors, the design system's token tables): no scrolling there.
function tableWrap(html, label, cls = '') {
  return `<div class="tablewrap${cls ? ` ${cls}` : ''}" role="region" tabindex="0" aria-label="${String(label).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')}">${html}</div>`;
}
// ---------- analytics: Plausible (cookieless, no personal data), off when no script ID ----------
// site/analytics.json {"plausibleScriptId": "<id>" | null}; the PLAUSIBLE_SCRIPT_ID env var overrides it.
// The snippet is Plausible's site-specific script plus its init stub, exactly as Plausible documents it:
// https://plausible.io/docs/plausible-script and https://plausible.io/docs/proxy/guides/nextjs (snippet shape).
// Climb Card pages (/card/ and below) never load it, nor any other third-party script.
const ANALYTICS = (() => {
  let id = null;
  try { id = JSON.parse(fs.readFileSync(path.join(here, 'analytics.json'), 'utf8')).plausibleScriptId || null; } catch { id = null; }
  if (process.env.PLAUSIBLE_SCRIPT_ID !== undefined) id = process.env.PLAUSIBLE_SCRIPT_ID.trim() || null;
  if (id && !/^[A-Za-z0-9_-]+$/.test(id)) throw new Error(`analytics: bad Plausible script ID "${id}"`);
  return id;
})();
const PLAUSIBLE_SNIPPET = ANALYTICS ? `
<!-- Privacy-friendly analytics by Plausible -->
<script async src="https://plausible.io/js/pa-${ANALYTICS}.js"></script>
<script>
  window.plausible=window.plausible||function(){(plausible.q=plausible.q||[]).push(arguments)},plausible.init=plausible.init||function(i){plausible.o=i||{}};
  plausible.init()
</script>` : '';
const ANALYTICS_MARK = '<!--@ANALYTICS-->';
// ---------- request buttons: "I want this" on field ladder pages, career pages and careers with no ladder yet ----------
// A press posts {kind, id} to /api/request, which keeps only each page's daily total in the private intake repo,
// and also sends the Plausible custom event "Request" with props {kind, id} when the snippet is present.
// Nothing ties a request to a person. One request per page per device per day (localStorage, in try/catch).
// The button script is REQUEST_JS in tools/request-counts.mjs; on a 429 it lets the visitor try again later.
// Totals come from tools/request-counts.mjs (catalog/request-counts.json) and show as approximate counts.
await refreshRequestCounts({ root });
const REQUESTS = loadRequestCounts(root);
// "Count me in" (Jordan, 9 Dec 2026): opt-in, anonymous totals from api/adopt.js, summed by tools/adopt-counts.mjs.
// One line on /developers/ and in the homepage adopters band; empty, so hidden, until the total is at least 1.
await refreshAdoptCounts({ root });
const ADOPTERS_LINE = adoptersLine(adoptTotal(loadAdoptCounts(root)));
const requestButton = (kind, id, { label, name, small = false }) => {
  const count = formatRequests(requestsFor(REQUESTS, kind, id));
  return `<span class="req${small ? ' sm' : ''}"><button type="button" class="reqbtn" data-req-kind="${kind}" data-req-id="${esc(id)}" aria-pressed="false">${ui('contribute', small ? 16 : 20)}<span data-req-label>${esc(label)}</span>${name ? vh(` for ${esc(name)}`) : ''}</button>${count ? `<span class="reqn">${count}</span>` : ''}</span>`;
};
// Social sharing (Open Graph, Twitter cards): page() leaves this mark; write() fills in the page's own URL and share image.
const SOCIAL_MARK = '<!--@SOCIAL-->';
const ogImages = new Map(); // ladder id or 'default' → { alt, v }, filled when the images are drawn (v: content hash, so platforms refetch changed images)
function socialTags(rel) {
  const url = `${SITE_URL}/${rel ? `${rel}/` : ''}`;
  const m = rel.match(/^ladders\/([^/]+)/);
  const id = m && ogImages.has(m[1]) ? m[1] : null;
  const o = ogImages.get(id || 'default');
  const img = `${SITE_URL}/og/${id ? `ladders/${id}` : 'default'}.png?v=${o.v}`;
  const alt = esc(o.alt);
  return `\n<link rel="canonical" href="${url}"><meta property="og:url" content="${url}">
<meta property="og:image" content="${img}"><meta property="og:image:type" content="image/png"><meta property="og:image:width" content="${OG_W}"><meta property="og:image:height" content="${OG_H}"><meta property="og:image:alt" content="${alt}">
<meta name="twitter:image" content="${img}"><meta name="twitter:image:alt" content="${alt}">`;
}
const isCardPath = (rel) => rel === 'card' || rel.startsWith('card/');
// /design-system/ is Jordan's own unlisted reference page: no analytics there either.
const isDesignSystemPath = (rel) => rel === 'design-system' || rel.startsWith('design-system/');
// /videos/join/ is the Draft interview video sign-up for parents: unlisted, noindex, no analytics.
const isVideoJoinPath = (rel) => rel === FORMS['video-join'].page;
// The header menu marks where the reader is: aria-current="page" on the section's own page, "true" on its sub-pages.
const NAV_SECTIONS = ['ladders', 'careers', 'how-it-works', 'contribute', 'about'];
const markNav = (rel, html) => {
  const sec = NAV_SECTIONS.find((x) => rel === x || rel.startsWith(`${x}/`));
  const end = html.indexOf('</header>');
  if (!sec || end < 0) return html;
  const cur = rel === sec ? 'page' : 'true';
  return html.slice(0, end).split(`<a href="/${sec}/">`).join(`<a href="/${sec}/" aria-current="${cur}">`) + html.slice(end);
};
function write(rel, html) {
  html = markNav(rel, html);
  const file = path.join(out, rel, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, shareIcons(rel, html).replace(SOCIAL_MARK, () => socialTags(rel)).replace(FOW_BAR_MARK, () => (isCardPath(rel) ? '' : FOW.bar)).replace(SITE_UI_MARK, () => (isCardPath(rel) || isPrintViewPath(rel) ? '' : SITE_UI)).replace(ANALYTICS_MARK, () => (isCardPath(rel) || isDesignSystemPath(rel) || isVideoJoinPath(rel) ? '' : PLAUSIBLE_SNIPPET)));
}
const FACET = { head: 'Head', hands: 'Hands', heart: 'Heart' };
const FACET_LONG = { head: 'what they know', hands: 'what they can do', heart: 'how they carry it' };
const KIND_LABEL = { book: 'Book', video: 'Video', course: 'Course', program: 'Program', tool: 'Tool', website: 'Website', article: 'Article', audio: 'Audio' };

// ---------- load ladders ----------
const ladders = [];
const ldir = path.join(root, 'ladders');
for (const id of fs.readdirSync(ldir)) {
  const hfile = path.join(ldir, id, 'ladder.yaml');
  if (!fs.existsSync(hfile)) continue;
  const h = YAML.parse(fs.readFileSync(hfile, 'utf8'));
  const rdir = path.join(ldir, id, 'rungs');
  const rungs = fs.existsSync(rdir) ? fs.readdirSync(rdir).filter((f) => f.endsWith('.md')).map((f) => {
    const g = matter(fs.readFileSync(path.join(rdir, f), 'utf8'));
    return { ...g.data, body: g.content, file: f };
  }) : [];
  if (h.size === 'skill') rungs.sort((a, b) => a.order - b.order);
  else rungs.sort((a, b) => a.rung - b.rung);
  for (const r of rungs) r.key = h.size === 'skill' ? r.slug : String(r.rung);
  const cl = path.join(ldir, id, 'CHANGELOG.md');
  const af = path.join(root, 'articles', `${id}.md`);
  const article = fs.existsSync(af) ? matter(fs.readFileSync(af, 'utf8')) : null;
  ladders.push({ ...h, article, rungsData: rungs, changelog: fs.existsSync(cl) ? fs.readFileSync(cl, 'utf8').replace(/^# .*\n/, '') : '' });
}
// Icons: icons/<name>.svg, shared by a skill ladder and its field ladder (ladder.yaml `icon`), else the ladder id.
const iconDir = path.join(root, 'icons');
const iconFor = (l) => { const n = l.icon || l.id; return fs.existsSync(path.join(iconDir, `${n}.svg`)) ? n : 'ladder'; };
// Inlined so they follow the theme: ink → currentColor, Rung Green → var(--accent-icon) (tools/tokens.mjs themeSvg).
const svgCache = new Map();
const svgIcon = (rel, size, cls = 'ico') => {
  if (!svgCache.has(rel)) svgCache.set(rel, themeSvg(fs.readFileSync(path.join(iconDir, rel), 'utf8')).replace(/<title>[\s\S]*?<\/title>/, '').trim());
  return svgCache.get(rel).replace('<svg', `<svg class="${cls}" width="${size}" height="${size}" aria-hidden="true" focusable="false"`);
};
// One shared file of icons, /icons/sprite.svg, for the two longest index pages. They draw most icons more than once and
// share nearly all of them, so there each icon after the first SPRITE_KEEP points into this file instead of repeating its
// drawing. The file is downloaded once and kept by the browser. Same-origin <use> inherits color and --accent-icon, so the
// icons follow the theme as the inline ones do. As Vercel sends it (brotli, measured 20 Dec 2026), a first visit to the home
// page alone weighs about the same as before; /ladders/ and every later view are lighter. Every other page keeps its icons
// inline: the file (about 43 KB compressed) is bigger than what it would save there.
// The home page's search rows (/search/ladders.json, site/ladder-search.mjs) point into the same file.
const SPRITE_PAGES = new Set(['', 'ladders']); // the home page and /ladders/
const SPRITE_KEEP = 40; // the first icons on those pages (menu, first screen) stay inline, so they draw at once
const SPRITE_MARK = '/icons/sprite.svg?v=@SPRITE@'; // the hash is filled in by writeSprite, once both pages are written
// The two search indexes (/search/ladders.json for the home page and /ladders/, /search/rungs.json for /ladders/) are
// linked with ?v=<content hash>, as /css/site.css is, so vercel.json can let browsers keep them for a day: the home page
// and /ladders/ share one download of the ladder index, a repeat search costs nothing, and a changed index has a new
// address that is fetched at once. The pages are written with a mark; writeSearchIndex fills in the hash.
const LADDER_INDEX_MARK = '/search/ladders.json?v=@LINDEX@';
const RUNG_INDEX_MARK = '/search/rungs.json?v=@RINDEX@';
function writeSearchIndex(name, json, mark, pages) {
  fs.writeFileSync(path.join(out, 'search', name), json);
  const url = mark.replace(/@[A-Z]+@/, crypto.createHash('sha256').update(json).digest('hex').slice(0, 10));
  for (const rel of pages) {
    const file = path.join(out, rel, 'index.html');
    const html = fs.readFileSync(file, 'utf8');
    if (!html.includes(mark)) throw new Error(`${rel || 'home'}/index.html no longer links ${mark}`);
    fs.writeFileSync(file, html.replaceAll(mark, url));
  }
}
const spriteIds = new Map(); // an icon's themed drawing, from its viewBox on -> its id in the file
{
  const files = [['', iconDir], ['ui/', path.join(iconDir, 'ui')]].flatMap(([dir, d]) => fs.readdirSync(d).filter((f) => f.endsWith('.svg')).sort().map((f) => dir + f));
  const seen = new Set();
  for (const rel of files) {
    const id = rel.replace(/\.svg$/, '').replace('/', '-');
    if (seen.has(id)) throw new Error(`icons/: two icons would share the id "${id}" in /icons/sprite.svg`);
    seen.add(id);
    const drawing = svgIcon(rel, 0).match(/^<svg class="ico" width="0" height="0" aria-hidden="true" focusable="false"([\s\S]*)<\/svg>$/)[1];
    if (!spriteIds.has(drawing)) spriteIds.set(drawing, id);
  }
}
const spriteUsed = new Set(); // the drawings those pages point at: only these go in the file
const ICON_RE = /(<svg class="[^"]*" width="\d+" height="\d+" aria-hidden="true" focusable="false")((?:(?!<\/svg>)[\s\S])*)<\/svg>/g;
function shareIcons(rel, html) {
  if (!SPRITE_PAGES.has(rel)) return html;
  let n = 0;
  return html.replace(ICON_RE, (all, open, drawing) => {
    const id = spriteIds.get(drawing);
    if (++n <= SPRITE_KEEP || !id) return all;
    spriteUsed.add(drawing);
    return `${open}><use href="${SPRITE_MARK}#${id}"/></svg>`;
  });
}
function writeSprite() {
  const symbols = [...spriteIds].filter(([drawing]) => spriteUsed.has(drawing)).map(([drawing, id]) => `<symbol id="${id}"${drawing.replace(' xmlns="http://www.w3.org/2000/svg"', '')}</symbol>`);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg">${symbols.join('\n')}</svg>\n`;
  fs.writeFileSync(path.join(out, 'icons', 'sprite.svg'), svg);
  const url = SPRITE_MARK.replace('@SPRITE@', crypto.createHash('sha256').update(svg).digest('hex').slice(0, 10));
  for (const rel of SPRITE_PAGES) {
    const file = path.join(out, rel, 'index.html');
    fs.writeFileSync(file, fs.readFileSync(file, 'utf8').replaceAll(SPRITE_MARK, url));
  }
}
// UI icons (icons/ui/<name>.svg, drawn to brand/ICONS.md), with a built-in fallback until the set lands.
const uiIcon = (name, fallback, size = 20) => fs.existsSync(path.join(iconDir, 'ui', `${name}.svg`)) ? svgIcon(`ui/${name}.svg`, size, name) : themeSvg(fallback).replace('<svg', `<svg class="${name}" width="${size}" height="${size}" aria-hidden="true" focusable="false"`);
const iconImg = (l, size = 48) => svgIcon(`${iconFor(l)}.svg`, size);
// One UI icon from icons/ui/ (theme-aware), always beside its words.
const ui = (name, size = 20) => svgIcon(`ui/${name}.svg`, size, `ui ${name}`);
const vh = (s) => `<span class="vh">${s}</span>`;
// Definition tooltip: a term people may want defined, with its definition on hover, keyboard focus or tap.
// CSS-only (.term in styles.css); the definition stays in the page for screen readers via aria-describedby.
let termN = 0;
const term = (label, def) => { const id = `term-${++termN}`; return `<span class="term"><button type="button" class="term-btn" aria-describedby="${id}">${esc(label)}${ui('summary', 14)}</button><span class="term-tip" role="tooltip" id="${id}">${esc(def)}</span></span>`; };
// Field / skill / reference chips: icon + word, linked to where the words are explained.
const kindChip = (l, { link = true, short = false } = {}) => {
  const skill = l.size === 'skill';
  const inner = `${ui(skill ? 'ladder-skill' : 'ladder-field', 16)}${skill ? (short ? 'Skill' : 'Skill ladder') : (short ? 'Field' : 'Field ladder')}`;
  return link ? `<a class="kchip ${skill ? 'skill' : 'field'}" href="/how-it-works/#sizes">${inner}</a>` : `<span class="kchip ${skill ? 'skill' : 'field'}">${inner}</span>`;
};
const refChip = (l) => l.kind === 'reference' ? `<a class="kchip" href="/how-it-works/#kinds">${ui('ladder-reference', 16)}Reference</a>` : '';
const draftChip = (l, title) => l.status === 'draft' ? `<a class="kchip draft" href="/how-it-works/#status" title="${esc(title || `Not yet reviewed by named experts in ${l.name.toLowerCase()}`)}">${ui('status-draft', 16)}Draft</a>` : (l.status === 'under-review' ? `<span class="kchip review">${ui('status-under-review', 16)}Under review</span>` : `<span class="kchip expert">${ui('status-expert-reviewed', 16)}Expert reviewed</span>`);
// Body sections of a rung file, in order: [{ title, text }].
const bodySections = (body) => {
  const list = []; let cur = null;
  for (const line of String(body).split('\n')) {
    const h = line.match(/^##\s+(.+?)\s*$/);
    if (h) { cur = { title: h[1], text: '' }; list.push(cur); continue; }
    if (cur) cur.text += `${line}\n`;
  }
  return list.map((s) => ({ ...s, text: s.text.trim() }));
};
const wordCount = (s) => String(s || '').split(/\s+/).filter(Boolean).length;
const splitSentences = (s) => String(s || '').trim().split(/(?<=[.!?])\s+(?=[A-Z"'(])/);
const byId = Object.fromEntries(ladders.map((l) => [l.id, l]));
// Field of the week (site/field-of-week.mjs, catalog/field-of-week.csv): which weeks have started is decided by the
// build date (UTC; FR_TODAY=YYYY-MM-DD pins it, for tests and previews), so a build is deterministic for its day.
// Each week's status (maintainer found or not) comes from its ladder's `maintainers`.
const FOW = (() => {
  const f = path.join(root, 'catalog', 'field-of-week.csv');
  const today = process.env.FR_TODAY || new Date().toISOString().slice(0, 10);
  const rows = fs.existsSync(f) ? readFow(fs.readFileSync(f, 'utf8')) : [];
  const weeks = fowWeeks(rows, today).filter((r) => byId[r.ladder_id]).map((entry) => ({ entry, ladder: byId[entry.ladder_id], found: hasMaintainer(byId[entry.ladder_id]) }));
  const cur = weeks[0] || null;
  return { today, weeks, cur, bar: cur ? fowBanner({ ...cur, esc, ui }) : '', head: cur ? `<script>${fowHeadJs(cur.entry.week_start)}</script>` : '' };
})();
const FOW_BAR_MARK = '<!--@FOWBAR-->';
// Site UI script, one small script on every page (site/styles.css "Wide tables" and "Back to top"; /design-system/):
// 1. Each .tablewrap and the compare table's .cmpwrap gets .tw-more while more of it lies to the right (the edge fades)
//    and .tw-moved once scrolled (a rule beside the sticky first column); on phones a "Scroll →" pill shows until then.
// 2. The back-to-top button shows after about one and a half screens, steps aside (.is-dodge) when a form button or the
//    Field of the week close button is under it, scrolls smoothly to the top (instantly with reduced motion) and moves
//    focus to the logo link. The Climb Card and the mentor guide (a print view) leave it out.
const SITE_UI_MARK = '<!--@SITEUI-->';
const SITE_UI_JS = `(function(){var d=document,w=window;
function tw(el){var x=el.scrollWidth-el.clientWidth,l=el.scrollLeft;el.classList.toggle('tw-more',x>1&&l<x-1);el.classList.toggle('tw-moved',l>1)}
function hook(el){if(el._tw)return;el._tw=1;if(el.classList.contains('tablewrap')&&!el.classList.contains('stack')){var s=d.createElement('span');s.className='tw-hint';s.setAttribute('aria-hidden','true');s.textContent='Scroll \\u2192';el.appendChild(s)}tw(el);el.addEventListener('scroll',function(){tw(el)},{passive:true});if(w.MutationObserver&&el.classList.contains('cmpwrap'))new MutationObserver(function(){tw(el)}).observe(el,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']})}
function all(){[].forEach.call(d.querySelectorAll('.tablewrap,.cmpwrap'),function(el){el._tw?tw(el):hook(el)})}
all();w.addEventListener('resize',all);w.addEventListener('load',all);
var b=d.querySelector('body>.totop');if(!b)return;
var rm=w.matchMedia?w.matchMedia('(prefers-reduced-motion: reduce)'):{matches:false},q=0;
function hit(r){var g=8,o=d.querySelectorAll('form button,form input[type=submit],form .btn,.actions .btn,.fowbar-x,.sharerow .btn,button.send');for(var i=0;i<o.length;i++){var e=o[i].getBoundingClientRect();if(e.width&&e.right>r.left-g&&e.left<r.right+g&&e.bottom>r.top-g&&e.top<r.bottom+g)return true}return false}
function upd(){q=0;var on=w.pageYOffset>w.innerHeight*1.5;b.classList.toggle('is-on',on);b.classList.toggle('is-dodge',on&&hit(b.getBoundingClientRect()))}
function ask(){if(!q)q=(w.requestAnimationFrame||setTimeout)(upd)}
w.addEventListener('scroll',ask,{passive:true});w.addEventListener('resize',ask);upd();
b.addEventListener('click',function(){w.scrollTo({top:0,left:0,behavior:rm.matches?'auto':'smooth'});var h=d.querySelector('header.site .brand');if(h)try{h.focus({preventScroll:true})}catch(e){h.focus()}});
})();`;
const SITE_UI = `<button class="totop" type="button" aria-label="Back to top">${svgIcon('ui/arrow-up.svg', 20, 'ui arrow-up')}</button><script>${SITE_UI_JS}</script>`;
const isPrintViewPath = (rel) => /^ladders\/[^/]+\/mentor-guide$/.test(rel);
// Preload the two body weights so the text is set in Atkinson at first paint: without it the font swap re-wraps the
// Field of the week bar on narrow screens (3 lines to 2 at 375 px) and shifts the page under it.
const FONT_PRELOAD = [400, 700].map((w) => `<link rel="preload" href="/fonts/atkinson-hyperlegible-next-latin-${w}-normal.woff2" as="font" type="font/woff2" crossorigin>`).join('');
ladders.sort((a, b) => (FEATURED.indexOf(a.id) + 1 || 99) - (FEATURED.indexOf(b.id) + 1 || 99) || a.name.localeCompare(b.name));

// ---------- families (catalog/catalog.csv `family` column) ----------
const splitCsvRow = (r) => [...r.matchAll(/(?:^|,)(?:"((?:[^"]|"")*)"|([^,]*))/g)].map((m) => (m[1] !== undefined ? m[1].replace(/""/g, '"') : m[2]).trim());
const catalogFamily = (() => {
  const f = path.join(root, 'catalog', 'catalog.csv');
  if (!fs.existsSync(f)) return {};
  const [head, ...rows] = fs.readFileSync(f, 'utf8').trim().split(/\r?\n/);
  const cols = splitCsvRow(head); const iId = cols.indexOf('id'); const iFam = cols.indexOf('family');
  return Object.fromEntries(rows.filter(Boolean).map((r) => { const v = splitCsvRow(r); return [v[iId], v[iFam]]; }));
})();
// Breadth (catalog/breadth.csv, method in catalog/BREADTH.md): how broadly a field applies to people's lives (life, 0-50)
// and work (work, 0-50). Published in the feed as data; the site lists ladders alphabetically.
const breadthOf = (() => {
  const f = path.join(root, 'catalog', 'breadth.csv');
  if (!fs.existsSync(f)) return {};
  const [head, ...rows] = fs.readFileSync(f, 'utf8').trim().split(/\r?\n/);
  const cols = splitCsvRow(head); const iId = cols.indexOf('id'); const iLife = cols.indexOf('life'); const iWork = cols.indexOf('work');
  return Object.fromEntries(rows.filter(Boolean).map((r) => { const v = splitCsvRow(r); const life = Number(v[iLife]); const work = Number(v[iWork]); return [v[iId], { life, work, breadth: life + work }]; }));
})();
const familySlug = (name) => name.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
for (const l of ladders) l.family = l.family || catalogFamily[l.id] || 'More ladders';
// Field ladders lead; each skill ladder sits under the first live field ladder it counts toward
// (counts_toward), in that field's family. Skill ladders without a live parent stay in their own family.
const byName = (a, b) => a.name.localeCompare(b.name);
const liveField = (id) => (byId[id] && byId[id].size === 'field' ? byId[id] : null);
const homeParent = (s) => { const c = (s.counts_toward || []).find((x) => liveField(x.ladder)); return c ? byId[c.ladder] : null; };
const feedersOf = (f) => ladders.filter((s) => s.size === 'skill' && (s.counts_toward || []).some((c) => c.ladder === f.id)).sort(byName);
const groupedUnder = (f) => ladders.filter((s) => s.size === 'skill' && homeParent(s) === f).sort(byName);
// Categories are listed alphabetically everywhere (homepage tiles, /ladders and its jump nav);
// inside each, field ladders run alphabetically (ruled by the maintainer, 6 Dec 2026), then skill ladders.
const families = [...new Set(ladders.map((l) => l.family))].sort((a, b) => a.localeCompare(b))
  .map((name) => {
    const fields = ladders.filter((l) => l.family === name && l.size === 'field').sort(byName);
    const loose = ladders.filter((l) => l.family === name && l.size === 'skill' && !homeParent(l)).sort(byName);
    const grouped = fields.flatMap(groupedUnder);
    return { name, slug: familySlug(name), fields, loose, skillCount: grouped.length + loose.length, ladders: [...fields, ...grouped, ...loose] };
  })
  .filter((f) => f.ladders.length);
// Coming (SITE-PLAN /ladders): catalog rows with no ladder in ladders/ yet. Listed in their category on /ladders,
// not linked (there is no page yet), each with a "Request" button (kind "ladder"; catalog IDs are in api/_ladders.js).
const comingLadders = (() => {
  const f = path.join(root, 'catalog', 'catalog.csv');
  if (!fs.existsSync(f)) return [];
  const [head, ...rows] = fs.readFileSync(f, 'utf8').trim().split(/\r?\n/);
  const cols = splitCsvRow(head);
  const seen = new Set();
  return rows.filter(Boolean).map((r) => Object.fromEntries(splitCsvRow(r).map((v, i) => [cols[i], v])))
    .filter((r) => /^[a-z0-9-]+$/.test(r.id || '') && r.name && !byId[r.id] && !seen.has(r.id) && seen.add(r.id))
    .map((r) => ({ id: r.id, name: r.name, size: r.size === 'skill' ? 'skill' : 'field', family: r.family || 'More ladders' }))
    .sort(byName);
})();
for (const f of families) f.coming = comingLadders.filter((c) => c.family === f.name);
// Foundations (Jordan, 6 Dec 2026): the field ladders every career page draws on, shown as a category first on the homepage
// and on /ladders. Each also stays in its own category, so it appears twice; the copy carries data-dup and is not counted twice.
// Foundations & life skills (Jordan, 6 Dec 2026): catalog/foundations.csv (id, group foundation|life-skill, reason) is the one list;
// career pages read it too. Shown first on the homepage and /ladders; each ladder also stays in its own category.
const foundationRows = (() => {
  const f = path.join(root, 'catalog', 'foundations.csv');
  if (!fs.existsSync(f)) return [];
  const [head, ...rows] = fs.readFileSync(f, 'utf8').trim().split(/\r?\n/);
  const cols = splitCsvRow(head);
  return rows.filter(Boolean).map((r) => Object.fromEntries(splitCsvRow(r).map((v, i) => [cols[i], v]))).filter((r) => byId[r.id]);
})();
const foundations = (() => {
  const pick = (g) => foundationRows.filter((r) => r.group === g).map((r) => byId[r.id]);
  const found = pick('foundation'); const life = pick('life-skill');
  const all = [...found, ...life];
  return { name: 'Foundations & life skills', slug: 'foundations', found, life, fields: all.filter((l) => l.size === 'field'), loose: all.filter((l) => l.size === 'skill'), skillCount: all.filter((l) => l.size === 'skill').length, ladders: all, foundation: true };
})();
const shownFamilies = foundations.fields.length ? [foundations, ...families] : families;
const familyIcon = (f) => fs.existsSync(path.join(iconDir, `family-${f.slug}.svg`)) ? `family-${f.slug}` : 'ladder';
const familyImg = (f, size) => svgIcon(`${familyIcon(f)}.svg`, size);
// Mentor programs (catalog/mentor-programs.csv; Draft, held for the maintainer, 6 Dec 2026): established programs that
// screen their own adults, by category. First Rungs links to programs; it never matches, vets or endorses anyone.
const mentorPrograms = (() => {
  const f = path.join(root, 'catalog', 'mentor-programs.csv');
  if (!fs.existsSync(f)) return [];
  const [head, ...rows] = fs.readFileSync(f, 'utf8').trim().split(/\r?\n/);
  const cols = splitCsvRow(head);
  const known = new Set(families.map((x) => x.slug));
  return rows.filter(Boolean).map((r) => {
    const o = Object.fromEntries(splitCsvRow(r).map((v, i) => [cols[i], v]));
    o.cats = o.categories.split(';').map((c) => c.trim()).filter(Boolean);
    for (const c of o.cats) if (c !== 'all' && !known.has(c)) throw new Error(`catalog/mentor-programs.csv: ${o.id}: unknown category ${c}`);
    if (!/^https:\/\//.test(o.url)) throw new Error(`catalog/mentor-programs.csv: ${o.id}: url must be https`);
    return o;
  }).sort((a, b) => a.name.localeCompare(b.name));
})();
const programsFor = (slug) => ({ own: mentorPrograms.filter((m) => m.cats.includes(slug)), every: mentorPrograms.filter((m) => m.cats.includes('all')) });
const programsHref = (slug) => `/mentor-programs/${slug}/`;
// One plain line from a ladder's summary: the part before ", from …" or ": …".
const plainLine = (l) => {
  const s = String(l.summary || '').trim().replace(/\s+/g, ' ');
  const cut = s.split(/(?:,|:)\s+from\s|:\s|\.\s/)[0].replace(/[,.;:]+$/, '');
  if (cut.length > 12 && cut.length < 120) return `${cut}.`;
  const first = s.split(/(?<=\.)\s/)[0];
  return first.length < 140 ? first : `${first.split(/,\s/)[0].replace(/[,.;:]+$/, '')}.`;
};

// ---------- institutions the ladders point to: every credential issuer, ranked (tools/institutions.mjs, catalog/institutions.csv) ----------
const INST = institutionTable(root);
const institutions = INST.rows;
// Maintainers and expert reviewers, shown apart (tools/contributors.mjs).
// community/contributors.yaml: people who agreed to be shown, with their own summary and link.
const people = loadPeople(root);
// Hand-written lines per person from git history (tools/contributions.mjs).
const contributions = loadContributions(root);
// Reviewers are the people who submit the forms, credited on each ladder. Rank by
// can-dos reviewed (can_dos_reviewed on a ladder credit), then by lines changed by hand.
// AI-drafted commits count for nobody (tools/contributions.mjs).
const ranked = people.map((p) => ({ ...p, ...contributionsFor(p, contributions.people), ...reviewsFor(p, ladders) }))
  .sort((a, b) => b.reviewed - a.reviewed || b.lines - a.lines || a.name.localeCompare(b.name));
const topSet = topTenPercent(ranked);
// The homepage counts expert reviewers only; maintainers have their own row.
const reviewerCount = expertReviewerNames(ladders).length;
const maintKeys = new Set(maintainerNames(ladders).map(nameKey));
const isMaint = (p) => maintKeys.has(nameKey(p.name));
const rankedMaint = ranked.filter(isMaint);
const revKeys = new Set(expertReviewerNames(ladders).map(nameKey));
const rankedRev = ranked.filter((p) => !isMaint(p) && revKeys.has(nameKey(p.name)));
const maintainers = domainMaintainers(ladders);
// Connectors (ruled 6 Dec 2026): ranked by experts referred whose reviews were accepted; consented names only.
const connectors = rankConnectors(reviewerRecords(people, ladders), { consented: people.map((p) => p.name) });
// community/adopters.yaml: organizations that use or back First Rungs and agreed to be listed (consent: true).
const ADOPTER_ROLES = ['adopter', 'backer', 'adopter and backer'];
const adopters = (YAML.parse(fs.readFileSync(path.join(root, 'community', 'adopters.yaml'), 'utf8'))?.adopters || [])
  .filter((a) => a && a.consent === true && a.name && a.url && ADOPTER_ROLES.includes(a.role))
  .sort((a, b) => String(a.name).localeCompare(String(b.name)));
const personOf = (name) => people.find((p) => nameKey(p.name) === nameKey(name));
const canDoCount = ladders.reduce((n, l) => n + l.rungsData.reduce((m, r) => m + (r.can_dos || []).length, 0), 0);

// ---------- layout ----------
const MARK_SVG = `<svg class="mark" viewBox="0 0 32 40" aria-hidden="true"><path d="M8 2v36M24 2v36" stroke="#14181F" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M8 33h16M8 25h16" stroke="#0B7A53" stroke-width="4" stroke-linecap="round"/><path d="M8 17h16M8 9h16" stroke="#14181F" stroke-width="2" stroke-linecap="round" opacity=".3"/></svg>`;
const MARK = themeSvg(MARK_SVG);
const FAVICON = `data:image/svg+xml,${encodeURIComponent(MARK_SVG.replace('class="mark"', 'xmlns="http://www.w3.org/2000/svg"'))}`;
// Site CSS: custom properties generated from brand/tokens.json, then site/styles.css (tokens only; tools/check-tokens.mjs).
const CSS = `${tokensCss()}\n${applyPlaceholders(fs.readFileSync(path.join(here, 'styles.css'), 'utf8'))}`.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*/g, '\n');
// Every page links this one stylesheet (about 110 KB, 18 KB gzipped), so a phone downloads it once, not with
// every page. ?v= is its content hash: a changed stylesheet is fetched at once, an unchanged one comes from the
// browser's cache (Cache-Control in vercel.json). Only /app/ keeps its CSS inline, so it works offline.
// tools/page-weight.mjs (CI) keeps it this way.
const CSS_V = crypto.createHash('sha256').update(CSS).digest('hex').slice(0, 10);
const CSS_LINK = `<link rel="stylesheet" href="/css/site.css?v=${CSS_V}">`;
// Theme: set before first paint from the saved choice, else the system setting.
const THEME_HEAD_JS = `(function(){var t;try{t=localStorage.getItem('fr-theme')}catch(e){}if(t!=='light'&&t!=='dark'){try{t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}catch(e){t='light'}}document.documentElement.setAttribute('data-theme',t)})();`;
const THEME_JS = `
(function(){var T=document.querySelectorAll('.term');if(!T.length)return;[].forEach.call(T,function(t){var b=t.querySelector('.term-btn');b.addEventListener('click',function(){t.classList.remove('shut');t.classList.toggle('open')});t.addEventListener('mouseleave',function(){t.classList.remove('shut')})});document.addEventListener('keydown',function(e){if(e.key==='Escape')[].forEach.call(T,function(t){t.classList.remove('open');t.classList.add('shut')})});document.addEventListener('click',function(e){[].forEach.call(T,function(t){if(!t.contains(e.target))t.classList.remove('open')})});[].forEach.call(T,function(t){t.addEventListener('focusin',function(){t.classList.remove('shut')})})})();
(function(){
  var d=document.documentElement, btns=document.querySelectorAll('[data-theme-toggle]');
  function saved(){try{return localStorage.getItem('fr-theme')}catch(e){return null}}
  function sync(){var dark=d.getAttribute('data-theme')==='dark';[].forEach.call(btns,function(b){b.setAttribute('aria-pressed',dark?'true':'false')})}
  [].forEach.call(btns,function(b){b.addEventListener('click',function(){var t=d.getAttribute('data-theme')==='dark'?'light':'dark';d.setAttribute('data-theme',t);try{localStorage.setItem('fr-theme',t)}catch(e){}sync()})});
  try{var mq=matchMedia('(prefers-color-scheme: dark)'),follow=function(){if(!saved()){d.setAttribute('data-theme',mq.matches?'dark':'light');sync()}};if(mq.addEventListener)mq.addEventListener('change',follow);else mq.addListener(follow)}catch(e){}
  sync();
})();`;
const MOON = `<svg viewBox="0 0 24 24" fill="none" stroke="#14181F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>`;
const SUN = `<svg viewBox="0 0 24 24" fill="none" stroke="#14181F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/></svg>`;
const THEME_TOGGLE = `<button class="theme-toggle" type="button" aria-label="Dark mode" aria-pressed="false" data-theme-toggle>${uiIcon('moon', MOON)}${uiIcon('sun', SUN)}</button>`;
// Breadcrumbs drop "Home /": the logo already goes home.
const HOME = '<a href="/">Home</a>';
// Share previews show about two lines: cut long descriptions at a word, near 200 characters.
const shareText = (s) => { const t = String(s).replace(/\s+/g, ' ').trim(); return t.length <= 200 ? t : `${t.slice(0, 197).replace(/\s+\S*$/, '').replace(/[,;:.]+$/, '')}…`; };
function page({ title, desc, body, crumbs, wide, head = '', css = '', ld = [] }) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title ? `${title} · First Rungs` : HOME_TITLE.replace(/\.$/, ''))}</title>
<meta name="description" content="${esc(desc || SITE_LINE)}">
<meta property="og:site_name" content="First Rungs"><meta property="og:type" content="website">
<meta property="og:title" content="${esc(title ? `${title} · First Rungs` : HOME_TITLE)}">
<meta property="og:description" content="${esc(shareText(desc || SHARE_DESC))}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title ? `${title} · First Rungs` : HOME_TITLE)}"><meta name="twitter:description" content="${esc(shareText(desc || SHARE_DESC))}">${SOCIAL_MARK}
<meta name="color-scheme" content="light dark">${head}${ld.map(ldScript).join('')}${ANALYTICS_MARK}
<script>${THEME_HEAD_JS}</script>${FOW.head}
${FONT_PRELOAD}<link rel="icon" href="${FAVICON}">
${CSS_LINK}${css ? `<style>${css}</style>` : ''}</head><body>
<a class="skip" href="#main">Skip to content</a>
<header class="site"><div class="wrap"><a class="brand" href="/">${MARK}first rungs</a>
<div class="hright"><nav class="top" aria-label="Main"><a href="/ladders/">Ladders</a><a href="/careers/">Careers</a><a href="/how-it-works/">How it works</a><a href="/contribute/">Contribute</a><a href="/about/">About</a></nav>
${THEME_TOGGLE}
<details class="mnav"><summary aria-label="Menu"><span class="bars" aria-hidden="true"></span><span class="mlabel">Menu</span></summary>
<nav aria-label="Main"><a href="/ladders/">Ladders</a><a href="/careers/">Careers</a><a href="/how-it-works/">How it works</a><a href="/contribute/">Contribute</a><a href="/about/">About</a></nav></details></div></div></header>${FOW_BAR_MARK}
<main id="main"><div class="wrap">${wide ? '' : '<div class="col">'}${crumbs && crumbs !== HOME ? `<nav class="crumbs" aria-label="Breadcrumb">${crumbs.replace(`${HOME} / `, '')}</nav>` : ''}${body}${wide ? '' : '</div>'}</div></main>
<footer><div class="wrap"><p class="lockup"><b>first rungs</b> <span>${TAGLINE}</span> <span>${DESCRIPTOR}</span></p><p>First Rungs · <a href="/license/">License: CC BY 4.0 / Apache 2.0</a> · <a href="/news/">News</a> · <a href="/glossary/">Glossary</a> · <a href="/institutions/">Institutions</a> · <a href="/safety/">Safety</a> · <a href="/terms/">Terms</a> · <a href="/privacy/">Privacy</a> · <a href="/reviewers/">Reviewers</a> · <a href="/governance/">Governance</a> · <a href="/conduct/">Conduct</a> · <a href="/developers/">Developers</a> · <a href="${REPO}">Source</a></p><p class="fsocial"><a href="${FACEBOOK_GROUP}" rel="noopener" aria-label="First Rungs Facebook group" title="First Rungs Facebook group">${ui('facebook', 20)}</a></p></div></footer>
<script>${THEME_JS}${FOW.cur ? FOW_JS : ''}</script>${SITE_UI_MARK}
</body></html>`;
}
// Minutes a review takes: about 4 a rung, never under 10 (also on the review page), shown as a friendly phrase
// ("about an hour" for 45–75 minutes) so it does not read as oddly precise (coordinator, 6 Dec 2026).
// A ladder name in running text: lowercase, but acronyms (CPR, AED, CAD) kept.
const lcName = (s) => String(s).split(' ').map((w) => (/^[A-Z0-9&]{2,}$/.test(w) ? w : w.toLowerCase())).join(' ');
const reviewMinutes = (l) => Math.max(10, l.rungsData.length * 4);
const reviewTime = (l) => { const m = reviewMinutes(l); if (m < 13) return 'about 10 minutes'; if (m < 18) return 'about 15 minutes'; if (m < 25) return 'about 20 minutes'; if (m < 38) return 'about 30 minutes'; if (m < 45) return 'about 40 minutes'; if (m <= 75) return 'about an hour'; if (m <= 105) return 'about an hour and a half'; return `about ${Math.round(m / 60)} hours`; };
// Draft ladder pages: a call to action for experts under the expert-reviewer count (Jordan, 6 Dec 2026).
const expertCta = (l) => l.status === 'draft' ? `<section class="xcta" aria-label="Expert review"><p class="xcta-q">Are you an expert in ${esc(lcName(l.name))}?</p><p>Offer a review of this ladder. It takes ${reviewTime(l)}. No account is needed.</p><p class="actions"><a class="btn primary" href="/ladders/${l.id}/review/">Review this ladder</a></p></section>` : '';
const draftBanner = (l) => l.status === 'draft' ? `<div class="banner">${ui('status-draft', 20)}<p><strong>Draft.</strong> Written and checked, but not yet reviewed by named experts in ${esc(lcName(l.name))}. <a href="/how-it-works/#status">What Draft means</a></p></div>` : '';
const tags = (l) => `<span class="chiprow">${kindChip(l)}${refChip(l)}</span>`;
const rungLabel = (l, r) => l.size === 'skill' ? `${r.order}` : `${r.rung}`;
const summaryOf = (r) => { const m = String(r.body).match(/## Summary\s+([\s\S]*?)(?=\n## |$)/); return m ? m[1].trim().split('\n')[0] : ''; };
// Reference ladders: every major standard side by side (external_standard is one standard or a list).
const standardsOf = (l) => l.kind !== 'reference' ? [] : (Array.isArray(l.external_standard) ? l.external_standard : (l.external_standard ? [l.external_standard] : []));
const levelsAt = (s, n) => (s.level_mapping || []).filter((m) => m.rung === n);
const levelLink = (s, m) => `<a href="${esc(m.url || s.url)}">${esc(m.external_level)}</a>`;
const standardsTable = (l) => {
  const stds = standardsOf(l);
  if (!stds.length) return '';
  const rows = (l.rungsData.length ? l.rungsData.map((r) => r.rung) : (l.rungs || [])).map((n) => {
    const r = l.rungsData.find((x) => x.rung === n);
    return `<tr><td>${r ? `<a href="/ladders/${l.id}/${r.key}/">${n}</a>` : n}</td>${stds.map((s) => `<td>${levelsAt(s, n).map((m) => levelLink(s, m)).join(', ') || '<span class="hint">no level here</span>'}</td>`).join('')}</tr>`;
  }).join('');
  return `<h2>The standards, side by side</h2><p>Each level name links to its publisher. The placements are First Rungs' own; the descriptions belong to the publishers, so read them there.</p>
${tableWrap(`<table><tr><th scope="col">Rung</th>${stds.map((s) => `<th scope="col"><a href="${esc(s.url)}">${esc(s.name)}</a></th>`).join('')}</tr>${rows}</table>`, `The standards, side by side: ${stds.length} standards`, 'std-side')}
${stds.filter((s) => s.note).map((s) => `<p class="hint"><strong>${esc(s.name)}.</strong> ${inline(s.note)}</p>`).join('')}`;
};
const searchWords = (l) => `${l.name} ${plainLine(l)} ${l.summary} ${l.family}`.toLowerCase().replace(/\s+/g, ' ');
const searchText = (l) => esc(searchWords(l));
// Field ladders: larger cards with a 0–100 rung bar. Skill ladders: light chips, labelled with the field rung they count toward.
const pct = (n) => `${Math.max(0, Math.min(100, Number(n)))}%`;
const fieldRungs = (f) => (f.rungsData.length ? f.rungsData.map((r) => r.rung) : (f.rungs || [])).filter((n) => typeof n === 'number');
const countsTowardText = (s, { links = false } = {}) => (s.counts_toward || []).map((c) => {
  const f = liveField(c.ladder);
  if (!f) return `the ${esc(c.ladder.replace(/-field$/, '').replace(/-/g, ' '))} field ladder, rung ${c.rung} (coming later)`;
  const r = f.rungsData.find((x) => x.rung === c.rung);
  return links ? `<a href="/ladders/${f.id}/${r ? `${r.key}/` : ''}">${esc(f.name)} rung ${c.rung}</a>` : `${esc(f.name)} rung ${c.rung}`;
}).join(' and ');
const skillMeta = (s) => { const ct = countsTowardText(s); return ct ? `Counts toward ${ct}` : `Skill ladder · ${s.rungsData.length} rungs`; };
const zoneLabels = (cls = 'zones') => `<span class="${cls}" aria-hidden="true">${ZONES.map(([k, name, a, b]) => `<span class="z-${k}">${name}<small> ${a}–${b}</small></span>`).join('')}</span>`;
const rungBar = (f) => { const feeds = new Set(feedersOf(f).flatMap((s) => (s.counts_toward || []).filter((c) => c.ladder === f.id).map((c) => c.rung))); return `<span class="rbar" aria-hidden="true">${fieldRungs(f).map((n) => `<i${feeds.has(n) ? ' class="feed"' : ''} style="--at:${pct(n)}"></i>`).join('')}</span>`; };
const refAttr = (l) => (l.kind === 'reference' ? ' data-ref' : ''); // the Reference filter on /ladders/ reads this
const skillChip = (s, attrs = '') => `<a class="chip" href="/ladders/${s.id}/" data-l="${s.id}" data-kind="skill"${refAttr(s)}${attrs}>${iconImg(s, 28)}<span><b>${esc(s.name)}</b><small>${ui('ladder-skill', 14)}${vh('Skill ladder. ')}${skillMeta(s)}${s.kind === 'reference' ? ' · Reference' : ''}</small></span></a>`;
const fieldCard = (f) => {
  const feeders = feedersOf(f);
  return `<a class="fcard" href="/ladders/${f.id}/" data-l="${f.id}" data-kind="field"${refAttr(f)} data-item><span class="ftop"><span class="tile">${iconImg(f, 44)}</span><span>${kindChip(f, { link: false })}<span class="fname">${esc(f.name)}</span></span></span>
<span class="fline" title="${esc(plainLine(f))}">${esc(plainLine(f))}</span>
<span class="fmeta"><span><b>${fieldRungs(f).length}</b> rungs</span>${feeders.length ? `<span><b>${feeders.length}</b> ${feeders.length === 1 ? 'skill ladder counts' : 'skill ladders count'} toward it</span>` : ''}${f.kind === 'reference' ? '<span>Reference</span>' : ''}</span>${rungBar(f)}</a>`;
};
const fieldGroup = (f) => { const skills = groupedUnder(f); return `<li class="fgroup" data-fgroup>${fieldCard(f)}${skills.length ? `<ul class="chips" aria-label="Skill ladders that count toward ${esc(f.name)}">${skills.map((s) => `<li data-item>${skillChip(s)}</li>`).join('')}</ul>` : ''}</li>`; };
const foundationPart = (title, list) => { const fl = list.filter((l) => l.size === 'field'); const sk = list.filter((l) => l.size === 'skill'); return `<div data-group data-dup><p class="subhead">${title}</p>${fl.length ? `<ul class="fgroups">${fl.map((x) => `<li class="fgroup" data-fgroup>${fieldCard(x)}</li>`).join('')}</ul>` : ''}${sk.length ? `<div data-fgroup><ul class="chips loose">${sk.map((x) => `<li data-item>${skillChip(x)}</li>`).join('')}</ul></div>` : ''}</div>`; };
const comingItem = (c) => `<li data-item class="reqitem"><span class="chip soon" data-text="${esc(`${c.name} ${c.family} coming`.toLowerCase().replace(/\s+/g, ' '))}" data-kind="coming">${ui(`ladder-${c.size}`, 20)}<span><b>${esc(c.name)}</b><small>${c.size === 'field' ? 'Field ladder' : 'Skill ladder'} · Coming, not written yet</small></span></span>${requestButton('ladder', c.id, { label: 'Request', name: c.name, small: true })}</li>`;
const comingPart = (f) => (f.coming && f.coming.length ? `<details data-fgroup class="coming"><summary class="subhead">${ui('chevron-right', 16)}Coming <span class="count">${f.coming.length}</span></summary><ul class="chips loose">${f.coming.map(comingItem).join('')}</ul></details>` : '');
const familyBody = (f) => f.foundation ? `<p class="hint">Foundations are prerequisites, to some degree, for a successful career in any field. Life skills are the ones everyone needs. Each ladder here also appears in its own category.</p>${foundationPart('Foundations', f.found)}${foundationPart('Life skills', f.life)}` : `${f.fields.length ? `<ul class="fgroups">${f.fields.map(fieldGroup).join('')}</ul>` : ''}${f.loose.length ? `<div data-fgroup><p class="subhead">${f.fields.length ? 'More skill ladders' : 'Skill ladders'}</p><ul class="chips loose">${f.loose.map((s) => `<li data-item>${skillChip(s)}</li>`).join('')}</ul></div>` : ''}${comingPart(f)}`;
// First job (workforce_entry, docs/FIRST-JOB.md): the rung where a typical entry-level hire in the field stands.
const firstJob = (l) => (l.size === 'field' && l.workforce_entry && l.rungsData.some((r) => r.rung === l.workforce_entry.rung) ? l.workforce_entry : null);
const isFirstJob = (l, n) => Number.isInteger(n) && firstJob(l)?.rung === n;
const orList = (xs) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} or ${xs[xs.length - 1]}`);
const withArticle = (w) => `${/^(?:[aio]|e(?!u)|u(?!ni|s[eu]|t[ie]|r[aeiou]))/i.test(w) ? 'an' : 'a'} ${w}`;
const firstJobText = (l) => `A typical entry-level hire in ${l.name} starts at about this rung, as ${orList(firstJob(l).roles.map(withArticle))}.`;
const FIRST_JOB_TAG = `<span class="fjtag">${ui('first-job', 16)}First job</span>`;
// The 0–100 track on field ladder pages (and on their rung pages, with the current rung lit).
const rungTrack = (l, current) => {
  const ns = fieldRungs(l);
  const feeders = feedersOf(l);
  const feedRungs = new Set(feeders.flatMap((s) => (s.counts_toward || []).filter((c) => c.ladder === l.id).map((c) => c.rung)));
  return `<${current === undefined ? 'section' : 'div'} class="track${current === undefined ? '' : ' in-nav'}"${current === undefined ? '' : ' role="group"'} aria-label="${esc(l.name)} rungs, 0 to 100">${current === undefined ? `<p class="tlabel"><b>0 to 100</b><span>From knowing nothing, past entry level, to master level · ${ns.length} rungs</span></p>` : ''}
${zoneLabels()}<p class="vh">${ZONE_TEXT}</p><ol${firstJob(l) ? ' class="has-job"' : ''}${current !== undefined ? ` style="--fill:${pct(current)}"` : ''}>${ns.map((n) => { const r = l.rungsData.find((x) => x.rung === n); const job = isFirstJob(l, n); const cls = [n === current ? 'on' : '', feedRungs.has(n) ? 'feed' : '', n % 10 ? 'minor' : '', n % 20 && n % 50 ? 'mid' : '', current !== undefined && n !== current && Math.abs(n - current) < 10 ? 'near' : '', job ? 'job' : ''].filter(Boolean).join(' '); return `<li${cls ? ` class="${cls}"` : ''} style="--at:${pct(n)}">${r ? `<a href="/ladders/${l.id}/${r.key}/" aria-label="Rung ${n}: ${esc(r.title)}${job ? ' (first job)' : ''}"${n === current ? ' aria-current="page"' : ''}></a>${n % 10 ? '<i class="mdot" aria-hidden="true"></i>' : ''}` : ''}<span aria-hidden="true">${n}</span>${job ? '<em class="fj" aria-hidden="true">First job</em>' : ''}</li>`; }).join('')}</ol>
${feeders.length && current === undefined ? `<div class="feeds">${feeders.map((s) => skillChip(s)).join('')}</div>` : ''}</${current === undefined ? 'section' : 'div'}>`;
};
const ladderCard = (l) => (l.size === 'field' ? fieldCard(l) : skillChip(l));
const SEARCH_JS = `
(function(){
  var boxes=document.querySelectorAll('[data-search]');
  [].forEach.call(boxes,function(box){
    var input=box.querySelector('input[type=search]'); if(!input) return;
    var mode=box.getAttribute('data-search');
    var form=box;
    var main=document.getElementById(box.getAttribute('data-scope')), scope=main;
    var ITEM='[data-text],[data-l]', items=[].slice.call(main.querySelectorAll(ITEM)), mainItems=items;
    var alt=box.getAttribute('data-alt')&&document.getElementById(box.getAttribute('data-alt')), altItems=alt?[].slice.call(alt.querySelectorAll(ITEM)):[];
    // /ladders/: rows carry only data-l (the ladder id); the words they match come from /search/ladders.json, fetched once,
    // on focus or when words are typed (or arrive in ?q=). Without it (no fetch, or it fails) a row matches its own name and
    // line as shown (not the whole row, whose "Skill ladder" labels would make "ski" match every skill ladder).
    var wsrc=mode==='all'&&window.fetch&&main.getAttribute('data-words'), W=null, wLoading=false, wFailed=!wsrc;
    function loadWords(){if(W||wLoading||wFailed)return;wLoading=true;fetch(wsrc).then(function(r){if(!r.ok)throw r;return r.json()}).then(function(j){if(!j||!j.ladders)throw j;var m={};j.ladders.forEach(function(L){m[L[0]]=String(L[2])});W=m;wLoading=false;run()}).catch(function(){wLoading=false;wFailed=true;run()})}
    function shownText(el){var p=el.querySelectorAll(el.classList.contains('fcard')?'.fname,.fline':'b');return (p.length?[].map.call(p,function(e){return e.textContent}).join(' '):el.textContent).toLowerCase()}
    function textOf(el){var t=el.getAttribute('data-text');if(t!==null)return t;var id=el.getAttribute('data-l');return W&&Object.prototype.hasOwnProperty.call(W,id)?W[id]:shownText(el)}
    if(wsrc) input.addEventListener('focus',loadWords);
    var empty=document.getElementById(box.getAttribute('data-empty'));
    var status=document.getElementById(box.getAttribute('data-status'));
    // Home page: the result rows come from /search/ladders.json, fetched once, on focus or typing (site/ladder-search.mjs).
    var src=mode==='peek'&&window.fetch&&main.getAttribute('data-src'), loading=false, failed=false, fill=${fillResults.toString()};
    function load(){if(!src||loading||failed)return;loading=true;fetch(src).then(function(r){if(!r.ok)throw r;return r.json()}).then(function(j){if(!j||!j.ladders)throw j;fill(document,main,j,main.getAttribute('data-sprite')||'');items=mainItems=[].slice.call(main.querySelectorAll('[data-text]'));src=null;loading=false;run()}).catch(function(){loading=false;failed=true;run()})}
    if(src) input.addEventListener('focus',load);
    var params=new URLSearchParams(location.search), q0=params.get('q'); if(q0&&!input.value) input.value=q0;
    var kinds=[].slice.call(box.querySelectorAll('input[name=kind]')), k0=params.get('kind');
    kinds.forEach(function(r){if(r.value===k0)r.checked=true});if(kinds.length)kinds[0].closest('fieldset').hidden=false;
    function kind(){var c=kinds.filter(function(r){return r.checked})[0];return c?c.value:'all'}
    function remember(){if(!kinds.length)return;try{var u=new URL(location.href),q=input.value.trim(),k=kind();if(q)u.searchParams.set('q',q);else u.searchParams.delete('q');if(k!=='all')u.searchParams.set('kind',k);else u.searchParams.delete('kind');history.replaceState(null,'',u.pathname+u.search+u.hash)}catch(e){}}
    function run(){
      if(src){var typed=!!input.value.trim();if(typed)load();scope.hidden=true;if(empty)empty.hidden=true;if(status)status.textContent=typed&&failed?'Press Search to see the ladders that match.':'';return}
      var words=input.value.trim().toLowerCase().split(/\\s+/).filter(Boolean), n=0, k=kind(), filtering=words.length||k!=='all';
      if(words.length&&!W&&!wFailed){loadWords();if(status)status.textContent='Searching\u2026';return}
      if(alt){var flat=k==='skill';scope=flat?alt:main;items=flat?altItems:mainItems;alt.hidden=!flat;main.hidden=flat;[].forEach.call(document.querySelectorAll('[data-hide-flat]'),function(e){e.hidden=flat})}
      function box(el){return el.closest('[data-item]')||el}
      function shown(g){return [].some.call(g.querySelectorAll(ITEM),function(e){return !box(e).hidden})}
      items.forEach(function(el){var t=' '+textOf(el).replace(/[^a-z0-9]+/g,' ');var hit=(words.length?words.every(function(w){return t.indexOf(' '+w.replace(/[^a-z0-9]+/g,''))>-1}):mode==='all')&&(k==='all'||(k==='reference'?el.hasAttribute('data-ref'):el.getAttribute('data-kind')===k));box(el).hidden=!hit;if(hit&&!el.closest('[data-dup]'))n++});
      if(mode==='all'){[].forEach.call(scope.querySelectorAll('[data-fgroup]'),function(g){var any=shown(g);g.hidden=!any;var c=g.querySelector('.fcard');if(any&&c&&k==='all')c.hidden=false});[].forEach.call(scope.querySelectorAll('[data-group]'),function(g){g.hidden=!shown(g)});[].forEach.call(scope.querySelectorAll('details[data-fgroup]'),function(d){d.open=!!filtering&&!d.hidden});[].forEach.call(document.querySelectorAll('.famjump a'),function(a){var t=document.getElementById(a.getAttribute('href').slice(1));a.hidden=!!t&&t.hidden})}
      else{scope.hidden=!words.length}
      if(empty) empty.hidden=!(filtering&&!n);
      if(alt&&scope===alt) alt.hidden=!n;
      remember();
      if(status) status.textContent=(k!=='all'&&!words.length)?(n+' '+k+' '+(n===1?'ladder':'ladders')):filtering?(n+' '+(n===1?(form.getAttribute('data-noun1')||'ladder matches'):(form.getAttribute('data-noun2')||'ladders match'))):'';
    }
    input.addEventListener('input',run);
    kinds.forEach(function(r){r.addEventListener('change',run)});
    if(mode==='all') box.addEventListener('submit',function(e){e.preventDefault();run()});
    run();
  });
})();`;
// Kind filter on /ladders/: All (default), Field, Skill, Reference (either size), Coming. Works with the search words; state kept in ?kind=.
const KIND_FILTER = `<fieldset class="kindfilter" hidden><legend class="vh">Show</legend>${[['all', 'All ladders'], ['field', 'Field ladders'], ['skill', 'Skill ladders'], ['reference', 'Reference'], ['coming', 'Coming']].map(([v, t], i) => `<label><input type="radio" name="kind" value="${v}"${i ? '' : ' checked'}><span>${v === 'all' ? '' : ui(v === 'coming' ? 'not-yet' : `ladder-${v}`, 16)}${t}</span></label>`).join('')}</fieldset>`;
const searchBox = ({ mode, scope, empty, status, label, action, placeholder = 'Try skiing, cooking, robots, writing', noun = ['ladder matches', 'ladders match'], kinds = false, alt = '' }) => `<form class="search" role="search" data-search="${mode}" data-scope="${scope}"${alt ? ` data-alt="${alt}"` : ''} data-empty="${empty}" data-status="${status}" data-noun1="${noun[0]}" data-noun2="${noun[1]}" action="${action}" method="get">
<label for="q-${scope}">${label}</label><div class="sbox"><input id="q-${scope}" type="search" name="q" autocomplete="off" placeholder="${placeholder}"><button type="submit">Search</button></div>${kinds ? KIND_FILTER : ''}<p class="hint" id="${status}" role="status" aria-live="polite"></p></form>`;
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
const familyTiles = (hrefBase, list = families) => `<ul class="famgrid">${list.map((f) => { const counts = [f.fields.length ? `${f.fields.length} field` : '', f.skillCount ? `${f.skillCount} skill` : ''].filter(Boolean).join(' \u00b7 '); const full = [f.fields.length ? plural(f.fields.length, 'field ladder', 'field ladders') : '', f.skillCount ? plural(f.skillCount, 'skill ladder', 'skill ladders') : ''].filter(Boolean).join(' and '); return `<li><a class="fam" href="${hrefBase}#${f.slug}">${familyImg(f, 40)}<span class="ft"><b>${esc(f.name)}</b><span class="fc" aria-hidden="true">${counts}</span>${vh(full)}</span></a></li>`; }).join('')}</ul>`;

// ---------- pages ----------
// Opportunity articles (articles/<ladder-id>.md): what reaching 100 opens up, linked from the homepage, /how-it-works and each ladder.
const articleList = ladders.filter((l) => l.article).sort(byName);
const articleItem = (l) => `<li>${iconImg(l, 28)}<span><a href="/ladders/${l.id}/opportunities/"><b>${esc(l.article.data.title || `What ${l.name} opens up`)}</b></a><small>Jobs, pay, growth and how AI is changing the first rungs${l.article.data.status === 'draft' ? ' · Draft' : ''}${l.article.data.numbers_as_of ? ` · numbers as of ${esc(l.article.data.numbers_as_of)}` : ''}</small></span></li>`;
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, 'css'), { recursive: true });
fs.writeFileSync(path.join(out, 'css', 'site.css'), CSS);

// Share images (site/og.mjs): one for the site, one per ladder, drawn fresh on every build.
{
  const ogDir = path.join(out, 'og', 'ladders');
  fs.mkdirSync(ogDir, { recursive: true });
  const crypto = await import('node:crypto');
  const save = (key, file, png, alt) => { fs.writeFileSync(file, png); ogImages.set(key, { alt, v: crypto.createHash('sha256').update(png).digest('hex').slice(0, 10) }); };
  save('default', path.join(out, 'og', 'default.png'), renderPng(siteSvg({ tagline: TAGLINE, descriptor: DESCRIPTOR, line: SITE_LINE })), `First Rungs. ${TAGLINE} ${DESCRIPTOR}`);
  for (const l of ladders) {
    const kind = `${l.kind === 'reference' ? 'reference ' : ''}${l.size === 'skill' ? 'skill' : 'field'} ladder`;
    const kindLabel = `${kind.charAt(0).toUpperCase()}${kind.slice(1)}${l.size === 'skill' ? '' : ' · 0 to 100'}`;
    const iconSvg = fs.readFileSync(path.join(iconDir, `${iconFor(l)}.svg`), 'utf8');
    save(l.id, path.join(ogDir, `${l.id}.png`), renderPng(ladderSvg(l, { iconSvg, kindLabel, line: plainLine(l), tagline: TAGLINE, descriptor: DESCRIPTOR, rungCount: l.rungsData.length })),
      `${l.name}: a First Rungs ${kind}${l.status === 'draft' ? ' (Draft)' : ''}, from knowing nothing to master level.`);
  }
}

// A real field ladder and a high rung on it, used as examples in the design system.
const demoLadder = byId['culinary-arts'] || ladders.find((l) => l.size === 'field');
const demoRung = demoLadder.rungsData.find((r) => r.rung === 80) || demoLadder.rungsData[demoLadder.rungsData.length - 2];

const FOUNDER_OPENING = `I'm a dad of four, an Eagle Scout, a former Lead Designer at the Linux Foundation, and an entrepreneur. I started First Rungs because the first rungs of many careers are disappearing, and children can't wait until their twenties to start climbing toward mastery. We parents need to know what mastery takes in the things our children love, and willing mentors need a clear rubric to work from.`;
const FOUNDER_NOTE = `<p>${FOUNDER_OPENING}</p>
<p>AI and robots now do much of the beginner work that used to teach people a trade or a profession. I believe every child was born to do something, and deserves a clear way to find it and start early. My hope is that by 18 a young person can stand at master level in one thing they love, and know the next rung in several more.</p>
<p>First Rungs is my attempt to write that rubric down in the open, rung by rung, point to the people who already set the bar in each field, and give the ladders away for anyone to use.</p>`;
const FOUNDER_SIG = `<p class="sig">${LEAD_MAINTAINER.name}, ${LEAD_MAINTAINER.title}</p>`;

const HERO_ICONS = ['skiing', 'dance', 'robotics', 'carpentry', 'chess', 'photography', 'culinary-arts', 'swimming', 'music-performance'].filter((id) => byId[id]);
const n = (x) => x.toLocaleString('en-US');

// How every ladder is made: five steps, shown as an icon strip on the homepage and in full on /how-it-works.
const MADE_STEPS = [
  ['search', 'Researched', 'from leading sources, top first', 'We start at the top: what master\'s programs, professional standards, licensing and apprenticeship rules expect. Youth programs shape the first rungs.'],
  ['can-dos', 'Drafted', 'every can-do checkable', 'Rungs from 0 to 100 (or a short skill ladder), every can-do something a mentor can check.'],
  ['status-under-review', 'Reviewed', 'by a separate reviewer', 'A separate reviewer checks each draft against its sources and the template before it goes out.'],
  ['status-draft', 'Published as Draft', 'open and clearly labelled', 'Open for anyone to read, use and question, and clearly labelled.'],
  ['status-expert-reviewed', 'Expert reviewed', 'then the Draft label comes off', 'Named experts in the field review it rung by rung. Only then does the Draft label come off.'],
  ['nominate', 'Expert maintained', 'kept current by named experts', 'Named experts in the field become its Ladder Maintainers. They keep it current and approve every change under the review rules.'],
];
const homeInst = institutions.slice(0, 6);
// What adopting First Rungs means: shared by /how-it-works/#programs and /adopt/.
const ADOPT_WAYS = [
  ['Adopt', `Use a ladder as published, or adapt it, under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>: credit First Rungs and link to firstrungs.org. Adopting a ladder does not mean First Rungs has reviewed or endorsed a program.`],
  ['Cite', 'Every ladder page states its version and the date it was last updated, and gives a ready citation. Cite the version used. Can-do IDs do not change within a major version.'],
  ['Map your own programs', 'Map classes, badges, certificates or apprenticeship steps to rungs, so that families can see where a program leads (<a href="/contribute/credential/">map a credential to a rung</a>).'],
  ['Integrate', `The <a href="/developers/">ladder feed</a> publishes every ladder as JSON, with permanent can-do IDs and a version contract: patch for wording, minor for additions, major for re-scaling (<a href="${REPO}/blob/main/docs/FEED.md">feed guide</a>).`],
  ['Confirm progress', 'The open <a href="/developers/mentor-checks/">Mentor Checks protocol</a> lets an app ask a trusted adult to confirm can-dos and returns a signed record that the family keeps. First Rungs holds nothing that identifies a child.'],
];
const adoptWays = () => `<ul class="forprog">${ADOPT_WAYS.map(([head, text]) => `<li><strong>${head}.</strong> ${text}</li>`).join('')}</ul>`;
// The one accurate line about review, used wherever the site talks about how ladders are checked.
const REVIEW_LINE = 'Every ladder is reviewed by a separate reviewer before it\'s published.';
// The three pillars (ruled 4 Dec 2026), equal on the homepage, /how-it-works and /about.
const PILLARS = [
  ['ladder-field', 'Ladders', 'what mastery takes', '/ladders/'],
  ['mentor-check', 'Mentor Checks', 'checked by mentors you trust', '/mentor-checks/'],
  ['evidence', 'Portable records', 'the family keeps it, in any app', '/card/demo/'],
];
const pillarList = (cls = 'pillars') => `<ul class="${cls}">${PILLARS.map(([icon, name, line, href]) => `<li><a href="${href}">${ui(icon, 28)}<span><b>${name}</b><small>${line}</small></span></a></li>`).join('')}</ul>`;
// How a rung gets checked: the Mentor Checks flow in three steps (homepage strip and /mentor-checks/).
const CHECK_STEPS = [
  ['can-dos', 'The parent asks', `In <a href="/apps/">the First Rungs web app</a>${APP_SOON}, or another app the family chooses from those listed, the parent picks the can-dos and sends a link or QR code to a mentor they know.`],
  ['mentor-check', 'A mentor you trust checks it', 'With the simple mentor app, they use each can-do\'s \u201cHow a mentor checks it\u201d line: watch, ask, tap yes or not yet.'],
  ['evidence', 'The record goes home', 'The signed result is saved to the family\'s record, in whatever app the family uses.'],
];
const checkSteps = () => `<ol class="made checksteps">${CHECK_STEPS.map(([icon, label, line]) => `<li>${ui(icon, 32)}<span><b>${label}</b><small>${line}</small></span></li>`).join('')}</ol>`;
// Who it's for: one card per audience (messaging ruled 4 Dec 2026).
const AUDIENCES = [
  ['facet-heart', 'Parents and caregivers', 'Help your child choose a field early, climb past its first rungs before their first job, and ask someone you trust to confirm each step.', '/parents/'],
  ['ladder-skill', 'Children and teens', 'A clear picture of each field, rung by rung, and a record of every rung a mentor has confirmed, kept by the family.', '/ladders/'],
  ['mentor-check', 'Mentors', 'A clear rubric for every step. Mentor Checks matter most on the climb to mastery: watch, ask, then record yes or not yet.', '/mentors/'],
  ['feed', 'Schools and programs', 'One open standard for ladders and Mentor Checks, free to adopt, cite and build on. Records stay with the family.', '/programs/'],
];

// Why First Rungs (Jordan, 6 Dec 2026): the aim is to begin a career already past the first rungs.
const WHY_POINTS = [
  ['Entry-level work is being automated.', 'The beginner tasks that used to teach a trade are going first.'],
  ["What's left rewards mastery.", 'Judging and improving what machines do takes deep skill.'],
  ['So start early, with mentors.', 'A young person who climbs a field early starts work past entry level.'],
];

const FOUNDER_QUOTE = 'The first rungs of many careers are disappearing, and children can\'t wait until their twenties to start climbing toward mastery.';
const madeLine = () => `<ol class="madeline">${MADE_STEPS.map(([icon, label]) => `<li>${ui(icon, 20)}<span>${label}</span></li>`).join('')}</ol>`;

// Homepage pieces, shared with /design-system/.
const resultItem = (l) => `<li hidden data-item><a href="/ladders/${l.id}/" data-text="${searchText(l)}">${iconImg(l, 28)}<span><b>${esc(l.name)}</b></span>${kindChip(l, { link: false, short: true })}</a></li>`;
const STAT_LINE = `<p class="statline"><span><b>${n(ladders.length)}</b> ladders</span><span><b>${n(canDoCount)}</b> can-dos</span><a class="people" href="/reviewers/" aria-label="${n(reviewerCount)} expert ${reviewerCount === 1 ? 'reviewer' : 'reviewers'}: see who reviews the ladders">${ui('nominate', 20)}<span><b>${n(reviewerCount)}</b> expert ${reviewerCount === 1 ? 'reviewer' : 'reviewers'}</span></a><a href="/how-it-works/#made">How we make them</a></p>`;
const FOUNDER_FIGURE = `<figure class="fquote"><blockquote><p>${FOUNDER_QUOTE}</p></blockquote><figcaption><img class="avatar fq-photo" src="/people/jordan-clive.webp" alt="" width="56" height="56" loading="lazy" decoding="async"><span>Jordan Clive, founder · <a href="/about/#founder">Read the founder's note</a></span></figcaption></figure>`;
const trustBand = () => `<section class="hsec trust" aria-labelledby="trust-h"><h2 id="trust-h">Built on standards you trust</h2>
<p class="sub">Each ladder points to the institutions that already set the bar in its field, and links to their own work.</p>
<ul class="inst">${homeInst.map((i) => `<li><a href="${esc(i.url)}">${esc(i.name)}</a></li>`).join('')}<li class="instmore"><a href="/institutions/">and ${n(institutions.length - homeInst.length)} more</a></li></ul>
<p><a href="/institutions/">See all ${n(institutions.length)} institutions</a></p>
<p class="hint">We point to these institutions; they have not reviewed, approved or endorsed First Rungs.</p>
${FOUNDER_FIGURE}</section>`;
// Person cards (maintainers) and reviewer rows: only people in community/contributors.yaml with consent: true. A photo only when they supplied one; otherwise initials. No scraped text.
const initials = (name) => String(name).split(/\s+/).filter(Boolean).map((w) => w[0]).slice(0, 2).join('').toUpperCase();
const avatarOf = (p) => (p.photo ? `<img class="avatar" src="/people/${esc(p.photo)}" alt="Photo of ${esc(p.name)}" width="56" height="56" loading="lazy" decoding="async">` : `<span class="avatar" aria-hidden="true">${esc(initials(p.name))}</span>`);
const STAR = `<span class="pstar" title="Most active 10%">${ui('star', 16)}</span>`;
const statLine = (lines, reviewed) => {
  const parts = [reviewed ? `${n(reviewed)} ${reviewed === 1 ? 'can-do' : 'can-dos'} reviewed` : '', lines ? `${n(lines)} ${lines === 1 ? 'line' : 'lines'} changed` : ''].filter(Boolean);
  return parts.length ? `<span class="pstat">${parts.join(' · ')}</span>` : '';
};
// A Ladder Maintainer's card lists the ladders they maintain under "Maintainer of:". The founder's
// card shows the title "Founder and Lead Maintainer" in place of the headline (ruled 6 Dec 2026).
const founderKeys = new Set(FOUNDERS.map(nameKey));
const maintOf = new Map(domainMaintainers(ladders).map((m) => [nameKey(m.name), m.ladders]));
const maintList = (p) => {
  const ls = maintOf.get(nameKey(p.name)) || [];
  return ls.length ? `<span class="pmaint"><b>Maintainer of:</b> ${ls.map((l) => `<a href="/ladders/${l.id}/">${esc(l.name)}</a>`).join(', ')}</span>` : '';
};
// "Referred by <name>": loadPeople keeps referred_by only when both people consented to be named.
const referredBy = (p) => (p.referred_by ? `<span class="pstat pref">Referred by ${esc(p.referred_by)}</span>` : '');
const personCard = (p, extra = '', { lines, reviewed, attrs = '' } = {}) => {
  const top = topSet.has(nameKey(p.name));
  const founder = founderKeys.has(nameKey(p.name));
  return `<li class="pcard"${attrs}><span class="avwrap">${avatarOf(p)}${top ? STAR : ''}</span><span class="pnamerow"><b class="pname">${esc(p.name)}</b></span>${top ? `<span class="vh">Most active 10%</span>` : ''}${statLine(lines, reviewed)}${founder ? `<span class="phead">${esc(LEAD_MAINTAINER.title)}</span>` : (p.headline ? `<span class="phead">${esc(p.headline)}</span>` : '')}${referredBy(p)}${maintList(p)}${p.summary ? `<p>${esc(p.summary)}</p>` : ''}${extra}${p.linkedin ? `<a class="plink" href="${esc(p.linkedin)}" rel="noopener">LinkedIn profile${vh(` of ${esc(p.name)}`)}</a>` : ''}</li>`;
};
// Expert reviewers: a lighter row than a maintainer's card: name, headline and can-dos reviewed.
const reviewerItem = (p, { reviewed, lines, attrs = '' } = {}) => {
  const top = topSet.has(nameKey(p.name));
  const meta = [p.headline ? esc(p.headline) : '', reviewed ? `${n(reviewed)} ${reviewed === 1 ? 'can-do' : 'can-dos'} reviewed` : '', lines ? `${n(lines)} ${lines === 1 ? 'line' : 'lines'} changed` : '', p.referred_by ? `Referred by ${esc(p.referred_by)}` : ''].filter(Boolean).map((x) => `<span>${x}</span>`).join(' · ');
  return `<li class="rv"${attrs}>${avatarOf(p).replace(/ alt="[^"]*"/, ' alt=""')}<span><b>${esc(p.name)}</b>${top ? `<span class="rvstar" title="Most active 10%">${ui('star', 16)}<span class="vh">Most active 10%</span></span>` : ''}${meta ? `<span class="rvmeta">${meta}</span>` : ''}${p.linkedin ? ` <a href="${esc(p.linkedin)}" rel="noopener">LinkedIn${vh(` profile of ${esc(p.name)}`)}</a>` : ''}</span></li>`;
};
const joinReviewer = `<li class="rv join"><span class="avatar" aria-hidden="true">+</span><span><b><a href="/contribute/nominate/">Become an expert reviewer</a></b><span class="rvmeta">Know a field well? Review a ladder rung by rung and be credited by name.</span></span></li>`;
// Connectors: one row per connector, most experts referred first (tools/connectors.mjs).
const expertsLine = (c) => `${n(c.count)} ${c.count === 1 ? 'expert' : 'experts'} referred whose ${c.count === 1 ? 'review was' : 'reviews were'} accepted`;
const connectorItem = (c) => { const p = personOf(c.name) || { name: c.name }; return `<li class="rv cn">${avatarOf(p).replace(/ alt="[^"]*"/, ' alt=""')}<span><b>${esc(c.name)}</b><span class="rvmeta"><span>${expertsLine(c)}</span>${c.experts.length ? ` · <span>Referred ${esc(c.experts.join(', '))}</span>` : ''}</span></span></li>`; };
const CONNECTOR_WHAT = 'A connector introduces an expert in their network to review the ladder for that expert\'s field. When the expert\'s review is accepted, the connector is credited by name.';
const connectorsBand = () => `<section class="hsec" aria-labelledby="connectors-h"><h2 id="connectors-h">Connectors</h2>
<p class="sub">${CONNECTOR_WHAT}</p>
${connectors.length ? `<ol class="rvlist">${connectors.slice(0, 5).map(connectorItem).join('')}</ol>` : ''}
<p class="actions"><a class="btn primary" href="/contribute/connectors/#how">Become a connector for First Rungs</a></p>
<p><a href="/contribute/connectors/">See all connectors</a></p></section>`;
const peopleStrip = () => `<h3 class="subhead">Ladder Maintainers</h3>
<div class="pstrip" role="region" aria-label="Ladder Maintainers" tabindex="0"><ul>${rankedMaint.map((p) => personCard(p)).join('')}</ul></div>
<h3 class="subhead">Expert reviewers</h3>
<ul class="rvlist">${rankedRev.map((p) => reviewerItem(p, { reviewed: p.reviewed, lines: p.lines })).join('')}${joinReviewer}</ul>
<p><a href="/reviewers/">See all Ladder Maintainers and expert reviewers</a></p>`;
// Orientation videos: video/<name>.json is the script, tools/video/render.py renders it into site/public/video/
// (mp4, captions, poster) and writes video/<name>.timing.json, which gives the transcript and length here.
// preload="none": nothing downloads until someone presses play. No third-party player or script.
const VIDEOS = Object.fromEntries(['visitor', 'reviewer', 'maintainer'].map((v) => {
  const t = path.join(root, 'video', `${v}.timing.json`);
  return [v, fs.existsSync(t) && fs.existsSync(path.join(here, 'public', 'video', `${v}.mp4`)) ? JSON.parse(fs.readFileSync(t, 'utf8')) : null];
}));
const mmss = (sec) => `${Math.floor(sec / 60)}:${String(Math.round(sec % 60)).padStart(2, '0')}`;
const transcript = (t) => t.scenes.map((sc) => `<p>${t.cues.filter((c) => c.start >= sc.start && c.start < sc.end).map((c) => esc(c.text)).join(' ')}</p>`).join('');
const videoBlock = (v, label, size = '') => {
  const t = VIDEOS[v];
  if (!t) return '';
  return `<figure class="vid${size ? ` ${size}` : ''}"><video controls preload="none" playsinline poster="/video/${v}.jpg" width="1280" height="720" aria-label="${esc(label)}"><source src="/video/${v}.mp4" type="video/mp4"><track kind="captions" src="/video/${v}.vtt" srclang="en" label="English" default><a href="/video/${v}.mp4">Download the video</a></video>
<figcaption><span><b>${esc(label)}</b> · ${mmss(t.duration)} · Synthesized narration, with captions</span><details><summary>Read the transcript</summary>${transcript(t)}</details></figcaption></figure>`;
};
// How every ladder is made: its own homepage section, at the same level as the trust band.
const madeBand = () => `<section class="hsec made-sec" aria-labelledby="made-h"><h2 id="made-h">How every ladder is made</h2>
<p class="sub">${REVIEW_LINE}</p>
${videoBlock('reviewer', 'Review a ladder: a short orientation')}
${madeLine()}
${STAT_LINE}
${peopleStrip()}</section>`;
// Adopters and backers (Jordan, 6 Dec 2026): organizations from community/adopters.yaml as organization cards (orgCard below),
// then the call to adopt, styled like "Join them".
const ADOPTER_ROLE_LABEL = { adopter: 'Adopter', backer: 'Backer', 'adopter and backer': 'Adopter and backer' };
// Organization card (Jordan, 6 Dec 2026): a distinct component from contributor cards. The banner shows the organization's
// own brand (an image it supplied, site/public/orgs/<file>, 3:1); the name, tagline and link rows are its own words.
// The frame, type and layout stay First Rungs'. Without a banner, its own logo (unchanged) on a small dark tile in both
// themes, so a mark drawn for dark backgrounds stays legible (7 Dec 2026). A logo with its own full background (logo_full)
// fills the tile instead, with no dark frame around it. Without either, a plain First Rungs band with the initials.
const urlLabel = (o) => o.url_label || String(o.url).replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
const orgVisual = (o) => o.banner ? `<img class="orgbanner" src="/orgs/${esc(o.banner)}" alt="${esc(o.banner_alt || '')}" width="600" height="200" loading="lazy" decoding="async">`
  : o.logo ? `<span class="orgbanner haslogo"><span class="orglogo${o.logo_full === true ? ' full' : ''}"><img src="/orgs/${esc(o.logo)}" alt="${esc(o.logo_alt || o.name)}" width="48" height="48" loading="lazy" decoding="async"></span></span>`
  : `<span class="orgbanner plain" aria-hidden="true">${o.bannerHtml || esc(initials(o.name))}</span>`;
const orgCard = (o, { meta = '', extra = '', link = true } = {}) => `<li class="orgcard">${orgVisual(o)}<div class="orgbody">${meta ? `<span class="orgmeta">${meta}</span>` : ''}<b class="orgname">${esc(o.name)}</b>${o.tagline ? `<span class="orgtag">${esc(o.tagline)}</span>` : ''}${extra}${link && o.url ? `<a class="orgurl" href="${esc(o.url)}" rel="noopener">${esc(urlLabel(o))}${o.url_label ? '' : vh(`, website of ${esc(o.name)}`)}</a>` : ''}</div></li>`;
// A short tie ("Founding supporter") joins the role line; a full sentence (a disclosure) gets its own line, as on /apps/.
const adopterCard = (a) => {
  const sentence = /\.$/.test(a.relation || '');
  return orgCard(a, { meta: esc(ADOPTER_ROLE_LABEL[a.role]) + (a.relation && !sentence ? ` · ${esc(a.relation)}` : ''), extra: sentence ? `<p>${esc(a.relation)}</p>` : '' });
};
const adoptCard = `<li class="orgcard join"><span class="orgbanner plain" aria-hidden="true">+</span><div class="orgbody"><b class="orgname">Adopt First Rungs</b><span class="orgtag">Use the ladders in your school, program or app. Free and open, with no permission needed.</span><a class="orgurl" href="/adopt/">How to adopt</a></div></li>`;
const ADOPTERS_HINT = 'A listing is credit only. Adopters and backers have no say in what the ladders contain, and First Rungs has not reviewed or endorsed their programs.';
const adoptersBand = (list = adopters) => `<section class="hsec adopters-sec" aria-labelledby="adopters-h"><h2 id="adopters-h">Adopters and backers</h2>
<p class="sub">Schools, programs and apps that use First Rungs, and the organizations that support it.</p>
${ADOPTERS_LINE ? `<p class="adopt-count">${esc(ADOPTERS_LINE)}. <a href="/developers/#count-me-in">Count yours in</a></p>` : ''}
<div class="pstrip orgstrip" role="region" aria-label="Adopters and backers" tabindex="0"><ul>${list.map(adopterCard).join('')}${adoptCard}</ul></div>
<p class="hint">${ADOPTERS_HINT}</p>
<p><a href="/apps/">See the apps built on First Rungs</a></p></section>`;

// Ladders needing contributors (site/needs-contributors.mjs), used by the Field of the week and /contribute/.
const NEEDS = ladderNeeds({ root, ladders, byId });
// Field of the week (site/field-of-week.mjs, catalog/field-of-week.csv, docs/GROWTH.md; redesign 7 Dec 2026): the home page
// has a short section with a row of every week so far; this week's full feature lives on /field-of-the-week/.
const fowCard = (l) => ladderCard(l);
const fowBand = FOW.cur ? fowHomeSection({ weeks: FOW.weeks, card: fowCard, esc, ui }) : '';
const fowFeature = (() => {
  if (!FOW.cur) return '';
  const { entry, ladder } = FOW.cur;
  const careers = ((careerProfiles({ root, byId }) || {}).careers || []).filter((c) => c.primary === ladder.id).map((c) => ({ slug: c.slug, name: c.name }));
  return fowSection({ entry, ladder, skills: groupedUnder(ladder).filter((s) => s.status !== 'expert-reviewed'), careers, need: NEEDS.find((r) => r.ladder.id === ladder.id) || null, esc, ui, id: 'this-week', cls: 'fow fow-feature' });
})();

write('', page({ wide: true, desc: SHARE_DESC, ld: [siteLd({ description: SITE_LINE })], body: `
<section class="hero2"><div>
<h1>${HERO_H1}</h1>
<p class="lede">${esc(HERO_LEDE)}</p>
<p class="actions"><a class="btn primary" href="/questionnaire/">Find the field that fits your child</a> <a class="btn secondary" href="#browse">Find a ladder</a></p>
<p class="hint">Free. About five minutes. No names.</p>
</div><div class="hero-art" aria-hidden="true">${HERO_ICONS.map((id) => `<span class="tile">${iconImg(byId[id], 32)}</span>`).join('')}</div></section>

<section class="hsec" aria-labelledby="why-h"><h2 id="why-h">Why First Rungs</h2>
<ol class="whynow">${WHY_POINTS.map(([head, text]) => `<li><b>${head}</b><span>${text}</span></li>`).join('')}</ol>
</section>
${VIDEOS.visitor ? `<section class="hsec" aria-labelledby="welcome-h"><h2 id="welcome-h">New here? Start with this</h2>
<p class="sub">What First Rungs is for, and how the site is organized.</p>
${videoBlock('visitor', 'Welcome to First Rungs: a short orientation', 'full')}</section>` : ''}

<section class="hsec" id="browse" aria-labelledby="browse-h"><h2 id="browse-h">Browse by category</h2>
${searchBox({ mode: 'peek', scope: 'home-results', empty: 'home-empty', status: 'home-status', label: 'Search the ladders', action: '/ladders/' })}
<ul class="results" id="home-results" hidden data-src="${LADDER_INDEX_MARK}" data-sprite="${SPRITE_MARK}"></ul>${['field', 'skill'].map((size) => `<template id="home-results-${size}">${kindChip({ size }, { link: false, short: true })}</template>`).join('')}
<p class="hint" id="home-empty" hidden>No ladder matches that yet. <a href="/ladders/">See every ladder</a> or <a href="/contribute/new-ladder/">propose a new one</a>.</p>
${familyTiles('/ladders/', shownFamilies)}
<p><a href="/ladders/">See all ${ladders.length} ladders</a></p></section>

${trustBand()}

${madeBand()}
${connectorsBand()}

${fowBand}

${adoptersBand()}
<script>${SEARCH_JS}</script>` }));

// /field-of-the-week/: a child of home. This week's full feature, then every week so far with its status (anchor per week).
if (FOW.cur) write(FOW_PATH.replace(/^\/|\/$/g, ''), page({ wide: true, title: 'Field of the week', desc: `Field of the week: ${FOW.cur.ladder.name}. Each week First Rungs asks practitioners in one field to review its ladder and help look after it.`, crumbs: `<a href="/">Home</a> <span class="sep" aria-hidden="true">/</span> <span aria-current="page">Field of the week</span>`, body: `<h1>Field of the week</h1>
<p class="lede">Each week First Rungs asks practitioners in one field to review its ladder and help look after it.</p>
${fowFeature}
<section class="hsec fow-all" aria-labelledby="fow-all-h"><h2 id="fow-all-h">Every field of the week</h2>
<p class="sub">Newest first. A check marks a field whose ladder now has a Ladder Maintainer.</p>
${fowRow({ weeks: FOW.weeks, card: fowCard, esc, ui, anchor: true, id: 'fow-row-all' })}</section>` }));

write('ladders', page({ wide: true, title: 'Ladders', crumbs: HOME, body: `<h1>Ladders</h1>
<p class="lede">What each field and skill takes, from knowing nothing to master level.</p>
<p class="actions"><a class="btn" href="/compare/?kind=ladders">Compare ladders side by side</a></p>
<p class="legend">${kindChip({ size: 'field' })} From knowing nothing, past entry level, to master level: 0 to 100. ${kindChip({ size: 'skill' })} One skill within a field. Counts toward a rung of its field ladder. ${refChip({ kind: 'reference' })} Leading institutions' own standards, placed on the rungs of a field or skill ladder.</p>
${searchBox({ mode: 'all', scope: 'all-ladders', empty: 'all-empty', status: 'all-status', label: 'Search the ladders', action: '/ladders/', kinds: true, alt: 'skill-az' })}
<nav class="famjump" aria-label="Categories" data-hide-flat>${shownFamilies.map((f) => `<a href="#${f.slug}">${familyImg(f, 24)}${esc(f.name)}</a>`).join('')}</nav>
<p class="hint" id="all-empty" hidden>No ladder matches that yet. <a href="/contribute/new-ladder/">Propose a new one</a>.</p>
${RUNG_HITS_HTML.replace(`data-src="${RUNG_INDEX_SRC}"`, `data-src="${RUNG_INDEX_MARK}"`)}
<div id="all-ladders" data-words="${LADDER_INDEX_MARK}">${shownFamilies.map((f) => `<section class="family" id="${f.slug}" data-group aria-labelledby="h-${f.slug}"><h2 id="h-${f.slug}">${familyImg(f, 36)}${esc(f.name)} <span class="count">${[f.fields.length ? plural(f.fields.length, 'field', 'field') : '', f.skillCount ? plural(f.skillCount, 'skill', 'skill') : '', f.coming && f.coming.length ? `${f.coming.length} coming` : ''].filter(Boolean).join(' · ')}</span></h2>
${familyBody(f)}</section>`).join('')}</div>
<section id="skill-az" class="skill-az" hidden aria-labelledby="h-skill-az"><h2 id="h-skill-az">Skill ladders, A to Z</h2><ul class="chips loose">${ladders.filter((l) => l.size === 'skill').sort(byName).map((l) => `<li data-item>${skillChip(l)}</li>`).join('')}</ul></section>
${comingLadders.length ? `<p class="hint">${comingLadders.length} ladders in the <a href="${REPO}/blob/main/catalog/catalog.csv">catalog</a> are coming and not written yet. Requests are anonymous and counted only as totals; they help decide which are written first. To write one, <a href="/contribute/new-ladder/">propose it</a>.</p>` : ''}
<script>${SEARCH_JS}</script><script>${RUNG_SEARCH_JS}</script>${comingLadders.length ? `<script>${REQUEST_JS}</script>` : ''}` }));
// /search/rungs.json: every rung title, fetched by /ladders/ only when someone searches (site/rung-search.mjs).
fs.mkdirSync(path.join(out, 'search'), { recursive: true });
writeSearchIndex('rungs.json', JSON.stringify(buildRungIndex(ladders)), RUNG_INDEX_MARK, ['ladders']);
// /search/ladders.json: the home page's search rows, fetched only when someone searches there (site/ladder-search.mjs).
// Icons point into /icons/sprite.svg, so each one used here is added to the file.
const spriteIdOf = (rel) => { const drawing = svgIcon(rel, 0).match(/^<svg class="ico" width="0" height="0" aria-hidden="true" focusable="false"([\s\S]*)<\/svg>$/)[1]; spriteUsed.add(drawing); return spriteIds.get(drawing); };
writeSearchIndex('ladders.json', JSON.stringify(buildLadderIndex(ladders, { text: (l) => uniqueWords(searchWords(l)), icon: (l) => spriteIdOf(`${iconFor(l)}.svg`) })), LADDER_INDEX_MARK, ['', 'ladders']);

// ---------- rung-page pieces ----------
// Safety tiers: an entry without a tier, or with tier "gate", is a Safety Gate; tier "note" is a parent note.
const isGate = (s) => (s.tier || 'gate') === 'gate';
const gatesOf = (r) => (r.safety || []).filter(isGate);
const notesOf = (r) => (r.safety || []).filter((s) => !isGate(s));
const isGated = (r) => gatesOf(r).length > 0;
// Authored ladders with can-dos get a printable mentor guide at /ladders/<id>/mentor-guide/.
const hasGuide = (l) => l.kind !== 'reference' && l.rungsData.some((r) => (r.can_dos || []).length);
const rungPos = (l, r) => l.size === 'skill' ? `Rung ${r.order}` : `Rung ${r.rung}`;
// A prerequisite or next entry ({ladder, rung}) as a link with words.
const rungRef = (ref, here) => {
  const L = byId[ref.ladder];
  const label = (R) => L.id === here.id ? `${rungPos(L, R)}: ${R.title}` : (L.size === 'skill' ? `${L.name}: ${R.title}` : `${L.name} ${R.rung}`);
  if (!L) return esc(`${String(ref.ladder).replace(/-/g, ' ')} ${ref.rung} (coming later)`);
  const R = L.rungsData.find((x) => x.key === String(ref.rung) || x.rung === ref.rung);
  if (!R) return esc(`${L.name} ${ref.rung}`);
  return `<a href="/ladders/${L.id}/${R.key}/">${esc(label(R))}</a>`;
};
// Skill ladders: a short numbered track, current rung filled.
const stepTrack = (l, cur) => `<ol class="steps-track" aria-label="${esc(l.name)} rungs">${l.rungsData.map((x) => `<li${x === cur ? ' class="on"' : ''}><a href="/ladders/${l.id}/${x.key}/"${x === cur ? ' aria-current="page"' : ''}><span class="dot" aria-hidden="true">${x.order}</span><span class="sname">${vh(`Rung ${x.order}: `)}${esc(x.title)}</span></a></li>`).join('')}</ol>`;
const noteBadge = (why) => `<div class="gate-badge note-badge"><p><span class="gate-label">${ui('safety', 20)}Parent note</span> ${inline(why)}</p></div>`;
const gateBadge = (why) => {
  const [core, ...more] = splitSentences(why);
  const rest = more.join(' ');
  const fold = wordCount(rest) > 12;
  return `<div class="gate-badge"><p><span class="gate-label">${ui('safety-gate', 20)}Safety Gate</span> ${inline(fold ? core : why)}</p>${fold ? `<details class="more"><summary>More<span class="vh"> about this Safety Gate</span></summary><p>${inline(rest)}</p></details>` : ''}</div>`;
};
// Credentials: drop "None…" sections and the repeated proposal sentence; each item gets a small "proposal" tag.
const PROPOSAL_SENTENCE = /\s*Credential mappings are proposals[^.]*\./g;
const PROPOSAL_PAREN = /\s*\((?:a )?proposals?(?:[;,][^)]*| until[^)]*)?\)/gi;
const credentialItems = (text) => {
  const t = String(text || '').replace(PROPOSAL_SENTENCE, '').trim();
  const items = [];
  for (const block of t.split(/\n\s*\n/)) {
    const lines = block.split('\n').map((x) => x.trim()).filter(Boolean);
    const listed = lines.filter((x) => /^[-*]\s+/.test(x)).map((x) => x.replace(/^[-*]\s+/, ''));
    if (listed.length) items.push(...listed);
    else if (lines.length && !/^None\b/i.test(lines[0])) items.push(lines.join(' '));
  }
  return items.map((x) => x.replace(PROPOSAL_PAREN, '').replace(/\s+\./g, '.').replace(/\.{2,}/g, '.').trim()).filter(Boolean);
};
const PROPOSAL_TAG = '<span class="tag prop" title="A proposal until the issuer or a Ladder Maintainer confirms it">proposal</span>';
// Ways to learn point off the site, so they open in a new tab and say so.
const extLink = (url, text) => `<a href="${esc(url)}" target="_blank" rel="noopener">${text}${ui('external-link', 14)}${vh(' (opens in a new tab)')}</a>`;
const waysList = (ws) => `<ul class="ways">${ws.map((w) => { const k = KIND_LABEL[w.kind] ? w.kind : 'website'; return `<li><span class="kind" title="${esc(KIND_LABEL[w.kind] || w.kind)}">${ui(`kind-${k}`, 20)}${vh(`${esc(KIND_LABEL[w.kind] || w.kind)}: `)}</span><span>${w.url ? extLink(w.url, esc(w.title)) : esc(w.title)}${w.sponsor ? ' <span class="tag">sponsor</span>' : ''}</span></li>`; }).join('')}</ul>`;
// Every way to learn across a ladder's rungs, once each (skill ladder pages).
const ladderWays = (l) => { const seen = new Set(); return l.rungsData.flatMap((r) => r.ways_to_learn || []).filter((w) => { const k = w.url ? w.url.replace(/\/+$/, '') : `title:${(w.title || '').toLowerCase()}`; if (seen.has(k)) return false; seen.add(k); return true; }); };
// Secondary sections fold into accordions so the can-dos and the rung list lead. The heading stays a real h2.
const accordion = (id, icon, text, body, meta = '') => `<details class="acc" id="${id}"><summary><h2 id="${id}-h">${ui(icon, 24)}<span>${text}</span></h2>${meta ? `<span class="acc-meta">${meta}</span>` : ''}</summary><div class="acc-body">${body}</div></details>`;
// The rung list on a ladder page: each rung is one whole-row link card beside its number.
// Rung list on a ladder page, drawn as a ladder: the top rung first, down to the first. A marker sits under the first-job rung: job ready from there up.
const rungList = (l) => {
  const rs = [...l.rungsData].reverse();
  const job = firstJob(l);
  return `<ol class="ladderviz">${rs.map((r) => `<li id="rung-${r.key}"><span class="rnum" aria-hidden="true">${rungLabel(l, r)}</span><a class="rcard" href="/ladders/${l.id}/${r.key}/"><span class="rbody"><b class="rtitle">${vh(`${rungPos(l, r)}: `)}${esc(r.title)}${isGated(r) ? `<span class="gmark" title="Has a Safety Gate">${ui('safety-gate', 18)}${vh(' (has a Safety Gate)')}</span>` : ''}${isFirstJob(l, r.rung) ? ` ${FIRST_JOB_TAG}` : ''}</b><span class="sum">${esc(summaryOf(r))}</span></span>${ui('chevron-right', 20)}</a></li>${job && r.rung === job.rung ? `<li class="jobmark"><span class="jmtext">${ui('first-job', 16)}Job ready from about rung ${job.rung} up</span></li>` : ''}`).join('')}</ol>`;
};
// Jump links above the rung list, for long lists on phones: the top rung, the first-job rung, the first rung.
const rungJump = (l) => {
  const rs = l.rungsData;
  if (rs.length < 6) return '';
  const top = rs[rs.length - 1], first = rs[0], job = firstJob(l);
  const link = (href, text) => `<a href="${href}">${text}</a>`;
  return `<nav class="rjump" aria-label="Jump to a rung">${link(`#rung-${top.key}`, `${ui('star', 16)}Top: ${rungPos(l, top)}`)}${job ? link(`#rung-${rs.find((r) => r.rung === job.rung).key}`, `${ui('first-job', 16)}First job: Rung ${job.rung}`) : ''}${link(`#rung-${first.key}`, `${ui('chevron-down', 16)}Start: ${rungPos(l, first)}`)}</nav>`;
};
// The top of a rung page: the rung number, big, with the ladder's own icon in a circle on its corner, beside the title.
const rungHead = (l, r, tag = 'h1') => `<div class="rhead"><span class="rmark" aria-hidden="true"><span class="rbig${String(rungLabel(l, r)).length > 2 ? ' wide' : ''}">${rungLabel(l, r)}</span><span class="rico">${iconImg(l, 30)}</span></span><div><p class="rpos">${ui(l.size === 'skill' ? 'ladder-skill' : 'ladder-field', 20)}<span>${l.size === 'skill' ? `Rung ${r.order} of ${l.rungsData.length}` : `Rung ${r.rung} of 100 · ${zoneOf(r.rung)}`}</span>${draftChip(l)}</p>
<${tag}>${esc(r.title)}</${tag}></div></div>`;
const secHead = (id, icon, text, extra = '') => `<div class="sechead"><h2 id="${id}">${ui(icon, 24)}${text}</h2>${extra}</div>`;
const RUNG_JS = `
(function(){
  var b=document.querySelector('[data-show-checks]'), ds=document.querySelectorAll('details.check');
  if(b&&ds.length){b.hidden=false;b.addEventListener('click',function(){var open=b.getAttribute('aria-pressed')!=='true';[].forEach.call(ds,function(d){d.open=open});b.setAttribute('aria-pressed',open?'true':'false');b.lastChild.textContent=open?'Hide all mentor checks':'Show all mentor checks'})}
  var all=function(){return document.querySelectorAll('details')};
  window.addEventListener('beforeprint',function(){[].forEach.call(all(),function(d){d.setAttribute('data-was',d.open?'1':'0');d.open=true})});
  window.addEventListener('afterprint',function(){[].forEach.call(all(),function(d){if(d.hasAttribute('data-was')){d.open=d.getAttribute('data-was')==='1';d.removeAttribute('data-was')}})});
  var reveal=function(){var h=location.hash.slice(1),el;try{el=h&&document.getElementById(decodeURIComponent(h))}catch(x){}for(var d=el&&el.closest('details.acc');d;d=d.parentElement&&d.parentElement.closest('details.acc'))d.open=true};
  reveal();window.addEventListener('hashchange',reveal);
  var live=document.getElementById('copy-status');
  [].forEach.call(document.querySelectorAll('[data-copy]'),function(a){a.addEventListener('click',function(e){
    var id=a.getAttribute('data-copy'); if(!(navigator.clipboard&&navigator.clipboard.writeText)) return;
    e.preventDefault();
    navigator.clipboard.writeText(id).then(function(){try{history.replaceState(null,'','#'+id)}catch(x){}a.setAttribute('data-copied','');if(live)live.textContent='Copied '+id;setTimeout(function(){a.removeAttribute('data-copied')},1600)},function(){location.hash=id});
  })});
})();`;

// Version line and citation (institution-ready): the date is the newest CHANGELOG entry's.
// Breadcrumb trail for search engines, matching the visible one (Ladders / ladder / this page).
const ladderCrumbs = (l, here) => breadcrumbs([['Ladders', '/ladders/'], [l.name, here ? `/ladders/${l.id}/` : ''], ...(here ? [[here, '']] : [])]);
const lastUpdated = (l) => (String(l.changelog || '').match(/^##\s.*?(\d{1,2} [A-Z][a-z]+ \d{4})/m) || [])[1] || '';
const ladderKindLabel = (l) => `${l.kind === 'reference' ? 'reference ' : ''}${l.size === 'skill' ? 'skill' : 'field'} ladder`;
const citation = (l) => `First Rungs. ${l.name} (${ladderKindLabel(l)}), version ${l.version}. ${(lastUpdated(l).match(/\d{4}$/) || ['2026'])[0]}. https://firstrungs.org/ladders/${l.id}/. CC BY 4.0.`;
// Field ladder pages lead with the top: rung 100 and what reaching it opens up, then the climb.
const masteryBlock = (l) => {
  const top = l.size === 'field' ? l.rungsData.find((r) => r.rung === 100) : null;
  if (!top) return '';
  return `<section class="mastery" aria-labelledby="mastery-h"><p class="eyebrow">Rung 100 · master level</p><h2 id="mastery-h">What mastery looks like</h2>
<p class="mtitle"><a href="/ladders/${l.id}/${top.key}/">${esc(top.title)}</a></p><p>${esc(summaryOf(top))}</p>
${l.article ? `<p class="mopen">${ui('next', 20)}<span><a href="/ladders/${l.id}/opportunities/"><b>What reaching 100 opens up</b></a>: jobs, pay, growth and how AI is changing the first rungs, with every number cited.</span></p>` : ''}</section>`;
};
// Field ladder pages: the habits people who master the field tend to share (ladder.yaml who_masters, docs/WHO-MASTERS.md).
// Work Values come from an older O*NET release than the rest (catalog/field-traits.csv values_release), so the credit names both.
const valuesRelease = (() => {
  const f = path.join(root, 'catalog', 'field-traits.csv');
  if (!fs.existsSync(f)) return {};
  const [head, ...rows] = fs.readFileSync(f, 'utf8').trim().split(/\r?\n/);
  const cols = splitCsvRow(head); const iId = cols.indexOf('id'); const iV = cols.indexOf('values_release');
  return iV < 0 ? {} : Object.fromEntries(rows.filter(Boolean).map((r) => { const v = splitCsvRow(r); return [v[iId], v[iV]]; }));
})();
const whoMastersBlock = (l) => {
  const w = l.size === 'field' ? l.who_masters : null;
  if (!w || !Array.isArray(w.habits) || !w.habits.length) return '';
  const rel = String(w.basis?.onet_release || '');
  const vrel = valuesRelease[l.id] && valuesRelease[l.id] !== rel ? valuesRelease[l.id] : '';
  // O*NET's attribution terms (onetcenter.org/license_db.html), short form: release, USDOL/ETA, CC BY 4.0, trademark, modification note.
  const credit = w.basis?.method === 'onet-careers' && rel
    ? `Based on the <a href="https://www.onetcenter.org/database.html">O*NET&reg; ${esc(rel)} Database</a>${vrel ? ` (Work Values from ${esc(vrel)})` : ''} by the U.S. Department of Labor, Employment and Training Administration (USDOL/ETA), used under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. First Rungs averaged the careers this field leads to and wrote the results in its own words; USDOL/ETA has not approved, endorsed or tested these changes. O*NET&reg; is a trademark of USDOL/ETA.`
    : 'Written by First Rungs from the habits this ladder\'s own rungs ask for, because no set of careers describes the field well.';
  return `<section class="whomasters" id="who-masters" aria-labelledby="who-h"><h2 id="who-h">Who masters this field</h2>
<p>${esc(String(w.summary).trim())}</p>
<ul class="habits">${w.habits.map((h) => `<li><b>${esc(h.habit)}.</b> ${esc(h.how_it_grows)}</li>`).join('')}</ul>
<p class="hint">${credit} <a href="${REPO}/blob/main/docs/WHO-MASTERS.md">How this is written</a></p></section>`;
};
// Rung-page pieces, shared with /design-system/ so its examples are the real markup.
const rungNav = (l, r, prev, next) => {
  const sameKey = (ref, x) => x && ref.ladder === l.id && (String(ref.rung) === x.key || ref.rung === x.rung);
  const buildsOn = (r.prerequisites || []).filter((p) => !sameKey(p, prev)).map((p) => rungRef(p, l));
  const leadsTo = (r.next || []).filter((p) => !sameKey(p, next)).map((p) => rungRef(p, l));
  const pnLink = (x, rel) => `<a class="pn-${rel}" rel="${rel}" href="/ladders/${l.id}/${x.key}/">${ui('chevron-right', 20)}<span><small>${rel === 'prev' ? 'Back' : 'Next'} · ${rungPos(l, x)}</small>${esc(x.title)}</span></a>`;
  return `<nav class="rnav" aria-label="Where this rung sits on the ${esc(l.name)} ladder">
${l.size === 'field' ? rungTrack(l, r.rung) : stepTrack(l, r)}
<div class="pn">${prev ? pnLink(prev, 'prev') : '<span></span>'}${next ? pnLink(next, 'next') : '<span></span>'}</div>
${buildsOn.length ? `<p class="rel">${ui('prerequisites', 20)}<span><b>Builds on</b> ${buildsOn.join(' · ')}</span></p>` : ''}${leadsTo.length ? `<p class="rel">${ui('next', 20)}<span><b>Leads to</b> ${leadsTo.join(' · ')}</span></p>` : ''}</nav>`;
};
const allWays = loadWays(root), climbWays = waysByRung(allWays);
const waysOn = (l, r) => ((r.safety || []).length ? [] : waysFor(climbWays, l.id, r.key));
// The review form asks about each activity once, at the ladder's first rung that lists it.
const waysAskedAt = (l, r) => { const id = waysOn(l, r)[0]?.id; return id ? l.rungsData.find((x) => waysOn(l, x).some((w) => w.id === id)).key : r.key; };
const canDosSection = (r, l) => {
  const cds = r.can_dos || [];
  const gates = new Map(gatesOf(r).map((s) => [s.can_do, s.why]));
  const notes = new Map(notesOf(r).map((s) => [s.can_do, s.why]));
  const checks = [...new Set(cds.map((c) => c.mentor_check).filter(Boolean))];
  const sharedCheck = checks.length === 1 && cds.length > 1 ? checks[0] : null;
  const card = (c) => `<li class="cando" id="${esc(c.id)}"><p class="cdtext">${inline(c.text)}</p><a class="cid" href="#${esc(c.id)}" data-copy="${esc(c.id)}" title="Copy can-do ID: ${esc(c.id)}"><span aria-hidden="true">#</span>${vh(`Copy can-do ID ${esc(c.id)}`)}</a>
${gates.has(c.id) ? gateBadge(gates.get(c.id)) : ''}${notes.has(c.id) ? noteBadge(notes.get(c.id)) : ''}${c.mentor_check && !sharedCheck ? `<details class="check"><summary>${ui('mentor-check', 20)}How a mentor checks it</summary><p>${inline(c.mentor_check)}</p></details>` : ''}</li>`;
  return cds.length ? `<section class="candos" aria-labelledby="cd-h">${secHead('cd-h', 'can-dos', 'Can-dos', checks.length && !sharedCheck ? `<button type="button" class="showall" data-show-checks hidden aria-pressed="false">${ui('mentor-check', 20)}<span>Show all mentor checks</span></button>` : '')}
${['head', 'hands', 'heart'].filter((f) => cds.some((c) => c.facet === f)).map((f) => `<div class="fblock ${f}"><h3>${ui(`facet-${f}`, 28)}<span>${FACET[f]} <small>${FACET_LONG[f]}</small></span></h3><ul class="cdlist">${cds.filter((c) => c.facet === f).map(card).join('')}</ul></div>`).join('')}
${sharedCheck ? `<p class="shared-check">${ui('mentor-check', 20)}<span><b>How a mentor checks it</b> ${inline(sharedCheck)}</span></p>` : ''}
<p class="hint">Record these can-dos in <a href="/apps/">the First Rungs web app</a>${APP_SOON}. Parents check rungs up to 30 themselves; above 30, you ask a mentor you trust to check them.${l && hasGuide(l) ? ` <a href="/ladders/${l.id}/mentor-guide/#${esc(cds[0].id)}">Mentor guide for the whole ladder</a>` : ''}</p></section>` : '';
};
const tellSection = (l, r) => {
  const secs = bodySections(r.body);
  const sec = (t) => (secs.find((x) => x.title === t) || {}).text || '';
  const isRef = l.kind === 'reference';
  let evidence = sec('Evidence');
  if (isRef) evidence = evidence.replace(/\s*Read each level's description at its publisher[^.]*\./g, '').trim();
  const tellRows = [['looks-like', 'What it looks like', sec('What it looks like')], ['not-yet', 'Not yet', sec('Not yet')], ['evidence', 'Evidence', evidence]].filter((x) => x[2]);
  return tellRows.length ? accordion('tell', 'looks-like', 'How to tell', `<dl class="tell">${tellRows.map(([icon, label, text]) => `<div><dt>${ui(icon, 20)}${label}</dt><dd>${md(text, 2)}</dd></div>`).join('')}</dl>`, tellRows.map((x) => x[1]).join(' · ')) : '';
};
// Maintainers and expert reviewers of one ladder: consented people credited on it or with
// hand-written lines in its files. Maintainers get cards; expert reviewers get lighter rows.
const ladderPeople = (l) => {
  const lm = new Set(maintainerNames([l], { founders: [] }).map(nameKey));
  const lr = new Set(expertReviewerNames([l]).map(nameKey));
  const credited = new Set(contributorNames([l], { founders: [] }).map(nameKey));
  const list = ranked.map((p) => ({ p, here: p.ladders[l.id] || 0, rev: p.reviewedOn[l.id] || 0 }))
    .filter(({ p, here, rev }) => here > 0 || rev > 0 || credited.has(nameKey(p.name)))
    .sort((a, b) => b.rev - a.rev || b.here - a.here || a.p.name.localeCompare(b.p.name));
  const ms = list.filter(({ p }) => lm.has(nameKey(p.name)));
  const rs = list.filter(({ p, rev }) => !lm.has(nameKey(p.name)) && (rev > 0 || lr.has(nameKey(p.name))));
  if (!ms.length && !rs.length) return '';
  return `<h2 id="reviewers">Ladder Maintainers and expert reviewers</h2>
<p class="hint">Ordered by can-dos reviewed in this ladder, then by lines changed by hand in its files. <a href="/reviewers/">All Ladder Maintainers and expert reviewers</a></p>
${ms.length ? `<h3 class="subhead">Ladder Maintainers</h3><ul class="pgrid">${ms.map(({ p, here, rev }) => personCard(p, '', { lines: here, reviewed: rev })).join('')}</ul>` : ''}
${rs.length ? `<h3 class="subhead">Expert reviewers</h3><ul class="rvlist">${rs.map(({ p, here, rev }) => reviewerItem(p, { lines: here, reviewed: rev })).join('')}</ul>` : ''}`;
};
// Founder and Lead Maintainer (ruled 6 Dec 2026): one short line on every ladder page, linking to /about.
const LEAD_DUTY = 'recruits the Ladder Maintainers of every field and keeps each ladder in the hands of the field\'s most qualified people';
const LEAD_LINE = `<p class="hint leadline">${ui('nominate', 16)}<span>Lead Maintainer: <a href="/about/#lead-maintainer">${esc(LEAD_MAINTAINER.name)}</a>, who recruits this ladder's maintainers.</span></p>`;
const mentorProgramsBlock = (l) => {
  const fam = families.find((f) => f.name === l.family);
  if (!fam || !mentorPrograms.length) return '';
  const { own, every } = programsFor(fam.slug);
  return `<section class="mprog-sec" aria-labelledby="mprog-h"><h2 id="mprog-h">${ui('mentor-check', 24)}Find a mentor program</h2>
<p>The parent is the first mentor. When your child is ready for more, established programs that screen their own adults can help: ${plural(own.length, 'program works', 'programs work')} in ${esc(fam.name.toLowerCase())}, and ${plural(every.length, 'program serves', 'programs serve')} every field. <a href="${programsHref(fam.slug)}">See the ${esc(fam.name)} programs</a>.</p>
<p class="hint">First Rungs links to programs. It never matches, screens or endorses any person.</p></section>`;
};
const credsList = (creds) => `<ul class="creds">${creds.map((x) => `<li>${inline(x)} ${PROPOSAL_TAG}</li>`).join('')}</ul>`;
for (const l of ladders) {
  const rs = l.rungsData;
  const ct = countsTowardText(l, { links: true });
  const refNote = l.kind === 'reference' ? `<p class="hint">First Rungs writes no can-dos here: we place leading institutions' levels on our 0 to 100 scale and point to them.</p>` : '';
  const gatedRungs = rs.filter(isGated);
  const hasCreds = rs.some((r) => credentialItems((bodySections(r.body).find((x) => x.title === 'Credentials') || {}).text).length);
  const sources = l.sources || [];
  const people = l.contributors_and_reviewers || [];
  const experts = expertReviewerNames([l]).length;
  const updated = lastUpdated(l);
  write(`ladders/${l.id}`, page({ title: l.name, desc: l.summary, ld: [ladderLd(l, { rungs: rs.map((r) => ({ key: r.key, title: r.title })), updated }), ladderCrumbs(l)], crumbs: `${HOME} / <a href="/ladders/">Ladders</a>`, body: `
${draftBanner(l)}<div class="lhead ${l.size === 'skill' ? 'skill' : 'field'}"><span class="tile big">${iconImg(l, l.size === 'skill' ? 40 : 56)}</span><div>${tags(l)}<h1>${esc(l.name)}</h1></div></div>
<p class="xcount">${ui('nominate', 20)}<span><b>${n(experts)}</b> expert ${experts === 1 ? 'reviewer' : 'reviewers'}${l.status === 'draft' ? '' : ` · <a href="/ladders/${l.id}/review/">Review this ladder</a>`}</span></p>
${expertCta(l)}${l.size === 'skill' ? `<p class="skillof">${ui('next', 20)}<span>${ct ? `Counts toward ${ct}` : `${rs.length} named rungs`}</span></p>` : ''}<p class="lede">${esc(l.summary)}</p>
<p class="hint lver">Version ${esc(l.version)}${updated ? ` · Last updated ${esc(updated)}` : ''} · <a href="#cite">Cite this ladder</a></p>
${l.size === 'field' ? `<div class="reqrow">${requestButton('ladder', l.id, { label: 'I want this ladder' })}<p class="hint">A request tells First Rungs which fields people want most. Requests are anonymous and counted only as totals.</p></div>` : ''}
<section class="rungs-sec" aria-labelledby="rungs-h"><h2 id="rungs-h">The rungs</h2>
<p class="rungs-intro">${l.size === 'skill' ? `${rs.length} named rungs, the top rung first.` : `${rs.length} rungs, from 100, master level, down to 0.`} Open a rung to see ${l.kind === 'reference' ? `the standards placed there${ladderWays(l).length ? ' and ways to learn' : ''}` : (ladderWays(l).length ? 'its can-dos, how a mentor checks each one and ways to learn' : 'its can-dos and how a mentor checks each one')}.</p>
${gatedRungs.length ? `<p class="safety-line">${ui('safety', 20)}<span>Rungs marked ${ui('safety-gate', 16)}${vh('with the Safety Gate icon')} have a Safety Gate: a can-do a qualified adult confirms first. <a href="/safety/">About Safety Gates</a></span></p>` : ''}
${rungJump(l)}${rungList(l)}
${hasGuide(l) ? `<p class="hint">${ui('mentor-check', 16)}Mentors: <a href="/ladders/${l.id}/mentor-guide/">the mentor guide</a> puts every can-do and its check on one printable page.</p>` : ''}
${hasCreds ? `<p class="hint">${ui('credentials', 16)}Credentials named on the rungs are proposals until the issuer or a Ladder Maintainer confirms them.</p>` : ''}</section>
${l.size === 'field' ? rungTrack(l) : ''}${masteryBlock(l)}${whoMastersBlock(l)}${refNote}${standardsTable(l)}
${l.size === 'field' && l.kind !== 'reference' ? mentorProgramsBlock(l) : ''}
${l.article && l.size === 'skill' ? `<p><a href="/ladders/${l.id}/opportunities/"><strong>What finishing this ladder opens up</strong></a>: jobs, pay, growth and how AI is changing the first rungs, with every number cited.</p>` : ''}
${l.size === 'skill' && ladderWays(l).length ? accordion('ways', 'ways-to-learn', 'Ways to learn', `<p class="hint">Gathered from every rung of this ladder. Each rung page lists the ones for that rung.</p>${waysList(ladderWays(l))}`, plural(ladderWays(l).length, 'link', 'links')) : ''}
${l.size === 'field' && l.kind !== 'reference' ? videoAsk('ladder', l.id, l.name) : ''}
<h2>About this ladder</h2>
<details class="about"><summary>Why it matters</summary><p>${esc(l.why_it_matters)}</p></details>
<details class="about"><summary>Scope</summary><p>${esc(l.scope)}</p></details>
${sources.length ? `<details class="about"><summary>Sources consulted <span class="count">(${sources.length})</span></summary><p class="hint">Cited, never copied.</p><ul>${sources.map((s) => `<li><a href="${esc(s.url)}">${esc(s.title)}</a> (${esc(s.publisher)})</li>`).join('')}</ul></details>` : ''}
<details class="about"><summary>Credits <span class="count">(${people.length + (l.maintainers || []).length})</span></summary><ul>${people.map((c) => `<li>${esc(c.name)}, ${esc(c.role)}</li>`).join('')}</ul><p><strong>Ladder Maintainers:</strong> ${(l.maintainers || []).length ? l.maintainers.map((m) => esc(typeof m === 'string' ? m : m?.name)).join(', ') : 'none yet; we are looking for them.'}</p></details>
<details class="about"><summary>Changelog <span class="count">· v${esc(l.version)}</span></summary>${l.changelog ? md(l.changelog, 1) : ''}<p class="hint">Developers: <a href="${REPO}/tree/main/ladders/${l.id}">source files</a> and <a href="/developers/">file format</a>.</p></details>
<h2 id="cite">Cite this ladder</h2><p class="cite">${esc(citation(l))}</p>
<p class="hint"><a href="/feed/v1/ladders/${l.id}.json" download="${l.id}.json">Download JSON</a>: the whole ladder in one file, free to reuse under the <a href="/license/">license</a>.</p>
<p class="hint">Cite the version you used. Can-do IDs do not change within a major version; see <a href="/glossary/#version">versions</a> and <a href="/how-it-works/#programs">For schools and programs</a>.</p>
<h2>Help improve it</h2><p class="helprow"><a href="/ladders/${l.id}/review/">${ui('contribute', 20)}Review this ladder</a><a href="/contribute/suggest/?ladder=${l.id}">${ui('contribute', 20)}Suggest a change</a><a href="/contribute/nominate/?ladder=${l.id}">${ui('nominate', 20)}Nominate an expert</a></p>
${LEAD_LINE}
${ladderPeople(l)}
<script>${RUNG_JS}</script>${l.size === 'field' ? `<script>${REQUEST_JS}</script>` : ''}` }));

  if (l.article) {
    // articles/<id>.md → /ladders/<id>/opportunities/. Chart lines `![alt](data/<id>/<chart>.svg)` are inlined as SVG.
    const src = String(l.article.content).replace(/^# .*\n/m, '');
    const figs = [];
    const text = src.replace(/^!\[([^\]]*)\]\((data\/[a-z0-9-]+\/[a-z0-9-]+\.svg)\)\s*$/gm, (m, alt, rel) => {
      const f = path.join(root, 'articles', rel);
      if (!fs.existsSync(f)) throw new Error(`articles/${l.id}.md: missing chart ${rel}`);
      figs.push(`<figure class="chart" aria-label="${esc(alt)}">${themeSvg(fs.readFileSync(f, 'utf8'))}</figure>`);
      return `\n@@FIG${figs.length - 1}@@\n`;
    });
    const html = md(text, 0).replace(/<p>@@FIG(\d+)@@<\/p>/g, (m, n) => figs[n]);
    const title = l.article.data.title || `What ${l.name} opens up`;
    write(`ladders/${l.id}/opportunities`, page({ ld: [ladderCrumbs(l, title)], title, desc: `Jobs, pay, growth and how AI is changing the first rungs: what the ${l.name} ladder opens up.`, crumbs: `${HOME} / <a href="/ladders/">Ladders</a> / <a href="/ladders/${l.id}/">${esc(l.name)}</a>`, body: `
${l.article.data.status === 'draft' ? `<div class="banner">${ui('status-draft', 20)}<p><strong>Draft.</strong> Numbers as of ${esc(l.article.data.numbers_as_of || '')}. Not yet reviewed by named experts. Work in this field? <a href="/contribute/nominate/?ladder=${l.id}">Offer to review it</a>.</p></div>` : ''}<h1>${esc(title)}</h1><p class="lede">Jobs, pay, growth and how AI is changing the first rungs: what the ${esc(l.name)} ladder opens up.</p><div class="article">${html}</div>
${l.size === 'field' ? `<p class="actions"><a class="btn secondary" href="/compare/?l=${l.id}">Compare ${esc(l.name)} with other fields</a></p>\n` : ''}<p class="hint"><a href="/ladders/${l.id}/">Back to the ${esc(l.name)} ladder</a> · <a href="${REPO}/tree/main/articles/data/${l.id}">Chart data (CSV)</a></p>` }));
  }

  rs.forEach((r, i) => {
    const prev = rs[i - 1], next = rs[i + 1];
    const gates = new Map(gatesOf(r).map((s) => [s.can_do, s.why]));
    const noted = new Set(notesOf(r).map((s) => s.can_do));
    const secs = bodySections(r.body);
    const sec = (t) => (secs.find((x) => x.title === t) || {}).text || '';
    const isRef = l.kind === 'reference';
    const stds = standardsOf(l);

    // Lede: reference rungs drop the "X, Y and Z sit here" sentence, which the standards table below shows.
    let lede = summaryOf(r);
    if (isRef && stds.length) lede = splitSentences(lede).filter((x) => !/\bsits? (?:about )?here\b/.test(x)).join(' ') || lede;

    // Navigator: position, track, prev/next, builds on, leads to.
    const nav = rungNav(l, r, prev, next);

    // Can-dos, grouped Head / Hands / Heart.
    const canDos = canDosSection(r, l);

    // Reference rungs: standards and credentials in one table, the caveat once.
    const refTable = isRef && (stds.length || (r.credentials || []).length) ? `<section aria-labelledby="std-h">${secHead('std-h', 'credentials', 'Standards and credentials at this rung')}
${tableWrap(`<table class="stdtable"><tr><th scope="col">Standard or exam</th><th scope="col">At this rung</th></tr>${stds.map((s) => { const ms = levelsAt(s, r.rung); return `<tr><td><a href="${esc(s.url)}">${esc(s.name)}</a></td><td>${ms.length ? ms.map((m) => `${levelLink(s, m)}${m.note ? ` <span class="hint">(${inline(m.note)})</span>` : ''}`).join('; ') : '<span class="hint">no level here</span>'}</td></tr>`; }).join('')}${(r.credentials || []).map((c) => `<tr><td>${c.url ? `<a href="${esc(c.url)}">${esc(c.credential)}</a>` : esc(c.credential)}</td><td><span class="hint">Credential from</span> ${esc(c.issuer)}</td></tr>`).join('')}</table>`, 'Standards and credentials at this rung')}
<p class="hint">Placements are First Rungs' own; read each level's description at its publisher.</p></section>` : '';

    // How to tell: looks like, not yet, evidence, as three labelled rows.
    const tell = tellSection(l, r);

    // Any other sections the rung file carries (Beyond 100, Shared ground…), as written.
    const KNOWN = new Set(['Summary', 'What it looks like', 'Not yet', 'Evidence', 'How a mentor checks it', 'Safety', 'Credentials']);
    const extra = secs.filter((x) => !KNOWN.has(x.title)).map((x) => `<h2>${inline(x.title)}</h2>${md(x.text)}`).join('\n');

    // Safety: gates live on their can-dos; the section keeps rung-specific prose and one pointer.
    const idLine = /^\s*[-*]\s+`([^`]+)`:\s*/;
    const safetyProse = sec('Safety').split('\n').filter((ln) => { const m = ln.match(idLine); return !(m && (gates.has(m[1]) || noted.has(m[1]))); })
      .map((ln) => ln.replace(idLine, '- ')).join('\n')
      .replace(/\s*These are Safety Gates: a qualified adult confirms the can-do before the learner does it on their own\./g, '').trim();
    let safety;
    if (gates.size) {
      safety = accordion('safety', 'safety', 'Safety', `<div class="safety"><p class="safety-line">${ui('safety-gate', 20)}<span>${gates.size === 1 ? 'One can-do here has' : `${gates.size} can-dos here have`} a Safety Gate, marked above: a qualified adult confirms ${gates.size === 1 ? 'it' : 'them'} first. <a href="/safety/">About Safety Gates</a></span></p>${safetyProse ? md(safetyProse) : ''}</div>`, `${ui('safety-gate', 16)}${gates.size === 1 ? '1 Safety Gate' : `${gates.size} Safety Gates`}`);
    } else {
      const boiler = /^None\b/i.test(safetyProse);
      const short = safetyProse && !boiler && wordCount(safetyProse) <= 24 && !/\n/.test(safetyProse);
      safety = accordion('safety', 'safety', 'Safety', `<p class="safety-line">${ui('safety', 20)}<span>${short ? `${inline(safetyProse)} ` : ''}No Safety Gate on this rung; adults still supervise. <a href="/safety/">Read Safety</a></span></p>${safetyProse && !short ? md(safetyProse) : ''}`, safetyProse && !short && !boiler ? 'No Safety Gate · notes for this rung inside' : 'No Safety Gate');
    }

    // Credentials (authored): only when something is mapped; each item tagged as a proposal.
    const creds = isRef ? [] : credentialItems(sec('Credentials'));
    const credentials = creds.length ? accordion('credentials', 'credentials', 'Credentials', credsList(creds), plural(creds.length, 'proposal', 'proposals')) : '';
    const ways = (r.ways_to_learn || []).length ? accordion('ways', 'ways-to-learn', 'Ways to learn', waysList(r.ways_to_learn), plural(r.ways_to_learn.length, 'link', 'links')) : '';

    write(`ladders/${l.id}/${r.key}`, page({ title: `${l.name}: ${r.title}`, desc: summaryOf(r), ld: [rungLd(l, r, { summary: summaryOf(r), canDos: isRef ? [] : (r.can_dos || []).map((c) => c.text).filter(Boolean) }), ladderCrumbs(l, r.title)], crumbs: `${HOME} / <a href="/ladders/">Ladders</a> / <a href="/ladders/${l.id}/">${esc(l.name)}</a>`, body: `
${rungHead(l, r)}${isFirstJob(l, r.rung) ? `<p class="firstjob">${ui('first-job', 20)}<span><b>First job.</b> ${esc(firstJobText(l))} <a href="/glossary/#first-job">About first jobs</a></span></p>` : ''}${l.size === 'skill' && countsTowardText(l) ? `<p class="skillof">${ui('next', 20)}<span>${esc(l.name)} counts toward ${countsTowardText(l, { links: true })}</span></p>` : ''}<p class="lede">${esc(lede)}</p>
${nav}
${refTable}${canDos}${tell}${extra}${safety}${credentials}${waysSection(waysOn(l, r), { esc, accordion, plural, reviewUrl: `/ladders/${l.id}/review/#ways-${waysAskedAt(l, r)}` })}${ways}
<p class="helpline">${ui('contribute', 20)}<span>Something wrong? <a href="/contribute/suggest/?ladder=${l.id}&amp;rung=${encodeURIComponent(l.size === 'skill' ? r.title : String(r.rung))}">Suggest a change</a> · <a href="/ladders/${l.id}/review/">Review this ladder</a></span></p>
<p class="vh" id="copy-status" role="status" aria-live="polite"></p>
<script>${RUNG_JS}</script>` }));
  });
}

// ---------- mentor guides: /ladders/<id>/mentor-guide/ (authored ladders with can-dos) ----------
// The whole ladder as one printable checklist: every can-do, its one-line mentor check, its ID and any Safety Gate,
// generated from the rung files. Nothing is recorded here; families record checks in an app of their choosing.
// The parent ceiling (docs/LEARNER-RECORD.md section 3): field rungs up to 30; a skill ladder whose counts_toward rungs are all 30 or lower (or none).
const skillParentOk = (l) => (l.counts_toward || []).every((c) => Number(c.rung) <= 30);
const parentCanCheck = (l, r) => (l.size === 'skill' ? skillParentOk(l) : r.rung <= 30);
const PRINT_JS = `(function(){var b=document.querySelector('[data-print]');if(b){b.hidden=false;b.addEventListener('click',function(){window.print()})}})();`;
const guideRung = (l, r) => {
  const cds = r.can_dos || [];
  const gates = new Map(gatesOf(r).map((s) => [s.can_do, s.why]));
  const notes = new Map(notesOf(r).map((s) => [s.can_do, s.why]));
  const checks = [...new Set(cds.map((c) => c.mentor_check).filter(Boolean))];
  const shared = checks.length === 1 && cds.length > 1 && cds.every((c) => c.mentor_check === checks[0]) ? checks[0] : null;
  const label = l.size === 'skill' ? `Rung ${r.order}` : `Rung ${r.rung}`;
  const item = (c) => `<li class="mg-item" id="${esc(c.id)}"><span class="mg-box" aria-hidden="true"></span><div class="mg-body"><p class="mg-cd"><span class="facet ${c.facet}">${ui(`facet-${c.facet}`, 20)}${FACET[c.facet]}</span> ${inline(c.text)}</p>
${c.mentor_check && !shared ? `<p class="mg-check">${ui('mentor-check', 20)}<span><b>Check:</b> ${inline(c.mentor_check)}</span></p>` : ''}${gates.has(c.id) ? gateBadge(gates.get(c.id)) : ''}${notes.has(c.id) ? noteBadge(notes.get(c.id)) : ''}<p class="mg-id"><code>${esc(c.id)}</code></p></div></li>`;
  return `<section class="mg-rung" aria-labelledby="mg-${esc(r.key)}"><h2 id="mg-${esc(r.key)}"><a href="/ladders/${l.id}/${r.key}/">${label}: ${esc(r.title)}</a>${isGated(r) ? `<span class="gmark" title="Has a Safety Gate">${ui('safety-gate', 18)}${vh(' (has a Safety Gate)')}</span>` : ''}</h2>
<p class="hint">${parentCanCheck(l, r) ? (isGated(r) ? 'A parent can check this rung, affirming its Safety Gate first.' : 'A parent can check this rung.') : 'A mentor the parent trusts checks this rung.'}</p><ul class="mg-list">${cds.map(item).join('')}</ul>
${shared ? `<p class="shared-check">${ui('mentor-check', 20)}<span><b>How a mentor checks every can-do at this rung</b> ${inline(shared)}</span></p>` : ''}</section>`;
};
for (const l of ladders.filter(hasGuide)) {
  const rs = l.rungsData.filter((r) => (r.can_dos || []).length);
  const total = rs.reduce((s, r) => s + r.can_dos.length, 0);
  const gated = rs.filter(isGated).length;
  write(`ladders/${l.id}/mentor-guide`, page({ ld: [ladderCrumbs(l, 'Mentor guide')], title: `${l.name} mentor guide`, desc: `Every can-do on the ${l.name} ladder with the one-line check a mentor uses to say yes or not yet. Printable.`, crumbs: `${HOME} / <a href="/ladders/">Ladders</a> / <a href="/ladders/${l.id}/">${esc(l.name)}</a>`, body: `
${draftBanner(l)}<p class="eyebrow">Mentor guide</p><h1>${esc(l.name)}</h1>
<p class="lede">Every can-do on this ladder, with the one-line check a mentor uses to watch or ask, then say yes or not yet. Print it, or keep it open while you check.</p>
<p class="hint">Version ${esc(l.version)} · ${plural(rs.length, 'rung', 'rungs')} · ${plural(total, 'can-do', 'can-dos')}${gated ? ` · ${plural(gated, 'rung has', 'rungs have')} a Safety Gate` : ''}</p>
<p class="helprow mg-tools"><button type="button" class="btn secondary" data-print hidden>Print this guide</button><a href="/ladders/${l.id}/">Back to the ladder</a></p>
<h2 id="how">How to use it</h2>
<ul class="mg-how"><li>The parent chooses who checks. ${l.size === 'field' ? 'Parents check rungs up to 30 themselves; above 30, the parent asks a mentor they trust.' : (skillParentOk(l) ? 'A parent can check every rung of this skill ladder, or ask a mentor they trust.' : 'This skill ladder counts toward a field rung above 30, so a mentor the parent trusts checks it.')} <a href="/mentor-checks/">About Mentor Checks</a></li>
<li>For each can-do, do what the check line says: watch, ask or look at the work. Then say <strong>yes</strong> or <strong>not yet</strong>. Not yet is normal; it says what to practise next.</li>
${gated ? `<li>A <a href="/safety/">Safety Gate</a> is a can-do a qualified adult confirms first. Whoever checks it, parent or mentor, affirms that condition is met.</li>` : ''}<li>Each can-do ID (for example <code>${esc(rs[0].can_dos[0].id)}</code>) names it exactly. Record checks in <a href="/apps/">an app</a> the family chooses; this page keeps nothing.</li></ul>
${rs.map((r) => guideRung(l, r)).join('\n')}
<p class="hint">${esc(citation(l))}</p>
<p class="helpline">${ui('contribute', 20)}<span>A check that doesn't work in practice? <a href="/contribute/suggest/?ladder=${l.id}">Suggest a change</a> · <a href="/ladders/${l.id}/review/">Review this ladder</a></span></p>
<script>${PRINT_JS}</script>` }));
}

// One privacy line on every form, instead of three.
const PRIVACY_LINE = 'No account needed. What you send is published for the team to act on, credited by name if you agree; your email and anything marked private never are. Answers are saved in this browser. By sending you agree to the <a href="/conduct/">code of conduct</a>.';
// ---------- review pages (no GitHub account needed) ----------
const REVIEW_JS = `
(function(){
  var f=document.getElementById('rv'); if(!f) return;
  var key='fr-review-'+f.dataset.ladder, t0=Date.now();
  function save(){try{var o={};new FormData(f).forEach(function(v,k){if(k!=='website')o[k]=v});o.credit=f.elements.credit.checked?'1':'';localStorage.setItem(key,JSON.stringify(o))}catch(e){}}
  try{var saved=JSON.parse(localStorage.getItem(key)||'null');if(saved){Object.keys(saved).forEach(function(k){var els=f.querySelectorAll('[name="'+k+'"]');els.forEach(function(el){if(el.type==='radio'){el.checked=(el.value===saved[k])}else if(el.type==='checkbox'){el.checked=!!saved[k]}else{el.value=saved[k]}})})}}catch(e){}
  f.addEventListener('input',save);f.addEventListener('change',save);
  var d=location.hash&&document.getElementById(location.hash.slice(1));if(d&&d.tagName==='DETAILS'){d.open=true;d.scrollIntoView()}
  var warned='';
  f.addEventListener('submit',function(ev){
    ev.preventDefault();
    var fd=new FormData(f), msg=document.getElementById('rv-msg'), btn=f.querySelector('button.send');
    var open=[].filter.call(f.querySelectorAll('.rv-cd'),function(c){return !fd.get('v-'+c.dataset.id)});
    var noEmail=!String(fd.get('email')||'').trim();
    var sig=open.length+'|'+noEmail;
    if((open.length||noEmail)&&warned!==sig){
      warned=sig;var parts=[];
      if(open.length)parts.push(open.length+(open.length===1?' can-do has':' can-dos have')+' no answer. Choose Keep, Change or Remove for each one you have looked at; any left blank are sent as not reviewed.');
      if(noEmail)parts.push('Without an email we cannot thank you or ask a follow-up question. It is never published.');
      msg.className='notice err';msg.textContent=parts.join(' ')+' Press Send my review again to send as it is.';
      msg.scrollIntoView({block:'center'});
      return;
    }
    var rungs=[].map.call(f.querySelectorAll('.rv-rung'),function(r){
      var k=r.dataset.key;
      return {label:r.dataset.label,title:r.dataset.title,pitch:fd.get('pitch-'+k)||'',missing:fd.get('missing-'+k)||'',
        canDos:[].map.call(r.querySelectorAll('.rv-cd'),function(c){var id=c.dataset.id;return {id:id,text:c.dataset.text,verdict:fd.get('v-'+id)||'',note:fd.get('n-'+id)||''}}),
        ways:[].map.call(r.querySelectorAll('.rv-way'),function(c){var id=c.dataset.id;return {id:id,name:c.dataset.text,verdict:fd.get('w-'+id)||'',note:fd.get('wn-'+id)||''}}).filter(function(w){return w.verdict||w.note})};
    });
    var body={ladder:f.dataset.ladder,ladderName:f.dataset.name,name:fd.get('name')||'',expertise:fd.get('expertise')||'',email:fd.get('email')||'',referredBy:fd.get('referredBy')||'',
      credit:!!fd.get('credit'),overall:fd.get('overall')||'',website:fd.get('website')||'',elapsedSeconds:Math.round((Date.now()-t0)/1000),rungs:rungs};
    btn.disabled=true;msg.className='notice';msg.textContent='Sending…';
    fetch('/api/review/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
      .then(function(r){return r.json().then(function(j){return {ok:r.ok&&j.ok,j:j}})})
      .then(function(x){
        if(x.ok){try{localStorage.removeItem(key)}catch(e){}msg.className='notice ok';msg.innerHTML='<strong>Thank you.</strong> Your review is in, and the First Rungs team will work through it. '+(x.j.url?'You can follow it <a href="'+x.j.url+'">here</a> (no account needed to read it). ':'')+'Practice this field at master\\'s level? <a href="/contribute/maintain/">See how reviewers become Ladder Maintainers</a>.';f.querySelectorAll('input,textarea,button').forEach(function(e){e.disabled=true})}
        else{btn.disabled=false;msg.className='notice err';msg.textContent=(x.j&&x.j.error)||'Something went wrong. Your answers are saved in this browser; please try again.'}
      }).catch(function(){btn.disabled=false;msg.className='notice err';msg.textContent='Could not reach the server. Your answers are saved in this browser; please try again.'});
  });
})();`;
for (const l of ladders) {
  const rs = l.rungsData;
  const asked = new Set(); // activities already on this form
  const rungHtml = rs.map((r) => {
    const label = l.size === 'skill' ? `Rung ${r.order}` : `Rung ${r.rung}`;
    return `<fieldset class="rv-rung" data-key="${esc(r.key)}" data-label="${esc(label)}" data-title="${esc(r.title)}">
<legend class="tag">${esc(label)}</legend><h3 class="mt-0">${esc(r.title)}</h3><p class="hint">${esc(summaryOf(r))} <a href="/ladders/${l.id}/${r.key}/" target="_blank" rel="noopener">See the full rung</a></p>
${(r.can_dos || []).map((c) => `<div class="rv-cd" data-id="${esc(c.id)}" data-text="${esc(c.text)}"><span class="facet ${c.facet}">${ui(`facet-${c.facet}`, 20)}${FACET[c.facet]}</span><p>${inline(c.text)}</p>
<div class="rv-opts">${['keep', 'change', 'remove'].map((v) => `<label><input type="radio" name="v-${esc(c.id)}" value="${v}">${v[0].toUpperCase() + v.slice(1)}</label>`).join('')}</div>
<textarea name="n-${esc(c.id)}" placeholder="Suggested wording, or why (optional)" rows="2"></textarea></div>`).join('')}
<p class="hint mt-s"><strong>Is this rung pitched right?</strong></p>
<div class="rv-opts">${[['easy', 'Too easy for its place'], ['right', 'About right'], ['hard', 'Too hard for its place']].map(([v, t]) => `<label><input type="radio" name="pitch-${esc(r.key)}" value="${v}">${t}</label>`).join('')}</div>
<textarea name="missing-${esc(r.key)}" placeholder="Anything missing at this rung? (optional)" rows="2"></textarea>
${waysReview(waysOn(l, r), r.key, asked, { esc, plural })}</fieldset>`;
  }).join('');
  write(`ladders/${l.id}/review`, page({ ld: [ladderCrumbs(l, 'Review')], title: `Review ${l.name}`, desc: `Review the ${l.name} ladder, rung by rung.`, crumbs: `${HOME} / <a href="/ladders/">Ladders</a> / <a href="/ladders/${l.id}/">${esc(l.name)}</a>`, body: `
<h1>Review ${esc(l.name)}</h1>
<p class="lede">Know ${esc(l.name.toLowerCase())} well? Young people use this ladder to get past the first rungs of ${esc(l.name.toLowerCase())} before their first job. Go through it rung by rung. ${l.kind === 'reference' ? 'Tell us whether each rung is placed right against the standards it maps, and what\'s missing.' : 'For each can-do, choose keep, change or remove, and tell us what\'s missing. Nothing is chosen for you.'} Rungs are placed by what the learner can do, never by age: see <a href="/glossary/#rungs-not-ages">rungs, not ages</a>. It takes ${reviewTime(l)}, and you don't need any account.</p>
<form id="rv" data-ladder="${esc(l.id)}" data-name="${esc(l.name)}">
<label class="f" for="rv-name">Your name</label><input id="rv-name" type="text" name="name" required maxlength="120" autocomplete="name">
<label class="f" for="rv-exp">Your experience in ${esc(l.name.toLowerCase())}</label><p class="hint">Work, training, credentials, years teaching or doing it. Plain words are fine. This is shown with your review.</p><textarea id="rv-exp" name="expertise" required maxlength="3000" rows="3"></textarea>
<label class="f" for="rv-email">Your email <span class="hint opt">(recommended)</span></label><p class="hint">Never published. Only so we can thank you and ask a follow-up question.</p><input id="rv-email" type="email" name="email" maxlength="200" autocomplete="email">
<label class="f" for="rv-ref">Who referred you? <span class="hint opt">(optional)</span></label><p class="hint">The name of the person who asked you to review. Kept private with your contact details; shown beside your credit only if both of you agree to be named.</p><input id="rv-ref" type="text" name="referredBy" maxlength="120" autocomplete="off">
<label class="check"><input type="checkbox" name="credit" value="1" checked> Credit me by name on this ladder</label>
<input class="hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
<h2>The rungs</h2>${asked.size ? `<p class="hint">Some rungs also list ways to climb: activities that practice the rung. Open that line to review them too. You can review only the activities and leave the can-dos blank.</p>` : ''}${rungHtml}
<h2>Overall</h2><textarea name="overall" placeholder="Anything else: rungs missing between these, better sources, safety, how the whole ladder reads. (optional)" rows="4"></textarea>
<p class="hint privacy">${PRIVACY_LINE} ${CREDIT_LINE}</p>
<p><button class="send" type="submit">Send my review</button></p><div id="rv-msg" role="status"></div></form>
<script>${REVIEW_JS}</script>` }));
}

// Foundations, commit, master: a diagram drawn from tokens (classes in site/styles.css), wide and narrow versions.
const ZONE_DIAGRAM_LABEL = 'A 0 to 100 field ladder in three zones. From 0 to 50 the learner builds the foundations of the field they chose. From 50 to 80 they commit to it and climb past entry level. From 90 to 100 they reach master level in it.';
const zoneSvg = (cls, W, x0, x1, id) => {
  const x = (v) => Math.round(x0 + ((x1 - x0) * v) / 100);
  const band = (a, b, c) => `<rect class="dz-${c}" x="${x(a)}" y="16" width="${x(b) - x(a)}" height="104"/>`;
  const field = (y, to) => `<path class="dz-field" d="M${x(0)} ${y}H${x(to)}"/><circle class="dz-dot" cx="${x(to)}" cy="${y}" r="4"/>`;
  const tick = (v, anchor = 'middle') => `<text class="dz-n" x="${x(v)}" y="140" text-anchor="${anchor}">${v}</text>`;
  return `<svg class="${cls}" viewBox="0 0 ${W} 176" role="img" aria-label="${ZONE_DIAGRAM_LABEL}"><defs><linearGradient id="${id}" x1="0" x2="1" y1="0" y2="0"><stop class="dz-stop-commit" offset="0"/><stop class="dz-stop-master" offset="1"/></linearGradient></defs>
${band(0, 50, 'explore')}${band(50, 80, 'commit')}<rect x="${x(80)}" y="16" width="${x(90) - x(80)}" height="104" fill="url(#${id})"/>${band(90, 100, 'master')}
<path class="dz-edge" d="M${x(50)} 16V120M${x(90)} 16V120"/>
${field(58, 30)}${field(80, 45)}${field(102, 20)}
<path class="dz-mine" d="M${x(0)} 36H${x(100)}"/><circle class="dz-top" cx="${x(100)}" cy="36" r="7"/>
${tick(0, 'start')}${tick(50)}${tick(80)}${W > 500 ? tick(90) : ''}${tick(100, 'end')}
<text class="dz-z" x="${x(0)}" y="164">Foundations</text><text class="dz-z" x="${x(50) + 6}" y="164">Commit</text><text class="dz-z dz-zm" x="${x(100)}" y="164" text-anchor="end">Master</text></svg>`;
};
const ZONE_DIAGRAM = `<figure class="diagram zonediagram">${zoneSvg('dg-wide', 760, 24, 736, 'dz-g-w')}${zoneSvg('dg-narrow', 360, 14, 346, 'dz-g-n')}
<figcaption>${ZONE_DIAGRAM_LABEL} The green line is one young person's climb in the field they chose.</figcaption></figure>`;

// Audience text (ruled copy, 4 to 7 Dec 2026), shared by /how-it-works/ and the /parents/, /mentors/ and /programs/ pages.
const FOR_PARENTS = `<p>Help your child choose a field early, climb past its first rungs before their first job, and ask someone you trust to confirm each step. Pick a ladder that fits what your child already loves, read a few rungs together, agree on the one they're on, and aim at the next. Every rung lists free and low-cost ways to learn. Keep your child's record in <a href="/apps/">the First Rungs web app</a>${APP_SOON}: you confirm the first rungs yourself, up to rung 30, and above that you ask a mentor you trust, through the app, to check each step.</p><p>You are your child's first mentor. Ask a master in the field once your child is moving on their own: a master's time is a significant favor, and most masters are glad to give it to a young person who is self-driven and persistent.</p>`;
const FOR_MENTORS = `<p>A clear rubric for every step. Your checks matter most on the climb to mastery: watch, ask, then record yes or not yet. There are no feeds and no strangers. A learner who can say "I'm on this rung; help me reach the next" hands you a ready plan, and each can-do's one-line check tells you what to look for. When a family asks you for a <a href="/mentor-checks/">Mentor Check</a>, you open their link in a simple mentor app; nothing to sign up for.</p>`;
const FOR_PROGRAMS = `<p>First Rungs is a free, open standard. A school, college, apprenticeship, club or training program may use any ladder as a shared measuring stick without asking permission.</p>`;
write('how-it-works', page({ title: 'How it works', crumbs: HOME, body: `
<h1>How First Rungs works</h1><p class="lede">${PURPOSE}</p>
<p>Children need more assistance on an earlier timeline to experiment with fields and then commit to the right one. Mentors you trust confirm each step, and your family keeps the record in <a href="/apps/">the First Rungs web app</a>${APP_SOON}. Free to use.</p>
<p>First Rungs has three parts: ladders that describe what mastery takes, Mentor Checks so that someone you trust can confirm each step, and records the family keeps in an app of its choice.</p>
<p>Terms such as rung, can-do and Safety Gate are defined in the <a href="/glossary/">glossary</a>.</p>
${pillarList()}
<h2 id="for">Who it is for</h2>
<ul class="paths">${AUDIENCES.map(([icon, who, line, href]) => `<li><a class="path" href="${href}">${ui(icon, 28)}<b>${who}</b><span>${line}</span></a></li>`).join('')}</ul>
<h2 id="explore-commit-master"><span id="zones"></span>Foundations, commit, master</h2><p>Entry-level work is being automated, and the work that is left rewards real mastery. The aim is for a young person to start work already past the first rungs of the field they choose. So every field ladder runs all the way to master level, and its 0 to 100 track has three zones.</p>
${ZONE_DIAGRAM}
<ul class="zonelist"><li><b>Foundations, 0 to 50.</b> The knowledge and habits the chosen field rests on.</li>
<li><b>Commit, 50 to 80.</b> Go deep in that field and climb past entry level, with mentors you trust checking each step.</li>
<li><b>Master, 90 to 100.</b> Master level: what a highly capable 24-year-old professional can do. Starting early means getting there sooner.</li></ul>
<p><strong>Skill ladders are steps.</strong> A skill ladder covers one skill within a field, about the size of a single badge or course, and each one counts toward a rung on that field's ladder, so the climb toward mastery never starts over.</p>
<h2 id="ladders">Ladders</h2><p>Every ladder makes two choices, and every rung is written so an observer can answer yes or no.</p>
${tableWrap(`<table><tr><td></td><th scope="col">Authored</th><th scope="col">Reference</th></tr>
<tr><th scope="row">Field ladder</th><td>First Rungs writes it, 0 to 100</td><td>A leading institution's standard, mapped to 0 to 100</td></tr>
<tr><th scope="row">Skill ladder</th><td>First Rungs writes it, 3 to 5 named rungs</td><td>An existing short credential, mapped to a field rung</td></tr></table>`, 'Ladder sizes and kinds')}
<h2 id="sizes">Field ladders and skill ladders</h2><p><strong>Field ladders</strong> are the size of a working life. They always run from 0, knowing nothing, to 100, master level: what a highly capable 24-year-old can do, with master's-degree depth in knowledge fields or master-craftsperson skill in the trades. A 70 means the same depth of mastery in every field.</p>
<p><strong>Skill ladders</strong> are the size of a single badge or course: one skill within the field, in a few named rungs, like skiing the whole mountain. Each counts toward a rung of a field ladder, its path to mastery, so nothing is climbed twice.</p>
<h2 id="kinds">Authored and reference</h2><p>Where no one has defined a field well, First Rungs writes the ladder. Where a leading institution already has a strong standard, we map our scale to theirs and point to them. We never rewrite or copy their work. See <a href="/institutions/">every institution our ladders point to</a>.</p>
<h2 id="facets">Head · Hands · Heart</h2><p>Every rung has three to six can-dos covering what a learner knows, what they can do, and how they carry it: character, judgment and care for others.</p>
<ul class="legendlist">${['head', 'hands', 'heart'].map((f) => `<li>${ui(`facet-${f}`, 28)}<span><b>${FACET[f]}</b> ${FACET_LONG[f]}</span></li>`).join('')}</ul>
<h2 id="status">Evidence and status</h2><p>A rung can be parent-attested, mentor-attested or credentialed, and adopters show which honestly. Every ladder is labelled <a href="/glossary/#status">Draft, Under review or Expert reviewed</a>, and remains a Draft until named experts review it.</p>
<h2 id="mentor-checks">Mentor Checks</h2><p>Every can-do comes with a one-line \u201chow a mentor checks it\u201d. With a Mentor Check, a parent asks a coach, teacher, neighbour or relative they trust to use those lines: watch, ask, then say yes or not yet. The parent chooses the mentor; First Rungs never matches mentors with children and never carries messages between them.</p>
${checkSteps()}
<h2 id="records">Portable records</h2><p>A Mentor Check comes back as a signed record that belongs to the family. It lives on the family's own device in <a href="/apps/">the First Rungs web app</a>${APP_SOON}, can move to any other app that follows the standard, and can be deleted at any time. First Rungs never holds it. <a href="/mentor-checks/">How Mentor Checks work</a>.</p>
<h2 id="parents">For parents and caregivers</h2>${FOR_PARENTS}<p><a href="/parents/">More for parents</a></p>
<h2 id="mentors">For mentors and teachers</h2>${FOR_MENTORS}<p><a href="/mentors/">More for mentors</a></p>
<h2 id="programs">For schools and programs</h2>${FOR_PROGRAMS}
${adoptWays()}
<p>To be listed as an adopter, or to back First Rungs, see <a href="/adopt/">Adopt First Rungs</a>.</p>
<p>Every ladder shows its status. A Draft has been checked by a separate reviewer but not yet by named experts in the field; read it with that in mind. See <a href="/glossary/#status">Draft, Under review and Expert reviewed</a>.</p>
<h2 id="developers">For developers</h2><p>Every ladder as JSON, with permanent can-do IDs and a clear version contract: <a href="/developers/">the ladder feed</a>. To add Mentor Checks to your product, start with <a href="/developers/mentor-checks/">Adopt Mentor Checks</a>.</p>
<h2 id="made">How every ladder is made</h2><ol class="steps">${MADE_STEPS.map(([, label, , long]) => `<li><b>${label}.</b> ${long}</li>`).join('')}</ol>
<p>${REVIEW_LINE} So far: ${n(ladders.length)} ladders and ${n(canDoCount)} can-dos.</p>
${articleList.length ? `<h2 id="articles">Articles</h2><p>What reaching 100 opens up, field by field: the jobs, pay and growth at the top of a ladder, and how AI is changing the first rungs. Every number links to its source.</p><ul class="artlist">${articleList.map(articleItem).join('')}</ul>` : ''}
<h2 id="ways-to-climb">Ways to climb</h2><p>Many rungs list activities that practice their can-dos. They sit beside the standard and are not part of it: finishing one does not confirm a can-do, and any other way of learning it counts the same. They are drafts, written and checked with AI and not yet reviewed by experts. Rungs with a Safety Gate or a parent note have none until a qualified person has reviewed them.</p>
<h2>What's not in the standard</h2><p>Lessons and curricula. Families, schools, clubs, co-ops, libraries and apps build those on top, which keeps First Rungs a neutral measuring stick.</p>` }));

// ---------- /parents/, /mentors/, /programs/: one page per audience (docs/SITE-PLAN.md), built from the ruled audience text ----------
// Each page reuses the /how-it-works/ text and links to tools that already exist; no new claims.
const audienceLinks = (items) => `<ul class="paths">${items.map(([icon, label, line, href]) => `<li><a class="path" href="${href}">${ui(icon, 28)}<b>${label}</b><span>${line}</span></a></li>`).join('')}</ul>`;
const guideExample = ladders.find((l) => l.id === 'skiing' && hasGuide(l)) || ladders.find(hasGuide);
const STATUS_NOTE = '<p>Every ladder shows its status. A Draft has been checked by a separate reviewer but not yet by named experts in the field; read it with that in mind. See <a href="/glossary/#status">Draft, Under review and Expert reviewed</a>.</p>';
const audienceCrumbs = HOME; // top-level pages carry no breadcrumb (tests/design-system.test.mjs)
write('parents', page({ title: 'For parents and caregivers', desc: AUDIENCES[0][2], crumbs: audienceCrumbs, body: `
<h1>For parents and caregivers</h1><p class="lede">${AUDIENCES[0][2]}</p>
${FOR_PARENTS.replace(`${AUDIENCES[0][2]} `, '')}
<h2>Where to start</h2>
${audienceLinks([
  ['search', 'Find the field that fits', 'Short questions about what your child chooses to do, and ten fields that fit. No names.', '/questionnaire/'],
  ['ladder-field', 'Browse the ladders', `${n(ladders.length)} ladders, from 0 to 100, by category.`, '/ladders/'],
  ['nominate', 'Find a mentor program', 'Established programs that screen their own adults.', '/mentor-programs/'],
  ['mentor-check', 'Mentor Checks', 'Someone you trust confirms each step; the family keeps the record.', '/mentor-checks/'],
])}
<h2>Keep in mind</h2>
<ul><li><strong>Rungs, not ages.</strong> Rungs are placed by what a learner can do, never by age. See <a href="/glossary/#rungs-not-ages">rungs, not ages</a>.</li>
<li><strong>Safety first.</strong> Some can-dos carry a Safety Gate: a can-do a qualified adult confirms first. <a href="/safety/">About Safety Gates</a>.</li>
<li><strong>Parents choose the mentor.</strong> First Rungs never matches mentors with children and never carries messages between them.</li>
<li><strong>Nothing that identifies your child.</strong> ${words(`Parents need no account here. No name and nothing that identifies a child is collected on this site.`, `No accounts, no names and nothing that identifies a child are collected on this site.`)} <a href="/privacy/">Privacy</a>.</li></ul>
${STATUS_NOTE}` }));
write('mentors', page({ title: 'For mentors and teachers', desc: AUDIENCES[2][2], crumbs: audienceCrumbs, body: `
<h1>For mentors and teachers</h1><p class="lede">${AUDIENCES[2][2]}</p>
${FOR_MENTORS.replace('A clear rubric for every step. Your checks matter most on the climb to mastery: watch, ask, then record yes or not yet. ', '')}
<h2>Where to start</h2>
${audienceLinks([
  ['can-dos', 'Mentor guides', `Every authored ladder has a printable mentor guide: each can-do with its one-line check.${guideExample ? ` For example, ${esc(guideExample.name)}.` : ''}`, guideExample ? `/ladders/${guideExample.id}/mentor-guide/` : '/ladders/'],
  ['mentor-check', 'How a Mentor Check works', 'Watch, ask, then say yes or not yet. The signed result goes home to the family.', '/mentor-checks/'],
  ['safety-gate', 'Safety Gates', 'A gated can-do still needs a qualified adult, and the mentor must confirm they are one.', '/safety/'],
  ['contribute', 'Review a ladder', 'Know a field well? Go through its ladder rung by rung and tell us what to keep, change or remove.', '/contribute/'],
])}
<h2>What First Rungs never does</h2>
<ul><li>Find, match or vet mentors. Parents choose who mentors their child, and are responsible for that choice.</li>
<li>Let mentors and children message each other. Everything goes through the parent.</li>
<li>Hold any data about children. Checks travel between the family's app and the mentor's app, never through First Rungs.${words(` For each check, First Rungs keeps only a receipt: ${RECEIPT}.`, '')}</li></ul>
<p>Experts who work at the top of a field can also become its <a href="/maintainers/">Ladder Maintainers</a>.</p>
${STATUS_NOTE}` }));
write('programs', page({ title: 'For schools and programs', desc: AUDIENCES[3][2], crumbs: audienceCrumbs, body: `
<h1>For schools and programs</h1><p class="lede">${AUDIENCES[3][2]}</p>
${FOR_PROGRAMS}
<h2>Ways to use First Rungs</h2>
${adoptWays()}
<h2>Where to start</h2>
${audienceLinks([
  ['feed', 'Adopt First Rungs', 'How to adopt, and how to be listed as an adopter.', '/adopt/'],
  ['credentials', 'Map a credential', 'Map classes, badges, certificates or apprenticeship steps to rungs.', '/contribute/credential/'],
  ['summary', 'The ladder feed', 'Every ladder as JSON, with permanent can-do IDs and a version contract.', '/developers/'],
  ['evidence', 'License and credit', 'CC BY 4.0 for ladders, Apache 2.0 for code, and how to credit.', '/license/'],
])}
${STATUS_NOTE}` }));

// ---------- contribute: hub, forms (no account needed), and docs pages ----------
const ladderOpts = ladders.map((l) => `<option value="${esc(l.id)}">${esc(l.name)}</option>`).join('');
const FORM_JS = `
(function(){
  var f=document.getElementById('cf'); if(!f) return; var t0=Date.now(), key='fr-form-'+f.dataset.kind;
  var q=new URLSearchParams(location.search);
  try{var saved=JSON.parse(localStorage.getItem(key)||'null');if(saved)Object.keys(saved).forEach(function(k){var el=f.elements[k];if(el&&el.type!=='checkbox')el.value=saved[k];else if(el)el.checked=!!saved[k]})}catch(e){}
  ['ladder','rung'].forEach(function(k){if(q.get(k)&&f.elements[k])f.elements[k].value=q.get(k)});
  function save(){try{var o={};[].forEach.call(f.elements,function(el){if(el.name&&el.name!=='website')o[el.name]=el.type==='checkbox'?el.checked:el.value});localStorage.setItem(key,JSON.stringify(o))}catch(e){}}
  f.addEventListener('input',save);f.addEventListener('change',save);
  f.addEventListener('submit',function(ev){
    ev.preventDefault();var msg=document.getElementById('cf-msg'),btn=f.querySelector('button.send');
    var body={kind:f.dataset.kind,elapsedSeconds:Math.round((Date.now()-t0)/1000)};
    [].forEach.call(f.elements,function(el){if(el.name)body[el.name]=el.type==='checkbox'?el.checked:el.value});
    var sel=f.elements.ladder; if(sel&&sel.selectedOptions&&sel.selectedOptions[0])body.ladderName=sel.selectedOptions[0].text;
    btn.disabled=true;msg.className='notice';msg.textContent='Sending…';
    fetch('/api/submit/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
      .then(function(r){return r.json().then(function(j){return {ok:r.ok&&j.ok,j:j}})})
      .then(function(x){
        if(x.ok){try{localStorage.removeItem(key)}catch(e){}msg.className='notice ok';if(f.dataset.done){msg.innerHTML='<strong>Thank you.</strong> ';msg.appendChild(document.createTextNode(f.dataset.done))}else msg.innerHTML='<strong>Thank you.</strong> It\\'s with the Ladder Maintainers now.'+(x.j.url?' You can follow it <a href="'+x.j.url+'">here</a> (no account needed to read it).':'');[].forEach.call(f.elements,function(e){e.disabled=true})}
        else{btn.disabled=false;msg.className='notice err';msg.textContent=(x.j&&x.j.error)||'Something went wrong. Your answers are saved in this browser; please try again.'}
      }).catch(function(){btn.disabled=false;msg.className='notice err';msg.textContent='Could not reach the server. Your answers are saved in this browser; please try again.'});
  });
})();`;
function field(key, f) {
  const req = f.required ? ' required' : '';
  const hint = f.hint ? `<p class="hint">${esc(f.hint)}</p>` : '';
  const id = `cf-${key}`;
  let input;
  if (f.type === 'textarea') input = `<textarea id="${id}" name="${key}" maxlength="${f.max || 4000}" rows="4"${req}></textarea>`;
  else if (f.type === 'ladder') input = `<span class="select-box"><select id="${id}" name="${key}"${req} class="f"><option value="">Choose a ladder</option>${ladderOpts}</select></span>`;
  else if (f.type === 'select') input = `<span class="select-box"><select id="${id}" name="${key}"${req} class="f"><option value="">Choose one</option>${f.options.map((o) => `<option>${esc(o)}</option>`).join('')}</select></span>`;
  else input = `<input id="${id}" type="${f.type === 'email' ? 'email' : f.type === 'url' ? 'url' : 'text'}" name="${key}" maxlength="${f.max || 200}"${req}>`;
  return `<label class="f" for="${id}">${esc(f.label)}${f.required ? '' : ` <span class="hint opt">(${f.recommended ? 'recommended' : 'optional'})</span>`}</label>${hint}${input}`;
}
// ownContact forms (the interview video sign-up) ask for the parent's own name and email, offer no credit,
// and carry their own privacy line.
// A Draft form with a switch (openWhen, for example VIDEO_SIGNUP_OPEN) is built closed unless the switch is set
// at build time: every field sits in a disabled fieldset, the button is disabled and no script is attached, so the
// page neither saves nor sends anything. api/submit.js refuses it as well. Setting the switch needs a redeploy.
// Function declarations, so videoAsk (used by ladder pages written earlier in the file) can call them.
// The interview video sign-up (docs/VIDEOS.md) is held from production until legal review: /videos/join/ and the
// per-page sign-up are built only when VIDEO_SIGNUP_OPEN=1 is set at build time.
function videoSignupOpen() { return process.env.VIDEO_SIGNUP_OPEN === '1'; }
function formClosed(form) { return !!form.openWhen && process.env[form.openWhen] !== '1'; }
function closedNote() { return '<p class="notice">Sign-ups are not open yet. This form cannot be filled in or sent until the legal review is done.</p>'; }
const formHtml = (kind, form) => formClosed(form) ? `<form id="cf" data-kind="${esc(kind)}" data-closed="true" aria-disabled="true">${closedNote()}<fieldset class="closed" disabled>
${Object.entries(form.fields).map(([k, f]) => field(k, f)).join('\n')}
<p class="hint privacy">${form.privacy || PRIVACY_LINE}</p>
<p><button class="send" type="button" disabled>Not open yet</button></p></fieldset></form>` : `<form id="cf" data-kind="${esc(kind)}"${form.done ? ` data-done="${esc(form.done)}"` : ''}>
${Object.entries(form.fields).map(([k, f]) => field(k, f)).join('\n')}
${form.ownContact ? '' : `<h2>About you</h2>
${field('name', COMMON.name)}${field('email', COMMON.email)}
<label class="check"><input type="checkbox" name="credit" checked> Credit me by name if I left one</label>`}
<input class="hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
<p class="hint privacy">${form.privacy || `${PRIVACY_LINE} ${CREDIT_LINE}`}</p>
<p><button class="send" type="submit">Send</button></p><div id="cf-msg" role="status"></div></form>
<script>${FORM_JS}</script>`;
for (const [kind, form] of Object.entries(FORMS)) {
  if (form.page || form.inline) continue; // built inside its own page (for example /adopt/), or inside other pages
  write(`contribute/${form.path}`, page({ title: form.title, crumbs: `${HOME} / <a href="/contribute/">Contribute</a>`, body: `
<h1>${esc(form.title)}</h1><p class="lede">${esc(form.lede)}</p>
${formHtml(kind, form)}` }));
}

// Get the word out: the founder's public profile (community/contributors.yaml) and a plain share row (no third-party script).
const FOUNDER_LINKEDIN = (people.find((p) => p.name === 'Jordan Clive') || {}).linkedin || 'https://www.linkedin.com/in/jordanclive/';
const SHARE_TEXT = 'First Rungs: open capability ladders from 0 to 100 in every field, checked by mentors parents trust. Automation is taking out the first career rungs.';
const SHARE_JS = `(function(){var st=document.querySelector('[data-share-status]'),c=document.querySelector('[data-share-copy]'),n=document.querySelector('[data-share-native]'),u=${JSON.stringify(SITE_URL)},t=${JSON.stringify(SHARE_TEXT)};
if(c)c.addEventListener('click',function(){var done=function(){st.textContent='Link copied.'},fail=function(){st.textContent='Copy this link: '+u};try{navigator.clipboard.writeText(u).then(done,fail)}catch(e){fail()}});
if(n&&navigator.share){n.hidden=false;n.addEventListener('click',function(){navigator.share({title:'First Rungs',text:t,url:u}).catch(function(){})})}})();`;
// ---------- /adopt/: what adopting First Rungs means, and the form to be listed ----------
write(FORMS.adopt.page, page({ title: 'Adopt First Rungs', desc: 'Use First Rungs ladders and Mentor Checks in a school, program or app: free, open and without asking permission. How to adopt, and how to be listed.', crumbs: HOME, body: `
<h1>Adopt First Rungs</h1><p class="lede">Use the ladders and Mentor Checks in your school, program or app. It is free, and you do not need to ask permission.</p>
<h2 id="what">${ui('feed', 24)}What adopting means</h2><p>An adopter is any school, college, apprenticeship, club, training program, library or app that uses First Rungs as its measuring stick for mastery. Adopt as much or as little as fits.</p>
${adoptWays()}
<h2 id="not">${ui('safety-gate', 24)}What it does not mean</h2>
<ul><li>Adopting does not mean First Rungs has reviewed, approved or endorsed your program, and you may not say that it has. Adopters run their own programs and are responsible for their own activities, staff, safety rules and insurance (<a href="/terms/">terms</a>).</li>
<li>Records stay with the family. First Rungs holds nothing that identifies a child, and apps that use Mentor Checks keep to the <a href="/developers/mentor-checks/#musts">child safety and privacy duties</a> in the Mentor Checks guide.</li>
<li>Adopters and backers get credit, never a say in what the ladders contain. Changes go through the same <a href="/contribute/">open contribution process</a> as everyone else's.</li></ul>
<p>Building an app? See <a href="/apps/">apps built on First Rungs</a>, and <a href="/apps/submit/">submit yours for review</a>.</p>
<h2 id="back">${ui('nominate', 24)}Back First Rungs</h2><p>Organizations can also support the work: in kind, such as expert time for ladder reviews, or as sponsors once First Rungs has its own legal home. Backers are credited and disclosed like any sponsor: credit only, never a say in what the ladders contain (<a href="/governance/">governance</a>).</p>
${adopters.length ? `<h2 id="listed">Adopters and backers</h2><ul class="orggrid">${adopters.map(adopterCard).join('')}</ul><p class="hint">${ADOPTERS_HINT}</p>` : ''}
<h2 id="tell-us">${ui('contribute', 24)}${esc(FORMS.adopt.title)}</h2><p>${esc(FORMS.adopt.lede)} Your note becomes a public issue in the <a href="${REPO}">First Rungs repository</a>; your email stays private.</p>
${formHtml('adopt', FORMS.adopt)}` }));

// ---------- /apps/: apps built on First Rungs (Jordan, 6 Dec 2026) ----------
// The First Rungs app first (docs/FAMILY-APP.md), linked only once site/app.json publishes it; then community/apps.yaml.
const APP_USES = { feed: ['The ladder feed', '/developers/'], 'learner-record': ['Learner records', `${REPO}/blob/main/docs/LEARNER-RECORD.md`], 'mentor-checks': ['Mentor Checks', '/developers/mentor-checks/'], 'climb-card': ['Climb Cards', '/card/demo/'] };
const APP_STATUS = { listed: 'Listed', 'under-review': 'Under review' };
const apps = (YAML.parse(fs.readFileSync(path.join(root, 'community', 'apps.yaml'), 'utf8'))?.apps || [])
  .filter((a) => a && a.consent === true && a.name && a.maker && a.url && a.data && APP_STATUS[a.status] && (a.uses || []).every((u) => APP_USES[u]))
  .sort((a, b) => (a.status === b.status ? 0 : a.status === 'listed' ? -1 : 1) || String(a.name).localeCompare(String(b.name)));
const usesLine = (uses) => uses.map((u) => `<a href="${APP_USES[u][1]}">${APP_USES[u][0]}</a>`).join(' · ');
const appCard = (a) => orgCard(a, { meta: esc([APP_STATUS[a.status], (a.platforms || []).join(', ')].filter(Boolean).join(' · ')), extra: `${a.maker !== a.name ? `<p>By ${esc(a.maker)}</p>` : ''}${a.relation ? `<p>${esc(a.relation)}</p>` : ''}<p><b>Uses:</b> ${usesLine(a.uses || [])}</p><p><b>Your data:</b> ${esc(a.data)}</p>` });
const FR_APP_CARD = orgCard({ name: 'First Rungs app', tagline: 'The most private option.', bannerHtml: `${MARK}<span>first rungs</span>`, url: APP_LIVE ? '/app/' : `${REPO}/blob/main/docs/FAMILY-APP.md`, url_label: APP_LIVE ? 'Open the app' : 'Read the app spec (Draft)' }, { meta: `${APP_LIVE ? 'Free' : 'Coming soon'} · Web, works offline`, extra: `<p>Nothing about your family is stored by First Rungs or any other service. It stays on your device unless you choose to share it, and First Rungs runs no account, sync or relay server.</p><p><b>The trade-off:</b> no cloud sync or backup. To back up a child's record or share it with another caregiver, you export a file. Clearing the app's data deletes it.</p><p><b>Uses:</b> ${usesLine(['feed', 'learner-record', 'mentor-checks'])}</p>` });
write('apps', page({ wide: true, title: 'Apps', desc: 'Apps built on First Rungs: the ladder feed, learner records and Mentor Checks. The First Rungs app keeps everything on your device; other apps are reviewed before they are listed.', crumbs: HOME, body: `
<h1>Apps built on First Rungs</h1><p class="lede">Any app can use the ladders and the open protocols. These are the apps that do, so your family can choose the one that fits.</p>
<ul class="orggrid">${FR_APP_CARD}${apps.map(appCard).join('')}</ul>
<p class="hint">A listing means First Rungs leadership has checked the app against <a href="/apps/submit/#criteria">its review criteria</a>. It is not an endorsement, and each app's maker is responsible for its own privacy duties. Apps that keep learner records use the open format, so a family can move its records between them.</p>
<p class="hint">Make an app? <a href="/developers/">Build First Rungs into it</a>, then <a href="/apps/submit/">submit it for review</a>.</p>` }));

write(FORMS.app.page, page({ title: 'Submit an app', desc: 'For app makers: how First Rungs leadership reviews apps built on the ladder feed, learner records and Mentor Checks, and how to submit one.', crumbs: `${HOME} / <a href="/apps/">Apps</a>`, body: `
<h1>Submit an app</h1><p class="lede">For app makers. Any app can use the ladders and the open protocols without asking. To be listed on <a href="/apps/">Apps built on First Rungs</a>, submit it for review.</p>
<h2 id="criteria">${ui('mentor-check', 24)}How apps are reviewed</h2><p>First Rungs leadership reviews every app before it is listed, and again when it changes how it uses the protocols. An app is listed when:</p>
<ul><li><strong>It follows the protocols.</strong> It reads the <a href="/developers/">ladder feed</a> and keeps can-do IDs and versions intact; Mentor Checks, learner records and Climb Cards follow their specifications.</li>
<li><strong>It protects children's privacy.</strong> It meets the <a href="/developers/mentor-checks/#musts">child safety and privacy duties</a>, keeps no more about a child than the protocols need, and has a plain privacy policy. Its maker is responsible for its duties under children's privacy law, such as COPPA in the United States.</li>
<li><strong>Parents stay in charge.</strong> No mentor matching and no messaging between mentors and children. Parents and caregivers choose who mentors their child.</li>
<li><strong>Records can leave.</strong> A family can export its records in the open format and delete them.</li>
<li><strong>It is honest about status.</strong> It shows each ladder's status (Draft, Under review or Expert reviewed) or links to the ladder's First Rungs page, which does. It never says a ladder is expert reviewed when it isn't, and never says First Rungs has endorsed the app.</li></ul>
<p><b>Statuses:</b> <em>Under review</em> while leadership checks a submission; <em>Listed</em> once it meets the criteria. An app that stops meeting them is removed.</p>
<h2 id="submit">${ui('contribute', 24)}${esc(FORMS.app.title)}</h2><p>${esc(FORMS.app.lede)} Your submission becomes a public issue in the <a href="${REPO}">First Rungs repository</a>; your email stays private.</p>
${formHtml('app', FORMS.app)}` }));

// ---------- per-page interview video sign-up (Jordan, 6 Dec 2026, 10:45 AM; docs/VIDEOS.md) ----------
// A compact form on every field ladder page and career page. Draft, pending legal review (Jordan's ruling 1A,
// 6 Dec 2026): held from production. Drawn only when VIDEO_SIGNUP_OPEN=1 is set at build time AND
// site/video-signup.json sets show_on_pages (or the build is a preview); api/submit.js refuses it until VIDEO_SIGNUP_OPEN=1.
// Parent email and age band only, plus the page it came from and an unticked newsletter box.
// (A function declaration, read once on first use: ladder pages are written before this point in the file.)
function videoAsk(kind, id, name) {
  videoAsk.on ??= videoSignupOpen() && (JSON.parse(fs.readFileSync(path.join(here, 'video-signup.json'), 'utf8')).show_on_pages === true || process.env.VERCEL_ENV === 'preview' || process.env.VIDEO_SIGNUP_PAGES === '1');
  if (!videoAsk.on) return '';
  const VP = FORMS['video-page'];
  const fid = `va-${kind}`;
  const js = `(function(){var f=document.getElementById('${fid}');if(!f)return;var t0=Date.now();f.addEventListener('submit',function(ev){ev.preventDefault();var m=f.querySelector('[role=status]'),b=f.querySelector('button');var body={kind:'video-page',elapsedSeconds:Math.round((Date.now()-t0)/1000),page_id:f.elements.page_id.value,parent_email:f.elements.parent_email.value,age_band:f.elements.age_band.value,newsletter:f.elements.newsletter.checked,website:f.elements.website.value};b.disabled=true;m.className='notice';m.textContent='Sending…';fetch('/api/submit/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}).then(function(r){return r.json().then(function(j){return {ok:r.ok&&j.ok,j:j}})}).then(function(x){if(x.ok){m.className='notice ok';m.innerHTML='<strong>Thank you.</strong> ';m.appendChild(document.createTextNode(f.dataset.done));[].forEach.call(f.elements,function(e){e.disabled=true})}else{b.disabled=false;m.className='notice err';m.textContent=(x.j&&x.j.error)||'Something went wrong. Please try again.'}}).catch(function(){b.disabled=false;m.className='notice err';m.textContent='Could not reach the server. Please try again.'})})})();`;
  return `<section class="video-ask" aria-labelledby="${fid}-h"><h2 id="${fid}-h">Interview video</h2>
<div class="banner">${ui('status-draft', 20)}<p><strong>Draft — pending legal review.</strong> Sign-ups are not open yet.</p></div>
<p>Want your child to ask the expert questions in our ${esc(lcName(name))} interview video? Leave your email and your child's age band. We do not ask for your child's name or any other details. <a href="/${FORMS['video-join'].page}/">How filming works</a>.</p>
${formClosed(VP) ? `<form id="${fid}" data-closed="true" aria-disabled="true">${closedNote()}<fieldset class="closed" disabled>` : `<form id="${fid}" data-done="${esc(VP.done)}">`}<input type="hidden" name="page_id" value="${esc(`${kind}:${id}`)}">
${field('parent_email', { ...VP.fields.parent_email })}${field('age_band', VP.fields.age_band)}
<label class="check"><input type="checkbox" name="newsletter"> ${esc(VP.fields.newsletter.label)} (optional)</label>
${formClosed(VP) ? '' : '<input class="hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">'}
<p class="hint privacy">Kept privately, never published. We write to you only about interviews for this ${kind === 'career' ? 'career' : 'field'}, and send the newsletter only if you tick the box. Every email has an unsubscribe link. Deleted after the season, or sooner if you ask.</p>
${formClosed(VP) ? '<p><button class="send" type="button" disabled>Not open yet</button></p></fieldset></form></section>' : `<p><button class="send" type="submit">Sign up</button></p><div role="status"></div></form>
<script>${js}</script></section>`}`;
}

// ---------- /videos/join/: interview video sign-up for parents (Jordan, 6 Dec 2026; docs/VIDEOS.md) ----------
// Draft, pending legal review. Nothing on the site links here; noindex, no analytics, not in the sitemap.
// Held from production (Jordan's ruling 1A, 6 Dec 2026): the page is built only when VIDEO_SIGNUP_OPEN=1 is set at
// build time, after legal review. Unset, it is not built, so /videos/join/ returns 404 and nothing links to it.
// The form is refused by api/submit.js until VIDEO_SIGNUP_OPEN=1. Release draft: docs/video/parent-release-draft.md.
if (videoSignupOpen()) {
  const VJ = FORMS['video-join'];
  const TRACKS = [
    ['Fields', 'ages 8 to 10 and 11 to 12', 'What a field is like from the inside: what people in it make, fix, study or care for, and what the first rungs look like.'],
    ['General careers', 'ages 11 to 12 and 13 to 14', 'What a career is like day to day, how people enter it, and what a young person can start on now.'],
    ['Specialized careers', 'ages 15 to 16 and 17 to 18', 'What it takes to reach master level in a specialized career, and how to get past its first rungs before the first job.'],
  ];
  write(VJ.page, page({ title: 'Interview videos: sign up', desc: 'Draft, pending legal review. How parents can sign up a child to ask questions in a First Rungs interview video.',
    head: '\n<meta name="robots" content="noindex, nofollow">', crumbs: `${HOME} / Interview videos`, body: `
<div class="banner">${ui('status-draft', 20)}<p><strong>Draft — pending legal review.</strong> This page and its form are not open yet. The filming plan and the parent release are being reviewed by a lawyer before any sign-up is accepted.</p></div>
<h1>Interview videos: sign up your child</h1><p class="lede">First Rungs is making short interview videos. In each one, Jordan Clive interviews one expert in a field, and two children or teens ask the expert their own questions.</p>
<h2 id="what">What the episodes are</h2><p>Each episode has one expert, who works at or near master level in the field. Jordan leads the interview. Two young people of neighboring age bands ask the questions they care about most: what the work is really like, how the expert started, and what someone their age can do now. The episodes are published on the First Rungs YouTube channel.</p>
<h2 id="tracks">The three tracks</h2><ul>${TRACKS.map(([t, a, d]) => `<li><strong>${t}</strong> (${a}). ${d}</li>`).join('')}</ul>
<h2 id="day">What a filming day looks like</h2>
<ul><li><strong>You stay the whole time.</strong> A parent or legal guardian is present from arrival to departure, and can see and hear everything.</li>
<li><strong>At least two adults, always.</strong> No adult is ever alone with a child, and no one on the team contacts your child privately, before or after filming.</li>
<li><strong>A public place or a studio.</strong> Filming happens in a studio or another public, professional setting, never in a private home.</li>
<li><strong>First names only.</strong> Your child is called by first name only, on camera and in the video's title, description and captions. School, town and other personal details are never said or shown.</li>
<li><strong>Your child may stop at any time.</strong> There are breaks, water and snacks. Anyone may stop for any reason, and no one is asked why.</li>
<li><strong>You decide before anything is published.</strong> You sign a release before filming. You may withdraw it at any time before the episode is published, and the footage of your child is then deleted.</li>
<li><strong>Made for children and teens.</strong> Episodes use YouTube's Made for Kids setting where it applies, which turns off personalized ads and comments.</li></ul>
<p class="hint">There is no payment unless it is agreed separately in writing. The release you would sign is a Draft under legal review; it is shared with you in full before any filming day.</p>
<h2 id="sign-up">${ui('contribute', 24)}${esc(VJ.title)}</h2><p>${esc(VJ.lede)} This form asks only about you, your child's age band and interests, and your availability. It does not ask for your child's name, photo or contact details.</p>
${formHtml('video-join', VJ)}` }));
}
// Ladders needing contributors (site/needs-contributors.mjs): ranked by career pages that list them; top ten on /contribute/.
const NEEDS_PATH = '/contribute/ladders-needing-contributors/';
const needsHow = 'A ladder is listed when it is not yet Expert reviewed, has no named Ladder Maintainer, or both. Ladders are ranked by how many career pages list them, as the main field ladder, a Foundations or Life Skills ladder, a supporting ladder, or a skill ladder that counts toward the main field ladder. Ties are ordered by category, then by name.';
write('contribute/ladders-needing-contributors', page({ wide: true, title: 'Ladders needing contributors', desc: 'Every First Rungs ladder that needs an expert review or a Ladder Maintainer, ranked by how many career pages list it.', crumbs: `${HOME} / <a href="/contribute/">Contribute</a>`, body: `<div class="needs-wide">
<h1>Ladders needing contributors</h1><p class="lede">${n(NEEDS.length)} of ${n(ladders.length)} ladders need an expert review, a Ladder Maintainer, or both. The ladders listed on the most career pages come first.</p>
<p>${needsHow} An expert review goes through the ladder rung by rung; a Ladder Maintainer looks after it afterwards (<a href="/contribute/maintain/">how reviewers become Ladder Maintainers</a>).</p></div>
${needsFilters(NEEDS, { esc })}
${needsTable(NEEDS, { esc, ui, caption: 'Ladders needing contributors, ranked by career pages', id: 'needs-table' })}
<p class="hint" id="needs-empty" hidden>No ladder matches that. Try a shorter word or another category.</p>
<p class="needs-more"><button type="button" class="btn secondary" id="needs-more" hidden>Show ${NEEDS_PAGE_SIZE} more</button></p>
<p>Not sure where to start? <a href="/contribute/#review">Review a ladder</a> in a field you know, or <a href="/contribute/nominate/">nominate an expert</a>.</p>
<script>${NEEDS_JS}</script>` }));

const PICK_JS = `(function(){var f=document.getElementById('pick');if(!f)return;f.hidden=false;f.addEventListener('submit',function(e){e.preventDefault();var v=f.elements.ladder.value;if(v)location.href='/ladders/'+v+'/review/';else f.elements.ladder.focus()})})();`;
write('contribute', page({ title: 'Contribute', crumbs: HOME, body: `
<h1>Help build First Rungs</h1><p class="lede">Everything is public and open, every reviewer is credited by name, and you don't need an account for any of it.</p>
<h2 id="review">${ui('contribute', 24)}Review a ladder</h2><p>Know a field well? Go through a ladder rung by rung: keep, change or remove each can-do, and say what's missing. Reviews count toward a ladder becoming Expert reviewed. Helping can take as little as five minutes, such as a suggested change to one rung.</p>
${videoBlock('reviewer', 'Review a ladder: a short orientation')}
<form id="pick" class="pick" hidden><label class="f" for="pick-ladder">Pick a ladder to review</label><div class="sbox"><span class="select-box"><select class="f" id="pick-ladder" name="ladder"><option value="">Choose a ladder</option>${ladderOpts}</select></span><button type="submit">Start review</button></div></form>
<details class="about"><summary>All ${ladders.length} ladders</summary><ul class="picklist">${ladders.slice().sort(byName).map((l) => `<li><a href="/ladders/${l.id}/review/">${esc(l.name)}</a> <span class="hint">${l.rungsData.length} rungs · about ${Math.max(10, l.rungsData.length * 4)} min</span></li>`).join('')}</ul></details>
<h2 id="needs">${ui('nominate', 24)}Ladders needing contributors</h2><p>These ten ladders are listed on the most career pages, and each needs an expert review, a Ladder Maintainer, or both.</p>
${needsTable(NEEDS.slice(0, 10), { esc, ui, caption: 'Top ten ladders needing contributors' })}
<p><a href="${NEEDS_PATH}">All ${n(NEEDS.length)} ladders needing contributors</a></p>
<h2>More ways to help</h2>
<ul class="waysto">
<li id="nominate">${ui('nominate', 28)}<span><a href="/contribute/nominate/"><b>Nominate an expert</b></a> Someone who should review or maintain a ladder, or yourself. Ladder Maintainers make the invitation.</span></li>
<li id="facebook">${ui('facebook', 28)}<span><a href="${FACEBOOK_GROUP}" rel="noopener"><b>Join the Facebook group</b></a> A public group where experts and parents talk about the ladders and ask questions.</span></li>
<li>${ui('contribute', 28)}<span><a href="/contribute/suggest/"><b>Suggest a change</b></a> Spotted something wrong on a rung? Every rung page links here too.</span></li>
<li>${ui('ladder-field', 28)}<span><a href="/contribute/new-ladder/"><b>Propose a new ladder</b></a> A field or skill with no ladder yet.</span></li>
<li>${ui('credentials', 28)}<span><a href="/contribute/credential/"><b>Map a credential</b></a> Run a program, badge, certificate or license? Map it to a rung.</span></li>
<li>${ui('feed', 28)}<span><a href="${REPO}"><b>Work in the source</b></a> Developers can work directly in the repository.</span></li>
<li id="adopt">${ui('ladder-field', 28)}<span><a href="/adopt/"><b>Adopt First Rungs</b></a> Use the ladders in your school, program or app, and tell us so we can list you.</span></li>
</ul>
<h2 id="spread">Get the word out</h2>
<ul class="waysto">
<li id="host">${ui('kind-audio', 28)}<span><a href="${FOUNDER_LINKEDIN}" rel="noopener"><b>Host or write about First Rungs</b></a> Run a podcast, a YouTube channel or a publication? Host Jordan Clive, the founder, or write about First Rungs. The link opens his LinkedIn profile.</span></li>
<li id="connect">${ui('nominate', 28)}<span><a href="/contribute/connectors/"><b>Become a connector</b></a> Introduce an expert you know to their field's ladder. You are credited when their review is accepted.</span></li>
<li id="youtube">${ui('kind-video', 28)}<span><a href="/contribute/youtube/"><b>Offer to appear on the First Rungs YouTube channel</b></a> Practice a field at a high level? Offer to explain on camera what reaching master level takes. The channel is not open yet.</span></li>
<li id="share">${ui('external-link', 28)}<span><b class="wtitle">Share First Rungs</b> Tell the parents, mentors and experts you know.<span class="sharerow"><button type="button" class="btn secondary" data-share-copy>Copy the link</button><a class="btn secondary" href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(SITE_URL)}" rel="noopener">Share on LinkedIn</a><a class="btn secondary" href="mailto:?subject=${encodeURIComponent('First Rungs')}&amp;body=${encodeURIComponent(`${SHARE_TEXT} ${SITE_URL}`)}">Email it</a><button type="button" class="btn secondary" data-share-native hidden>More ways to share</button></span><span class="hint" role="status" data-share-status></span></span></li>
</ul>
<h2 id="maintain">${ui('nominate', 24)}Become a Ladder Maintainer</h2><p>Already reviewed a ladder, and practice the field at master's level? Ladder Maintainers look after the ladders of one field and keep them accurate and safe. <a href="/contribute/maintain/">How reviewers become Ladder Maintainers</a>.</p>
${creditSection()}
<h2>How it works</h2><p>Every contribution goes to the First Rungs team, and to the Ladder Maintainers of that ladder once it has them, who review it in the open. Read the <a href="/contribute/guide/">contributing guide</a>, <a href="/governance/">how First Rungs is run</a> and the <a href="/conduct/">code of conduct</a>.</p>
<script>${PICK_JS}${SHARE_JS}</script>` }));

write('contribute/connectors', page({ title: 'Connectors', desc: 'Connectors introduce experts in their network to review the ladder for their field, and are credited when the review is accepted.', crumbs: `${HOME} / <a href="/contribute/">Contribute</a>`, body: `
<h1>Connectors</h1><p class="lede">${CONNECTOR_WHAT}</p>
<p>Every ladder needs experts in its field to review it before the Draft label comes off. Many of those experts are reached through someone who knows them. Connectors are listed from most to least experts referred whose reviews were accepted. Only people who agreed to be listed appear here.</p>
<h2 id="list">Connectors</h2>
${connectors.length ? `<ol class="rvlist">${connectors.map(connectorItem).join('')}</ol>` : '<p>None listed yet.</p>'}
<h2 id="how">How to become a connector</h2>
<ol>
<li><b>Choose an expert you know.</b> Someone who works, or has worked, near the top of a field. Browse <a href="/ladders/">the ladders</a> to find their field.</li>
<li><b>Share the field's ladder.</b> Send them the ladder's link with a short note that you referred them. For example: "I thought of you as a reviewer for the Hiking ladder on First Rungs: ${SITE_URL}/ladders/hiking/. If you review it, you can give my name under 'Who referred you?'." Each ladder page says about how long its review takes. No account is needed.</li>
<li><b>They name you on the review form.</b> The review form has an optional field, "Who referred you?". Your name there is kept privately with their contact details.</li>
<li><b>You are credited when the review is accepted.</b> Once a Ladder Maintainer accepts the review, the referral counts toward your place in this list. Your name, and "Referred by" beside the expert's credit, are shown only if both of you agree to be named.</li>
</ol>
<h2 id="ask-well">Ask well</h2>
<ul>
<li>Ask adults who practice, teach or examine the field. Write to them as you would about any professional favor.</li>
<li>Ask each person once. If they say no, or do not answer, leave it there.</li>
<li>Never promise anything on behalf of First Rungs, and never share anything about a child.</li>
</ul>
<p>The decision to review is the expert's own. A referral counts once for each expert, however many ladders they review.</p>
<p class="actions"><a class="btn primary" href="/ladders/">Find a field's ladder to share</a> <a class="btn secondary" href="/contribute/nominate/">Nominate an expert instead</a></p>
<p class="hint">Prefer not to reach out yourself? <a href="/contribute/nominate/">Nominate an expert</a>, and a Ladder Maintainer makes the invitation. Read <a href="/contribute/#credit">how credit works</a>.</p>
<p class="helpline">${ui('facebook', 20)}<span><a href="${FACEBOOK_GROUP}" rel="noopener">Join the Facebook group</a>, a public group where experts and parents talk about the ladders.</span></p>` }));
write('contribute/maintain', page({ title: 'Become a Ladder Maintainer', desc: 'How an expert reviewer becomes one of a field\'s Ladder Maintainers.', crumbs: `${HOME} / <a href="/contribute/">Contribute</a>`, body: `
<h1>Become a Ladder Maintainer</h1><p class="lede">You have reviewed a ladder. If you practice the field at master's level, you can help look after it.</p>
${videoBlock('maintainer', 'Become a Ladder Maintainer: a short orientation')}
<h2>What Ladder Maintainers do</h2><p>Ladder Maintainers approve changes to the ladders of one field, never their own. They keep its Safety Gates in place, check every rung, link and named credential once a year, and welcome and credit new reviewers. They also look after the field's career page (<em>What reaching 100 opens up</em>), and ask professionals in their field to review it and suggest fixes, so its jobs, pay and entry paths stay accurate. Each field has two or three Ladder Maintainers, who are peers.</p>
<p>Maintaining a field ladder and its skill ladders can take as little as five minutes a month. It is public, credited work on an open standard, which can show leadership in your field.</p>
<h2>Who can become one</h2><p>Someone who works, or has worked, at the top of the ladder (rung 80 or above on a field ladder, or the last rung of a skill ladder), shown by a public professional record; who has reviewed a ladder in the field; who accepts the <a href="/conduct/">code of conduct</a> and the open license; who declares any interest that could bias a decision; and who can acknowledge review requests within 14 days and take part in the six-monthly activity check.</p>
<p>Ladder Maintainers are named on their field ladder's page and cannot be anonymous; each agrees to this in writing before being listed. The step-by-step <a href="${REPO}/pull/124">Ladder Maintainer path</a> is a Draft, open for comment.</p>
${MAINTAIN_CREDIT}
<p class="actions"><a class="btn primary" href="/contribute/nominate/">Nominate yourself</a> <a class="btn secondary" href="/governance/">How Ladder Maintainers are chosen</a></p>` }));

// Docs pages, built from the repo's own files so the site and the repo never drift apart.
const docLinks = (t) => t
  .replace(/\]\((?:\.\/)?CONTRIBUTING\.md\)/g, '](/contribute/guide/)')
  .replace(/\]\((?:\.\/)?CODE_OF_CONDUCT\.md\)/g, '](/conduct/)')
  .replace(/\]\((?:\.\/)?GOVERNANCE\.md\)/g, '](/governance/)')
  .replace(/\]\(https:\/\/firstrungs\.org(\/[^)#?]*)?([#?][^)]*)?\)/g, (m, p1 = '/', rest = '') => `](${p1.endsWith('/') ? p1 : `${p1}/`}${rest})`)
  .replace(/\]\((?!https?:|\/|#)([^)]+)\)/g, `](${REPO}/blob/main/$1)`);
const docPage = (rel, file, title, crumbs) => {
  const raw = fs.readFileSync(path.join(root, file), 'utf8').replace(/^# .*\n/, '');
  write(rel, page({ title, crumbs, body: `<h1>${esc(title)}</h1>${md(docLinks(raw))}<p class="hint mt-l">This page is built from <a href="${REPO}/blob/main/${file}">${file}</a> in the First Rungs repository.</p>` }));
};
docPage('contribute/guide', 'CONTRIBUTING.md', 'Contributing guide', `${HOME} / <a href="/contribute/">Contribute</a>`);
docPage('conduct', 'CODE_OF_CONDUCT.md', 'Code of conduct', HOME);
docPage('governance', 'GOVERNANCE.md', 'Governance', HOME);

// ---------- /developers/: one-stop integration kit (dev/integration-kit, 9 Dec 2026) ----------
// The code shown is the "quickstart" region of docs/examples/family-os-quickstart.mjs, which
// tests/first-rungs-client.test.mjs runs against local fixtures. The client library is served from
// clients/js/first-rungs.mjs at /clients/first-rungs.mjs (copied below, after site/public).
const FAMILY_QS_FILE = 'docs/examples/family-os-quickstart.mjs';
const familyQs = (() => {
  const m = fs.readFileSync(path.join(root, FAMILY_QS_FILE), 'utf8').match(/\/\/ #region quickstart\n([\s\S]*?)\/\/ #endregion quickstart/);
  if (!m) throw new Error(`${FAMILY_QS_FILE}: missing region quickstart`);
  const lines = m[1].replace(/\n+$/, '').split('\n');
  const indent = Math.min(...lines.filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length));
  return lines.map((l) => l.slice(indent)).join('\n').replace(', ...feed', ''); // feed: the example's test hook
})();
const CLIENT_URL = 'https://firstrungs.org/clients/first-rungs.mjs';
const FR_CREDIT = 'Ladders from First Rungs, firstrungs.org, CC BY 4.0';
const ADOPT_OPTIONS = [['family-system', 'A family system', 'your own family dashboard or app, private'], ['program', 'A school or program', 'a class, club, co-op or training program'], ['public-app', 'A public app', 'an app other families can use'], ['other', 'Something else', '']];
// The "Count me in" form: posts {type} (and, for a public app, an optional name and URL) to /api/adopt/.
// Opt-in only; it remembers on this device that it was sent, so a second visit shows the thank-you instead.
const ADOPT_JS = `(function(){var f=document.getElementById('cmi');if(!f)return;var msg=document.getElementById('cmi-msg'),pub=f.querySelector('.cmi-pub');
function sync(){var t=(f.querySelector('input[name=type]:checked')||{}).value;pub.disabled=t!=='public-app';pub.hidden=t!=='public-app'}
function said(t){msg.textContent=t}
try{if(localStorage.getItem('fr-count-me-in')){said('You are counted. Thank you.')}}catch(e){}
f.addEventListener('change',sync);sync();
f.addEventListener('submit',function(e){e.preventDefault();var t=(f.querySelector('input[name=type]:checked')||{}).value;if(!t){said('Choose the kind of use first.');return}
var b={type:t};if(t==='public-app'){var n=f.elements.name.value.trim(),u=f.elements.url.value.trim();if(n)b.name=n;if(u)b.url=u}
var btn=f.querySelector('button');btn.disabled=true;said('Sending…');
fetch('/api/adopt/',{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify(b)}).then(function(r){return r.json().catch(function(){return{}}).then(function(j){
if(r.ok&&j.ok!==false){try{localStorage.setItem('fr-count-me-in','1')}catch(e){}said(j.name||b.name?'You are counted. Your app goes to First Rungs leadership for review before any listing. Thank you.':'You are counted. Thank you.')}
else{btn.disabled=false;said(j.error||'This could not be sent just now. Please try again later.')}})}).catch(function(){btn.disabled=false;said('This could not be sent just now. Please try again later.')})})})();`;
write('developers', page({ title: 'Build First Rungs into your app', desc: 'For developers: the ladder feed, Mentor Checks and portable learner records in one place, with a zero-dependency JavaScript client, a runnable example, schemas and specs.', crumbs: HOME, body: `
<h1>Build First Rungs into your app</h1>
<p class="lede">Open ladders, Mentor Checks and portable learner records, for any app a family uses, from a private family dashboard to a public app. Free, with no account, key or permission needed.</p>
${ADOPTERS_LINE ? `<p class="adopt-count">${esc(ADOPTERS_LINE)}. <a href="#count-me-in">Count yours in</a></p>` : ''}
<h2 id="pillars">${ui('feed', 24)}Three parts</h2>
<ul><li><strong>Ladders</strong>: every published ladder as static JSON at <a href="/feed/v1/index.json">/feed/v1/</a>, with permanent can-do IDs and a version contract. <a href="${REPO}/blob/main/docs/FEED.md">Feed guide</a>.</li>
<li><strong>Mentor Checks</strong>: an open protocol for asking a trusted adult to confirm can-dos and getting back a signed record (Draft v0.1). <a href="/developers/mentor-checks/">Adoption guide</a>.</li>
<li><strong>Learner records</strong>: one file per child, kept by the family, holding parent checks and Mentor Check records, which moves between apps (Draft v0.1). <a href="${REPO}/blob/main/docs/LEARNER-RECORD.md">Spec</a>.</li></ul>
<h2 id="quickstart">${ui('next', 24)}Quick start</h2>
<ol><li><strong>Sync the feed by <code>content_hash</code>.</strong> Fetch <code>index.json</code> at least once a day and fetch a ladder again only when its hash changes. A ladder that leaves the index is withdrawn: hide it, and keep any credit on record.</li>
<li><strong>Show a ladder's status, or link to its page.</strong> Every ladder is Draft, Under review or Expert reviewed. An app that shows a ladder must show its status or link to the ladder's First Rungs page (<code>page_url</code>), which does. A Draft has been checked but not yet reviewed by named experts.</li>
<li><strong>Keep one learner record per child, on the family's device.</strong> It holds a random ID and a nickname the parent chooses, nothing else about the child. A parent checks can-dos up to the parent ceiling, rung 30, and affirms any Safety Gate first.</li>
<li><strong>Request Mentor Checks for higher rungs.</strong> Above rung 30, only a Mentor Check counts. Your app signs a request, a mentor the family knows answers it, and the signed record joins the learner record. <a href="/developers/mentor-checks/">How to add Mentor Checks</a>.</li></ol>
<h3 id="client">The client library</h3>
<p><a href="${REPO}/blob/main/clients/js/first-rungs.mjs">clients/js/first-rungs.mjs</a> does steps 1 to 3: one file of plain JavaScript with no dependencies, for browsers, Node 18 or newer and Deno. Copy it into your app, or import it from <code>${CLIENT_URL}</code>. There is no package to install. <a href="${REPO}/blob/main/clients/js/README.md">Read the README</a>.</p>
<pre class="code" tabindex="0" aria-label="Code: quick start"><code>${esc(`import * as fr from '${CLIENT_URL}';\n\n`)}${esc(familyQs.replace(/\b(syncLadders|memoryStore|storedLadder|canDos|newAppKeys|newLearnerRecord|addParentCheck|progress|exportRecord|validate|STATUS_LABEL|CREDIT)\b/g, 'fr.$1'))}</code></pre>
<p class="hint">This is <a href="${REPO}/blob/main/${FAMILY_QS_FILE}">${FAMILY_QS_FILE}</a>, a runnable example: it syncs two ladders, starts a learner record, adds a parent check, prints progress and writes the record file. Run it with <code>node ${FAMILY_QS_FILE}</code>.</p>
<h2 id="license">${ui('summary', 24)}License and credit</h2>
<p>The ladders are <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Wherever your app shows them, show this credit line:</p>
<p class="credit-line"><code>${FR_CREDIT}</code></p>
<p>Schemas, examples and code are <a href="https://www.apache.org/licenses/LICENSE-2.0">Apache 2.0</a>. Using First Rungs does not mean First Rungs has reviewed or endorsed your app, and you may not say that it has.</p>
<h2 id="reference">${ui('evidence', 24)}Specs, schemas and examples</h2>
<ul><li>Specs: <a href="${REPO}/blob/main/docs/FEED.md">ladder feed</a>, <a href="${REPO}/blob/main/docs/LEARNER-RECORD.md">learner records and parent checks</a> (Draft v0.1), <a href="${REPO}/blob/main/docs/MENTOR-CHECKS.md">Mentor Checks</a> (Draft v0.1).</li>
<li>Schemas (JSON Schema 2020-12): <a href="${REPO}/blob/main/schema/learner-record.schema.json">learner record</a>, <a href="${REPO}/blob/main/schema/parent-check.schema.json">parent check</a>, <a href="${REPO}/blob/main/schema/mentor-check-request.schema.json">check request</a>, <a href="${REPO}/blob/main/schema/mentor-check-record.schema.json">check record</a>, <a href="${REPO}/blob/main/schema/climb-card.schema.json">Climb Card</a>, <a href="${REPO}/tree/main/schema">all schemas</a>.</li>
<li>Examples, signed with throwaway keys: <a href="${REPO}/blob/main/docs/examples/learner-record.example.json">learner record</a>, <a href="${REPO}/blob/main/docs/examples/parent-check.example.json">parent check</a>, <a href="${REPO}/tree/main/docs/examples">all examples</a>.</li>
<li>Climb Cards show a child's mentor-checked rungs anywhere, with one script tag: <a href="/card/demo/">demo and widget</a>.</li>
<li>Ladder source files: <a href="${REPO}/blob/main/ladders/README.md">file format</a> and <a href="${REPO}">the repository</a>.</li></ul>
<h2 id="privacy">${ui('safety', 24)}Privacy</h2>
<p>${words(`First Rungs holds nothing that identifies a child. It runs no family accounts and no sync or relay server, and the feed is static files. Mentors who use the First Rungs mentor app have accounts.`, `First Rungs holds nothing that identifies a child. It runs no account, sync or relay server, and the feed is static files.`)} Learner records live on the family's devices and move only as files the parent chooses to send; never send one to First Rungs. An app that holds learner records follows the <a href="${REPO}/blob/main/docs/LEARNER-RECORD.md#rules-for-apps-that-hold-learner-records">holder rules</a> and the <a href="/developers/mentor-checks/#musts">child safety and privacy duties</a>, including the children's privacy laws that apply to it.</p>
<h2 id="changes">${ui('feed', 24)}Changes to the feed format</h2>
<p>First Rungs announces every change to the feed's format at least 30 days before it reaches the live feed, as a public issue whose title starts "Feed format:" (<a href="${REPO}/issues?q=%22Feed+format%3A%22">see them</a>). New fields may be added after notice, so read the fields you need and ignore the rest. A breaking change would ship as <code>/feed/v2/</code> alongside <code>v1</code>. Ladder content follows the <a href="${REPO}/blob/main/docs/FEED.md#the-version-contract">version contract</a>: patch for wording, minor for additions, major for re-scaling with a <code>rescale_map</code>.</p>
<h2 id="listed">${ui('nominate', 24)}Get listed on Apps</h2>
<p>A public app can be listed on <a href="/apps/">Apps built on First Rungs</a>. <a href="/apps/submit/">Submit it for review</a> (the form becomes a public issue), or open a pull request that adds it to <a href="${REPO}/blob/main/community/apps.yaml">community/apps.yaml</a>. First Rungs leadership checks it against <a href="/apps/submit/#criteria">the criteria</a> first. A listing is credit only, not an endorsement.</p>
<h2 id="count-me-in">${ui('contribute', 24)}Count me in</h2>
<p>Many systems built on First Rungs are private and will never be listed. If you have built it into yours, you can choose to be counted in the public total of systems built on First Rungs, shown on this page once anyone is counted. It is anonymous, and nothing is counted unless you send this. No email and nothing about any child; one count per place per day.</p>
<form id="cmi" class="cmi"><fieldset><legend class="f">What are you building?</legend>
${ADOPT_OPTIONS.map(([v, t, d]) => `<label class="check"><input type="radio" name="type" value="${v}" required> ${esc(t)}${d ? ` <span class="hint">(${esc(d)})</span>` : ''}</label>`).join('\n')}</fieldset>
<fieldset class="cmi-pub" disabled hidden><legend class="hint">Optional, for a public app that wants to be considered for Apps. Reviewed before any listing.</legend>
<label class="f" for="cmi-name">App name <span class="hint opt">(optional)</span></label><input id="cmi-name" name="name" type="text" maxlength="60">
<label class="f" for="cmi-url">Its public page <span class="hint opt">(optional)</span></label><input id="cmi-url" name="url" type="url" maxlength="200" placeholder="https://"></fieldset>
<p><button class="send" type="submit">Count me in</button></p><div id="cmi-msg" role="status"></div></form>
<p class="hint">From code, the client library's <code>countMeIn({ type })</code> does the same. It is never called automatically.</p>
<script>${ADOPT_JS}</script>` }));

write('mentor-checks', page({ title: 'Mentor Checks', desc: 'Someone you trust confirms each step: how a mentor a parent chooses checks a child\'s can-dos, with the signed result kept by the family.', crumbs: HOME, body: `
<h1>Mentor Checks</h1><p class="lede">Someone you trust confirms each step, and the family keeps the record. Checked rungs give a young person a record of real skill when they start work.</p>
<p>The parent is the first mentor and checks the early rungs. Ask a master in the field once your child is moving on their own: a master's time is a significant favor, and most masters are glad to give it to a young person who is self-driven and persistent.</p>
<p class="notice ok"><strong>Protocol Draft v0.1.</strong> The core choices are decided; the details are open for comment. <a href="/contribute/suggest/">Suggest a change</a>.</p>
<h2>What a Mentor Check is</h2><p>Every can-do has a one-line “how a mentor checks it”. In a Mentor Check, a coach, teacher, neighbour, relative or another parent, chosen by the child's parent, uses that line to watch or ask, then says <strong>yes</strong> or <strong>not yet</strong>. The result is a mentor-attested record that belongs to the family.</p>
<h2>How a rung gets checked</h2>
${checkSteps()}
<h2 id="records">The record stays with the family</h2><p>The result comes back signed, so anyone can tell it hasn't been changed. It lives on the family's own device in <a href="/apps/">the First Rungs web app</a>${APP_SOON}, can move to any other app that follows the standard, and can be deleted at any time.</p>
<h2>What First Rungs never does</h2>
<ul><li>Find, match or vet mentors. <strong>Parents choose who mentors their child, and are responsible for that choice.</strong> To look for a mentor, start with <a href="/mentor-programs/">established programs that screen their own adults</a>.</li>
<li>Let mentors and children message each other. Everything goes through the parent.</li>
<li>Hold any data about children. Checks travel between the family's app and the mentor's app, never through First Rungs.${words(` For each check, First Rungs keeps only a receipt: ${RECEIPT}.`, '')}</li>
<li>Replace a Safety Gate. A gated can-do still needs a qualified adult, and the mentor must confirm they are one. <a href="/safety/">About Safety Gates</a>.</li></ul>
<h2 id="climb-card">Show your climb</h2><p>A parent can turn the checks the family keeps into a Climb Card: one link that shows the rungs a child has reached, checked in the browser of whoever opens it. It's off until the parent makes one, and the parent picks what goes on it and who gets the link. <a href="/card/demo/">See a demo card</a> · <a href="${REPO}/blob/main/docs/MENTOR-CHECKS.md#12-climb-card-portable-display">Spec</a></p>
<h2>For app makers</h2><p>One open standard for ladders and Mentor Checks, free to use. Build it into your app; records stay with the family. Requests and records name can-dos by their permanent IDs in the <a href="/developers/">ladder feed</a>, are signed on the device, and carry only a nickname the parent chooses. First Rungs will also publish a free, simple mentor app that works offline, so mentors never need to learn your app.</p>
<p class="helprow"><a href="/developers/mentor-checks/">${ui('next', 20)}Adopt Mentor Checks in your product</a><a href="${REPO}/blob/main/docs/MENTOR-CHECKS.md">${ui('summary', 20)}Read the spec</a></p>` }));

// ---------- /mentor-programs/: established programs that screen their own mentors, by category (Draft) ----------
const MP_NOTE = '<p class="notice ok"><strong>First Rungs links to programs. It never matches, screens or endorses individuals.</strong> Each program screens its adults by its own policy and is responsible for that screening. Ask the local chapter how it screens and trains the adults your child will work with. A listing here does not mean the program uses or endorses First Rungs.</p>';
const mpAges = (a) => !a || a === 'see program' ? '' : /^(grades|high school)/.test(a) ? a[0].toUpperCase() + a.slice(1) : `Ages ${a}`;
const mpItem = (m) => `<li class="mprog"><p class="mprog-name">${extLink(m.url, esc(m.name))}</p><p class="mprog-meta"><span class="tag">${esc(m.kind)}</span>${mpAges(m.ages) ? `<span class="tag">${esc(mpAges(m.ages))}</span>` : ''}</p><p>${esc(m.notes)}</p></li>`;
const mpList = (list) => `<ul class="mprogs">${list.map(mpItem).join('')}</ul>`;
const MP_DRAFT = `<div class="banner">${ui('status-draft', 20)}<p><strong>Draft.</strong> This list is new and not yet reviewed. Every link was checked on 6 Dec 2026. <a href="/contribute/suggest/">Suggest a program</a></p></div>`;
const MP_HOW = '<p>The parent is your child\'s first mentor and checks the early rungs. When your child is moving on their own, a mentor from an established program can help with the higher rungs. Any adult your child works with can then give a <a href="/mentor-checks/">Mentor Check</a>.</p>';
if (mentorPrograms.length) {
  write('mentor-programs', page({ title: 'Find a mentor program', desc: 'Established programs that screen their own mentors, listed by category. First Rungs links to programs and never matches, screens or endorses individuals.', crumbs: HOME, body: `
${MP_DRAFT}<h1>Find a mentor program</h1><p class="lede">Established programs already screen the adults who mentor young people. Find the ones that work in your child's field.</p>
${MP_HOW}${MP_NOTE}
<h2>By category</h2>${familyTiles('/mentor-programs/', families).replace(/href="\/mentor-programs\/#([a-z0-9-]+)"/g, 'href="/mentor-programs/$1/"')}
<h2>Programs for every field</h2>${mpList(programsFor('all').every)}` }));
  for (const f of families) {
    const { own, every } = programsFor(f.slug);
    write(`mentor-programs/${f.slug}`, page({ title: `Find a mentor program: ${f.name}`, desc: `Established programs that screen their own mentors for ${f.name.toLowerCase()}. First Rungs links to programs and never matches, screens or endorses individuals.`, crumbs: `${HOME} / <a href="/mentor-programs/">Find a mentor program</a>`, body: `
${MP_DRAFT}<div class="lhead field"><span class="tile big">${familyImg(f, 56)}</span><div><h1>${esc(f.name)}: find a mentor program</h1></div></div>
<p class="lede">Programs that screen their own adults and work in ${esc(f.name.toLowerCase())}.</p>
${MP_HOW}${MP_NOTE}
${own.length ? `<h2>Programs in ${esc(f.name.toLowerCase())}</h2>${mpList(own)}` : `<p>No program is listed for ${esc(f.name.toLowerCase())} yet. <a href="/contribute/suggest/">Suggest one</a>.</p>`}
<h2>Programs for every field</h2>${mpList(every)}
<p class="hint mt-l">Ladders in this category: <a href="/ladders/#${f.slug}">${esc(f.name)}</a>. Data: <a href="${REPO}/blob/main/catalog/mentor-programs.csv">catalog/mentor-programs.csv</a>.</p>` }));
  }
}

// ---------- /developers/mentor-checks/: the adoption guide for engineers ----------
// Code comes from docs/examples/mentor-check-quickstart.mjs (run by tests/mentor-check-quickstart.test.mjs), region by region.
const QUICKSTART_FILE = 'docs/examples/mentor-check-quickstart.mjs';
const quickstart = fs.readFileSync(path.join(root, QUICKSTART_FILE), 'utf8');
const region = (name) => {
  const m = quickstart.match(new RegExp(`// #region ${name}\\n([\\s\\S]*?)// #endregion ${name}`));
  if (!m) throw new Error(`${QUICKSTART_FILE}: missing region ${name}`);
  return m[1].replace(/^\/\/ \d\. .*\n(?:\/\/ {3,}.*\n)*/, '').replace(/\n+$/, '');
};
const codeBlock = (name) => `<pre class="code" tabindex="0" aria-label="Code: ${name}"><code>${esc(region(name))}</code></pre>`;
const dgBox = (x, y, w, h, title, lines, cls = 'dg-box') => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="14"/><text class="dg-t" x="${x + 16}" y="${y + 28}">${title}</text>${lines.map((t, i) => `<text class="dg-s" x="${x + 16}" y="${y + 52 + i * 20}">${t}</text>`).join('')}`;
const dgMarker = (id) => `<defs><marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="dg-head" d="M0 0L10 5L0 10z"/></marker></defs>`;
const PARENT_LINES = ['Your product, on the family\'s device', 'Makes and signs the request', 'Verifies and keeps the record'];
const MENTOR_LINES = ['First Rungs\' free web app, or yours', 'Shows each can-do and its check', 'Signs yes or not yet'];
const DIAGRAM_LABEL = 'The parent\'s app sends a signed check request to the mentor app by link or QR code. The mentor app sends a signed record back by return URL, link, QR code or file. Both apps read the public ladder feed. There is no First Rungs server in between.';
const DIAGRAM = `<figure class="diagram">
<svg class="dg-wide" viewBox="0 0 760 340" role="img" aria-label="${DIAGRAM_LABEL}">${dgMarker('dg-a-w')}
${dgBox(230, 8, 300, 70, 'Public ladder feed', ['firstrungs.org/feed/v1 · static JSON'], 'dg-feed')}
${dgBox(8, 150, 250, 140, 'Parent\'s app', PARENT_LINES)}${dgBox(502, 150, 250, 140, 'Mentor app', MENTOR_LINES)}
<path class="dg-read" d="M300 78L150 150" marker-end="url(#dg-a-w)"/><path class="dg-read" d="M460 78L610 150" marker-end="url(#dg-a-w)"/>
<text class="dg-s" x="196" y="112" text-anchor="end">reads</text><text class="dg-s" x="564" y="112">reads</text>
<path class="dg-flow" d="M262 196H498" marker-end="url(#dg-a-w)"/><text class="dg-l" x="380" y="186" text-anchor="middle">Check request</text><text class="dg-s" x="380" y="216" text-anchor="middle">link or QR code</text>
<path class="dg-flow" d="M498 256H262" marker-end="url(#dg-a-w)"/><text class="dg-l" x="380" y="246" text-anchor="middle">Signed record</text><text class="dg-s" x="380" y="276" text-anchor="middle">return URL, link, QR or file</text>
<text class="dg-note" x="380" y="326" text-anchor="middle">No First Rungs server in between</text></svg>
<svg class="dg-narrow" viewBox="0 0 360 580" role="img" aria-label="${DIAGRAM_LABEL}">${dgMarker('dg-a-n')}
${dgBox(30, 8, 300, 70, 'Public ladder feed', ['firstrungs.org/feed/v1 · static JSON'], 'dg-feed')}
${dgBox(8, 118, 344, 132, 'Parent\'s app', PARENT_LINES)}${dgBox(8, 390, 344, 132, 'Mentor app', MENTOR_LINES)}
<path class="dg-read" d="M180 78V114" marker-end="url(#dg-a-n)"/><path class="dg-read" d="M330 43H356V456H354" marker-end="url(#dg-a-n)"/>
<path class="dg-flow" d="M60 254V386" marker-end="url(#dg-a-n)"/><path class="dg-flow" d="M300 386V254" marker-end="url(#dg-a-n)"/>
<text class="dg-l" x="80" y="296">Check request</text><text class="dg-s" x="80" y="316">link or QR code</text>
<text class="dg-l" x="280" y="336" text-anchor="end">Signed record</text><text class="dg-s" x="280" y="356" text-anchor="end">return URL, link, QR or file</text>
<text class="dg-note" x="180" y="562" text-anchor="middle">No First Rungs server in between</text></svg>
<figcaption>${DIAGRAM_LABEL}</figcaption></figure>`;
const MUSTS = [
  ['Parent consent and account ownership', 'The parent holds the account and agrees to every request before it is made.'],
  ['Nickname only', 'A request carries a nickname the parent picks. Never a full name, birthdate, photo, school, location or contact details.'],
  ['No mentor–child messaging', 'No way for a mentor and a child to message, find or connect with each other, inside the check or outside it. No mentor directory.'],
  ['No ads or tracking', 'No ads, and no third-party scripts or analytics on any page that reads a request link (they can record the fragment).'],
  ['The family owns the record', 'The parent can see, export, revoke and delete. Deleted records are gone from your servers within 30 days. Never sell records or use them for ads.'],
  ['Child privacy law is your duty', 'You must follow the laws that apply to you, such as COPPA in the United States for services aimed at children under 13 (16 CFR Part 312). This guide is not legal advice.'],
];
const CONFORM = [
  'Reads can-do IDs, wording, mentor checks and Safety Gates from the public feed.',
  'Makes requests that pass schema/mentor-check-request.schema.json, signed with Ed25519 over canonical JSON.',
  'Carries the whole request in the link fragment (#r=), and shows the same link as a QR code.',
  'Opens requests for 14 days by default; never more than 30 days from creation.',
  'Receives records by at least one offline method (QR code or file), and offers HTTPS at a single-use return URL or a return link for mentors who are not in the room.',
  'Checks every record: schema, signature, request_hash, request_id, ladder, can-dos asked for, time window, Safety Gates, revoked mentors.',
  'Shows a failed record to the parent with the reason; never drops it silently, never stores it as valid.',
  'Warns when a known mentor signs with a new key.',
  'Stores a record only after the parent confirms it, and never edits a signed record.',
  'Applies feed versions: patch and minor keep credit; major moves it with rescale_map.',
  'Lets the parent revoke mentors, cancel requests, export records as JSON and delete them.',
  'Meets every item in the child safety and privacy list above.',
];
write('developers/mentor-checks', page({ title: 'Adopt Mentor Checks in your product', desc: 'An engineer\'s guide to adding First Rungs Mentor Checks to an app: architecture, quickstart code, verification, child safety rules and conformance.', crumbs: `${HOME} / <a href="/developers/">Developers</a>`, body: `
<h1>Adopt Mentor Checks in your product</h1>
<p class="lede">Let a parent ask someone they trust to confirm a child's can-dos, and get back a signed record the family keeps. ${words(`Your app and its families need no First Rungs account, and there is no fee.`, `No First Rungs account, server or fee.`)}</p>
<p class="notice ok"><strong>Protocol Draft v0.1</strong> (<code>first-rungs-mentor-check/0.1</code>). The core choices are decided; details may still change before v1.0. Read the <a href="${REPO}/blob/main/docs/MENTOR-CHECKS.md">full spec</a>.</p>
<h2 id="who">Who this is for</h2>
<p>Engineers building an app, site or program tool that families use: homeschool and co-op tools, school and club apps, family organisers, coaching apps, learning platforms. You will build the <strong>parent app</strong> side. Mentors use First Rungs' free web mentor app, or a mentor mode you build yourself. Parents and mentors can read <a href="/mentor-checks/">the plain-words version</a>.</p>
<h2 id="architecture">How it fits together</h2>
${DIAGRAM}
<p>Two signed JSON documents travel between two apps: a <strong>check request</strong> (parent to mentor) and a <strong>check record</strong> (mentor to parent). Each is signed with Ed25519 over canonical JSON. Both apps read can-do wording and Safety Gates from the same public feed by ID, so the documents stay small and carry no ladder text.</p>
<h2 id="quickstart">Quickstart</h2>
<p>Plain JavaScript with Web Crypto: runs in current browsers and in Node 20 or newer. The code below is the file <a href="${REPO}/blob/main/${QUICKSTART_FILE}">${QUICKSTART_FILE}</a>, and our tests run it against the signed examples on every change. Start with the shared helpers:</p>
${codeBlock('helpers')}
<h3 id="step-1">1. Read the feed and pick can-do IDs</h3>
<p>Pin the ladder's <code>id</code>, <code>version</code> and <code>content_hash</code> from the feed index. Let the parent choose can-dos on a rung; show each one's text and <code>mentor_check</code> line.</p>
${codeBlock('feed')}
<h3 id="step-2">2. Build and sign a check request, and share it</h3>
<p>The parent picks the can-dos (1 to 30), a nickname and a mentor they know. Your app signs the request with its own key, puts the whole request in the link's fragment, and shows the link and the same link as a QR code (any QR library will do). The parent sends it through whatever channel they already use with that adult.</p>
${codeBlock('request')}
<p class="hint">Requests are open 14 days by default. A parent can extend one to at most 30 days from creation: re-sign it with the same <code>request_id</code> and a later <code>expires_at</code>, and share the new link.</p>
<h3 id="step-3">3. Receive the check record</h3>
<p>Online, the mentor app POSTs the record to the request's <code>return.url</code>. Offline (a ski slope, a workshop), it shows the record as a QR code or saves a file for the parent's app to scan or import.</p>
${codeBlock('receive')}
<h3 id="step-4">4. Verify it</h3>
<p>First validate the record against <a href="${REPO}/blob/main/schema/mentor-check-record.schema.json">the record schema</a> with any JSON Schema 2020-12 validator. Then check the signature, that it answers a request you sent and haven't seen answered, that it matches that request's ladder (<code>id</code>, <code>version</code>, <code>content_hash</code>), nickname and can-dos, that it arrived inside the request's window, and that every gated can-do carries an affirmed Safety Gate.</p>
${codeBlock('verify')}
<p class="hint">Treat a can-do as gated if it is gated in the record's ladder version or in the current feed, so an old record can't skip a gate added since. The signature proves the record hasn't changed; it doesn't prove who the mentor is. The parent knows who they sent the link to, so show the mentor's display name and remember their key.</p>
<h3 id="step-5">5. Store it, and follow ladder versions</h3>
<p>Show the record to the parent and store it only after they confirm. Keep the signed original unchanged. When the feed's version moves on, work out what the record still credits:</p>
${codeBlock('versions')}
<h2 id="revocation">Revoking mentors and deleting records</h2>
<ul><li><strong>Revoke a mentor:</strong> add their key to your revoked set (the check in step 4 then refuses their records), stop accepting at the return URLs of requests you sent them, and stop offering them for new requests. The parent chooses whether past records stay.</li>
<li><strong>Cancel a request:</strong> its return URL stops accepting.</li>
<li><strong>Delete a record:</strong> remove it everywhere, including your servers, within 30 days.</li>
${words(`<li>There is no central list of revoked mentors. Revoking one is the parent's choice, kept in your app.</li></ul>
<h2 id="receipts">Confirm a check with First Rungs (Draft)</h2><p>A mentor who signs in the First Rungs mentor app leaves a receipt: ${RECEIPT}. Make the same fingerprint from the record you hold, <code>sha256(canon(cardForm(record)))</code>, and ask First Rungs about it. The answer is <code>signed</code> with the day and the account's name, <code>withdrawn</code> with the day, or <code>none</code>. Send the fingerprint alone, never the record. Say "Confirmed by First Rungs" only for <code>signed</code>, and never suggest that First Rungs has checked the mentor's skill or background. The address to ask is not open yet. <a href="${REPO}/blob/main/docs/MENTOR-CHECKS.md#19-draft-v02-mentor-accounts-and-receipts">Section 19 of the protocol</a>.</p>`, `<li>There is no central revocation list, because there is no central service.</li></ul>`)}
<h2 id="musts">Child safety and privacy: what you must do</h2>
<ul class="musts">${MUSTS.map(([t, d]) => `<li>${ui('safety', 20)}<span><b>${t}.</b> ${d}</span></li>`).join('')}</ul>
<p class="hint">A Mentor Check never replaces a Safety Gate, the qualified adult it calls for, local rules or your own program's safety duties. <a href="/safety/">About Safety Gates</a>.</p>
<h2 id="conformance">Conformance checklist (parent app)</h2>
<ul class="conform">${CONFORM.map((c) => `<li>${ui('evidence', 20)}<span>${c}</span></li>`).join('')}</ul>
<p>Conformance is self-declared for now. A validator in the repository will follow. See the spec's <a href="${REPO}/blob/main/docs/MENTOR-CHECKS.md#13-conformance-levels">conformance levels</a> for reader and mentor apps.</p>
<h2 id="vectors">Test vectors and schemas</h2>
<ul><li><a href="${REPO}/blob/main/docs/examples/mentor-check-request.example.json">Signed example request</a> and <a href="${REPO}/blob/main/docs/examples/mentor-check-record.example.json">the record that answers it</a>, really signed with throwaway keys. Your <code>sha256(canon(request))</code> must equal the record's <code>request_hash</code>.</li>
<li><a href="${REPO}/blob/main/schema/mentor-check-request.schema.json">Request schema</a> and <a href="${REPO}/blob/main/schema/mentor-check-record.schema.json">record schema</a> (JSON Schema 2020-12, Apache 2.0).</li>
<li><a href="${REPO}/blob/main/tests/mentor-check-quickstart.test.mjs">The tests</a> that run this guide's code.</li></ul>
<h2 id="org-credentials">Draft v0.2: organization-issued mentor credentials</h2>
<div class="banner">${ui('status-draft', 20)}<p><strong>Draft, not final.</strong> Proposed 6 Dec 2026 for protocol v0.2. Nothing here changes v0.1, and you need none of it to conform to v0.1.</p></div>
<p>An organization that already screens its adults (a youth program, a mentoring nonprofit, a school, an employer or a family app) can sign an "approved mentor" credential for one mentor's key: an Open Badges 3.0 credential, which is a W3C Verifiable Credential, with the organization's key published at its own domain, a scope of ladders or categories, an expiry date and a revocation list. It carries the mentor's display name and nothing else personal. Each v0.2 record then says which path applied, <code>parent-vouched</code> or <code>org-credentialed</code>, and your app shows "approved by" the organization only when the credential verifies. First Rungs runs no sign-up, matching or screening and keeps no list of organizations: the organization stands behind its approval, and the parent stands behind their own choice.</p>
<p class="helprow"><a href="${REPO}/blob/main/docs/MENTOR-CHECKS.md#18-draft-v02-organization-issued-mentor-credentials">${ui('summary', 20)}Read the draft (section 18)</a><a href="${REPO}/blob/main/schema/mentor-credential.schema.json">${ui('feed', 20)}Draft schema</a><a href="${REPO}/blob/main/docs/examples/mentor-credential.example.json">${ui('evidence', 20)}Signed example</a></p>
<h2 id="versions">Versions and feedback</h2>
<p>The protocol version is in every document's <code>protocol</code> field. Version 0.x may change in ways that break; from v1.0, breaking changes ship as a new protocol version alongside the old one. Version 0.2 aims to express records as W3C Verifiable Credentials and Open Badges 3.0. Ladder versions follow the <a href="${REPO}/blob/main/docs/FEED.md#the-version-contract">feed's version contract</a>.</p>
<p class="helprow"><a href="/contribute/suggest/">${ui('contribute', 20)}Suggest a change</a><a href="${REPO}/issues">${ui('feed', 20)}Open an issue on GitHub</a><a href="${REPO}/blob/main/docs/MENTOR-CHECKS.md">${ui('summary', 20)}Read the full spec</a></p>` }));

// /reviewers/: every consented maintainer and expert reviewer, by can-dos reviewed then lines, searchable.
// /contributors/ redirects here (vercel.json).
const personText = (p) => esc([p.name, p.headline, p.summary].filter(Boolean).join(' ').toLowerCase());
write('reviewers', page({ title: 'Ladder Maintainers and expert reviewers', desc: 'The Ladder Maintainers and expert reviewers who keep First Rungs accurate and safe.', crumbs: HOME, body: `
<h1>Ladder Maintainers and expert reviewers</h1><p class="lede">Every ladder is checked by experts in its field before it leaves draft.</p>
<p>Ladder Maintainers look after a field's ladders and approve each change. Expert reviewers check a ladder rung by rung. Each group is listed from most to least active, measured by can-dos reviewed and then by lines changed by hand in the <a href="${REPO}">First Rungs repository</a>. Drafts written with AI count for nobody. A star marks the most active 10%. Only people who agreed to be listed appear here. <a href="/contribute/nominate/">Become an expert reviewer</a></p>
${searchBox({ mode: 'all', scope: 'people-list', empty: 'people-empty', status: 'people-status', label: 'Search Ladder Maintainers and reviewers', action: '/reviewers/', placeholder: 'Search by name or field', noun: ['person matches', 'people match'] })}
<div id="people-list">
<h2 id="maintainers">Ladder Maintainers</h2>
${rankedMaint.length ? `<ul class="pgrid">${rankedMaint.map((p) => personCard(p, '', { lines: p.lines, reviewed: p.reviewed, attrs: ` data-item data-text="${personText(p)}"` })).join('')}</ul>` : '<p>None listed yet.</p>'}
<h2 id="expert-reviewers">Expert reviewers</h2>
<ul class="rvlist">${rankedRev.map((p) => reviewerItem(p, { lines: p.lines, reviewed: p.reviewed, attrs: ` data-item data-text="${personText(p)}"` })).join('')}${joinReviewer}</ul>
</div>
<p class="hint" id="people-empty" hidden>Nobody matches that. <a href="/contribute/nominate/">Become an expert reviewer</a>.</p>
<script>${SEARCH_JS}</script>` }));

write('maintainers', page({ title: 'Ladder Maintainers', crumbs: HOME, body: `
<h1>Ladder Maintainers</h1><p class="lede">Each field has two or three Ladder Maintainers, who are peers. Being a Ladder Maintainer is a status kept by staying active.</p>
<h2 id="lead">${esc(LEAD_MAINTAINER.title)}</h2><p><a href="/about/#lead-maintainer">${esc(LEAD_MAINTAINER.name)}</a> is the ${esc(LEAD_MAINTAINER.title)}. He ${LEAD_DUTY}. <a href="/governance/">How First Rungs is run</a></p>
<h2 id="by-ladder">Ladder Maintainers by ladder</h2>
${tableWrap(`<table><tr><th scope="col">Ladder</th><th scope="col">Maintainers</th></tr>${ladders.map((l) => `<tr><td><a href="/ladders/${l.id}/">${esc(l.name)}</a></td><td>${(l.maintainers || []).length ? l.maintainers.map((m) => esc(typeof m === 'string' ? m : m?.name)).join(', ') : 'None yet. <a href="/contribute/nominate/">Nominate someone, or yourself</a>.'}</td></tr>`).join('')}</table>`, 'Ladder Maintainers by ladder')}
<p>Emeritus Ladder Maintainers are thanked here by name once there are any. Read <a href="/governance/">how Ladder Maintainers are chosen</a>, or <a href="/contribute/maintain/">become a Ladder Maintainer</a>.</p>` }));

write('about', page({ title: 'About', crumbs: HOME, body: `
<h1>About First Rungs</h1><p class="lede">Find what you were born to do.</p>
<h2 id="why">Why First Rungs</h2><p>For generations, people learned a trade or a profession in entry-level work: the first rungs of a career. AI and robots now do much of that work, and employers hire fewer beginners to learn on the job. First Rungs exists so that young people do not depend on those rungs. Each ladder shows what a field takes, from knowing nothing to master level, and most field ladders show <a href="/glossary/#first-job">where a first job starts</a>. A young person chooses a field, climbs it with mentors the family trusts, and starts work already past the first rungs.</p>
<p>Entry-level work is being automated, in more careers every year. First Rungs is an open source project that defines clear, checkable capability ladders for every field, from knowing nothing to master level, for children and teens, their parents and caregivers, and their mentors. Any school, college, apprenticeship or training program can use them as a measuring stick.</p>
<p>It stands on three pillars: <strong>ladders</strong> that show what mastery takes; <strong>Mentor Checks</strong>, an open way for someone a parent trusts to confirm each step; and <strong>portable records</strong> the family keeps, in any app. First Rungs holds nothing that identifies a child: checks travel between the family's app and the mentor's app, never through us.${words(` We keep only a receipt that a mentor signed: ${RECEIPT}.`, '')} <a href="/mentor-checks/">How Mentor Checks work</a>.</p>
<p>We point to the leading institutions in every field and never take their credit. Ladders are licensed <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>; schemas and code <a href="https://www.apache.org/licenses/LICENSE-2.0">Apache 2.0</a>. ${words(`Mentors and contributors have accounts. Parents do not need one, and nothing that identifies a child is collected on this site.`, `No accounts, and nothing that identifies a child, are collected on this site.`)} We count visits with cookieless <a href="/terms/#privacy">Plausible Analytics</a>, which collects no personal data, and never on Climb Card pages.</p>
<h2 id="who">Who we are</h2>
<p>First Rungs is reviewed in the open by experts in each field and run by the people who maintain its ladders. Each field is to have two or three Ladder Maintainers: experts in the field who keep its ladders accurate and safe and approve every change. <a href="/governance/">How Ladder Maintainers are chosen</a></p>
<h3 id="lead-maintainer">${esc(LEAD_MAINTAINER.title)}</h3>
<p>${esc(LEAD_MAINTAINER.name)} founded First Rungs and is its ${esc(LEAD_MAINTAINER.title)}. He ${LEAD_DUTY}. <a href="/governance/">How First Rungs is run</a></p>
<ul class="pgrid">${personCard({ ...(personOf(LEAD_MAINTAINER.name) || {}), name: LEAD_MAINTAINER.name })}</ul>
<h3 id="domain-maintainers">Ladder Maintainers</h3>
${maintainers.length ? `<ul class="pgrid">${maintainers.map((m) => personCard({ ...(personOf(m.name) || {}), name: m.name })).join('')}</ul>` : `<p>The first Ladder Maintainers are being appointed now. Know an expert, or are you one? <a href="/contribute/nominate/">Nominate an expert</a>.</p>`}
<h2 id="founder">A note from the founder</h2>
<div class="founder">${FOUNDER_NOTE}${FOUNDER_SIG}</div>
<p id="disclosure">First Rungs' founder, Jordan Clive, also founded Kapow!, a for-profit family app that uses First Rungs. Kapow! uses the ladders on the same public terms as any other app and has no say in their content.</p>

<h2 id="supporters">Supporters</h2>
<p>Founding supporter: Kapow!</p>
<p>Supporters get credit, never a say in what the ladders contain.</p>
<p><a href="/governance/">Governance</a> · <a href="/maintainers/">Maintainers</a> · <a href="/conduct/">Code of conduct</a> · <a href="${REPO}">Source</a></p>` }));

// ---------- /institutions/: every institution that issues a credential our ladders point to ----------
// Ranked by distinct credentials pointed to, then ladders, then name. Facts from catalog/institutions.csv
// ("—" where unconfirmed). A plain table without JS; the script adds sorting and search.
const INST_JS = `
(function(){
  var t=document.getElementById('inst-table'); if(!t) return;
  var body=t.tBodies[0], rows=[].slice.call(body.rows), heads=[].slice.call(t.tHead.rows[0].cells);
  var input=document.getElementById('inst-q'), status=document.getElementById('inst-status'), empty=document.getElementById('inst-empty');
  var rank=function(r){return +r.getAttribute('data-rank')};
  var pick=document.createElement('p'); pick.className='instsort';
  pick.innerHTML='<label for="inst-sort">Sort by</label><span class="select-box"><select class="f" id="inst-sort"></select></span>';
  var sel=pick.querySelector('select'); input.form.appendChild(pick);
  function sortBy(key,dir){
    var th=t.tHead.querySelector('[data-key="'+key+'"]'), num=!!th.getAttribute('data-num'), m=dir==='ascending'?1:-1;
    heads.forEach(function(h){h.removeAttribute('aria-sort')}); th.setAttribute('aria-sort',dir);
    rows.sort(function(a,b){var x=a.getAttribute('data-'+key), y=b.getAttribute('data-'+key);
      if(!x&&y) return 1; if(x&&!y) return -1; if(!x&&!y) return rank(a)-rank(b);
      return (num?(x-y):x.localeCompare(y))*m||rank(a)-rank(b)});
    rows.forEach(function(r){body.appendChild(r)});
    sel.value=key+' '+dir;
  }
  heads.forEach(function(th){
    var key=th.getAttribute('data-key'); if(!key) return;
    var label=th.textContent, num=!!th.getAttribute('data-num');
    var first=key==='rank'||!num?'ascending':'descending', second=first==='ascending'?'descending':'ascending';
    [[first,''],[second,' (reversed)']].forEach(function(o){var op=document.createElement('option');op.value=key+' '+o[0];op.textContent=(key==='rank'?'Rank':label)+o[1];sel.appendChild(op)});
    var b=document.createElement('button'); b.type='button'; b.className='sortbtn'; b.textContent=label; th.textContent=''; th.appendChild(b);
    b.addEventListener('click',function(){var cur=th.getAttribute('aria-sort'); sortBy(key,cur===first?second:first)});
  });
  sel.addEventListener('change',function(){var v=sel.value.split(' ');sortBy(v[0],v[1])});
  sel.value='rank ascending';
  function run(){var words=input.value.trim().toLowerCase().split(/\\s+/).filter(Boolean),n=0;
    rows.forEach(function(r){var t=r.getAttribute('data-text');var hit=words.every(function(w){return t.indexOf(w)>-1});r.hidden=!hit;if(hit)n++});
    status.textContent=words.length?(n+(n===1?' institution matches':' institutions match')):''; empty.hidden=!(words.length&&!n)}
  var q0=new URLSearchParams(location.search).get('q'); if(q0) input.value=q0;
  input.addEventListener('input',run); input.form.addEventListener('submit',function(e){e.preventDefault();run()}); run();
})();`;
// The institutions table's row and head, shared with /design-system/.
let instRowHtml, instThead;
{
  const dash = '—';
  const cell = (v) => (v && v !== dash ? esc(v) : `<span class="muted" title="Not confirmed yet">${dash}</span>`);
  const yearOf = (v) => { const m = String(v || '').match(/\d{4}/); return m ? m[0] : ''; };
  const ladderList = (ids) => ids.map((id) => byId[id]).filter(Boolean).sort(byName);
  const totalCreds = INST.credentialCount; // distinct credentials; one issued jointly counts once
  const rowHtml = (r, i) => {
    const ls = ladderList(r.ladders);
    const text = esc(`${r.name} ${r.aliases.join(' ')} ${r.headquarters} ${r.type} ${ls.map((l) => l.name).join(' ')}`.toLowerCase().replace(/\s+/g, ' '));
    return `<tr data-rank="${i + 1}" data-name="${esc(r.name.toLowerCase())}" data-credentials="${r.credentials}" data-ladders="${ls.length}" data-founded="${yearOf(r.founded)}" data-hq="${esc(r.headquarters && r.headquarters !== dash ? r.headquarters.toLowerCase() : '')}" data-type="${esc(r.type && r.type !== dash ? r.type.toLowerCase() : '')}" data-text="${text}">
<td data-label="Rank" class="num rank">${i + 1}</td>
<th scope="row" data-label="Institution"><a href="${esc(r.url)}">${esc(r.name)}</a></th>
<td data-label="Credentials pointed to" class="num">${r.credentials}</td>
<td data-label="Ladders" class="lads"><details><summary><span class="num">${ls.length}</span>${vh(` ${ls.length === 1 ? 'ladder' : 'ladders'}: show`)}</summary><ul>${ls.map((l) => `<li><a href="/ladders/${l.id}/">${esc(l.name)}</a></li>`).join('')}</ul></details></td>
<td data-label="Founded" class="num">${cell(r.founded)}</td>
<td data-label="Headquarters">${cell(r.headquarters)}</td>
<td data-label="Type">${cell(r.type)}</td></tr>`;
  };
  instRowHtml = rowHtml;
  instThead = `<thead><tr><th scope="col" data-key="rank" data-num="1" aria-sort="ascending">#</th><th scope="col" data-key="name">Institution</th><th scope="col" data-key="credentials" data-num="1">Credentials pointed to</th><th scope="col" data-key="ladders" data-num="1">Ladders</th><th scope="col" data-key="founded" data-num="1">Founded</th><th scope="col" data-key="hq">Headquarters</th><th scope="col" data-key="type">Type</th></tr></thead>`;
  write('institutions', page({ title: 'Institutions our ladders point to', desc: `The ${institutions.length} institutions that issue the credentials First Rungs ladders point to, ranked by how many credentials we point to.`, crumbs: HOME, wide: true, body: `
<h1>Institutions our ladders point to</h1>
<p class="lede">Leading institutions already set the bar in their fields. Our ladders point to ${n(totalCreds)} credentials from ${n(institutions.length)} of them: badges, certificates, exams and awards a young person can earn on the way past entry level in their field.</p>
<p class="hint">We point to these institutions; they have not reviewed, approved or endorsed First Rungs.</p>
<form class="search" role="search" action="/institutions/" method="get"><label for="inst-q">Search the institutions</label><div class="sbox"><input id="inst-q" type="search" name="q" autocomplete="off" placeholder="Try Scouting, chess, Utah, university"><button type="submit">Search</button></div><p class="hint" id="inst-status" role="status" aria-live="polite"></p></form>
<div class="insttable tablewrap stack" role="region" tabindex="0" aria-label="Institutions our ladders point to"><table id="inst-table"><caption class="vh">Institutions ranked by credentials pointed to. Select a column heading to sort.</caption>
${instThead}
<tbody>${institutions.map(rowHtml).join('')}</tbody></table></div>
<p class="hint" id="inst-empty" hidden>No institution matches that. Try a shorter word.</p>
<h2 id="how-counted">How we count</h2>
<p>Every credential a ladder lists names the institution that issues it. One credential listed on several ladders counts once. Where a ladder names a whole group, such as accredited universities or each state, there is no single institution to count, so it isn't in the table. Founded, headquarters and type come from each institution's own site or Wikipedia; a dash means we haven't confirmed it yet.</p>
<p>The data lives in the repo: <a href="${REPO}/blob/main/catalog/institutions.csv">catalog/institutions.csv</a>. Spot a mistake, or an institution that should be here? <a href="/contribute/suggest/">Suggest a change</a> or <a href="/contribute/credential/">map a credential to a rung</a>.</p>
<script>${INST_JS}</script>` }));
}

// ---------- /glossary/: the defined terms, used the same way everywhere ----------
const GLOSSARY = [
  ['first-rungs', 'First rungs', 'The entry-level work through which people used to learn a trade or a profession, and which AI and robots increasingly do. First Rungs aims for young people to be past these rungs in the field they choose by the time they enter the workforce.'],
  ['ladder', 'Ladder', 'A sequence of rungs that describes what a person can do in one field or skill, from the first step to mastery. Every ladder is a <a href="#field-ladder">field ladder</a> or a <a href="#skill-ladder">skill ladder</a>, and is authored or a <a href="#reference-ladder">reference ladder</a>.'],
  ['rung', 'Rung', 'One step on a ladder. On a field ladder a rung is a number from 0 to 100; on a skill ladder it is a named step. Each rung has its own page with a summary, its <a href="#can-do">can-dos</a>, evidence, what it looks like, signs of "not yet", safety notes, credentials and ways to learn.'],
  ['can-do', 'Can-do', 'One observable statement of what the learner can do at a rung. Every can-do begins with "Can", can be answered yes or no by watching or asking, and carries a permanent ID (for example <code>leadership-50-hands-2</code>) and a one-line description of how a mentor checks it.'],
  ['way-to-climb', 'Way to climb', 'An activity that practices one or more of a rung\'s <a href="#can-do">can-dos</a>. It is guidance beside the standard: finishing one confirms nothing until someone checks the can-do.'],
  ['facet', 'Facet: Head, Hands, Heart', 'The three aspects every rung covers. <strong>Head</strong>: what the learner knows. <strong>Hands</strong>: what the learner can do. <strong>Heart</strong>: how the learner carries it, meaning character, judgment and care for others. Every rung has at least one can-do in each facet.'],
  ['field-ladder', 'Field ladder', 'A ladder the size of a working life. It always runs from 0 (knows nothing) to 100 (<a href="#mastery">master level</a>), with a rung at least every 10 and finer rungs where a step is too large.'],
  ['skill-ladder', 'Skill ladder', 'A short ladder of three to five named rungs: one skill within a field. Each skill ladder counts toward a rung of a field ladder, so the climb toward mastery never starts over.'],
  ['reference-ladder', 'Reference ladder', 'A ladder that places a leading institution\'s own standard on the 0 to 100 scale. First Rungs writes no can-dos for it and never copies the institution\'s text; the level names link to the publisher. A ladder that First Rungs writes itself is an <em>authored</em> ladder.'],
  ['mastery', 'Mastery (master level)', 'Rung 100 on a field ladder: what a highly capable 24-year-old can do, with master\'s-degree depth in a knowledge field or master-craftsperson skill in a trade. In licensed fields, 100 is master-level practice and the base license sits at about 70 to 80. A learner may climb past 100.'],
  ['first-job', 'First job', 'On a field ladder that carries one, the rung where a typical entry-level hire in the field stands, and the jobs people are first hired into there. It is marked "First job" on the 0 to 100 track and on that rung\'s page. Each placement rests on the rung\'s own text, an entry credential such as an apprenticeship or license, or entry requirements published by a leading institution, and is a guide, not a hiring rule: employers set their own requirements, and any minimum age set by law or an employer always applies.'],
  ['zones', 'Foundations, Commit and Master zones', 'The three zones of every field ladder\'s 0 to 100 track. <strong>Foundations</strong> (0 to 50): the knowledge and habits the field rests on. <strong>Commit</strong> (50 to 80): go deep in the chosen field and climb past entry level. <strong>Master</strong> (90 to 100): master level in that field.'],
  ['evidence', 'Evidence levels', 'How a rung was confirmed: <strong>parent-attested</strong> (a parent saw it), <strong>mentor-attested</strong> (a mentor confirmed it in a <a href="#mentor-check">Mentor Check</a>) or <strong>credentialed</strong> (an issuing institution certified it). Adopters show which applies.'],
  ['mentor-check', 'Mentor Check', 'A check in which a trusted adult, chosen by a parent, watches or asks and then records <strong>yes</strong> or <strong>not yet</strong> for specific can-dos. The result is a signed record that belongs to the family. First Rungs never holds it. <a href="/mentor-checks/">How Mentor Checks work</a>.'],
  ['safety-gate', 'Safety Gate', 'A mark on a can-do that carries real risk. A parent, certified instructor or other qualified adult teaches the skill, watches it done and confirms it before the learner does it alone. Each gate states why it is there. A Safety Gate is a reminder, not a safety plan. Smaller things a parent should know, such as device setup or posting online, are shown as a parent note instead, which needs no confirmation. <a href="/safety/">About Safety Gates</a>.'],
  ['rungs-not-ages', 'Rungs, not ages', 'First Rungs places each can-do by what the learner can do, never by age, and the standard asks no one\'s age. Young people reach the same rung at very different ages, and an age line would hold some back and push others on too early. Readiness is judged by the adults around the learner: a parent or caregiver decides what a child is ready for and who mentors them, a <a href="#safety-gate">Safety Gate</a> has a qualified adult teach and watch a risky skill before the learner does it alone, and where a course, program, employer or law sets a minimum age, that rule always applies. <a href="/safety/#rungs-not-ages">Safety and age rules</a>.'],
  ['climb-card', 'Climb Card', 'A portable display, made by a parent, of the mentor-checked rungs a child has reached, verified in the browser of whoever opens it. It is off until the parent makes one; the parent chooses what goes on it and who receives the link, and it expires. <a href="/card/demo/">See a demo</a>.'],
  ['status', 'Draft, Under review, Expert reviewed', 'The status of a ladder. <strong>Draft</strong>: written and checked by a separate reviewer, but not yet reviewed by named experts in the field; everything written with AI begins as a Draft. <strong>Under review</strong>: named experts in the field are reviewing it. <strong>Expert reviewed</strong>: named experts have reviewed it rung by rung, and the Draft label is removed.'],
  ['version', 'Version', 'Every ladder has a semantic version (for example 1.0.1). A <strong>patch</strong> changes wording without changing meaning; a <strong>minor</strong> version adds can-dos or rungs; a <strong>major</strong> version re-scales the ladder and publishes a map from old can-do IDs to new ones. Can-do IDs do not change within a major version.'],
];
write('glossary', page({ title: 'Glossary', desc: 'The defined terms of the First Rungs standard: rung, can-do, field ladder, skill ladder, Mentor Check, Safety Gate, Climb Card and more.', crumbs: HOME, body: `
<h1>Glossary</h1><p class="lede">The terms of the First Rungs standard, as they are used on this site, in the ladders and in the specifications.</p>
<nav class="glossjump" aria-label="Terms">${GLOSSARY.map(([id, term]) => `<a href="#${id}">${term}</a>`).join('')}</nav>
<dl class="gloss">${GLOSSARY.map(([id, term, def]) => `<div id="${id}"><dt>${term}</dt><dd>${def}</dd></div>`).join('')}</dl>
<p class="hint">Specifications use MUST, SHOULD and MAY as defined in RFC 2119 and RFC 8174. See the <a href="${REPO}/blob/main/docs/MENTOR-CHECKS.md">Mentor Checks protocol</a> and the <a href="${REPO}/blob/main/docs/FEED.md">feed guide</a>.</p>` }));

// ---------- safety and terms ----------
const gated = ladders.map((l) => ({ l, rungs: l.rungsData.filter(isGated) })).filter((x) => x.rungs.length).sort((a, b) => a.l.name.localeCompare(b.l.name) || (a.l.size === 'skill' ? -1 : 1));
write('safety', page({ title: 'Safety', desc: 'What Safety Gates are, and who is responsible for safety when a child climbs a ladder.', crumbs: HOME, body: `
<h1>Safety</h1><p class="lede">First Rungs describes what someone can do. It never runs activities, and it never replaces a qualified adult.</p>
<h2>What a Safety Gate is</h2><p>Some can-dos carry real risk: belaying a climber, using a chef's knife or a table saw, swimming in open water, giving CPR. On those can-dos we mark a <strong>Safety Gate</strong>. It means a parent, a certified instructor or another qualified adult should teach the skill, watch it done, and confirm it before the learner tries it alone. Each gate says why it is there.</p>
<p>Gates are kept for real physical or serious risk: water, fire and heat, blades and power tools, heights, vehicles and traffic, animals, chemicals, mains electricity, contact sport, meeting people outside the family, and patient care. Smaller things a parent should know, such as setting up a device or app, keeping details and location private, posting online or keeping the volume down, are shown as a <strong>parent note</strong> on the can-do instead. A parent note is not a gate and needs no confirmation.</p>
<p>A Safety Gate is a reminder, not a safety plan. A ladder that has no gates on a rung is not a promise that the rung is safe.</p>
<h2>Who is responsible</h2>
<ul><li><strong>First Rungs</strong> writes and publishes ladders. It does not run lessons, camps, classes, trips or any other activity, and it does not check anyone's skills.</li>
<li><strong>Adults supervise.</strong> Parents, guardians and mentors decide what a child is ready for and stay with them while they learn.</li>
<li><strong>Qualified instructors teach risky skills.</strong> Where a field has certified instructors, lifeguards, guides, coaches or licensed trades people, learn from them and follow their direction.</li>
<li><strong>Local rules come first.</strong> Follow the rules of the place you are in: the resort, the pool, the gym, the shop, the park, and the law.</li>
<li><strong>Programs that adopt a ladder</strong> run their own activities and are responsible for their own safety rules, staff and insurance.</li></ul>
<h2 id="rungs-not-ages">Rungs, not ages</h2><p>Ladders set no ages. A rung describes what the learner can do, and young people reach it at very different ages. Readiness is for the adults around the learner to judge: parents and caregivers decide what a child is ready for, Safety Gates bring in a qualified adult for risky skills, and any minimum age set by a course, program, employer, venue or law always applies, whatever rung the learner has reached.</p>
<h2>Ladders with Safety Gates</h2>
${gated.length ? `<p>${gated.length} ladders have at least one gate. Each gate is shown on the can-do it governs.</p><div class="gatelist">${gated.map(({ l, rungs }) => `<details class="about"><summary>${ui('safety-gate', 20)}<span>${esc(l.name)} <span class="count">${l.size === 'skill' ? 'skill' : 'field'} · ${plural(rungs.reduce((m, r) => m + gatesOf(r).length, 0), 'gate', 'gates')} on ${plural(rungs.length, 'rung', 'rungs')}</span></span></summary><ul>${rungs.map((r) => `<li><a href="/ladders/${l.id}/${r.key}/#${esc(gatesOf(r)[0].can_do)}">${esc(rungPos(l, r))}: ${esc(r.title)}</a></li>`).join('')}</ul><p class="hint"><a href="/ladders/${l.id}/">The ${esc(l.name)} ladder</a></p></details>`).join('')}</div>` : '<p>No ladder has a Safety Gate yet.</p>'}
<h2>Something unsafe on a rung?</h2><p>Tell us right away: <a href="/contribute/suggest/">suggest a change</a> and say it is about safety. Safety fixes go first. Read the <a href="/terms/">terms of use</a> too.</p>` }));

write('terms', page({ title: 'Terms of use', desc: 'First Rungs is information, not instruction. Plain-words terms of use.', crumbs: HOME, body: `
<div class="banner">${ui('status-draft', 20)}<p><strong>Draft — pending legal review.</strong> These terms are written in plain words and have not yet been reviewed by a lawyer. They may change.</p></div>
<h1>Terms of use</h1><p class="lede">The short version: First Rungs is free information. Use it with care and good judgment, and keep children safe.</p>
<h2>Information, not instruction</h2><p>The ladders, rungs, can-dos and links on this site describe what people can do in a field. They are not lessons, training, medical, legal, financial or safety advice, and they do not teach anyone how to do anything safely. Reaching a rung is not a license, certificate or qualification.</p>
<h2>No warranty</h2><p>First Rungs is offered as it is, as available, with no promises of any kind. We do our best to be accurate, but we don't promise that anything here is complete, correct, current or fit for your purpose. As far as the law allows, the people and organisations behind First Rungs are not liable for any loss or harm that comes from using it. This follows the disclaimer in the <a href="https://creativecommons.org/licenses/by/4.0/legalcode">Creative Commons Attribution 4.0 license</a> the ladders are published under, which applies in full.</p>
<h2>Adults are responsible for supervision</h2><p>Parents, guardians, mentors and teachers decide what a child is ready to try, supervise them, and choose qualified, certified instructors for anything risky. Follow the rules of the place you are in and the law. See <a href="/safety/">Safety</a>.</p>
<h2>Adopters run their own programs</h2><p>Schools, clubs, companies, apps and anyone else who uses a ladder are responsible for their own programs, activities, staff, safety rules, insurance and claims. Using a ladder does not mean First Rungs has reviewed, approved or endorsed you, and you may not say that it has.</p>
<h2>Links to others</h2><p>We point to institutions, books, videos, courses and tools that we don't control. Their content and terms are their own. Naming an institution is not an endorsement by it, or of it.</p>
<h2>Using the ladders</h2><p>Ladders are licensed <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>: you may copy, adapt and share them if you credit First Rungs and link to firstrungs.org. Code and schemas are <a href="https://www.apache.org/licenses/LICENSE-2.0">Apache 2.0</a>.</p>
${words(`<h2 id="accounts">Accounts, and nothing that identifies a child</h2><p>No account is needed to read this site or to send a form. A mentor needs one to sign a check, and people who review or look after ladders in the mentor app have one too. Accounts are for adults, 18 or older. An account shows that a person controls an email address. It does not mean that First Rungs has checked their skill or background. First Rungs never matches, screens or recommends mentors: a parent chooses who checks. This site holds nothing that identifies a child.`, `<h2>No accounts, nothing that identifies a child</h2><p>No account is needed to use this site, and it holds nothing that identifies a child.`)} If you choose to share parent questionnaire answers for research, they are kept without names; see <a href="/privacy/#questionnaire">Privacy</a>. If you send a review or suggestion, what you write is published for the team to act on; your email, if you give one, is seen only by Ladder Maintainers. If you give an email, the site may send you one thank-you message through its email service, Resend, and adds you to no mailing list.</p>
<h2 id="privacy">Privacy and analytics</h2><p>To see which pages people find useful, First Rungs counts visits with <a href="https://plausible.io/data-policy">Plausible Analytics</a>. Plausible uses no cookies and collects no personal data: it doesn't identify you, follow you to other sites, or store your IP address. We see only totals, such as how many people opened a page and which site sent them.</p>
<ul><li><strong>Climb Card pages are never tracked.</strong> Pages under /card/ load no analytics and no other outside script, so a child's card link is never recorded.</li>
<li><strong>The site holds nothing that identifies a child.</strong> Mentor Checks and Climb Cards stay with the family and their apps, never with First Rungs.${words(` For each check signed in the mentor app, First Rungs keeps a receipt: ${RECEIPT} (<a href="/privacy/#accounts">Privacy</a>).`, '')} Parent questionnaire answers stay in your browser unless you choose to share them for research, without names (<a href="/privacy/#questionnaire">Privacy</a>).</li></ul>` }));

// ---------- /license/: what the two licenses allow and how to credit (docs/SITE-PLAN.md) ----------
{
  const ex = ladders.find((l) => l.id === 'skiing') || ladders[0];
  write('license', page({ title: 'License', desc: 'Ladders are CC BY 4.0 and code is Apache 2.0: use them free, credit First Rungs and link firstrungs.org.', crumbs: HOME, body: `
<h1>License</h1><p class="lede">Every ladder is free to use, copy, adapt and share, for any purpose, as long as you credit First Rungs. You do not need to ask.</p>
<h2>Two licenses</h2>
<ul><li><strong>Ladders and written content</strong> (every ladder, rung page, template and document) are licensed <a href="https://creativecommons.org/licenses/by/4.0/">Creative Commons Attribution 4.0 International (CC BY 4.0)</a>. Full text in the repository: <a href="${REPO}/blob/main/LICENSE">LICENSE</a>.</li>
<li><strong>Schemas, tools, the website's code and other code</strong> are licensed <a href="https://www.apache.org/licenses/LICENSE-2.0">Apache License 2.0</a>. Full text: <a href="${REPO}/blob/main/LICENSE-CODE">LICENSE-CODE</a>.</li></ul>
<p>Contributions are licensed the same way (<a href="/contribute/">contribute</a>).</p>
<h2 id="credit">How to credit</h2>
<p>Name First Rungs, the ladder and its version, link to firstrungs.org, name the license and link to it (creativecommons.org/licenses/by/4.0), and say if you changed anything. Every ladder page ends with a ready citation. For example:</p>
<p class="cite">${esc(citation(ex))}</p>
<p>If you adapt a ladder, add a line such as “Adapted from First Rungs; changes are ours.” Do not suggest that First Rungs reviewed, approved or endorses your program or product (<a href="/terms/">terms</a>).</p>
<h2 id="data">Download the data</h2>
<p>Each ladder page has a <strong>Download JSON</strong> link: the whole ladder, every rung and can-do with its permanent ID, in one file. All ladders are listed at <a href="/feed/v1/index.json">/feed/v1/index.json</a>; see the <a href="/developers/">developer page</a> for the version contract. The same license applies to the files.</p>
<h2>What the licenses do not cover</h2>
<ul><li><strong>Other people's work.</strong> Ladders link to institutions, standards, books, courses and tools. Those belong to their owners and keep their own terms; First Rungs points to them and never copies them.</li>
<li><strong>Career data from O*NET</strong> is used under its own CC BY 4.0 terms from the U.S. Department of Labor, Employment and Training Administration, credited where it appears.</li>
<li><strong>The First Rungs name and logo.</strong> CC BY 4.0 does not grant trademark rights. You may say that you use First Rungs ladders; please do not use the name or logo in a way that suggests your program is First Rungs or is endorsed by it.</li></ul>` }));
}

fs.mkdirSync(out, { recursive: true });
fs.cpSync(path.join(here, 'public'), out, { recursive: true });
// The client library for app makers (/developers/), served as-is so apps can import it.
fs.mkdirSync(path.join(out, 'clients'), { recursive: true });
fs.copyFileSync(path.join(root, 'clients', 'js', 'first-rungs.mjs'), path.join(out, 'clients', 'first-rungs.mjs'));
fs.cpSync(iconDir, path.join(out, 'icons'), { recursive: true });
writeSprite();
// Parent questionnaire, its method page and the privacy notice (site/questionnaire.mjs, docs/QUESTIONNAIRE.md).
buildQuestionnaire({ page, write, esc, md, ladders, plainLine, summaryOf, root, out, semantic, ui });
// ---------- Climb Cards: /card/ viewer and /card/demo/ (docs/MENTOR-CHECKS.md section 12) ----------
// The viewer runs only in the browser: noindex, no referrer, no third-party code, and the card in the
// link fragment never reaches a server. site/public/js/climb-card.js gets its styles, icons and badge
// colors filled in here, all from brand/tokens.json, site/climb-card.css and icons/ui/.
{
  const { loadTokens, semantic } = await import('../tools/tokens.mjs');
  const zlib = await import('node:zlib');
  const tk = loadTokens();
  const hostTokens = tokensCss(tk).replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/:root,\[data-theme="light"\]\{/, ':host{').replace(/:root\{/g, ':host{')
    .replace(/:root:not\(\[data-theme="light"\]\)\{/, ':host(:not([data-theme="light"])){').replace(/\n\[data-theme="dark"\]\{/, '\n:host([data-theme="dark"]){');
  const cardCss = applyPlaceholders(fs.readFileSync(path.join(here, 'climb-card.css'), 'utf8'), tk).replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*/g, '\n');
  const uiIcons = Object.fromEntries(['ladder-field', 'ladder-skill', 'status-expert-reviewed', 'status-under-review', 'not-yet', 'mentor-check']
    .map((n) => [n, themeSvg(fs.readFileSync(path.join(iconDir, 'ui', `${n}.svg`), 'utf8')).replace(/<title>[\s\S]*?<\/title>/, '').replace(/\s+/g, ' ').trim()]));
  const badge = Object.fromEntries(Object.entries({ bg: 'surface', text: 'text', muted: 'text-muted', accent: 'accent', border: 'border', rail: 'track-rail' }).map(([k, v]) => [k, semantic(v, 'light', tk)]));
  const jsFile = path.join(out, 'js', 'climb-card.js');
  const fill = (src, marker, value) => { if (!src.includes(marker)) throw new Error(`climb-card.js: missing ${marker}`); return src.replace(marker, () => value); };
  let js = fs.readFileSync(path.join(here, 'public', 'js', 'climb-card.js'), 'utf8');
  js = fill(js, "/*@CARD_CSS*/''", JSON.stringify(cardCss));
  js = fill(js, "/*@HOST_TOKENS_CSS*/''", JSON.stringify(hostTokens));
  js = fill(js, '/*@UI_ICONS*/{}', JSON.stringify(uiIcons));
  js = fill(js, /\/\*@BADGE_COLORS\*\/\{[^}]*\}/.exec(js)?.[0] || '/*@BADGE_COLORS*/', JSON.stringify(badge));
  const cardHead = '\n<meta name="robots" content="noindex, nofollow">\n<meta name="referrer" content="no-referrer">';
  const cardCrumbs = HOME;
  const example = JSON.parse(fs.readFileSync(path.join(root, 'docs', 'examples', 'climb-card.example.json'), 'utf8'));
  const demoFragment = `c=${zlib.deflateRawSync(Buffer.from(JSON.stringify(example)), { level: 9 }).toString('base64url')}`;
  const mismatched = JSON.parse(fs.readFileSync(path.join(root, 'docs', 'examples', 'climb-card.mismatched.example.json'), 'utf8'));
  const mismatchedFragment = `c=${zlib.deflateRawSync(Buffer.from(JSON.stringify(mismatched)), { level: 9 }).toString('base64url')}`;
  const SPEC = `${REPO}/blob/main/docs/MENTOR-CHECKS.md#12-climb-card-portable-display`;
  const scriptTag = '<script src="/js/climb-card.js"></script>';
  write('card', page({ title: 'Climb Card', desc: 'A child\'s mentor-checked rungs, shared by their parent and checked in your browser.', crumbs: cardCrumbs, head: cardHead, body: `
<h1>Climb Card</h1><p class="lede">A child's mentor-checked rungs, shared by their parent and checked in your browser. It shows a program, apprenticeship or first employer what a young person can already do.</p>
<div id="climb-card" hidden></div>
<div id="card-intro"><p>There's no card in this link. A parent's app makes a Climb Card from the Mentor Checks the family keeps, and shares it as a link or a file.</p>
<p><input class="vh" id="card-file" type="file" accept=".json,application/json"><label class="btn secondary filepick" for="card-file">Open a card file</label> <a href="/card/demo/">See a demo card</a></p>
<noscript><p class="notice err">Climb Cards are checked in your browser, so this page needs JavaScript.</p></noscript></div>
<p class="hint mt-l">Off until a parent makes one. The parent picks what goes on it and who gets the link. No photos, no names beyond a nickname, nothing sent to First Rungs. <a href="/mentor-checks/#climb-card">About Climb Cards</a></p>
${scriptTag}<script>(function(){var el=document.getElementById('climb-card'),intro=document.getElementById('card-intro'),f=document.getElementById('card-file');
function show(src){intro.hidden=true;el.hidden=false;FirstRungs.renderClimbCard(el,src,{theme:'inherit'})}
function fromHash(){if(/(^|[#&])c=/.test(location.hash))show(location.hash)}
fromHash();addEventListener('hashchange',fromHash);
f.addEventListener('change',function(){var file=f.files&&f.files[0];if(file)file.text().then(show)})})();</script>` }));
  write('card/demo', page({ title: 'Demo Climb Card', desc: 'An example Climb Card with made-up checks, signed with throwaway keys.', crumbs: `${cardCrumbs} / <a href="/card/">Climb Card</a>`, head: cardHead, body: `
<h1>Demo Climb Card</h1><p class="lede">Made-up checks for a child nicknamed Bear, signed with throwaway keys.</p>
<div id="climb-card"></div>
<script type="application/json" id="card-data">${JSON.stringify(example).replace(/</g, '\\u003c')}</script>
<p class="mt-m"><a class="btn secondary" href="/card/#${demoFragment}">Open it as a link</a> <a href="/card/demo/mismatched/">See a card with a check that isn't Bear's</a></p>
<h2>For app makers</h2><p>Show a Climb Card in your app or site with one script and one call. It checks every signature in the browser, reads only the public <a href="/developers/">ladder feed</a>, and tracks nothing.</p>
<pre><code>&lt;script src="https://firstrungs.org/js/climb-card.js"&gt;&lt;/script&gt;
&lt;div id="climb"&gt;&lt;/div&gt;
&lt;script&gt;FirstRungs.renderClimbCard(document.getElementById('climb'), cardJson)&lt;/script&gt;</code></pre>
<p><a href="${SPEC}">Read the spec</a> · <a href="${REPO}/blob/main/schema/climb-card.schema.json">Schema</a> · <a href="${REPO}/blob/main/docs/examples/climb-card.example.json">This example</a></p>
${scriptTag}<script>FirstRungs.renderClimbCard(document.getElementById('climb-card'),JSON.parse(document.getElementById('card-data').textContent),{theme:'inherit',fragment:${JSON.stringify(demoFragment)}});</script>` }));
  write('card/demo/mismatched', page({ title: 'Demo: a check that isn\'t this card\'s', desc: 'A demo Climb Card carrying a check made for a different nickname, which the viewer refuses to count.', crumbs: `${cardCrumbs} / <a href="/card/demo/">Demo Climb Card</a>`, head: cardHead, body: `
<h1>A check that isn't this card's</h1><p class="lede">Bear's demo card, with one real, mentor-signed Reading check slipped in that was made for a child nicknamed Otter. Every signature checks out.</p>
<p>A check counts on a card only when the nickname in its signed record matches the card's. So the viewer shows Otter's check as not this card's, leaves it out of the rung reached and the counts, and flags the card's summary, which claims more than Bear's own checks support.</p>
<div id="climb-card"></div>
<script type="application/json" id="card-data">${JSON.stringify(mismatched).replace(/</g, '\\u003c')}</script>
<p class="mt-m"><a class="btn secondary" href="/card/#${mismatchedFragment}">Open it as a link</a> <a href="/card/demo/">Back to the demo card</a></p>
<p><a href="${SPEC}">Read the spec</a> · <a href="${REPO}/blob/main/docs/examples/climb-card.mismatched.example.json">This example</a></p>
${scriptTag}<script>FirstRungs.renderClimbCard(document.getElementById('climb-card'),JSON.parse(document.getElementById('card-data').textContent),{theme:'inherit',fragment:${JSON.stringify(mismatchedFragment)}});</script>` }));
  fs.mkdirSync(path.dirname(jsFile), { recursive: true });
  fs.writeFileSync(jsFile, js);
}
// No analytics on the 404 page: a mistyped /card/ link would land here.
fs.writeFileSync(path.join(out, '404.html'), page({ title: 'Not found', body: `<h1>That page isn't here.</h1><p class="lede">${PURPOSE}</p><p><a href="/">Back to First Rungs</a></p>` }).replace(SOCIAL_MARK, '').replace('summary_large_image', 'summary').replace(ANALYTICS_MARK, ''));
// ---------- ladder feed for adopters (apps, programs): /feed/v1/ ----------
// Adopters poll index.json, compare version + content_hash, and fetch changed ladders.
// Contract (docs/FEED.md): can-do IDs never change within a major version; a major
// version ships rescale_map (old ID → new ID) so adopters can migrate credits.
{
  const crypto = await import('node:crypto');
  const feedDir = path.join(out, 'feed', 'v1');
  fs.mkdirSync(path.join(feedDir, 'ladders'), { recursive: true });
  const SITE = 'https://firstrungs.org';
  const sections = (body) => {
    const outS = {};
    for (const m of String(body).matchAll(/^## (.+)\n([\s\S]*?)(?=^## |(?![\s\S]))/gm)) outS[m[1].trim().toLowerCase().replace(/[^a-z]+/g, '_').replace(/^_|_$/g, '')] = m[2].trim();
    return outS;
  };
  const readCsv = (file) => {
    if (!fs.existsSync(file)) return null;
    // RFC 4180 fields: quoted values may hold commas and doubled quotes ("").
    const splitRow = (r) => [...r.matchAll(/(?:^|,)(?:"((?:[^"]|"")*)"|([^,]*))/g)].map((m) => (m[1] !== undefined ? m[1].replace(/""/g, '"') : m[2]).trim());
    const [head, ...rows] = fs.readFileSync(file, 'utf8').trim().split(/\r?\n/);
    const cols = splitRow(head);
    return rows.filter(Boolean).map((r) => { const v = splitRow(r); return Object.fromEntries(cols.map((c, i) => [c, v[i] ?? ''])); });
  };
  const index = [];
  for (const l of ladders) {
    const { rungsData, changelog, ...header } = l;
    const doc = {
      feed_version: 1,
      ladder: header,
      icon_url: `${SITE}/icons/${iconFor(l)}.svg`,
      page_url: `${SITE}/ladders/${l.id}/`,
      rungs: rungsData.map((r) => {
        const { body, file, key, ...fm } = r;
        return { ...fm, ...(Array.isArray(fm.can_dos) ? {} : { can_dos: [] }), key, page_url: `${SITE}/ladders/${l.id}/${key}/`, sections: sections(body) };
      }),
      rescale_map: readCsv(path.join(ldir, l.id, 'rescale-map.csv')),
      changelog: changelog || '',
    };
    const json = JSON.stringify(doc, null, 2);
    const content_hash = 'sha256:' + crypto.createHash('sha256').update(json).digest('hex');
    fs.writeFileSync(path.join(feedDir, 'ladders', `${l.id}.json`), json);
    index.push({
      id: l.id, name: l.name, size: l.size, kind: l.kind, status: l.status, version: l.version,
      family: l.family, ...(breadthOf[l.id] ? { breadth: breadthOf[l.id].breadth } : {}),
      can_do_count: rungsData.reduce((n, r) => n + (r.can_dos || []).length, 0),
      icon_url: doc.icon_url, page_url: doc.page_url,
      json_url: `${SITE}/feed/v1/ladders/${l.id}.json`, content_hash,
    });
  }
  fs.writeFileSync(path.join(feedDir, 'index.json'), JSON.stringify({ feed_version: 1, generated_at: new Date().toISOString(), docs: `${REPO}/blob/main/docs/FEED.md`, license: 'Ladders CC BY 4.0 (credit First Rungs and link firstrungs.org)', ladders: index }, null, 2));
}

// ---------- shared by the two installable pages, /app/ and /portal/ ----------
// Home-screen icons: the open-ladder mark on white, drawn from the same SVG as the site's mark. Returns the white used.
async function homeScreenIcons(dir) {
  const { Resvg } = await import('@resvg/resvg-js');
  const { loadTokens } = await import('../tools/tokens.mjs');
  const WHITE = loadTokens().primitive.get('color.white');
  const markSvg = (size, pad) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><rect width="${size}" height="${size}" fill="${WHITE}"/><g transform="translate(${(size - (size - 2 * pad) * 0.8) / 2} ${pad}) scale(${(size - 2 * pad) / 40})">${MARK_SVG.replace(/<svg[^>]*>/, '').replace('</svg>', '')}</g></svg>`;
  for (const [n, size, pad] of [['icon-192.png', 192, 36], ['icon-512.png', 512, 96], ['apple-touch-icon.png', 180, 30]]) fs.writeFileSync(path.join(dir, n), new Resvg(markSvg(size, pad)).render().asPng());
  return WHITE;
}
// Content Security Policy: only the site's own files and the inline theme scripts (by hash); no other origin.
function ownFilesOnly() {
  const cspHash = (src) => `'sha256-${crypto.createHash('sha256').update(src).digest('base64')}'`;
  return `default-src 'self'; script-src 'self' ${cspHash(THEME_HEAD_JS)} ${cspHash(THEME_JS)}; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self'; worker-src 'self'; manifest-src 'self'; object-src 'none'; base-uri 'none'`;
}

// ---------- /app/: the First Rungs app (docs/FAMILY-APP.md) ----------
// Parent and mentor sides in one offline-capable web app. Everything it knows stays on the device; it loads
// only its own files and the public feed. No analytics (it does not use page()), noindex, no referrer.
// site/app.json gates production: until the maintainer's go-ahead, the app is built only locally and into
// preview deployments (VERCEL_ENV other than production).
const APP_PUBLISH = JSON.parse(fs.readFileSync(path.join(here, 'app.json'), 'utf8')).publish === true;
if (APP_PUBLISH || process.env.VERCEL_ENV !== 'production') {
  const appDir = path.join(out, 'app');
  fs.mkdirSync(appDir, { recursive: true });
  const APP_ICONS = ['can-dos', 'evidence', 'mentor-check', 'menu', 'ladder-field', 'chevron-right', 'not-yet', 'safety-gate', 'safety', 'facet-head', 'facet-hands', 'facet-heart'];
  const icons = Object.fromEntries(APP_ICONS.map((n) => [n, ui(n, 20)]));
  const appCss = applyPlaceholders(fs.readFileSync(path.join(here, 'app.css'), 'utf8')).replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*/g, '\n');
  const fill = (src, marker, value) => { if (!src.includes(marker)) throw new Error(`app.js: missing ${marker}`); return src.replace(marker, () => value); };
  let js = fs.readFileSync(path.join(here, 'app', 'app.js'), 'utf8');
  js = fill(js, '/*@ICONS*/{}', JSON.stringify(icons));
  js = fill(js, "/*@SITE*/'https://firstrungs.org'", JSON.stringify(SITE_URL));
  // Categories as on the homepage: the same tiles, icons and order of ladders within each (familyTiles, families). The app leaves out the Foundation ladders tile: its six ladders are already in their own categories there.
  js = fill(js, '/*@FAMILIES*/[]', JSON.stringify(families.map((f) => ({ name: f.name, slug: f.slug, icon: familyImg(f, 40), ids: f.ladders.map((l) => l.id) }))));
  fs.writeFileSync(path.join(appDir, 'app.js'), js);
  for (const f of ['protocol.js', 'store.js']) fs.copyFileSync(path.join(here, 'app', f), path.join(appDir, f));
  const WHITE = await homeScreenIcons(appDir);
  fs.writeFileSync(path.join(appDir, 'manifest.webmanifest'), JSON.stringify({
    name: 'First Rungs', short_name: 'First Rungs', description: "Follow your child's climb in the field they choose, past the first rungs. You check rungs up to 30; a mentor you trust checks the rest.",
    id: '/app/', start_url: '/app/', scope: '/app/', display: 'standalone', background_color: WHITE, theme_color: WHITE,
    icons: [{ src: '/app/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/app/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' }],
  }, null, 2));
  const CSP = ownFilesOnly();
  const head = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta http-equiv="Content-Security-Policy" content="${CSP}">
<title>First Rungs app</title><meta name="description" content="Follow your child's climb in the field they choose, past the first rungs. You check rungs up to 30; a mentor you trust checks the rest.">
<meta name="robots" content="noindex, nofollow"><meta name="referrer" content="no-referrer"><meta name="color-scheme" content="light dark">
<meta property="og:site_name" content="First Rungs"><meta property="og:type" content="website"><meta property="og:title" content="First Rungs app"><meta property="og:description" content="Follow your child's climb in the field they choose, past the first rungs. You check rungs up to 30; a mentor you trust checks the rest.">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="First Rungs app"><meta name="twitter:description" content="Follow your child's climb in the field they choose, past the first rungs. You check rungs up to 30; a mentor you trust checks the rest.">${SOCIAL_MARK}
<link rel="manifest" href="/app/manifest.webmanifest"><link rel="apple-touch-icon" href="/app/apple-touch-icon.png"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="First Rungs">
<script>${THEME_HEAD_JS}</script><link rel="icon" href="${FAVICON}"><style>${CSS}${appCss}</style></head>`;
  const html = `${head}<body class="app"><a class="skip" href="#app">Skip to content</a>
<header class="site apphead"><div class="wrap"><a class="brand" href="/app/#/">${MARK}first rungs</a><div class="hright"><div class="sideswitch" id="side" role="group" aria-label="Side" hidden></div>${THEME_TOGGLE}</div></div></header>
<main><div class="wrap"><div class="col" id="app" tabindex="-1" aria-live="polite"><noscript><p>The First Rungs app needs JavaScript.</p></noscript></div></div></main>
<nav class="tabs" id="tabs" aria-label="App" hidden></nav><div class="flash" id="flash" role="status" hidden></div><dialog id="dialog"></dialog>
<script>${THEME_JS}</script><script type="module" src="/app/app.js"></script></body></html>`;
  write('app', html); // fills in the share tags; the app page has no analytics mark
  // Service worker: the app shell is cached on install; the feed is network-first with the cache as fallback,
  // so ladders a family opened stay usable offline. Feed responses live in their own cache, kept across app updates. Its version changes whenever any app file changes.
  const shell = ['/app/', '/app/app.js', '/app/protocol.js', '/app/store.js', '/app/manifest.webmanifest', '/app/icon-192.png',
    ...fs.readdirSync(path.join(here, 'public', 'fonts')).filter((f) => f.endsWith('.woff2')).map((f) => `/fonts/${f}`)];
  const version = crypto.createHash('sha256').update(html + js + shell.join()).update(fs.readFileSync(path.join(here, 'app', 'protocol.js'))).update(fs.readFileSync(path.join(here, 'app', 'store.js'))).digest('hex').slice(0, 12);
  fs.writeFileSync(path.join(appDir, 'sw.js'), `// First Rungs app service worker (generated by site/build.mjs). Caches only the app and public ladders. Apache-2.0.
const V = 'fr-app-${version}', FEED = 'fr-feed', SHELL = ${JSON.stringify(shell)};
self.addEventListener('install', (e) => { e.waitUntil(caches.open(V).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('fr-app-') && k !== V && k !== FEED).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (u.pathname.startsWith('/feed/')) { e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const c = r.clone(); caches.open(FEED).then((k) => k.put(e.request, c)); } return r; }).catch(() => caches.match(e.request, { cacheName: FEED }))); return; }
  if (u.pathname === '/app/' || u.pathname === '/app/index.html') { e.respondWith(caches.match('/app/').then((r) => r || fetch(e.request))); return; }
  if (u.pathname.startsWith('/app/') || u.pathname.startsWith('/fonts/') || u.pathname.startsWith('/icons/')) e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request).then((n) => { if (n.ok && u.pathname.startsWith('/icons/')) { const c = n.clone(); caches.open(V).then((k) => k.put(e.request, c)); } return n; })));
});
`);
}

// ---------- /portal/: the mentor app (docs/PORTAL.md) ----------
// Two jobs: check a learner's can-dos when a parent asks, and improve the ladder of one's own field. Unlisted, noindex, no analytics, no third-party requests.
// site/portal.json gates production: until the maintainer's go-ahead it is built only locally and into previews,
// where it is a demo: sample routines, a demo sign-in, and answers that never reach GitHub (api/portal.js).
const PORTAL_PUBLISH = JSON.parse(fs.readFileSync(path.join(here, 'portal.json'), 'utf8')).publish === true;
if (PORTAL_PUBLISH || process.env.VERCEL_ENV !== 'production') {
  const demo = process.env.VERCEL_ENV !== 'production';
  const dir = path.join(out, 'portal');
  fs.mkdirSync(dir, { recursive: true });
  const fill = (src, marker, value) => { if (!src.includes(marker)) throw new Error(`portal.js: missing ${marker}`); return src.replace(marker, () => value); };
  let js = fs.readFileSync(path.join(here, 'portal', 'core.js'), 'utf8');
  js = fill(js, '/*@DEMO*/true', String(demo));
  js = fill(js, '/*@ICONS*/{}', JSON.stringify(Object.fromEntries(['chevron-right', 'contribute', 'evidence', 'external-link', 'facet-head', 'facet-hands', 'facet-heart', 'ladder-field', 'mentor-check', 'safety', 'safety-gate', 'star'].map((n) => [n, ui(n, 20)]))));
  fs.writeFileSync(path.join(dir, 'core.js'), js);
  // The protocol and the key store are the First Rungs app's own. The stand-in family app, the made-up maintainers'
  // screens and the samples are for previews only.
  for (const f of ['portal.js', 'rules.js', 'check.js', 'account.js', 'improve.js', ...(demo ? ['family.js', 'decide.js'] : [])]) fs.copyFileSync(path.join(here, 'portal', f), path.join(dir, f));
  for (const f of ['protocol.js', 'store.js', 'receipts.js']) fs.copyFileSync(path.join(here, 'app', f), path.join(dir, f));
  if (demo) fs.copyFileSync(path.join(here, 'portal', 'samples.json'), path.join(dir, 'samples.json'));
  // The published ways to climb, one file per ladder, with the names of any other rungs each one helps with.
  fs.mkdirSync(path.join(dir, 'ways'));
  const byLadder = new Map(), rungName = (h) => { const l = ladders.find((x) => x.id === h.ladder), r = l.rungsData.find((x) => x.key === String(h.rung)); return `${l.name}, rung ${l.size === 'skill' ? r.order : r.rung}`; };
  for (const w of allWays) { const id = w.helps[0].ladder; if (!byLadder.has(id)) byLadder.set(id, []); byLadder.get(id).push(w); }
  for (const [id, ways] of byLadder) fs.writeFileSync(path.join(dir, 'ways', `${id}.json`), JSON.stringify({ ways, names: Object.fromEntries(ways.flatMap((w) => w.helps.filter((h) => h.ladder !== id).map((h) => [`${h.ladder}@${h.rung}`, rungName(h)]))) }));
  fs.writeFileSync(path.join(dir, 'ways', 'index.json'), JSON.stringify(Object.fromEntries([...byLadder].map(([id, ways]) => [id, ways.length]))));
  // Each authored field with the ladders a reviewer of it sees: the field ladder and the skill ladders that count toward it.
  const reviewable = ladders.filter((l) => l.kind !== 'reference');
  fs.writeFileSync(path.join(dir, 'fields.json'), JSON.stringify(reviewable.filter((l) => l.size === 'field').map((f) => ({
    id: f.id, name: f.name, family: f.family, ladders: [f.id, ...reviewable.filter((l) => l.size === 'skill' && (l.counts_toward || []).some((c) => c.ladder === f.id)).map((l) => l.id)],
  }))));
  const WHITE = await homeScreenIcons(dir);
  const title = 'First Rungs mentor app', desc = "Check a learner's can-dos when a parent asks, and help improve the ladder in your field.";
  fs.writeFileSync(path.join(dir, 'manifest.webmanifest'), JSON.stringify({
    name: title, short_name: 'Mentor app', description: desc, id: '/portal/', start_url: '/portal/', scope: '/portal/', display: 'standalone', background_color: WHITE, theme_color: WHITE,
    icons: [{ src: '/portal/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/portal/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' }],
  }, null, 2));
  const css = applyPlaceholders(fs.readFileSync(path.join(here, 'portal', 'portal.css'), 'utf8')).replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*/g, '\n');
  write('portal', `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta http-equiv="Content-Security-Policy" content="${ownFilesOnly()}">
<title>${title}</title><meta name="description" content="${desc}"><meta name="robots" content="noindex, nofollow"><meta name="referrer" content="no-referrer"><meta name="color-scheme" content="light dark"><meta property="og:type" content="website"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${title}"><meta name="twitter:description" content="${desc}">${SOCIAL_MARK}
<link rel="manifest" href="/portal/manifest.webmanifest" crossorigin="use-credentials"><link rel="apple-touch-icon" href="/portal/apple-touch-icon.png"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Mentor app">
<script>${THEME_HEAD_JS}</script><link rel="icon" href="${FAVICON}">${CSS_LINK}<style>${css}</style></head><body class="portal"><a class="skip" href="#portal">Skip to content</a>
<header class="site phead"><div class="wrap"><a class="brand" href="/portal/#/">${MARK}first rungs</a>${THEME_TOGGLE}</div></header><div class="who" id="who" hidden></div>
<main><div class="wrap"><div class="col" id="portal"><h1>Mentor app</h1><p class="lede">Loading.</p><noscript><p>The mentor app needs JavaScript.</p></noscript></div></div></main>
<nav class="tabs" id="tabs" aria-label="Mentor app" hidden></nav><div class="flash" id="flash" role="status" hidden></div>
<script>${THEME_JS}</script><script type="module" src="/portal/portal.js"></script></body></html>`);
}

// ---------- /design-system/: unlisted reference, built from the repo's own sources (site/design-system.mjs) ----------
// Nothing on the site links here; noindex, no analytics (write() skips it), and no sitemap lists it.
{
  const { designSystemBody, DS_JS } = await import('./design-system.mjs');
  const readExample = (f) => JSON.parse(fs.readFileSync(path.join(root, 'docs', 'examples', f), 'utf8'));
  const HEADER_HTML = page({ body: '' }).match(/<header class="site">[\s\S]*?<\/header>/)[0];
  const dsCss = applyPlaceholders(fs.readFileSync(path.join(here, 'app.css'), 'utf8') + fs.readFileSync(path.join(here, 'design-system.css'), 'utf8')).replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*/g, '\n');
  const { body } = designSystemBody({
    esc, inline, md, table, ui, svgIcon, root, iconDir, ladders, byId, families, groupedUnder, ZONES, zoneOf, TAGLINE, DESCRIPTOR,
    demoLadder, demoRung, kindChip, refChip, draftChip, draftBanner, rungBar, rungTrack, fieldCard, fieldGroup, skillChip, familyTiles,
    rungNav, rungHead, rungList, rungJump, accordion, whoMastersBlock, canDosSection, tellSection, credsList, credentialItems, bodySections, waysList, gateBadge, searchBox, resultItem, field, FORMS, COMMON,
    citation, term, FOUNDER_FIGURE, trustBand, madeBand, peopleStrip, adoptersBand, STAT_LINE, pillarList, madeLine, checkSteps, THEME_TOGGLE, HEADER_HTML, instRowHtml, instThead, institutions, standardsTable,
    cardExample: readExample('climb-card.example.json'), cardMismatched: readExample('climb-card.mismatched.example.json'),
  });
  write('design-system', page({ title: 'Design system', desc: 'First Rungs design system reference.', wide: true,
    head: '\n<meta name="robots" content="noindex, nofollow">', css: dsCss,
    body: `${body}\n<script src="/js/climb-card.js"></script><script>${SEARCH_JS}</script><script>${RUNG_JS}</script><script>${DS_JS}</script>` }));
}

// ---------- /careers/: career pages (site/careers.mjs, docs/CAREER-PAGES.md); public since 6 Dec 2026, in the main navigation ----------
{
  const { careerPages } = await import('./careers.mjs');
  careerPages({ videoAsk, root, byId, esc, page, write, term, rungTrack, rungBar, familySlug, familyImg, firstJob, orList, withArticle, iconImg, ui, pct, requestButton, REQUEST_JS });
}

// ---------- /compare/: field ladders and careers side by side (site/compare.mjs, site/public/js/compare.js) ----------
{
  const { careerProfiles } = await import('./careers.mjs');
  const { comparePage } = await import('./compare.mjs');
  comparePage({ root, byId, careers: careerProfiles({ root, byId })?.careers || [], page, write, out });
}

// ---------- /news/: short updates from docs/news/*.md, plus an Atom feed (docs/SITE-PLAN.md) ----------
{
  const posts = loadNews(path.join(root, 'docs', 'news'));
  const feedLink = `<link rel="alternate" type="application/atom+xml" title="First Rungs news" href="/news/feed.xml">`;
  const time = (p) => `<time datetime="${p.date}">${esc(newsDate(p.date))}</time>`;
  const newsCrumbs = `${HOME} / <a href="/news/">News</a>`;
  write('news', page({ title: 'News', desc: 'Short updates from First Rungs: new pages, new tools and changes to the standard.', crumbs: HOME, head: feedLink, body: `
<h1>News</h1><p class="lede">Short updates: new pages, new tools and changes to the standard. New ladders are listed on <a href="/ladders/">Ladders</a>, and every change is in the <a href="${REPO}/commits/main">repository history</a>.</p>
${posts.length ? `<ul class="news">${posts.map((p) => `<li><h2><a href="/news/${p.slug}/">${esc(p.title)}</a></h2><p class="hint">${time(p)}</p><p>${esc(p.summary)}</p></li>`).join('')}</ul>` : '<p>No news yet.</p>'}
<p class="hint mt-l">Follow along in any feed reader: <a href="/news/feed.xml">Atom feed</a>. Posts are built from <a href="${REPO}/tree/main/docs/news">docs/news</a> in the First Rungs repository.</p>` }));
  for (const p of posts) {
    write(`news/${p.slug}`, page({ title: p.title, desc: p.summary, crumbs: newsCrumbs, head: feedLink, body: `
<h1>${esc(p.title)}</h1><p class="lede">${esc(p.summary)}</p><p class="hint">${time(p)}</p>
${md(p.body)}
<p class="hint mt-l"><a href="/news/">All news</a> · Built from <a href="${REPO}/blob/main/docs/news/${p.file}">docs/news/${p.file}</a>.</p>` }));
  }
  fs.writeFileSync(path.join(out, 'news', 'feed.xml'), newsAtom(posts, { site: SITE_URL, esc, html: (p) => md(p.body).replace(/href="\//g, `href="${SITE_URL}/`) }));
}

// ---------- /sitemap.xml: every built page that search engines may index (no noindex), careers included ----------
// <lastmod> only where a dated source says when the content changed (site/sitemap.mjs).
{
  const urls = [];
  const walk = (dir) => { for (const e of fs.readdirSync(dir, { withFileTypes: true })) { const f = path.join(dir, e.name); if (e.isDirectory()) walk(f); else if (e.name === 'index.html' && !/<meta name="robots" content="[^"]*noindex/.test(fs.readFileSync(f, 'utf8'))) { const rel = path.relative(out, path.dirname(f)).split(path.sep).join('/'); urls.push({ rel, loc: `${SITE_URL}/${rel}${rel ? '/' : ''}` }); } } };
  walk(out);
  urls.sort((a, b) => (a.loc < b.loc ? -1 : a.loc > b.loc ? 1 : 0));
  fs.writeFileSync(path.join(out, 'sitemap.xml'), sitemapXml(urls, lastmodFinder({ ladders, posts: loadNews(path.join(root, 'docs', 'news')) }), esc));
  if (!fs.existsSync(path.join(out, 'robots.txt'))) fs.writeFileSync(path.join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
}

// ---------- Content Security Policy on every page (site/csp.mjs): last, once every page is in its final form ----------
// Each page lists the hashes of its own inline scripts; tools/csp.mjs (CI) checks every page and loads a sample in Chromium.
{
  const walk = (dir) => { for (const e of fs.readdirSync(dir, { withFileTypes: true })) { const f = path.join(dir, e.name); if (e.isDirectory()) walk(f); else if (e.name.endsWith('.html')) { const h = fs.readFileSync(f, 'utf8'); const c = addCsp(h); if (c !== h) fs.writeFileSync(f, c); } } };
  walk(out);
}

const count = ladders.reduce((n, l) => n + l.rungsData.length, 0);
console.log(`Built ${ladders.length} ladders, ${count} rung pages → site/dist`);
