// Draws the small bar charts for articles/<ladder-id>.md from CSV.
// Usage: node tools/article-charts.mjs  → writes articles/data/<id>/<chart>.svg
// Each articles/data/<id>/charts.json lists charts: {id, data, title, format: usd|pct|pct0|num|share|share1 (pct0 = whole percents shown without a decimal, for sources that round; share = a share of a group, whole percent with no + sign; share1 = the same with one decimal), note}.
// CSV columns used: label, value, highlight (1 = Rung Green, 0 = gray reference bar).
// Apache-2.0.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const base = path.join(root, 'articles', 'data');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function csv(text) {
  const [head, ...rows] = text.trim().split('\n');
  const cols = head.split(',');
  return rows.map((r) => {
    const cells = []; let cur = ''; let q = false;
    for (const ch of r) { if (ch === '"') q = !q; else if (ch === ',' && !q) { cells.push(cur); cur = ''; } else cur += ch; }
    cells.push(cur);
    return Object.fromEntries(cols.map((c, i) => [c, cells[i]]));
  });
}
const fmt = (v, f) => f === 'share1' ? `${v.toFixed(1)}%` : f === 'share' ? `${Math.round(v)}%` : f === 'usd' ? `$${Math.round(v).toLocaleString('en-US')}` : f === 'num' ? Math.round(v).toLocaleString('en-US') : `${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v).toFixed(f === 'pct0' && Number.isInteger(v) ? 0 : 1)}%`;

export function chart(spec, rows) {
  const W = 400, padL = 4, padR = 70, rowH = 40, top = 8;
  const vals = rows.map((r) => Number(r.value));
  const min = Math.min(0, ...vals), max = Math.max(0, ...vals);
  const span = max - min || 1, plotW = W - padL - padR;
  const x = (v) => padL + ((v - min) / span) * plotW;
  const H = top + rows.length * rowH + 4;
  const bars = rows.map((r, i) => {
    const v = Number(r.value), y = top + i * rowH, x0 = x(0), x1 = x(v);
    const bx = Math.min(x0, x1), bw = Math.max(Math.abs(x1 - x0), 2);
    const fill = r.highlight === '1' ? '#0B7A53' : '#8A929C';
    const lx = v < 0 ? x0 + 6 : x1 + 6;
    return `<g><title>${esc(r.label)}: ${fmt(v, spec.format)}</title>`
      + `<text x="${padL}" y="${y + 13}" font-size="13" fill="#14181F">${esc(r.label)}</text>`
      + `<rect x="${bx.toFixed(1)}" y="${y + 19}" width="${bw.toFixed(1)}" height="14" rx="3" fill="${fill}"/>`
      + `<text x="${lx.toFixed(1)}" y="${y + 31}" font-size="13" font-weight="700" fill="#14181F">${fmt(v, spec.format)}</text></g>`;
  }).join('');
  // Zero line only beside the bars, so it never crosses a label.
  const zero = min < 0 ? rows.map((r, i) => `<line x1="${x(0).toFixed(1)}" x2="${x(0).toFixed(1)}" y1="${top + i * rowH + 16}" y2="${top + i * rowH + 36}" stroke="#5b6370" stroke-width="1"/>`).join('') : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-labelledby="${spec.id}-t" font-family="Atkinson Hyperlegible Next, Atkinson Hyperlegible, system-ui, sans-serif">`
    + `<title id="${spec.id}-t">${esc(spec.title)}. ${esc(rows.map((r) => `${r.label} ${fmt(Number(r.value), spec.format)}`).join('; '))}.</title>`
    + `<rect width="${W}" height="${H}" fill="#fff"/>${zero}${bars}</svg>\n`;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  for (const id of fs.existsSync(base) ? fs.readdirSync(base) : []) {
    const specFile = path.join(base, id, 'charts.json');
    if (!fs.existsSync(specFile)) continue;
    for (const spec of JSON.parse(fs.readFileSync(specFile, 'utf8'))) {
      const rows = csv(fs.readFileSync(path.join(base, id, spec.data), 'utf8'));
      fs.writeFileSync(path.join(base, id, `${spec.id}.svg`), chart(spec, rows));
      console.log(`articles/data/${id}/${spec.id}.svg`);
    }
  }
}
