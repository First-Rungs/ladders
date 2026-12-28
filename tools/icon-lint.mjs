// Checks ladder and family icons against brand/ICONS.md: canvas, the two inks, round caps and joins,
// one stroke width (2.25, or 3.5 for a dot drawn as a zero-length stroke), opacity .35 to .55,
// no fills, gradients, images, text or style attributes, a <title>, and at least 2.5 units of
// empty canvas around the drawing (measured from pixels, so round caps, joins and transforms count).
// Usage: node tools/icon-lint.mjs [icon names...]   (no names = every icon in icons/). A CI step (after Playwright
// is installed); tests/icon-lint.test.mjs covers styleProblems().
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.join(ROOT, 'icons');
const SCRIPT_MARKS = new Set(['mandarin']); // a real script mark may be filled (ICONS.md)
// The checks that need no drawing: returns the problems with one icon's SVG text (empty when it passes).
export function styleProblems(n, s) {
  const out = [];
  const add = (p) => out.push(p);
  if (!s.includes('viewBox="0 0 48 48"')) add('viewBox is not 0 0 48 48');
  const inks = new Set((s.match(/#[0-9a-fA-F]{3,8}\b/g) || []).map((c) => c.toUpperCase()));
  for (const m of s.matchAll(/\s(?:stroke|fill|color|stop-color)="([^"]+)"/g)) inks.add(m[1].startsWith('#') ? m[1].toUpperCase() : m[1]);
  for (const c of inks) if (c !== '#14181F' && c !== '#0B7A53' && c !== 'none') add(`color ${c}`);
  if (!/<svg\b[^>]*stroke-linecap="round"[^>]*stroke-linejoin="round"/.test(s)) add('caps and joins are not round');
  if (/\sstyle="/.test(s)) add('style attribute (use plain attributes)');
  for (const m of s.matchAll(/\sopacity="([^"]+)"/g)) if (!(+m[1] >= 0.35 && +m[1] <= 0.55)) add(`opacity ${m[1]} (use .35 to .55)`);
  for (const m of s.matchAll(/<(\w+)([^>]*?)stroke-width="([\d.]+)"([^>]*)>/g)) {
    const w = m[3];
    if (w === '2.25') continue;
    const d = (`${m[2]} ${m[4]}`.match(/\sd="([^"]*)"/) || [])[1] || '';
    const isDots = d && d.split(/M/).filter(Boolean).every((seg) => /^[\d.\s,-]+[hv]\s*-?(?:0|0?\.0*1)$/.test(seg.trim()));
    if (w === '3.5' && isDots) continue;
    add(`stroke-width ${w}${isDots ? ' on dots (use 3.5)' : ''}`);
  }
  if (/fill="(?!none)[^"]+"/.test(s) && !SCRIPT_MARKS.has(n)) add('filled shape');
  if (/<(linearGradient|radialGradient|filter|image|text)\b/.test(s)) add('gradient, filter, image or text');
  if (!/<title>[^<]+<\/title>/.test(s)) add('no <title>');
  return out;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const names = process.argv.slice(2).length
    ? process.argv.slice(2)
    : fs.readdirSync(DIR).filter((f) => f.endsWith('.svg') && f !== 'sprite.svg').map((f) => f.slice(0, -4));

  const problems = new Map();
  const add = (n, p) => problems.set(n, [...(problems.get(n) || []), p]);
  for (const n of names) for (const p of styleProblems(n, fs.readFileSync(path.join(DIR, `${n}.svg`), 'utf8'))) add(n, p);

  // PLAYWRIGHT_MODULE=<path to playwright/index.mjs> uses a copy installed elsewhere, as the other Playwright tools do.
  const mod = process.env.PLAYWRIGHT_MODULE ? await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE).href) : createRequire(path.join(ROOT, 'package.json'))('playwright');
  const { chromium } = mod.default?.chromium ? mod.default : mod;
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setContent('<canvas id="c" width="480" height="480"></canvas>');
  for (const n of names) {
    const svg = fs.readFileSync(path.join(DIR, `${n}.svg`), 'utf8');
    const pad = await page.evaluate(async (svg) => {
      const c = document.getElementById('c');
      const x = c.getContext('2d');
      x.clearRect(0, 0, 480, 480);
      const img = new Image();
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
      await img.decode();
      x.drawImage(img, 0, 0, 480, 480);
      const d = x.getImageData(0, 0, 480, 480).data;
      let x0 = 480, y0 = 480, x1 = -1, y1 = -1;
      for (let y = 0; y < 480; y++) for (let i = 0; i < 480; i++) {
        if (d[(y * 480 + i) * 4 + 3] > 40) { x0 = Math.min(x0, i); x1 = Math.max(x1, i); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
      }
      return Math.min(x0, y0, 479 - x1, 479 - y1) / 10;
    }, svg);
    if (pad < 2.5) add(n, `drawing ${pad} units from the edge (at least 2.5)`);
  }
  await browser.close();

  for (const [n, ps] of problems) console.log(`${n}: ${ps.join('; ')}`);
  console.log(`${names.length} icons checked, ${problems.size} with problems`);
  process.exitCode = problems.size ? 1 : 0;
}
