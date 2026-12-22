// Walks the review portal (docs/PORTAL.md) in a browser the way a reviewer does, on a built site, with the real
// api/portal.js behind it in demo mode. Used by tools/a11y.mjs to audit every screen. Run by itself, it saves a
// phone-size screenshot of each screen: node site/build.mjs && node tools/portal-walk.mjs <folder>
// Needs playwright (see tools/a11y.mjs). Apache-2.0.
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

// Answers POST /api/portal/ with the function itself, as Vercel would.
export async function portalApi(req, res) {
  const { default: handler } = await import('../api/portal.js');
  const chunks = []; for await (const c of req) chunks.push(c);
  const out = { code: 200, setHeader: (k, v) => res.setHeader(k, v), status(c) { this.code = c; return this; }, json(j) { res.writeHead(this.code, { 'content-type': 'application/json' }).end(JSON.stringify(j)); } };
  await handler({ method: req.method, headers: req.headers, body: Buffer.concat(chunks).toString('utf8') }, out);
}

// Goes through every screen; `onScreen(name)` runs on each. Fails if a step does not work.
export async function walkPortal(pg, base, onScreen) {
  const heading = (re) => pg.locator('#portal h1').filter({ hasText: re }).waitFor();
  const ladderLine = () => pg.locator('.revcard .pmeta').first().textContent();
  await pg.goto(`${base}/portal/`, { waitUntil: 'load' });
  await heading(/one card at a time/); await onScreen('welcome');
  await pg.getByRole('button', { name: 'Demo sign-in' }).click();
  await heading(/About you/); await onScreen('about');
  await pg.getByLabel('I agree to all three.').check();
  await pg.getByRole('button', { name: 'Continue' }).click();
  await heading(/Choose one to three/); await onScreen('fields');
  await pg.getByLabel('Find a field').fill('skiing');
  await pg.getByRole('checkbox', { name: /Alpine Skiing/ }).check();
  await pg.getByRole('button', { name: 'Start reviewing' }).click();
  await heading(/Lift Check with an Instructor/); await onScreen('way-high-hazard');
  await pg.getByRole('button', { name: 'Looks right' }).click();
  await heading(/^(?!Lift Check)/);
  await pg.getByRole('button', { name: 'Not my area' }).click();
  for (let i = 0; i < 12 && !(await pg.locator('.revcard h2', { hasText: 'How a mentor checks it' }).count()); i++) {
    const was = await pg.locator('.revcard h1').textContent();
    await pg.getByRole('button', { name: 'Looks right' }).click();
    await pg.waitForFunction((t) => document.querySelector('.revcard h1')?.textContent !== t, was);
  }
  if (!/Skiing/.test(await ladderLine())) throw new Error('portal: a card from another field');
  await onScreen('can-do');
  const was = (await pg.locator('.revcard h1').textContent()).trim();
  await pg.getByRole('button', { name: 'Needs a change' }).click();
  await heading(/What needs to change/); await onScreen('change');
  await pg.getByLabel('Say it in one sentence').fill('Say that they do it without being reminded.');
  await pg.getByRole('button', { name: 'Continue' }).click();
  await heading(/Ready to file|Is this what you meant/); await onScreen('confirm');
  const own = pg.getByText('Write the new wording yourself');
  if (await own.count()) {
    await own.click();
    await pg.getByLabel('The can-do').check();
    await pg.getByLabel('After').fill(`${was.replace(/\.$/, '')}, without being reminded.`);
    await onScreen('before-after');
  }
  await pg.getByRole('button', { name: 'File it' }).click();
  await pg.getByRole('button', { name: 'Looks right' }).waitFor();
  await pg.getByRole('link', { name: 'My reviews' }).click();
  await heading(/My reviews/);
  await pg.getByText('in the demo store').first().waitFor(); await onScreen('my-reviews');
  await pg.getByRole('link', { name: 'Lead' }).click();
  await heading(/Waiting for you/); await onScreen('lead');
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const dist = process.env.FR_SITE_OUT ? path.resolve(process.env.FR_SITE_OUT) : path.join(root, 'site', 'dist');
  const shots = path.resolve(process.argv[2] || 'portal-shots');
  fs.mkdirSync(shots, { recursive: true });
  const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2' };
  const server = http.createServer((req, res) => {
    const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (p === '/api/portal/') return portalApi(req, res);
    let f = path.join(dist, p);
    if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
    if (!f.startsWith(dist) || !fs.existsSync(f)) return res.writeHead(404).end();
    res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const mod = process.env.PLAYWRIGHT_MODULE ? await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE).href) : await import('playwright');
  const browser = await (mod.default?.chromium ? mod.default : mod).chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu'] });
  const pg = await (await browser.newContext({ viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce' })).newPage();
  pg.setDefaultTimeout(10000);
  const problems = [];
  pg.on('pageerror', (e) => problems.push(e.message)); pg.on('console', (m) => { if (m.type() === 'error') problems.push(m.text()); });
  let n = 0;
  try {
    await walkPortal(pg, `http://127.0.0.1:${server.address().port}`, async (name) => {
      const wide = await pg.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (wide > 0) problems.push(`${name}: ${wide}px wider than the phone`);
      await pg.screenshot({ path: path.join(shots, `${String(++n).padStart(2, '0')}-${name}.png`) });
    });
  } finally { await browser.close(); server.close(); }
  if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
  console.log(`Portal: ${n} screens walked at 375 px, no script errors, no sideways scrolling. Screenshots in ${shots}`);
}
