// No built page may be wider than a phone. Opens a sample of site/dist pages in Playwright's Chromium at
// 375 × 812 (an iPhone) and fails if any page's document is wider than the viewport, which makes vertical
// scrolling drift sideways. Wide tables must scroll inside their own .tablewrap instead (/design-system/#tables).
// The sample: every page kind, plus the reference ladders with the most standards side by side.
// Usage: node site/build.mjs && node tools/page-width.mjs [--out=<screenshot dir>]
// Needs the playwright package and Chromium (CI: npm i --no-save playwright && npx playwright install chromium).
// PLAYWRIGHT_MODULE=<path to playwright/index.mjs> uses a copy installed elsewhere. Apache-2.0.
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = process.env.FR_SITE_OUT ? path.resolve(process.env.FR_SITE_OUT) : path.join(root, 'site', 'dist');
const WIDTH = 375;
const HEIGHT = 812;
const outArg = process.argv.find((a) => a.startsWith('--out='));
const shots = outArg ? outArg.slice(6) : null;

const exists = (p) => fs.existsSync(path.join(dist, p.replace(/^\//, '').split('?')[0], 'index.html'));
const read = (p) => fs.readFileSync(path.join(dist, p.replace(/^\//, ''), 'index.html'), 'utf8');

// Reference ladders ranked by the number of columns in "The standards, side by side".
const ladderIds = fs.readdirSync(path.join(dist, 'ladders'), { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name);
const widest = ladderIds.map((id) => {
  const p = `/ladders/${id}/`;
  if (!exists(p)) return [0, p];
  const m = read(p).match(/side by side<\/h2>[\s\S]*?<tr>([\s\S]*?)<\/tr>/);
  return [m ? (m[1].match(/<th/g) || []).length : 0, p];
}).filter(([n]) => n > 0).sort((a, b) => b[0] - a[0]);
const firstOf = (re) => ladderIds.map((id) => `/ladders/${id}/`).find((p) => exists(p) && re.test(read(p)));
const sub = (base, re) => { if (!base) return null; const d = path.join(dist, base); const s = fs.readdirSync(d, { withFileTypes: true }).find((e) => e.isDirectory() && re.test(e.name)); return s ? `${base}${s.name}/` : null; };
const careers = fs.existsSync(path.join(dist, 'careers')) ? fs.readdirSync(path.join(dist, 'careers'), { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => `/careers/${e.name}/`) : [];
const opps = ladderIds.map((id) => `/ladders/${id}/opportunities/`).filter(exists);
const field = firstOf(/class="ladderviz/);

const pages = [...new Set([
  '/', '/ladders/', '/careers/', '/how-it-works/', '/contribute/', '/contribute/ladders-needing-contributors/', '/contribute/guide/',
  '/institutions/', '/credentials/', '/contribute/credential/', '/maintainers/', '/glossary/', '/about/', '/reviewers/', '/questionnaire/', '/field-of-the-week/', '/design-system/',
  '/compare/', '/compare/?l=aviation-piloting,french,gymnastics,voice-singing',
  ...widest.slice(0, 6).map(([, p]) => p), '/ladders/aviation-piloting/',
  sub(widest[0]?.[1], /^[a-z]/), '/ladders/aviation-piloting/70/', '/ladders/french/50/',
  field, field && `${field}mentor-guide/`, ...opps.slice(0, 3), '/ladders/aviation-piloting/opportunities/',
  ...careers.slice(0, 2),
].filter(Boolean).filter((p) => exists(p)))];

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.xml': 'application/xml' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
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
const ctx = await browser.newContext({ viewport: { width: WIDTH, height: HEIGHT }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
const pg = await ctx.newPage();
// Third-party scripts (analytics) are not part of the layout.
await pg.route((u) => !u.href.startsWith(base), (r) => r.abort());
const bad = [];
for (const p of pages) {
  await pg.goto(base + p, { waitUntil: 'load' });
  await pg.waitForTimeout(150);
  const w = await pg.evaluate(() => {
    const d = document.documentElement;
    // The element sticking out furthest, to name in the failure.
    let worst = null;
    for (const el of document.body.querySelectorAll('*')) {
      const r = el.getBoundingClientRect();
      if (r.right > d.clientWidth + 1 && (!worst || r.right > worst.right) && !el.closest('.tablewrap,.cmpwrap,pre,.fow-row,.pstrip,.famjump,.ds-nav')) worst = { right: Math.round(r.right), tag: `${el.tagName.toLowerCase()}${el.className && typeof el.className === 'string' ? `.${el.className.trim().split(/\s+/).join('.')}` : ''}` };
    }
    return { doc: Math.max(d.scrollWidth, document.body.scrollWidth), client: d.clientWidth, worst };
  });
  const ok = w.doc <= WIDTH;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${String(w.doc).padStart(4)} px  ${p}${ok ? '' : `  (widest: ${w.worst ? `${w.worst.tag} to ${w.worst.right} px` : 'unknown'})`}`);
  if (!ok) bad.push(p);
  if (shots) { fs.mkdirSync(shots, { recursive: true }); await pg.screenshot({ path: path.join(shots, `${p.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '') || 'home'}-375.png`) }); }
}
await browser.close();
server.close();
console.log(`${pages.length} pages at ${WIDTH} × ${HEIGHT}; widest reference ladders: ${widest.slice(0, 3).map(([n, p]) => `${p} (${n - 1} standards)`).join(', ')}`);
if (bad.length) { console.error(`${bad.length} page(s) wider than ${WIDTH} px: ${bad.join(', ')}`); process.exit(1); }
