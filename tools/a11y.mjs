// Accessibility audit: runs axe-core (WCAG 2.0, 2.1 and 2.2, levels A and AA) on a sample of built pages
// in Playwright's Chromium at 375 × 812 (phone) and 1100 × 900 (desktop), in light and dark themes, and
// fails on any violation; rung-track pages are checked again at 320 × 640 (the narrowest phones). The sample is one page of every kind (the same idea as tools/page-width.mjs).
// axe-core is injected from node_modules into each page; nothing is fetched from the network, and every
// request that does not go to the local test server is aborted.
// Usage: node site/build.mjs && node tools/a11y.mjs [--quick] [--portal]
// Needs playwright, Chromium and axe-core (CI: npm i --no-save playwright@1.63.0 axe-core@4.10.3 &&
// npx playwright install chromium). PLAYWRIGHT_MODULE=<path to playwright/index.mjs> uses a copy installed
// elsewhere. --quick runs phone/light only; --portal checks only the review portal's screens. Apache-2.0.
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { portalApi, walkPortal } from './portal-walk.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = process.env.FR_SITE_OUT ? path.resolve(process.env.FR_SITE_OUT) : path.join(root, 'site', 'dist');
const quick = process.argv.includes('--quick');
const axeSource = fs.readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');

const exists = (p) => fs.existsSync(path.join(dist, p.replace(/^\//, '').split('?')[0], 'index.html'));
const read = (p) => fs.readFileSync(path.join(dist, p.replace(/^\//, ''), 'index.html'), 'utf8');
const dirs = (d) => (fs.existsSync(path.join(dist, d)) ? fs.readdirSync(path.join(dist, d), { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name) : []);

const ladderIds = dirs('ladders');
const firstOf = (re) => ladderIds.map((id) => `/ladders/${id}/`).find((p) => exists(p) && re.test(read(p)));
const field = firstOf(/class="track[ "]/); // a field ladder: has the 0-to-100 rung track
const reference = firstOf(/side by side<\/h2>/);
const skill = ladderIds.map((id) => `/ladders/${id}/`).find((p) => exists(p) && !/class="track[ "]/.test(read(p)) && !/side by side<\/h2>/.test(read(p)));
const NOT_RUNG = new Set(['mentor-guide', 'review', 'opportunities']);
const rungOf = (base, pick = () => true) => { if (!base) return null; const s = dirs(base).filter((n) => !NOT_RUNG.has(n)).find(pick); return s ? `${base}${s}/` : null; };
// On phones a field ladder's in-between rung (5, 15 …) is drawn but not linked on the track; check that page too.
const minorRungOf = (base) => rungOf(base, (n) => /^\d+$/.test(n) && Number(n) % 10 !== 0);
const careers = dirs('careers').slice(0, 1).map((c) => `/careers/${c}/`);
const opps = ladderIds.map((id) => `/ladders/${id}/opportunities/`).filter(exists).slice(0, 1);
const news = dirs('news').slice(0, 1).map((n) => `/news/${n}/`);

const pages = [...new Set([
  '/', '/ladders/', '/careers/', '/how-it-works/', '/about/', '/glossary/', '/governance/', '/maintainers/', '/reviewers/',
  '/contribute/', '/contribute/guide/', '/contribute/suggest/', '/contribute/nominate/', '/contribute/ladders-needing-contributors/',
  '/parents/', '/mentors/', '/programs/', '/license/', '/privacy/', '/conduct/', '/developers/', '/news/', '/apps/', '/adopt/',
  '/institutions/', '/mentor-programs/', '/questionnaire/', '/field-of-the-week/', '/compare/', '/safety/',
  field, rungOf(field, (n) => /^\d+$/.test(n)), minorRungOf(field), field && `${field}mentor-guide/`, field && `${field}review/`,
  skill, rungOf(skill), reference, rungOf(reference), ...opps, ...careers, ...news,
].filter(Boolean).filter((p) => exists(p)))];

// Pages that draw the 0-to-100 rung track (field ladder, its rungs, and a sample of other field ladders' minor rungs,
// whose current dot is the tightest case), checked again at 320 px.
const trackPages = [...new Set([field, rungOf(field, (n) => /^\d+$/.test(n)), minorRungOf(field),
  ...ladderIds.map((id) => `/ladders/${id}/`).filter((p) => exists(p) && /class="track[ "]/.test(read(p))).slice(1, 6).map(minorRungOf)].filter(Boolean))];

// Never pass by checking nothing: a missing or partial build fails.
if (!pages.includes('/') || !field || pages.length < 20) { console.error(`a11y: only ${pages.length} pages found in ${dist}${field ? '' : ' (no field ladder)'}; build the site first (node site/build.mjs).`); process.exit(1); }

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.xml': 'application/xml' };
const server = http.createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p === '/api/portal/') { portalApi(req, res); return; }
  let f = path.join(dist, p);
  if (!f.startsWith(dist)) { res.writeHead(403).end(); return; }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  else if (!fs.existsSync(f) && fs.existsSync(`${f}.html`)) f = `${f}.html`;
  if (!fs.existsSync(f)) { res.writeHead(404).end(); return; }
  res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;

const mod = process.env.PLAYWRIGHT_MODULE ? await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE).href) : await import('playwright');
const { chromium } = mod.default?.chromium ? mod.default : mod;
const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu'] });

const RUNS = [
  { name: 'phone', viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true, colorScheme: 'light' },
  { name: 'desktop', viewport: { width: 1100, height: 900 }, isMobile: false, hasTouch: false, colorScheme: 'light' },
  { name: 'phone-dark', viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true, colorScheme: 'dark' },
  // The narrowest phones (320 px, or a 1280 px screen at 400% zoom): only pages with the 0-to-100 rung track,
  // where the dots sit closest together (breakpoint.xs in site/styles.css keeps them 24 px apart).
  { name: 'phone-320', viewport: { width: 320, height: 640 }, isMobile: true, hasTouch: true, colorScheme: 'light', only: trackPages },
].slice(0, quick ? 1 : 4);

const found = new Map(); // rule id → { help, impact, pages: Set, sample }
for (const run of RUNS) {
  const { name, only, ...opts } = run;
  // bypassCSP: axe-core is injected as an inline script, which each page's Content Security Policy would block (tools/csp.mjs checks the policy).
  const ctx = await browser.newContext({ ...opts, deviceScaleFactor: 1, reducedMotion: 'reduce', bypassCSP: true });
  const pg = await ctx.newPage();
  await pg.route((u) => !u.href.startsWith(base), (r) => r.abort());
  const audit = async (p) => {
    await pg.waitForTimeout(100);
    await pg.evaluate(axeSource); // not a script tag: the portal's Content Security Policy refuses inline scripts
    const vs = await pg.evaluate(async () => (await window.axe.run(document, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
      resultTypes: ['violations'],
    })).violations.map((v) => ({ id: v.id, impact: v.impact, help: v.help, nodes: v.nodes.map((n) => ({ target: n.target.join(' '), html: n.html.slice(0, 160), summary: n.failureSummary })) })));
    console.log(`${vs.length ? 'FAIL' : 'ok  '} ${name.padEnd(10)} ${p}${vs.length ? `  (${vs.map((v) => `${v.id} ×${v.nodes.length}`).join(', ')})` : ''}`);
    for (const v of vs) {
      const k = found.get(v.id) || { help: v.help, impact: v.impact, pages: new Set(), sample: v.nodes.slice(0, 3) };
      k.pages.add(`${name} ${p}`);
      found.set(v.id, k);
    }
  };
  for (const p of only || (process.argv.includes('--portal') ? [] : pages)) { await pg.goto(base + p, { waitUntil: 'load' }); await audit(p); }
  // The review portal is one page with many screens: walk it and audit each one (tools/portal-walk.mjs).
  if (!only && exists('/portal/')) { pg.setDefaultTimeout(15000); await walkPortal(pg, base, (screen) => audit(`/portal/ (${screen})`)); }
  await ctx.close();
}
await browser.close();
server.close();
console.log(`${pages.length} pages × ${RUNS.filter((r) => !r.only).length} views (${RUNS.filter((r) => !r.only).map((r) => r.name).join(', ')})${RUNS.some((r) => r.only) ? ` + ${trackPages.length} rung-track pages at 320 px` : ''}, axe-core WCAG 2.2 A/AA`);
if (found.size) {
  for (const [id, v] of found) {
    console.error(`\n${id} (${v.impact}): ${v.help}\n  on ${v.pages.size}: ${[...v.pages].slice(0, 6).join('; ')}${v.pages.size > 6 ? ' …' : ''}`);
    for (const n of v.sample) console.error(`  - ${n.target}\n    ${n.html}\n    ${(n.summary || '').split('\n').slice(0, 3).join(' | ')}`);
  }
  process.exit(1);
}
