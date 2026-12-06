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

export async function makeReport({ PDFLib, fontkit, fonts, colors, child, profile, picks, types, full, monthYear, confidence = '', site = 'firstrungs.org' }) {
  const doc = await PDFLib.PDFDocument.create();
  doc.registerFontkit(fontkit);
  const reg = await doc.embedFont(fonts.regular, { subset: true });
  const bold = await doc.embedFont(fonts.bold, { subset: true });
  const C = Object.fromEntries(Object.entries(colors).map(([k, v]) => [k, hexRgb(PDFLib, v)]));
  const white = PDFLib.rgb(1, 1, 1);
  const childLabel = `Child ${child.number}${child.ageLabel ? ` · age ${child.ageLabel}` : ''}`;
  doc.setTitle(`Ten fields that fit · ${childLabel}`);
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
    text(p, 'Includes information from the O*NET 31.0 and 30.2 Databases by USDOL/ETA, used under CC BY 4.0; selected, summarized and reworded by First Rungs, not endorsed by USDOL/ETA.', M, 32, { size: 6, color: C.muted });
    text(p, 'O*NET is a trademark of USDOL/ETA. Ladders CC BY 4.0, First Rungs. A starting point for exploring, not a test.', M, 24, { size: 6, color: C.muted });
  };
  const total = full ? 1 + picks.length : 1;
  const HOW_TO_USE = child.teen
    ? 'Read each field\'s higher rungs and choose the one to climb, with a parent or mentor beside you. The aim is to be past the first rungs of that field by the time you start work.'
    : 'Read each field\'s higher rungs with your child and choose the one to climb. The aim is for your child to be past the first rungs of that field by the time they start work.';
  const MORE = `The eleven-page report adds a page for each field, with where the climb starts and the careers it leads to: ${site}/questionnaire/`;

  // ---------- page 1: the top ten ----------
  {
    const p = doc.addPage([W, H]);
    header(p, `${site} · ${monthYear}`);
    let y = H - M - 62;
    text(p, 'Ten fields that fit', M, y, { size: 24, font: bold });
    y -= 18;
    text(p, childLabel, M, y, { size: 10, color: C.muted });
    y -= 26;
    text(p, child.teen ? 'What you choose to do' : 'What your child chooses to do', M, y, { size: 11, font: bold });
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
    y -= 3 * 15 + 6;
    if (confidence) { y = para(p, `Confidence: ${confidence}`, M, y, { size: 8.5, color: C.muted, width: INNER, max: 2 }); y -= 2; }
    y -= 12;
    text(p, child.teen ? 'Ten fields that fit' : 'Ten fields that fit your child', M, y, { size: 11, font: bold });
    y -= 20;
    // Fit the list and the box above the footer: when every "why" line wraps to two lines
    // (categories ticked), tighten the gap between fields instead of running into the footer.
    const whyLead = 8.5 * 1.35;
    const whyLines = picks.map((pk) => clip(wrap(`${pk.field.family}. ${pk.why}`, reg, 8.5, INNER - 26), 3).length);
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
      y = para(p, `${pk.field.family}. ${pk.why}`, M + 26, y, { size: 8.5, color: C.muted, width: INNER - 26, max: 3 });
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
  // Layout (Jordan, 6 Dec 2026): first rungs as number and title only, the easiest credentials to
  // start with, where to meet people, then the careers: how hard to get in, pay, outlook, training.
  const money = (n, hourly) => (!Number.isFinite(n) ? null : hourly ? `$${n.toFixed(2)}/hr` : `$${Math.round(n / 1000)}k`);
  const payLine = (pay) => { const lo = money(pay.p10, pay.hourly); const hi = money(pay.p90, pay.hourly); const mid = money(pay.median, pay.hourly); if (!mid) return null; return lo && hi ? `Pay: ${lo} to ${hi}, middle ${mid}` : `Pay: middle ${mid}`; };
  // O*NET 31.0 merged Job Zones 1 and 2 into one, stored as 2.
  const ZONE = ['', 'little or no preparation', 'very little to some preparation', 'medium preparation', 'considerable preparation', 'extensive preparation'];
  const zoneNum = (z) => (z === 2 ? '1 to 2' : String(z));
  if (full) picks.forEach((pk, i) => {
    const f = pk.field;
    const p = doc.addPage([W, H]);
    header(p, `${childLabel} · field ${i + 1} of ${picks.length}`);
    let y = H - M - 52;
    text(p, `${f.family.toUpperCase()} · FIELD LADDER${f.status === 'draft' ? ' · DRAFT' : ''}`, M, y, { size: 8, font: bold, color: C.muted });
    y -= 24;
    text(p, f.name, M, y, { size: 22, font: bold });
    y -= 16;
    y = para(p, f.summary, M, y, { size: 9.5, max: 2 });
    y -= 4;
    y = para(p, pk.why, M, y, { size: 9, color: C.muted, max: 3 });
    y -= 14;

    // Left column: first rungs. Right column: credentials and where to meet people.
    const colW = (INNER - 20) / 2; const xr = M + colW + 20; const top = y;
    text(p, 'Where the climb starts', M, y, { size: 10.5, font: bold });
    y -= 14;
    for (const r of f.first || []) {
      text(p, String(r.rung), M, y, { size: 9, font: bold, color: C.accent });
      y = para(p, r.title, M + 22, y, { size: 9, width: colW - 22, max: 1 });
      y -= 3;
    }
    let yr = top;
    text(p, 'Easiest credentials to aim for', xr, yr, { size: 10.5, font: bold });
    yr -= 14;
    if (f.credentials && f.credentials.length) {
      for (const c of f.credentials) {
        yr = para(p, c.name, xr, yr, { size: 9, font: bold, width: colW, max: 2, lead: 1.25 });
        yr = para(p, `${c.issuer ? `${c.issuer} · ` : ''}about rung ${c.rung}`, xr, yr, { size: 8, color: C.muted, width: colW, max: 1 }) - 3;
      }
    } else yr = para(p, 'None listed yet. Start with the first rungs.', xr, yr, { size: 9, color: C.muted, width: colW }) - 3;
    yr -= 6;
    text(p, 'Where to meet people in this field', xr, yr, { size: 10.5, font: bold });
    yr -= 14;
    if (f.meet && f.meet.length) for (const m of f.meet) yr = para(p, m.title.replace(/\s*\([^)]*\)/g, ''), xr, yr, { size: 9, width: colW, max: 2, lead: 1.25 }) - 2;
    else yr = para(p, 'Clubs, classes and teams near you. The ladder page lists more.', xr, yr, { size: 9, color: C.muted, width: colW });
    y = Math.min(y, yr) - 14;

    // Careers: two columns of cards when facts are available, else a plain list of titles.
    text(p, 'Careers this field leads to', M, y, { size: 12, font: bold });
    y -= 8;
    const cards = f.careers.slice(0, 6);
    const hasData = cards.some((c) => c.zone || c.pay || c.outlook || (c.styles && c.styles.length));
    if (!hasData) {
      for (const c of cards) {
        y -= 15;
        p.drawLine({ start: { x: M, y: y + 11 }, end: { x: W - M, y: y + 11 }, thickness: 0.5, color: C.border });
        text(p, c.title, M, y, { size: 10 });
      }
      y -= 16;
      para(p, 'For pay, outlook and the training each career takes, see O*NET OnLine (onetonline.org).', M, y, { size: 8.5, color: C.muted });
    } else {
      // Card height follows what the cards hold: about 102 pt with every fact and a one-line title.
      // When the sections above run long, show four careers, not six.
      const has = (k, list = cards) => list.some((c) => (k === 'zone' ? ZONE[c.zone] : k === 'pay' ? c.pay && payLine(c.pay) : k === 'outlook' ? c.outlook && Number.isFinite(c.outlook.pct) : c[k] && c[k].length));
      const need = 30 + (cards.some((c) => wrap(c.title, bold, 9.5, colW - 16).length > 1) ? 11.4 : 0) + (has('zone') ? 19.5 : 0) + (has('pay') ? 11 : 0) + (has('outlook') ? 10 : 0) + (has('automation') ? 10 : 0) + (has('styles') ? 10 : 0) + (has('values') ? 10 : 0);
      // Release years from the data itself (catalog/career-data.csv: wage_year, outlook_period); left out while blank.
      const releaseOf = (list, get, fmt) => { const v = [...new Set(list.map(get).filter(Boolean).map(String))]; return v.length === 1 ? fmt(v[0]) : ''; };
      const srcFor = (shown) => [
        has('pay', shown) && `Pay: ${shown.some((c) => c.pay && Number.isFinite(c.pay.p10) && Number.isFinite(c.pay.p90)) ? 'lowest tenth to highest tenth of U.S. workers, and the middle (median)' : 'the middle (median) annual pay of U.S. workers'}, from BLS Occupational Employment and Wage Statistics (OEWS)${releaseOf(shown, (c) => c.pay && c.pay.year, (y) => `, May ${y}`)}.`,
        has('outlook', shown) && `Outlook: BLS Employment Projections${releaseOf(shown, (c) => c.outlook && c.outlook.period, (x) => ` ${x.replace('-', '–')}`)}.`,
        has('automation', shown) && 'Exposure means current AI or robots can already do or speed up much of a job\'s work, compared with other U.S. jobs. It is not a forecast of job loss: in many exposed jobs AI helps people do more, though entry-level tasks change first. Automation exposure: First Rungs bands from OpenAI and UPenn (GPTs are GPTs), Microsoft Research (Working with AI) and Anthropic (robot exposure index); method at docs/AUTOMATION-EXPOSURE.md.',
        has('zone', shown) && 'How hard to get in: O*NET Job Zone.',
        has('styles', shown) && 'People who do well: O*NET Work Styles.',
        has('values', shown) && 'Rewards: O*NET Work Values.',
        !has('pay', shown) && 'Pay and outlook for each career: O*NET OnLine (onetonline.org).',
      ].filter(Boolean).join(' ');
      // Room for the source line under the cards, measured before the cards are sized.
      const floor = 64 + wrap(srcFor(cards), reg, 6.5, INNER).length * 6.5 * 1.25;
      const rows = (y - floor) / 3 - 8 >= Math.min(need, 88) - 12 ? 3 : 2; // a short card drops its last line before a career is dropped
      const cardH = Math.max(60, Math.min(need, rows === 3 ? 104 : 118, (y - floor) / rows - 8));
      const shown = cards.slice(0, rows * 2);
      shown.forEach((c, k) => {
        const cx = k % 2 ? xr : M; const cy = y - Math.floor(k / 2) * (cardH + 8) - 4;
        p.drawRectangle({ x: cx, y: cy - cardH, width: colW, height: cardH, color: C.sunken, borderColor: C.border, borderWidth: 0.5 });
        let ty = cy - 14; const tx = cx + 8; const tw = colW - 16;
        const fits = () => ty > cy - cardH + 6; // the last lines (rewards first) give way on a short card
        ty = para(p, c.title, tx, ty, { size: 9.5, font: bold, width: tw, max: 2, lead: 1.2 }) - 2;
        if (ZONE[c.zone]) {
          text(p, `How hard to get in: ${zoneNum(c.zone)} of 5, ${ZONE[c.zone]}`, tx, ty, { size: 8, font: bold }); ty -= 10;
          if (c.zoneNote) ty = para(p, c.zoneNote, tx, ty, { size: 7.5, color: C.muted, width: tw, max: 1, lead: 1.25 });
        }
        if (c.pay && payLine(c.pay)) { text(p, payLine(c.pay), tx, ty - 1, { size: 8, font: bold }); ty -= 11; }
        if (c.outlook && Number.isFinite(c.outlook.pct) && fits()) { text(p, `Outlook ${c.outlook.period}: ${c.outlook.pct > 0 ? '+' : ''}${c.outlook.pct}%${c.outlook.openings ? `, about ${Math.round(c.outlook.openings).toLocaleString('en-US')} openings a year` : ''}`, tx, ty, { size: 8 }); ty -= 10; }
        if (c.automation && fits()) { text(p, c.automation === 'unrated' ? 'AI and robots: not rated' : `AI and robots: ${c.automation} exposure`, tx, ty, { size: 8 }); ty -= 10; }
        if (c.styles && c.styles.length && fits()) ty = para(p, `People who do well: ${c.styles.slice(0, 2).join(', ').toLowerCase()}`, tx, ty, { size: 8, width: tw, max: 1, lead: 1.25 });
        if (c.values && c.values.length && fits()) { text(p, `Rewards: ${c.values.slice(0, 2).join(', ').toLowerCase()}`, tx, ty, { size: 8 }); ty -= 10; }
      });
      y = y - rows * (cardH + 8) - 6;

      para(p, srcFor(shown), M, y, { size: 6.5, color: C.muted, lead: 1.25 });
    }
    footer(p, `${site}/ladders/${f.id}/`, i + 2, total);
  });

  return doc.save();
}
