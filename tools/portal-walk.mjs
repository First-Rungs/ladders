// Walks the mentor app (docs/PORTAL.md) in a browser as a mentor, a maintainer and the Lead, with a sample family app at the other end of a check, on a built site, with the real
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

// Goes through the whole loop as three made-up people, plus a parent in the sample family app; `onScreen(name)` runs on each screen. Fails if a step does not work.
//   1 a parent asks for a check in the family's app · 2 the mentor checks, makes an account and signs · 3 the parent accepts it there · 4 the mentor suggests changes to all
//   four kinds of card · 5 the maintainer accepts, edits, declines and passes on · 6 the Lead verifies a reviewer, which lets
//   a change to a hazardous card through · 7 the change is merged (pretend) and the mentor hears about it ·
//   8 the mentor withdraws a check, the family's app shows it, and the mentor closes the account.
export async function walkPortal(pg, base, onScreen) {
  const heading = (re) => pg.locator('#portal h1').filter({ hasText: re }).first().waitFor();
  const press = (name, exact = false) => pg.getByRole('button', { name, exact }).first().click();
  const follow = (name) => pg.locator('#portal').getByRole('link', { name }).first().click();
  const role = async (name) => { await pg.locator('#who').getByRole('button', { name, exact: true }).click(); };
  const outside = async () => { await pg.getByText('Not part of First Rungs').waitFor(); if (await pg.locator('.phead').isVisible()) throw new Error('the sample family app shows the First Rungs header'); };
  const tab = (name) => pg.locator('#tabs').getByRole('link', { name }).click();
  await pg.goto(`${base}/portal/`, { waitUntil: 'load' });
  await heading(/Try the mentor app/); await onScreen('welcome');

  // 1 the parent, in the family's own app. Parent is not a First Rungs role, and the sample app never carries its header.
  if (await pg.locator('.jobs').getByText('Parent').count()) throw new Error('Parent is offered as a role');
  await press('Open the sample family app'); await outside(); await heading(/Juniper's climb/); await onScreen('parent-home');
  await pg.getByLabel('Alpine Skiing').selectOption('10'); await pg.getByText('You may check rungs up to 30 yourself').waitFor();
  await press(/I saw this/); await pg.getByText('Yes, checked by you').waitFor(); await onScreen('parent-own-check');
  await pg.getByLabel('Alpine Skiing').selectOption('40'); await pg.getByText('Above rung 30').waitFor();
  if (await pg.getByRole('button', { name: /I saw this/ }).count()) throw new Error('a parent can check above rung 30');
  await press('Ask a mentor to check this rung'); await heading(/Send this link/); await onScreen('parent-link');

  // 2 the mentor checks
  await follow('Open it as the mentor'); await heading(/Juniper is ready/); await onScreen('check-start');
  for (const box of await pg.locator('#portal [type=checkbox]').all()) await box.check();
  await press('Start');
  for (let i = 0, gates = 0; ; i++) {
    await pg.waitForFunction((n) => document.querySelector('[data-form=check-card]')?.dataset.n === String(n) || /Ready to sign/.test(document.querySelector('#portal h1')?.textContent), i);
    if (await pg.getByText('Ready to sign').count()) { if (!gates) throw new Error('no Safety Gate was shown'); break; }
    const gate = pg.locator('[name=gate]');
    if (await gate.count()) {
      gates++; await onScreen('check-gate');
      await press('Yes', true); await pg.locator('#err').filter({ hasText: 'Confirm the Safety Gate' }).waitFor();
      await gate.check();
    } else if (!i) await onScreen('check-card');
    if (i === 1) { await pg.getByText('Add a note').click(); await pg.getByLabel('Note for the parent').fill('Close. Try it once more on a steeper run.'); }
    await press(i === 1 ? 'Not yet' : 'Yes', true);
    await heading(/clear and at the right level/); if (!i) await onScreen('check-clear');
    await press(i === 1 ? 'Too hard for this rung' : 'Yes, clear and right');
  }
  await onScreen('check-review');
  await press('Continue to sign'); await heading(/Sign in with your email/); await onScreen('check-sign-in');
  await press('Email me a link'); await heading(/Check your email/); await pg.getByLabel(/I am 18 or older/).check(); await onScreen('check-email');
  await press(/Act as if/); await heading(/Ready to sign/); await pg.getByText('with your mentor account').waitFor();
  await press(/^Sign/); await heading(/Signed/); await onScreen('check-signed');

  // 3 the result returns
  await follow("Send it to the family's app"); await heading(/checked Juniper/); await pg.getByText('The signature is valid').waitFor(); await pg.getByText('Confirmed by First Rungs', { exact: true }).waitFor(); await outside(); await onScreen('parent-result');
  await press('Accept', true); await pg.getByText(/Yes, checked by Dana/).first().waitFor(); await onScreen('parent-accepted');
  await press('Back to the mentor app'); await heading(/Hello, Dana/); await pg.locator('.phead').waitFor(); await onScreen('home');
  await tab('Check'); await heading(/^Check$/); await onScreen('check-list');
  await follow(/Juniper/); await heading(/Did it arrive/);

  // 4 the mentor improves: first what they flagged while checking, then each kind of card
  await press(/Too hard for this rung/); await heading(/What should change/); await onScreen('improve-change');
  await pg.getByLabel('Which rung?').selectOption('50'); await press('Continue');
  await heading(/./); await pg.locator('.pacts').waitFor(); await onScreen('improve-card');
  await press('Can-dos'); await pg.getByRole('heading', { name: 'How a mentor checks it' }).waitFor();
  await press('Looks right'); await press('Needs a change'); await heading(/What should change/);
  await pg.getByLabel('Change the wording').check(); await pg.getByLabel(/Why\?/).fill('It should say that nobody has to remind them.');
  await press('Continue'); await heading(/What should it say|Is this what you meant/); await onScreen('improve-wording');
  const text = await pg.getByLabel('New wording').inputValue();
  await pg.getByLabel('New wording').fill(`${text.replace(/\.$/, '')}, without being reminded.`); await press('Send the suggestion');
  await pg.locator('.pacts').waitFor(); await press('Credentials'); await pg.getByText('Three things to check').waitFor(); await onScreen('improve-credential');
  await press('Needs a change'); await pg.getByLabel('Fix the link').check(); await pg.getByLabel(/Why\?/).fill('The page moved.');
  await press('Continue'); await pg.getByLabel('New wording').fill('https://example.org/the-new-page'); await press('Send the suggestion');
  await pg.locator('.pacts').waitFor(); await press('Ways to climb'); await pg.getByText('Way to climb', { exact: true }).waitFor(); await pg.getByText('Draft, and not reviewed').waitFor(); await onScreen('improve-way');
  await press('Needs a change'); await pg.getByLabel('Remove it').check(); await pg.getByLabel(/Why\?/).fill('Another one covers it.'); await press('Continue');
  await pg.locator('.pacts').waitFor(); await press('Routines'); await pg.getByText('How often').first().waitFor(); await onScreen('improve-routine');
  await follow('Something is missing'); await heading(/Add what is missing/); await onScreen('improve-add-routine');
  await pg.getByLabel('What is missing?').selectOption('way'); await pg.getByLabel('How long it takes').waitFor(); await onScreen('improve-add-way');
  await pg.getByLabel('What is missing?').selectOption('can-do'); await pg.getByLabel('The can-do').waitFor(); await onScreen('improve-add');
  await pg.getByLabel('At which rung?').selectOption('0'); await pg.getByLabel(/^Heart/).check();
  await pg.getByLabel('The can-do').fill('Can say thank you to the person who helped them on the snow.'); await pg.getByLabel('How a mentor checks it').fill('Notice whether they do it before leaving.');
  await pg.getByLabel('No', { exact: true }).check(); await pg.getByLabel(/Why is it needed/).fill('Good habits start on the first day.'); await press('Send the suggestion');
  await heading(/What happened/); await pg.getByText('With Robin Vale').first().waitFor(); await onScreen('suggestions-waiting');

  // 5 the maintainer: every way to decide
  await role('Maintainer'); await heading(/suggestions? for you/); await onScreen('maintainer-list');
  await follow('Start with the first'); await pg.getByRole('heading', { name: 'Why' }).waitFor(); await onScreen('maintainer-suggestion');
  let edited = false, declined = false;
  for (let i = 0; i < 12 && !(await pg.locator('#portal h1').filter({ hasText: /Nothing is waiting/ }).count()); i++) {
    const url = pg.url(), accept = pg.getByRole('button', { name: 'Accept', exact: true });
    if (await accept.count()) {
      const w = pg.getByLabel('New wording');
      if (!edited && await w.count() && !/^https:/.test(await w.inputValue())) { edited = true; await pg.getByText('Edit it first').click(); await w.fill(`${(await w.inputValue()).replace(/\.$/, '')} out loud.`); await pg.getByLabel(/Your reply/).fill('Thank you. I added two words.'); await onScreen('maintainer-edit'); await accept.click(); }
      else if (!declined) { declined = true; await press('Decline'); await pg.locator('#err').filter({ hasText: 'Say why' }).waitFor(); await pg.getByLabel(/Your reply/).fill('It belongs where it is, because the next rung builds on it.'); await press('Decline'); }
      else await accept.click();
    } else { await onScreen('maintainer-gate'); await press('I support it. Pass it to the Lead'); }
    await pg.waitForFunction((u) => location.href !== u && (/Nothing is waiting/.test(document.querySelector('#portal h1')?.textContent) || location.hash.endsWith(document.querySelector('[data-form=decide]')?.dataset.pid || '?')), url);
  }
  if (!edited || !declined) throw new Error('the maintainer did not get to edit and decline');
  await heading(/Nothing is waiting/); await onScreen('maintainer-done');
  await follow(/accepted change/); await heading(/Alpine Skiing/); await pg.getByText('The description').waitFor(); await pg.getByText('CHANGELOG.md').click(); await onScreen('maintainer-ready');
  await press('Pretend a person merged it'); await heading(/Nothing is waiting/);

  // 6 the Lead
  await role('Lead'); await heading(/Waiting for you/); await onScreen('lead');
  await follow(/Welding · Rung 10/); await pg.getByText('is not verified').waitFor(); if (await pg.getByRole('button', { name: 'Accept', exact: true }).count()) throw new Error('an unverified change to a hazard can be accepted'); await onScreen('lead-blocked');
  await follow(/Look at Rosa/); await heading(/Rosa Alvarez/); await onScreen('lead-verify');
  await press('Mark as verified'); await pg.locator('#err').filter({ hasText: 'public record' }).waitFor(); await pg.getByRole('checkbox').check(); await press('Mark as verified');
  await heading(/Waiting for you/); await follow(/Welding · Rung 10/); await pg.getByRole('button', { name: 'Accept', exact: true }).waitFor(); await onScreen('lead-unblocked');
  await press('Accept', true); await pg.waitForFunction(() => document.querySelector('#portal h1')); await pg.goto(`${base}/portal/#/`); await heading(/Waiting for you/);
  await follow('Safety cards still waiting'); await heading(/Safety cards/); await onScreen('lead-overview');

  // 7 the mentor hears
  await role('Mentor'); await heading(/Hello, Dana/); await pg.getByText(/have an answer|has an answer/).waitFor(); await onScreen('home-news');
  await tab('Suggestions'); await heading(/What happened/); await pg.getByText('In the ladder', { exact: true }).first().waitFor(); await onScreen('suggestions-answered');
  await tab('Home'); await follow('My fields'); await heading(/Choose one to three/); await onScreen('fields');
  await tab('Home'); await follow('My details'); await heading(/About you/); await onScreen('about');

  // 8 the mentor's account, a withdrawn check, and what the family's app then shows
  await tab('Home'); await follow('My account'); await heading(/My account/); await pg.getByText('Checks I signed: 1').waitFor(); await onScreen('account');
  await press(/Withdraw this check/); await pg.getByText(/You withdrew this check/).waitFor();
  await tab('Check'); await press('open the sample family app'); await pg.getByText(/The mentor withdrew this check/).waitFor();
  if (await pg.getByText(/Yes, checked by Dana/).count()) throw new Error('a withdrawn check still counts');
  await onScreen('parent-withdrawn'); await press('Back to the mentor app');
  await follow('My account'); await pg.locator('summary', { hasText: 'Close my account' }).click(); await press('Close my account', true); await heading(/Hello, Dana/);
  await follow('My account'); await pg.getByText('You do not have an account yet').waitFor();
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
  await new Promise((r) => server.listen(0, 'localhost', r));
  const mod = process.env.PLAYWRIGHT_MODULE ? await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE).href) : await import('playwright');
  const browser = await (mod.default?.chromium ? mod.default : mod).chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu'] });
  const pg = await (await browser.newContext({ viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce' })).newPage();
  pg.setDefaultTimeout(10000);
  const problems = [];
  pg.on('pageerror', (e) => problems.push(e.message)); pg.on('console', (m) => { if (m.type() === 'error') problems.push(m.text()); });
  let n = 0;
  try {
    await walkPortal(pg, `http://localhost:${server.address().port}`, async (name) => {
      const wide = await pg.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (wide > 0) problems.push(`${name}: ${wide}px wider than the phone`);
      await pg.screenshot({ fullPage: process.env.FULL === '1', path: path.join(shots, `${String(++n).padStart(2, '0')}-${name}.png`) });
    });
  } finally { await browser.close(); server.close(); }
  if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
  console.log(`Mentor app: ${n} screens walked at 375 px, no script errors, no sideways scrolling. Screenshots in ${shots}`);
}
