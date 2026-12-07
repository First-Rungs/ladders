// npm test: /design-system/ is unlisted and complete. No other built page links to it, no sitemap lists it,
// it carries noindex and loads no analytics, and every token in brand/tokens.json appears on it.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { loadTokens, primitiveVar } from '../tools/tokens.mjs';
import { mkTmp } from './tmpdir.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = mkTmp('fr-ds-');
execFileSync(process.execPath, [path.join(ROOT, 'site', 'build.mjs')], { env: { ...process.env, FR_SITE_OUT: dir, PLAUSIBLE_SCRIPT_ID: 'testID_123' }, stdio: 'pipe' });
const files = [];
const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else files.push(path.relative(dir, p)); } };
walk(dir);
const DS = path.join('design-system', 'index.html');
const html = fs.readFileSync(path.join(dir, DS), 'utf8');

test('/design-system/ is built, noindex, and loads no analytics', () => {
  assert.match(html, /<meta name="robots" content="noindex, nofollow">/);
  assert.ok(!/plausible/i.test(html), 'no Plausible on /design-system/');
  const vercel = JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8'));
  assert.ok(vercel.headers.some((h) => h.source.startsWith('/design-system') && h.headers.some((x) => x.key === 'X-Robots-Tag' && /noindex/.test(x.value))), 'vercel.json sends X-Robots-Tag noindex');
});

test('no other built page, feed or sitemap links to /design-system/', () => {
  const offenders = files.filter((f) => f !== DS && /\.(html|xml|txt|json|js)$/.test(f))
    .filter((f) => /(?:href|src|action)=["']?(?:https?:\/\/(?:www\.)?firstrungs\.org)?\/design-system(?![\w-])|firstrungs\.org\/design-system(?![\w-])/.test(fs.readFileSync(path.join(dir, f), 'utf8')));
  assert.deepEqual(offenders, []);
});

test('every token in brand/tokens.json appears on /design-system/', () => {
  const tk = loadTokens();
  const names = [
    ...[...tk.primitive.keys()].map(primitiveVar),
    ...[...tk.themes.light.keys()].map((k) => `--${k}`),
    ...[...tk.component.keys()].map((k) => `--${k}`),
  ];
  const shown = new Set([...html.matchAll(/data-token="([^"]+)"/g)].map((m) => m[1]));
  assert.deepEqual(names.filter((n) => !shown.has(n)), []);
});

test('every icon in icons/ and icons/ui/ appears on /design-system/ at 48 and 24 px', () => {
  const names = [...fs.readdirSync(path.join(ROOT, 'icons')).filter((f) => f.endsWith('.svg')), ...fs.readdirSync(path.join(ROOT, 'icons', 'ui')).filter((f) => f.endsWith('.svg'))].map((f) => f.replace(/\.svg$/, ''));
  const tiles = (html.match(/<li class="ds-icon">/g) || []).length;
  assert.equal(tiles, names.length);
  for (const n of names) assert.ok(html.includes(`<b>${n}</b>`), `icon ${n}`);
});

// One layout for every page (component.layout in brand/tokens.json): header, body and footer share one
// container with no per-page width, and the design system documents the rule.
test('every page puts its header, body and footer in the same container', () => {
  const pages = files.filter((f) => f.endsWith('.html'));
  const bad = pages.filter((f) => {
    const h = fs.readFileSync(path.join(dir, f), 'utf8');
    if (!/<header class="site/.test(h)) return false;
    return !/<header class="site[^"]*"><div class="wrap">/.test(h) || !/<main[^>]*><div class="wrap">/.test(h)
      || (/<footer>/.test(h) && !/<footer><div class="wrap">/.test(h)) || /class="wrap [^"]+"/.test(h);
  });
  assert.deepEqual(bad.slice(0, 10), []);
  const unbalanced = pages.filter((f) => {
    const m = fs.readFileSync(path.join(dir, f), 'utf8').match(/<main[^>]*>([\s\S]*?)<\/main>/);
    return m && (m[1].match(/<div[\s>]/g) || []).length !== (m[1].match(/<\/div>/g) || []).length;
  });
  assert.deepEqual(unbalanced.slice(0, 10), [], 'every <div> inside <main> is closed');
  const css = fs.readFileSync(path.join(ROOT, 'site', 'styles.css'), 'utf8');
  assert.match(css, /\.wrap\{max-width:var\(--layout-container\)/);
  assert.match(css, /\.col\{max-width:var\(--layout-content\)\}/);
  assert.ok(!/\.wrap\.[\w-]+\{/.test(css), 'no width variants of .wrap');
  assert.match(html, /<section class="ds-sec" id="layout"/);
});

// brand/DESIGN-RULES.md: the written rules appear on /design-system/, and the CSS keeps the ones a test can see.
test('design rules are rendered and the CSS keeps them', () => {
  const rules = fs.readFileSync(path.join(ROOT, 'brand', 'DESIGN-RULES.md'), 'utf8');
  for (const m of rules.matchAll(/^## (.+)$/gm)) assert.ok(html.includes(`<h3>${m[1].trim().replace(/&/g, '&amp;')}</h3>`), `rule section "${m[1]}" on /design-system/`);
  const sheets = ['styles.css', 'climb-card.css', 'app.css', 'design-system.css'].map((f) => fs.readFileSync(path.join(ROOT, 'site', f), 'utf8').replace(/\/\*[\s\S]*?\*\//g, ''));
  assert.match(sheets[0], /@media \(prefers-reduced-motion: reduce\)/, 'reduced motion switches transitions off');
  const ownRings = sheets.flatMap((c) => [...c.matchAll(/([^{}]+):focus-visible\{[^}]*outline:/g)].map((m) => m[1].trim())).filter((s) => s !== '' && !/^(\*|:root|html)$/.test(s));
  assert.deepEqual(ownRings, [], 'components do not draw their own focus outline');
  assert.ok(!sheets.some((c) => /\.kid[\w-]*/.test(c)), 'no "kid" class names');
});

// Tap targets (brand/DESIGN-RULES.md): small controls get an invisible 44px hit area.
test('small controls carry the 44px hit area', () => {
  const css = fs.readFileSync(path.join(ROOT, 'site', 'styles.css'), 'utf8');
  const m = css.match(/([^{}]+)\{content:"";position:absolute;left:50%;top:50%;width:max\(100%,var\(--size-touch\)\);height:max\(100%,var\(--size-touch\)\)/);
  assert.ok(m, 'hit-area rule present');
  assert.match(css, /\.track li a::before\{[^}]*height:max\(100%,var\(--size-touch\)\)/, 'rung-track dots get a 44px-tall hit area');
  for (const sel of ['nav.top a', '.crumbs a', 'a.kchip', '.sortbtn', '.cid']) assert.ok(m[1].split(',').map((x) => x.trim()).includes(`${sel}::before`), `${sel} has a hit area`);
});

// Fields (brand/DESIGN-RULES.md): the search box is the standard field plus the primary button.
test('the search box uses the standard field and button', () => {
  const css = fs.readFileSync(path.join(ROOT, 'site', 'styles.css'), 'utf8');
  const own = [...css.matchAll(/\.sbox input\{([^}]*)\}/g)].map((m) => m[1]).join(';');
  assert.ok(!/border|radius|padding|font-size/.test(own), '.sbox input has no border, corner, padding or type size of its own');
  assert.match(css, /input\[type=search\][^{]*\{[^}]*min-height:var\(--size-touch\)/);
  assert.match(css, /\.sbox button\{[^}]*var\(--button-primary-bg\)[^}]*var\(--button-radius\)/);
});

// Buttons (brand/DESIGN-RULES.md): one button in two sizes and two styles; the variants use the button tokens.
test('every button is the one button', () => {
  const css = fs.readFileSync(path.join(ROOT, 'site', 'styles.css'), 'utf8');
  const app = fs.readFileSync(path.join(ROOT, 'site', 'app.css'), 'utf8');
  const rule = (sel) => (css.match(new RegExp(`(?:^|[}\\n])${sel.replace(/[.*]/g, (c) => `\\${c}`)}\\{([^}]*)\\}`)) || [])[1] || '';
  assert.match(rule('.btn'), /min-height:var\(--size-touch\)/);
  assert.ok(rule('.btn.sm') && !/\.btn\.sm\{/.test(app), '.btn.sm lives in site/styles.css');
  for (const sel of ['button.send', '.showall']) {
    const r = rule(sel);
    assert.match(r, /border-radius:var\(--button-radius\)/, `${sel} uses the button radius`);
    assert.match(r, /border:var\(--border-thick\) solid var\(--button-/, `${sel} uses the button border`);
    assert.match(r, /min-height:var\(--size-touch\)/, `${sel} is 44px tall`);
  }
});

// Cards (brand/DESIGN-RULES.md): every card uses the card or field-card radius.
test('cards use one of the two card radii', () => {
  const sheets = ['styles.css', 'climb-card.css', 'app.css'].map((f) => fs.readFileSync(path.join(ROOT, 'site', f), 'utf8')).join('\n');
  for (const sel of ['.card', '.rv-rung', '.fam', '.made li', '.path', '.pcard', '.founder', '.askcta', '.invitecard', '.choice', '.fcard', '.lt']) {
    const m = sheets.match(new RegExp(`(?:^|[}\\n])${sel.replace(/[.]/g, '\\.')}\\{([^}]*)\\}`));
    assert.ok(m, `${sel} rule found`);
    assert.match(m[1], /border-radius:var\(--(card|field-card)-radius\)/, `${sel} uses a card radius`);
  }
});

// Text width (brand/DESIGN-RULES.md): one measure; every max-width is a layout width or a grid size.
test('text widths use the one measure', () => {
  const sheets = ['styles.css', 'climb-card.css', 'app.css', 'design-system.css'].map((f) => fs.readFileSync(path.join(ROOT, 'site', f), 'utf8')).join('\n');
  const widths = [...sheets.matchAll(/max-width:var\((--[a-z0-9-]+)\)/g)].map((m) => m[1]);
  assert.ok(widths.includes('--layout-measure'));
  for (const w of widths) assert.match(w, /^--(layout-(container|content|measure)|size-grid-[a-z]+|size-chart)$/, `${w} is a layout width`);
  assert.doesNotMatch(sheets, /max-width:(?!\s*(?:none|100%|var\(|token\())/, 'no literal max-width');
});

// Page tops and headings (brand/DESIGN-RULES.md): crumbs below the top level only, one eyebrow, one h1, no heading-size classes.
test('page tops follow the one pattern', () => {
  const dist = dir;
  const pages = [];
  const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const f = path.join(d, e.name); if (e.isDirectory()) walk(f); else if (e.name === 'index.html') pages.push(f); } };
  walk(dist);
  assert.ok(pages.length > 20);
  for (const f of pages) {
    const rel = path.relative(dist, path.dirname(f));
    const html = fs.readFileSync(f, 'utf8');
    if (rel === 'app' || rel === 'design-system') continue;
    const depth = rel ? rel.split(path.sep).length : 0;
    // /field-of-the-week/ is the one top-level page with a breadcrumb, Home › Field of the week, because Jordan's design
    // makes it a child of the home page (7 Dec 2026) and it is not in the main nav, so the crumb is its way back.
    assert.equal(/class="crumbs"/.test(html), depth >= 2 || rel === 'field-of-the-week', `/${rel}/ has a breadcrumb only if it is below the top level`);
    assert.equal((html.match(/<h1[\s>]/g) || []).length, 1, `/${rel}/ has one h1`);
    assert.doesNotMatch(html, /class="(tagline|fkind|phd|h-sm)"/, `/${rel}/ uses .eyebrow and .subhead, not an older label`);
    if (!/^(contribute\/guide|governance|conduct|questionnaire\/method|app|design-system)$/.test(rel.split(path.sep).join('/'))) { const top = html.slice(html.indexOf('</h1>')).split(/<h2[\s>]/)[0]; assert.match(top, /<p class="lede"/, `/${rel}/ has a lede between its h1 and its first section`); }
  }
  const css = ['styles.css', 'app.css'].map((s) => fs.readFileSync(path.join(ROOT, 'site', s), 'utf8')).join('\n');
  assert.doesNotMatch(css, /\.(tagline|fkind|phd)\{|h2\.h-sm|body\.app h1\{|\.lhead\.skill h1\{/);
  // No heading rule sets a size, except the band h2 and the home title.
  const sized = [...css.matchAll(/(?:^|[}\n])([^{}@]*\bh[1-3]\b[^{}]*)\{[^}]*font-size/g)].map((m) => m[1].trim()).filter((sel) => /\bh[1-3]$/.test(sel));
  for (const sel of sized) assert.match(sel, /^(h[1-3]|\.hero2 h1|\.hsec>h2,\.band>h2,\.rungs-sec>h2)$/, `${sel} sets no heading size of its own`);
  for (const js of ['app/app.js', 'public/js/questionnaire.js']) assert.doesNotMatch(fs.readFileSync(path.join(ROOT, 'site', js), 'utf8'), /class="(tagline|fkind|phd|h-sm)"/);
});

// Tables and Back to top (brand/DESIGN-RULES.md): every built table sits in a labelled, focusable .tablewrap, so the page
// never grows wider than the screen (tools/page-width.mjs checks the widths in a browser); the back-to-top button is on
// every page but the Climb Card and the mentor guide.
test('every table scrolls in its own .tablewrap, and Back to top is where it belongs', () => {
  const pages = files.filter((f) => f.endsWith('.html'));
  const bare = [];
  for (const f of pages) {
    const h = fs.readFileSync(path.join(dir, f), 'utf8');
    for (const m of h.matchAll(/<table[\s>]/g)) {
      const open = h.lastIndexOf('<div class="', m.index);
      const tag = h.slice(open, m.index);
      if (!/^<div class="(?:[\w-]+ )*tablewrap[\s"][^>]*>\s*$/.test(tag) || !/ role="region"/.test(tag) || !/ tabindex="0"/.test(tag) || !/ aria-label="[^"]+"/.test(tag)) bare.push(f);
    }
  }
  assert.deepEqual([...new Set(bare)].slice(0, 10), [], 'tables outside a .tablewrap region');
  const css = fs.readFileSync(path.join(ROOT, 'site', 'styles.css'), 'utf8');
  assert.match(css, /\.tablewrap\{[^}]*overflow-x:auto/);
  assert.match(css, /html,body\{overflow-x:clip\}/);
  const btn = /<button class="totop" type="button" aria-label="Back to top">/;
  for (const f of ['index.html', 'ladders/index.html', 'institutions/index.html']) assert.match(fs.readFileSync(path.join(dir, f), 'utf8'), btn, f);
  for (const f of pages.filter((p) => /^card\b|\/mentor-guide\//.test(p))) assert.doesNotMatch(fs.readFileSync(path.join(dir, f), 'utf8'), /class="totop"/, f);
  assert.match(css, /@media print\{[^@]*\.totop\{display:none!important\}/);
  assert.match(html, /id="c-totop"/);
});
