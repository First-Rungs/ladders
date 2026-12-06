// First Rungs questionnaire reports as PDF: the one-page report (free) and the eleven-page report
// (page one plus one field-summary page per field). Runs in the browser and in Node (tests and the
// sample in docs/examples/). Needs pdf-lib and @pdf-lib/fontkit (MIT), passed in, and the
// Atkinson Hyperlegible Next TrueType fonts. Colors come from brand/tokens.json through
// /questionnaire/fields.json. Nothing here sends anything anywhere. Apache-2.0.

const W = 612; const H = 792; const M = 50; // US Letter, points
const INNER = W - 2 * M;

const hexRgb = (PDFLib, hex) => {
  const n = parseInt(String(hex).replace('#', ''), 16);
  return PDFLib.rgb(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255);
};

// Splits text into lines no wider than maxWidth.
export function wrap(text, font, size, maxWidth) {
  const words = String(text || '').replace(/\s+/g, ' ').trim().split(' ').filter(Boolean);
  const lines = []; let line = '';
  for (const w of words) {
    const next = line ? `${line} ${w}` : w;
    if (font.widthOfTextAtSize(next, size) <= maxWidth || !line) line = next;
    else { lines.push(line); line = w; }
  }
  if (line) lines.push(line);
  return lines;
}

const clip = (lines, max) => (lines.length <= max ? lines : [...lines.slice(0, max - 1), `${lines[max - 1].replace(/[\s,.;:]+\S*$/, '')}…`]);

export async function makeReport({ PDFLib, fontkit, fonts, colors, child, profile, picks, types, full, monthYear, site = 'firstrungs.org' }) {
  const doc = await PDFLib.PDFDocument.create();
  doc.registerFontkit(fontkit);
  const reg = await doc.embedFont(fonts.regular, { subset: true });
  const bold = await doc.embedFont(fonts.bold, { subset: true });
  const C = Object.fromEntries(Object.entries(colors).map(([k, v]) => [k, hexRgb(PDFLib, v)]));
  const white = PDFLib.rgb(1, 1, 1);
  const childLabel = `Child ${child.number}${child.ageLabel ? ` · age ${child.ageLabel}` : ''}`;
  doc.setTitle(`Top ten fields to explore · ${childLabel}`);
  doc.setAuthor('First Rungs');
  doc.setSubject('First Rungs parent questionnaire report');
  doc.setCreator(site);
  doc.setProducer(site);

  const text = (p, s, x, y, { size = 10, font = reg, color = C.text } = {}) => p.drawText(String(s), { x, y, size, font, color });
  const right = (p, s, xr, y, o = {}) => text(p, s, xr - (o.font || reg).widthOfTextAtSize(String(s), o.size || 10), y, o);
  const para = (p, s, x, y, { size = 10, font = reg, color = C.text, width = INNER, lead = 1.35, max = 99 } = {}) => {
    const lines = clip(wrap(s, font, size, width), max);
    lines.forEach((ln, i) => text(p, ln, x, y - i * size * lead, { size, font, color }));
    return y - lines.length * size * lead;
  };
  // The open-ladder mark: two rails, two filled rungs low, two faint rungs high.
  const mark = (p, x, y, s = 0.5) => {
    const X = (v) => x + v * s; const Y = (v) => y + (40 - v) * s;
    for (const v of [8, 24]) p.drawLine({ start: { x: X(v), y: Y(2) }, end: { x: X(v), y: Y(38) }, thickness: 3 * s, color: C.text });
    for (const v of [33, 25]) p.drawLine({ start: { x: X(8), y: Y(v) }, end: { x: X(24), y: Y(v) }, thickness: 4 * s, color: C.accent });
    for (const v of [17, 9]) p.drawLine({ start: { x: X(8), y: Y(v) }, end: { x: X(24), y: Y(v) }, thickness: 2 * s, color: C.border });
  };
  const header = (p, rightText) => {
    mark(p, M, H - M - 18);
    text(p, 'first rungs', M + 22, H - M - 12, { size: 13, font: bold });
    right(p, rightText, W - M, H - M - 12, { size: 9, color: C.muted });
    p.drawLine({ start: { x: M, y: H - M - 26 }, end: { x: W - M, y: H - M - 26 }, thickness: 0.75, color: C.border });
  };
  const footer = (p, left, n, total) => {
    p.drawLine({ start: { x: M, y: 58 }, end: { x: W - M, y: 58 }, thickness: 0.75, color: C.border });
    text(p, left, M, 44, { size: 8.5, color: C.accent });
    if (total > 1) right(p, `Page ${n} of ${total}`, W - M, 44, { size: 8.5, color: C.muted });
    text(p, 'Careers information from O*NET OnLine by USDOL/ETA, used under CC BY 4.0. Ladders CC BY 4.0, First Rungs. A starting point for exploring, not a test.', M, 32, { size: 6.5, color: C.muted });
  };
  const total = full ? 1 + picks.length : 1;
  const HOW_TO_USE = 'Try the first rungs, 0 to 30, of several of these fields with your child. Keep what lights them up and let the rest go. Explore every field, master one.';
  const MORE = `The eleven-page report adds a page for each field, with the first rungs to try and the careers it leads to: ${site}/questionnaire/`;

  // ---------- page 1: the top ten ----------
  {
    const p = doc.addPage([W, H]);
    header(p, `${site} · ${monthYear}`);
    let y = H - M - 62;
    text(p, 'Top ten fields to explore', M, y, { size: 24, font: bold });
    y -= 18;
    text(p, childLabel, M, y, { size: 10, color: C.muted });
    y -= 26;
    text(p, 'What your child chooses to do', M, y, { size: 11, font: bold });
    y -= 16;
    const colW = INNER / 2; const barW = 120;
    types.forEach((t, i) => {
      const col = i < 3 ? 0 : 1; const row = i % 3;
      const x = M + col * colW; const yy = y - row * 15;
      const top = profile.top.includes(t.key);
      text(p, t.name, x, yy, { size: 9, font: top ? bold : reg });
      const bx = x + 118;
      p.drawRectangle({ x: bx, y: yy - 1, width: barW, height: 7, color: C.sunken, borderColor: C.border, borderWidth: 0.5 });
      p.drawRectangle({ x: bx, y: yy - 1, width: Math.max(2, barW * ((profile.scores[t.key] - 1) / 4)), height: 7, color: top ? C.accent : C.commit });
    });
    y -= 3 * 15 + 18;
    text(p, 'Ten fields worth trying first', M, y, { size: 11, font: bold });
    y -= 20;
    // Fit the list and the box above the footer: when every "why" line wraps to two lines
    // (categories ticked), tighten the gap between fields instead of running into the footer.
    const whyLead = 8.5 * 1.35;
    const whyLines = picks.map((pk) => clip(wrap(`${pk.field.family}. ${pk.why}`, reg, 8.5, INNER - 26), 2).length);
    const boxLines = [wrap(HOW_TO_USE, reg, 9, INNER - 24).length, full ? 0 : wrap(MORE, reg, 8.5, INNER - 24).length];
    const boxH = 34 + boxLines[0] * 9 * 1.35 + (boxLines[1] ? 2 + boxLines[1] * 8.5 * 1.35 : 0);
    const listH = whyLines.reduce((s, n) => s + 12 + n * whyLead, 0) + 4;
    const room = y - 66 - boxH - listH; // 66: just above the footer rule
    const gap = Math.max(3, Math.min(9, room / Math.max(1, picks.length)));
    picks.forEach((pk, i) => {
      p.drawCircle({ x: M + 9, y: y + 3.5, size: 9, color: C.accent });
      const num = String(i + 1);
      text(p, num, M + 9 - bold.widthOfTextAtSize(num, 9) / 2, y, { size: 9, font: bold, color: white });
      text(p, pk.field.name, M + 26, y, { size: 12, font: bold });
      right(p, `${site}/ladders/${pk.field.id}/`, W - M, y, { size: 8, color: C.accent });
      y -= 12;
      y = para(p, `${pk.field.family}. ${pk.why}`, M + 26, y, { size: 8.5, color: C.muted, width: INNER - 26, max: 2 });
      y -= gap;
    });
    y -= 4;
    const boxTop = y;
    p.drawRectangle({ x: M, y: boxTop - boxH, width: INNER, height: boxH, color: C.sunken, borderColor: C.border, borderWidth: 0.5 });
    text(p, 'How to use this list', M + 12, boxTop - 16, { size: 10, font: bold });
    const by = para(p, HOW_TO_USE, M + 12, boxTop - 30, { size: 9, width: INNER - 24 });
    if (!full) para(p, MORE, M + 12, by - 2, { size: 8.5, color: C.muted, width: INNER - 24 });
    footer(p, `How the matching works: ${site}/questionnaire/method/`, 1, total);
  }

  // ---------- pages 2 to 11: one field-summary page per field ----------
  if (full) picks.forEach((pk, i) => {
    const f = pk.field;
    const p = doc.addPage([W, H]);
    header(p, `${childLabel} · field ${i + 1} of ${picks.length}`);
    let y = H - M - 56;
    text(p, `${f.family.toUpperCase()} · FIELD LADDER${f.status === 'draft' ? ' · DRAFT' : ''}`, M, y, { size: 8, font: bold, color: C.muted });
    y -= 28;
    text(p, f.name, M, y, { size: 26, font: bold });
    y -= 22;
    y = para(p, f.summary, M, y, { size: 10.5, max: 5 });
    y -= 12;
    text(p, 'Why it is on the list', M, y, { size: 11, font: bold });
    y -= 14;
    y = para(p, pk.why, M, y, { size: 10, max: 3 });
    y -= 22;

    // Explore, commit, master: the 0 to 100 track with this ladder's rungs.
    const tx = M; const tw = INNER; const th = 10;
    const at = (n) => tx + tw * (n / 100);
    text(p, 'Explore 0–50', at(0), y + 4, { size: 8, font: bold, color: C.muted });
    text(p, 'Commit 50–80', at(50) + 2, y + 4, { size: 8, font: bold, color: C.muted });
    right(p, 'Master 90–100', at(100), y + 4, { size: 8, font: bold, color: C.muted });
    y -= th;
    p.drawRectangle({ x: at(0), y, width: at(50) - at(0), height: th, color: C.explore });
    p.drawRectangle({ x: at(50), y, width: at(90) - at(50), height: th, color: C.commit });
    p.drawRectangle({ x: at(90), y, width: at(100) - at(90), height: th, color: C.master });
    for (const n of f.rungs) {
      p.drawLine({ start: { x: at(n), y: y - 3 }, end: { x: at(n), y: y + th }, thickness: 0.75, color: C.text });
      const s = String(n); const w = reg.widthOfTextAtSize(s, 7);
      text(p, s, Math.min(Math.max(at(n) - w / 2, tx), tx + tw - w), y - 12, { size: 7, color: C.muted });
    }
    y -= 34;

    text(p, 'First rungs to try', M, y, { size: 12, font: bold });
    y -= 16;
    for (const r of f.first) {
      text(p, `Rung ${r.rung}`, M, y, { size: 9.5, font: bold, color: C.accent });
      text(p, r.title, M + 48, y, { size: 9.5, font: bold });
      y -= 12;
      if (r.summary) y = para(p, r.summary, M + 48, y, { size: 9, color: C.muted, width: INNER - 48, max: 2 });
      y -= 6;
    }
    y = para(p, `Try these with your child. Every can-do, and how a mentor checks it, is at ${site}/ladders/${f.id}/`, M, y - 2, { size: 9 });
    y -= 18;

    text(p, 'Careers this field leads to', M, y, { size: 12, font: bold });
    y -= 6;
    for (const c of f.careers) {
      y -= 15;
      p.drawLine({ start: { x: M, y: y + 11 }, end: { x: W - M, y: y + 11 }, thickness: 0.5, color: C.border });
      const lines = clip(wrap(c.title, reg, 10, INNER - 80), 2);
      lines.forEach((ln, k) => text(p, ln, M, y - k * 12, { size: 10 }));
      right(p, c.code, W - M, y, { size: 9, color: C.muted });
      y -= (lines.length - 1) * 12;
    }
    y -= 18;
    y = para(p, 'For pay, outlook and the training each career takes, search its code at onetonline.org.', M, y, { size: 9, color: C.muted });
    if (f.article) { y -= 4; y = para(p, `What reaching 100 in ${f.name.toLowerCase()} opens up: ${site}/ladders/${f.id}/opportunities/`, M, y, { size: 9, color: C.muted }); }
    // Climbing further: the same box sits at the foot of every field page.
    const boxH = 62; const boxY = 74;
    if (y - 14 > boxY + boxH) {
      p.drawRectangle({ x: M, y: boxY, width: INNER, height: boxH, color: C.sunken, borderColor: C.border, borderWidth: 0.5 });
      text(p, 'Climbing further', M + 12, boxY + boxH - 16, { size: 10, font: bold });
      para(p, 'Rungs 0 to 50 are for exploring many fields. From 50 to 80 a young person commits to one, and 90 to 100 is master level. A mentor you trust, who knows the field well, confirms each can-do with a Mentor Check.', M + 12, boxY + boxH - 30, { size: 9, width: INNER - 24 });
    }
    footer(p, `${site}/ladders/${f.id}/`, i + 2, total);
  });

  return doc.save();
}
