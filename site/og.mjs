// Social preview images (Open Graph / Twitter cards) for firstrungs.org, drawn at build time.
// One site image (og/default.png) and one per ladder (og/ladders/<id>.png), 1200×630 PNG:
// the size Facebook, LinkedIn, X, Bluesky, Mastodon, Slack, Discord, iMessage and WhatsApp all read.
// Colors come from brand/tokens.json; type is Atkinson Hyperlegible Next (site/og/fonts, OFL).
// Key content stays inside a 60px safe margin so 2:1 crops keep it. Apache-2.0.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Resvg } from '@resvg/resvg-js';
import { loadTokens } from '../tools/tokens.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
export const OG_W = 1200;
export const OG_H = 630;
const FONT_DIR = path.join(here, 'og', 'fonts');
const FONTS = ['ahn-400.ttf', 'ahn-700.ttf'].map((f) => path.join(FONT_DIR, f));
const FAMILY = 'Atkinson Hyperlegible Next';
// Advance widths (em) per character for each weight, taken from the font files (site/og/metrics.json).
// Regenerate after a font change: fontTools getBestCmap + hmtx advance / unitsPerEm per character (see PR #360).
const METRICS = JSON.parse(fs.readFileSync(path.join(here, 'og', 'metrics.json'), 'utf8'));

const P = loadTokens().primitive;
const C = {
  bg: P.get('color.white'),
  ink: P.get('color.ink.900'),
  muted: P.get('color.ink.600'),
  rule: P.get('color.ink.150'),
  green: P.get('color.green.600'),
  tint: P.get('color.green.75'),
  tintEdge: P.get('color.green.200'),
};

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const textWidth = (s, size, weight = 400) => {
  const m = METRICS[String(weight)];
  let w = 0;
  for (const ch of String(s)) w += m[ch] ?? 0.6;
  return w * size;
};
// Greedy word wrap; the last allowed line ends in an ellipsis if text is left over.
export function wrap(text, size, weight, maxW, maxLines) {
  const words = String(text).trim().split(/\s+/);
  const lines = [];
  let cur = '';
  for (let i = 0; i < words.length; i++) {
    const next = cur ? `${cur} ${words[i]}` : words[i];
    if (textWidth(next, size, weight) <= maxW || !cur) { cur = next; continue; }
    lines.push(cur); cur = words[i];
    if (lines.length === maxLines) { cur = ''; lines[maxLines - 1] = ellipsize(`${lines[maxLines - 1]} ${words.slice(i).join(' ')}`, size, weight, maxW); break; }
  }
  if (cur) lines.push(cur);
  return lines;
}
function ellipsize(s, size, weight, maxW) {
  let t = s;
  while (t.length > 1 && textWidth(`${t}…`, size, weight) > maxW) t = t.slice(0, t.lastIndexOf(' ') > 0 ? t.lastIndexOf(' ') : t.length - 1).replace(/[\s,;:.]+$/, '');
  return `${t}…`;
}
// Largest size (down to min) at which the text fits in maxLines.
function fit(text, sizes, weight, maxW, maxLines) {
  for (const size of sizes) {
    const lines = wrap(text, size, weight, maxW, 99);
    if (lines.length <= maxLines) return { size, lines };
  }
  const size = sizes[sizes.length - 1];
  return { size, lines: wrap(text, size, weight, maxW, maxLines) };
}
const tspans = (lines, x, size, lh) => lines.map((l, i) => `<tspan x="${x}" dy="${i ? Math.round(size * lh) : 0}">${esc(l)}</tspan>`).join('');

// The open-ladder mark: two rails, two filled rungs, two faded rungs above.
const mark = (x, y, h) => {
  const s = h / 40;
  return `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke-linecap="round"><path d="M8 2v36M24 2v36" stroke="${C.ink}" stroke-width="3"/><path d="M8 33h16M8 25h16" stroke="${C.green}" stroke-width="4"/><path d="M8 17h16M8 9h16" stroke="${C.ink}" stroke-width="2" opacity=".3"/></g>`;
};
const wordmark = (x, y) => `${mark(x, y, 48)}<text x="${x + 48}" y="${y + 36}" font-size="36" font-weight="700" fill="${C.ink}">first rungs</text>`;
const footer = () => `<rect x="0" y="${OG_H - 14}" width="${OG_W}" height="14" fill="${C.green}"/>`;

function svgDoc(inner) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${OG_W}" height="${OG_H}" viewBox="0 0 ${OG_W} ${OG_H}" font-family="${FAMILY}"><rect width="${OG_W}" height="${OG_H}" fill="${C.bg}"/>${inner}${footer()}</svg>`;
}

// The site image: the ruled share headline and green line beside a large ladder.
export function siteSvg({ tagline, descriptor, line }) {
  const x = 80; const maxW = 700;
  const head = fit(tagline, [76, 70, 64], 700, maxW, 3);
  const headY = head.lines.length > 2 ? 205 : 250;
  const headBottom = headY + Math.round(head.size * 1.08) * (head.lines.length - 1);
  // The descriptor (ruled 6 Dec, 10:45 AM) is a long line: it wraps to up to three lines at 34px, which
  // clears firstrungs.org below a three-line headline. The site line stays in the alt text, not the picture.
  const desc = fit(descriptor, [38, 34, 32, 30], 700, maxW, 3);
  // A tall ladder on the right: rails, two filled green rungs at the bottom, the rest open.
  const lx = 870; const top = 70; const bot = 560; const rw = 190;
  const rungs = [];
  for (let i = 0; i < 6; i++) {
    const ry = bot - 50 - i * 80;
    const filled = i < 2;
    rungs.push(`<path d="M${lx} ${ry}h${rw}" stroke="${filled ? C.green : C.ink}" stroke-width="${filled ? 22 : 10}" ${filled ? '' : 'opacity=".22"'}/>`);
  }
  return svgDoc(`${wordmark(x, 72)}
<text x="${x}" y="${headY}" font-size="${head.size}" font-weight="700" fill="${C.ink}">${tspans(head.lines, x, head.size, 1.08)}</text>
<text x="${x}" y="${headBottom + 64}" font-size="${desc.size}" font-weight="700" fill="${C.green}">${tspans(desc.lines, x, desc.size, 1.2)}</text>
<text x="${x}" y="566" font-size="30" font-weight="700" fill="${C.ink}">firstrungs.org</text>
<g fill="none" stroke-linecap="round"><path d="M${lx} ${top}V${bot}M${lx + rw} ${top}V${bot}" stroke="${C.ink}" stroke-width="14"/>${rungs.join('')}</g>`);
}

// A ladder image: its icon, name, kind, one plain line and its 0–100 zones (field) or rung count (skill).
export function ladderSvg(l, { iconSvg, kindLabel, line, tagline, descriptor, rungCount }) {
  const x = 80; const textX = 300; const maxW = OG_W - textX - 80;
  const name = fit(l.name, [76, 68, 60, 54], 700, maxW, 2);
  const nameY = 250;
  const nameBottom = nameY + Math.round(name.size * 1.08) * (name.lines.length - 1);
  const sub = wrap(line, 30, 400, maxW, 2);
  // Icon in a tinted tile; the icon file is a 48×48 viewBox.
  const icon = iconSvg.replace(/<title>[\s\S]*?<\/title>/, '').replace(/^<svg\b[^>]*>/, '').replace(/<\/svg>\s*$/, '')
    .replace(/#14181F/gi, C.ink).replace(/#0B7A53/gi, C.green);
  const tile = `<rect x="${x}" y="176" width="180" height="180" rx="28" fill="${C.tint}" stroke="${C.tintEdge}" stroke-width="2"/><svg x="${x + 30}" y="206" width="120" height="120" viewBox="0 0 48 48" fill="none" stroke="${C.ink}" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round">${icon}</svg>`;
  const meta = `${kindLabel}${l.status === 'draft' ? ' · Draft' : ''}`;
  let scale = '';
  const sy = 470;
  if (l.size === 'skill') {
    const n = Math.max(1, rungCount || 3);
    const dots = Array.from({ length: n }, (_, i) => `<circle cx="${textX + 14 + i * 40}" cy="${sy + 14}" r="12" fill="none" stroke="${C.green}" stroke-width="3"/>`).join('');
    scale = `${dots}<text x="${textX + 14 + n * 40}" y="${sy + 24}" font-size="26" fill="${C.muted}">${n} named rungs</text>`;
  } else {
    // 0–100 bar: Foundations 0–50, Commit 50–80, Master 90–100 (80–90 left open, as on the site).
    const bw = maxW; const px = (v) => textX + Math.round((v / 100) * bw);
    const seg = (a, b, fill, op) => `<rect x="${px(a)}" y="${sy}" width="${px(b) - px(a) - 4}" height="20" rx="10" fill="${fill}" ${op ? `opacity="${op}"` : ''}/>`;
    const lab = (a, t, end) => `<text x="${end ? px(100) - 4 : px(a)}" y="${sy + 56}" font-size="24" fill="${C.muted}"${end ? ' text-anchor="end"' : ''}>${esc(t)}</text>`;
    scale = `${seg(0, 50, C.green, '.35')}${seg(50, 80, C.green, '.7')}${seg(80, 90, C.rule)}${seg(90, 100, C.green)}`
      + `${lab(0, 'Foundations 0–50')}${lab(50, 'Commit 50–80')}${lab(90, 'Master 90–100', true)}`;
    // First job (workforce_entry): a tick through the bar at that rung, labelled above it.
    const fj = l.workforce_entry;
    if (fj && Number.isInteger(fj.rung)) {
      const fx = px(fj.rung); const t = 'First job'; const tw = textWidth(t, 22, 700);
      const lx = Math.max(textX, Math.min(px(100) - tw, fx - tw / 2));
      scale += `<path d="M${fx} ${sy - 10}V${sy + 30}" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/><text x="${lx}" y="${sy - 18}" font-size="22" font-weight="700" fill="${C.ink}">${t}</text>`;
    }
  }
  return svgDoc(`${wordmark(x, 64)}
<text x="${OG_W - 80}" y="100" text-anchor="end" font-size="26" fill="${C.muted}">${esc(meta)}</text>
${tile}
<text x="${textX}" y="${nameY}" font-size="${name.size}" font-weight="700" fill="${C.ink}">${tspans(name.lines, textX, name.size, 1.08)}</text>
<text x="${textX}" y="${nameBottom + 56}" font-size="30" fill="${C.muted}">${tspans(sub, textX, 30, 1.3)}</text>
${scale}
<text x="${x}" y="580" font-size="26" fill="${C.ink}"><tspan font-weight="700">${esc(tagline)}</tspan></text>
<text x="${OG_W - 80}" y="580" text-anchor="end" font-size="26" font-weight="700" fill="${C.ink}">firstrungs.org</text>`);
}

export function renderPng(svg) {
  const r = new Resvg(svg, { fitTo: { mode: 'original' }, font: { fontFiles: FONTS, loadSystemFonts: false, defaultFontFamily: FAMILY }, shapeRendering: 2, textRendering: 1 });
  return r.render().asPng();
}
