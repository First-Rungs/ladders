// Renders an icon contact sheet (64 px and 24 px) with Playwright.
// Usage: node tools/icon-sheet.mjs <out.png> [icon names...]   (no names = every icon in icons/)
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
// Playwright is not a project dependency; it resolves from the global install.
const { chromium } = createRequire(import.meta.url)('playwright');

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const [out, ...names] = process.argv.slice(2);
if (!out) { console.error('usage: node tools/icon-sheet.mjs <out.png> [names...]'); process.exit(1); }
const all = fs.readdirSync(path.join(root, 'icons')).filter(f => f.endsWith('.svg')).map(f => f.slice(0, -4)).sort();
const list = names.length ? names : all;
const uri = n => 'data:image/svg+xml;base64,' + fs.readFileSync(path.join(root, 'icons', n + '.svg')).toString('base64');
const tile = (n, s) => `<figure><div class="t" style="width:${s + 16}px;height:${s + 16}px"><img src="${uri(n)}" width="${s}" height="${s}"></div>${s > 30 ? `<figcaption>${n}</figcaption>` : ''}</figure>`;
const html = `<!doctype html><meta charset="utf-8"><style>
body{margin:16px;font:12px system-ui,sans-serif;color:#14181F;background:#fff;width:1200px}
.g{display:flex;flex-wrap:wrap;gap:12px 8px}figure{margin:0;width:96px;text-align:center}
.s figure{width:auto}.t{background:#f4f7f5;border-radius:8px;display:flex;align-items:center;justify-content:center;margin:0 auto}
figcaption{margin-top:4px;overflow-wrap:anywhere}h2{font-size:13px;margin:20px 0 8px}</style>
<h2>64 px</h2><div class="g">${list.map(n => tile(n, 64)).join('')}</div>
<h2>24 px</h2><div class="g s">${list.map(n => tile(n, 24)).join('')}</div>`;
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1232, height: 400 }, deviceScaleFactor: 1 });
await page.setContent(html);
await page.screenshot({ path: out, fullPage: true });
await browser.close();
console.log('wrote', out, list.length, 'icons');
