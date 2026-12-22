// Content Security Policy check (site/csp.mjs). Two parts:
// 1. Every built page carries its policy before any script, and the policy allows each inline script it has
//    (by hash); no page uses inline event handlers or javascript: URLs, which no hash can allow. Offline, all pages.
// 2. A sample of pages (one of every kind, every page one or two levels deep) is opened in Playwright's Chromium,
//    phone size, and the check fails on any violation the browser reports (securitypolicyviolation events).
//    Every request that does not go to the local test server is aborted.
// Usage: node site/build.mjs && node tools/csp.mjs [--static]   (--static skips the browser part)
// Needs playwright and Chromium for part 2 (CI installs them for tools/page-width.mjs). PLAYWRIGHT_MODULE=<path>
// uses a copy installed elsewhere; FR_SITE_OUT=<dir> checks another build folder. Apache-2.0.
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { cspProblems } from '../site/csp.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = process.env.FR_SITE_OUT ? path.resolve(process.env.FR_SITE_OUT) : path.join(root, 'site', 'dist');

// ---------- 1. every page, offline ----------
const all = [];
const walk = (dir) => { for (const e of fs.readdirSync(dir, { withFileTypes: true })) { const f = path.join(dir, e.name); if (e.isDirectory()) walk(f); else if (e.name.endsWith('.html')) all.push(f); } };
if (!fs.existsSync(dist)) { console.error(`csp: no build in ${dist}; run node site/build.mjs first.`); process.exit(1); }
walk(dist);
if (all.length < 20) { console.error(`csp: only ${all.length} pages in ${dist}; build the site first.`); process.exit(1); }
const bad = [];
for (const f of all) { const p = cspProblems(fs.readFileSync(f, 'utf8')); if (p.length) bad.push(`${path.relative(dist, f)}: ${p.join('; ')}`); }
console.log(`csp: ${all.length} pages checked offline, ${bad.length} with problems`);
if (bad.length) { console.error(bad.slice(0, 30).join('\n') + (bad.length > 30 ? `\n… and ${bad.length - 30} more` : '')); process.exit(1); }
if (process.argv.includes('--static')) process.exit(0);

// ---------- 2. a sample in Chromium ----------
const urlOf = (f) => { const r = path.relative(dist, f).split(path.sep).join('/'); return r === 'index.html' ? '/' : r.endsWith('/index.html') ? `/${r.slice(0, -'index.html'.length)}` : `/${r}`; };
const urls = all.map(urlOf);
const depth = (u) => u.split('/').filter(Boolean).length;
const DEEP = /^\/(ladders|careers|news)\//;
const pick = (re, n = 1) => urls.filter((u) => re.test(u)).slice(0, n);
const html = (u) => fs.readFileSync(path.join(dist, u.replace(/^\//, ''), u.endsWith('/') ? 'index.html' : ''), 'utf8');
const ladder = (re) => urls.filter((u) => /^\/ladders\/[^/]+\/$/.test(u)).find((u) => re.test(html(u)));
const field = ladder(/class="track[ "]/);
const reference = ladder(/side by side<\/h2>/);
const skill = urls.filter((u) => /^\/ladders\/[^/]+\/$/.test(u)).find((u) => !/class="track[ "]|side by side<\/h2>/.test(html(u)));
const under = (base) => (base ? urls.filter((u) => u.startsWith(base) && depth(u) === depth(base) + 1).slice(0, 3) : []);
const sample = [...new Set([
  ...urls.filter((u) => (depth(u) <= 2 && !DEEP.test(u)) || /^\/(ladders|careers|news)\/$/.test(u)),
  field, reference, skill, ...under(field), ...under(skill), ...under(reference),
  ...urls.filter((u) => /^\/ladders\/[^/]+\/(mentor-guide|review|opportunities)\/$/.test(u)).filter((u, i, a) => a.findIndex((x) => x.split('/')[3] === u.split('/')[3]) === i),
  ...pick(/^\/careers\/[^/]+\/$/), ...pick(/^\/news\/[^/]+\/$/), ...pick(/^\/card\/demo\//, 3),
].filter(Boolean))];

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.xml': 'application/xml', '.mp4': 'video/mp4', '.vtt': 'text/vtt' };
const server = http.createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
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
const ctx = await browser.newContext({ viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1, serviceWorkers: 'block' });
// Runs before the page's own scripts, outside the page's policy.
await ctx.addInitScript(() => { window.__csp = []; document.addEventListener('securitypolicyviolation', (e) => window.__csp.push(`${e.effectiveDirective} blocked ${e.blockedURI || 'inline'}${e.sample ? ` "${e.sample.slice(0, 40)}"` : ''}`)); });
const pg = await ctx.newPage();
await pg.route((u) => !u.href.startsWith(base), (r) => r.abort());
const found = [];
for (const u of sample) {
  await pg.goto(base + u, { waitUntil: 'load' });
  await pg.waitForTimeout(150);
  const v = await pg.evaluate(() => window.__csp);
  if (v.length) found.push(`${u}: ${[...new Set(v)].join('; ')}`);
}
await browser.close();
server.close();
console.log(`csp: ${sample.length} pages opened in Chromium, ${found.length} with violations`);
if (found.length) { console.error(found.join('\n')); process.exit(1); }
