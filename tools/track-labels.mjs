// Rung-track labels never overlap. Every field ladder page and rung page draws the 0-to-100 track with a number
// under some of its dots (brand/DESIGN-RULES.md: phones hide the numbers within 10 rungs of the current one, and
// the in-between ones), plus the zone names above it and a "First job" mark below. Those labels are aria-hidden,
// so axe (tools/a11y.mjs) cannot see them crowd each other. This check opens the built site in Chromium at
// 320 × 640, 375 × 812 and 1100 × 900 and, for every distinct track layout on the site (the same rungs, the same
// current rung and the same First job rung draw the same track, so about 2,400 layouts cover all 4,300 track
// pages), measures the visible labels and fails when two in one row sit closer than MIN_GAP px or one runs off
// the screen. Each layout is swapped into one real ladder page and one real rung page, so the site's own CSS and
// fonts apply; nothing is fetched from the network. On a rung page the current rung's number must always show.
// The demo tracks on /design-system/ are measured too, each in its own container.
// Usage: node site/build.mjs && node tools/track-labels.mjs [--quick]   (--quick: one layout in 20)
// Needs playwright and Chromium (CI: npm i --no-save playwright && npx playwright install chromium).
// PLAYWRIGHT_MODULE=<path to playwright/index.mjs> uses a copy installed elsewhere. Apache-2.0.
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const MIN_GAP = 2; // px between two labels in one row (the closest today: about 5 px at 320 px)

// The <ol> of a track and whether it sits in a rung page's navigator (in-nav) or on the ladder page.
export function trackOf(html) {
  const m = html.match(/<(div|section) class="track( in-nav)?"[^>]*>[\s\S]*?(<ol\b[\s\S]*?<\/ol>)/);
  return m ? { nav: !!m[2], ol: m[3] } : null;
}

// Two tracks with the same key draw the same labels in the same places: links, names and counts do not move them.
export const layoutKey = (t) => `${t.nav ? 'nav' : 'page'}|${t.ol.replace(/<a\b[^>]*><\/a>/g, '<a></a>')}`;

// boxes: [{ text, left, right }] in one row. Returns the pairs closer than minGap and boxes outside [0, width].
export function crowded(boxes, width, minGap = MIN_GAP) {
  const out = [];
  const s = [...boxes].sort((a, b) => a.left - b.left);
  for (let i = 1; i < s.length; i++) {
    const gap = s[i].left - s[i - 1].right;
    if (gap < minGap) out.push(`"${s[i - 1].text}" and "${s[i].text}" ${gap.toFixed(1)} px apart`);
  }
  for (const b of s) if (b.left < 0 || b.right > width) out.push(`"${b.text}" runs off the screen (${b.left.toFixed(1)} to ${b.right.toFixed(1)} of ${width} px)`);
  return out;
}

// In the page: the visible labels of the track, in rows (rung numbers, First job marks, zone names).
function measure() {
  const vis = (e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden' ? r : null; };
  const row = (sel) => [...document.querySelectorAll(sel)].map((e) => [e, vis(e)]).filter(([, r]) => r)
    .map(([e, r]) => ({ text: e.textContent.trim(), left: r.left, right: r.right }));
  return { numbers: row('.track li > span'), jobs: row('.track li > .fj'), zones: row('.track .zones > span'), current: row('.track li.on > span') };
}

// In the page: the same rows for each track on its own (the /design-system/ page shows four demo tracks).
function measureEach() {
  const vis = (e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden' ? r : null; };
  return [...document.querySelectorAll('.track')].map((t) => {
    const row = (sel) => [...t.querySelectorAll(sel)].map((e) => [e, vis(e)]).filter(([, r]) => r)
      .map(([e, r]) => ({ text: e.textContent.trim(), left: r.left, right: r.right }));
    return { on: !!t.querySelector('li.on'), numbers: row('li > span'), jobs: row('li > .fj'), zones: row('.zones > span'), current: row('li.on > span') };
  });
}

// One track's rows: crowded pairs, labels off the screen, and (when a rung is current) its number must show.
export function trackProblems(m, width, hasCurrent) {
  const out = [...crowded(m.numbers, width), ...crowded(m.jobs, width)];
  if (m.numbers.length < 2) out.push(`only ${m.numbers.length} rung numbers visible; check the selectors in measure()`);
  if (hasCurrent && m.current.length !== 1) out.push(`the current rung's number is not visible (${m.current.length} shown)`);
  return out;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const dist = process.env.FR_SITE_OUT ? path.resolve(process.env.FR_SITE_OUT) : path.join(root, 'site', 'dist');
  const quick = process.argv.includes('--quick');
  const ladders = path.join(dist, 'ladders');
  if (!fs.existsSync(ladders)) { console.error(`track-labels: no ${ladders}; build the site first (node site/build.mjs).`); process.exit(1); }

  // Every built page with a track, grouped by layout; keep the first page of each as the example to report.
  const layouts = new Map();
  const hosts = {};
  let pagesSeen = 0;
  for (const id of fs.readdirSync(ladders, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name)) {
    const subs = fs.readdirSync(path.join(ladders, id), { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => `${e.name}/`);
    for (const sub of ['', ...subs]) {
      const f = path.join(ladders, id, sub, 'index.html');
      if (!fs.existsSync(f)) continue;
      const t = trackOf(fs.readFileSync(f, 'utf8'));
      if (!t) continue;
      pagesSeen++;
      const url = `/ladders/${id}/${sub}`;
      hosts[t.nav ? 'nav' : 'page'] ||= url;
      const k = layoutKey(t);
      if (!layouts.has(k)) layouts.set(k, { ...t, url, pages: 0 });
      layouts.get(k).pages++;
    }
  }
  let todo = [...layouts.values()];
  if (quick) todo = todo.filter((_, i) => i % 20 === 0);
  // Never pass by checking nothing: a missing or partial build fails.
  if (!hosts.nav || !hosts.page || pagesSeen < 100) { console.error(`track-labels: only ${pagesSeen} track pages found in ${dist}; build the site first (node site/build.mjs).`); process.exit(1); }

  const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2' };
  const server = http.createServer((req, res) => {
    const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    let f = path.join(dist, p);
    if (!f.startsWith(dist)) { res.writeHead(403).end(); return; }
    if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
    if (!fs.existsSync(f)) { res.writeHead(404).end(); return; }
    res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' });
    fs.createReadStream(f).pipe(res);
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${server.address().port}`;

  const mod = process.env.PLAYWRIGHT_MODULE ? await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE).href) : await import('playwright');
  const { chromium } = mod.default?.chromium ? mod.default : mod;
  const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu'] });

  const VIEWS = [
    { name: '320', viewport: { width: 320, height: 640 }, isMobile: true, hasTouch: true },
    { name: '375', viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true },
    { name: '1100', viewport: { width: 1100, height: 900 }, isMobile: false, hasTouch: false },
  ];
  const failures = [];
  let closest = Infinity;
  let demosChecked = 0;
  for (const v of VIEWS) {
    const { name, ...opts } = v;
    const ctx = await browser.newContext({ ...opts, deviceScaleFactor: 1, reducedMotion: 'reduce' });
    const pg = await ctx.newPage();
    await pg.route((u) => !u.href.startsWith(base), (r) => r.abort());
    for (const where of ['page', 'nav']) {
      await pg.goto(base + hosts[where], { waitUntil: 'load' });
      await pg.evaluate(() => document.fonts.ready);
      const zones = await pg.evaluate(measure);
      // Never pass by measuring nothing: the three zone names and at least two rung numbers (the current one and an
      // end) are always visible, so fewer means the markup or a selector here changed.
      if (zones.zones.length !== 3) failures.push(`${name} px, ${hosts[where]}: ${zones.zones.length} zone names visible (expected 3); check the selectors in measure()`);
      for (const p of crowded(zones.zones, v.viewport.width)) failures.push(`${name} px, zone names on ${hosts[where]}: ${p}`);
      for (const t of todo.filter((x) => (x.nav ? 'nav' : 'page') === where)) {
        // Swap this layout's <ol> into the host page's track, then measure (no script runs: it is markup only).
        const m = await pg.evaluate(([ol, fn]) => {
          const cur = document.querySelector('.track ol');
          const tmp = document.createElement('div');
          tmp.innerHTML = ol;
          cur.replaceWith(tmp.firstElementChild);
          return (0, eval)(`(${fn})`)();
        }, [t.ol, measure.toString()]);
        const ps = trackProblems(m, v.viewport.width, /<li class="on[ "]/.test(t.ol));
        const s = [...m.numbers].sort((a, b) => a.left - b.left);
        for (let i = 1; i < s.length; i++) closest = Math.min(closest, s[i].left - s[i - 1].right);
        for (const p of ps) failures.push(`${name} px, ${t.url}${t.pages > 1 ? ` (and ${t.pages - 1} more with this track)` : ''}: ${p}`);
      }
    }
    // The demo tracks on /design-system/, each measured on its own in its own container.
    // A build without the page fails, as a build without track pages does, so the step cannot skip it silently.
    if (!fs.existsSync(path.join(dist, 'design-system', 'index.html'))) failures.push(`${name} px: no /design-system/ page in ${dist}; build the site first (node site/build.mjs)`);
    else {
      await pg.goto(`${base}/design-system/`, { waitUntil: 'load' });
      await pg.evaluate(() => document.fonts.ready);
      const demos = await pg.evaluate(measureEach);
      if (!demos.length) failures.push(`${name} px, /design-system/: no demo tracks found; check the selectors in measureEach()`);
      demosChecked = demos.length;
      demos.forEach((m, i) => {
        const ps = [...trackProblems(m, v.viewport.width, m.on), ...crowded(m.zones, v.viewport.width)];
        if (m.zones.length !== 3) ps.push(`${m.zones.length} zone names visible (expected 3)`);
        for (const p of ps) failures.push(`${name} px, /design-system/ demo track ${i + 1}: ${p}`);
      });
    }
    await ctx.close();
  }
  await browser.close();
  server.close();
  console.log(`${pagesSeen} track pages, ${layouts.size} distinct layouts${quick ? ` (${todo.length} checked, --quick)` : ''}, ${demosChecked} /design-system/ demo tracks, at 320, 375 and 1100 px; closest rung numbers ${closest.toFixed(1)} px apart (at least ${MIN_GAP})`);
  if (failures.length) {
    console.error(`\n${failures.length} label problems:`);
    for (const f of failures.slice(0, 40)) console.error(`  - ${f}`);
    if (failures.length > 40) console.error(`  … and ${failures.length - 40} more`);
    process.exit(1);
  }
}
