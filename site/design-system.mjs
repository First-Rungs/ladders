// /design-system/: the maintainer's own reference to the First Rungs design system. Unlisted: nothing on the
// site links here, it carries noindex, it loads no analytics, and no sitemap lists it.
// Everything on the page is built from the repo's real sources at build time, so it cannot drift:
// brand/tokens.json (every token, light and dark), tools/tokens.mjs (contrast pairs), site/styles.css and
// site/climb-card.css (where each token is used), icons/ and icons/ui/ with brand/UI-ICONS.csv and
// brand/ICON-MAP.csv, brand/VOICE.md and ops/PACKET.md (principles and voice), and the markup helpers
// in site/build.mjs (every component example). Apache-2.0.
import fs from 'node:fs';
import path from 'node:path';
import { loadTokens, resolve, primitiveVar, contrast, CONTRAST_PAIRS, TOKENS_FILE } from '../tools/tokens.mjs';

const SECTIONS = [
  ['principles', 'Principles and brand'],
  ['color', 'Color'],
  ['typography', 'Typography'],
  ['layout', 'Layout'],
  ['rules', 'Rules: focus, accessibility, theme, motion, print, messages'],
  ['spacing', 'Spacing and sizes'],
  ['radius', 'Radius'],
  ['elevation', 'Elevation and borders'],
  ['motion', 'Motion'],
  ['breakpoints', 'Breakpoints and z-index'],
  ['icons', 'Icons'],
  ['components', 'Components'],
  ['voice', 'Voice'],
];

// Semantic color groups, in reading order; a token falls into the first group whose pattern matches it.
const SEMANTIC_GROUPS = [
  ['Surfaces', /^(bg|bg-wash|surface.*)$/],
  ['Text', /^text/],
  ['Borders', /^border/],
  ['Accent, links and focus', /^(accent|link|eyebrow|focus|ink-icon)/],
  ['Safety and Safety Gates', /^(safety|gate)/],
  ['Status: Draft, Under review, Expert reviewed', /^(draft|banner|review|expert)/],
  ['Feedback', /^(error|success)/],
  ['Facets: Head, Hands, Heart', /^facet/],
  ['Field and skill ladders', /^(field-ladder|skill-ladder)/],
  ['Rung track and zones', /^(track|zone)/],
  ['Charts', /^chart/],
  ['Shadows', /^shadow/],
  ['Color scheme', /^color-scheme$/],
];

const isColor = (v) => /^(#[0-9a-f]{3,8}|rgba?\(|hsla?\()/i.test(String(v).trim());
const refOf = (v) => { const m = String(v).match(/^\{([^}]+)\}$/); return m ? m[1] : null; };
const splitCsvRow = (r) => [...r.matchAll(/(?:^|,)(?:"((?:[^"]|"")*)"|([^,]*))/g)].map((m) => (m[1] !== undefined ? m[1].replace(/""/g, '"') : m[2]).trim());
const readCsv = (file) => {
  const [head, ...rows] = fs.readFileSync(file, 'utf8').trim().split(/\r?\n/);
  const cols = splitCsvRow(head);
  return rows.filter(Boolean).map((r) => { const v = splitCsvRow(r); return Object.fromEntries(cols.map((c, i) => [c, v[i] ?? ''])); });
};
// One "## Heading" section of a Markdown file, without its heading.
const mdSection = (text, heading) => {
  const lines = String(text).split('\n');
  const start = lines.findIndex((l) => l.replace(/^##\s+/, '').replace(/\s*\([^)]*\)\s*$/, '').trim() === heading && /^##\s/.test(l));
  if (start < 0) throw new Error(`design-system: section "${heading}" not found`);
  const end = lines.findIndex((l, i) => i > start && /^##\s/.test(l));
  return lines.slice(start + 1, end < 0 ? undefined : end).join('\n').trim();
};
// Where each custom property is used in the site's style sheets: { '--bg': ['body', '.skip', …] }.
function cssUsage(files) {
  const use = new Map();
  for (const f of files) {
    const css = fs.readFileSync(f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    for (const m of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
      const sel = m[1].trim().replace(/\s+/g, ' ');
      for (const v of m[2].matchAll(/var\(\s*(--[a-z0-9-]+)/gi)) {
        if (!use.has(v[1])) use.set(v[1], new Set());
        for (const s of sel.split(',')) use.get(v[1]).add(s.trim());
      }
    }
  }
  return use;
}

export function designSystemBody(h) {
  const { esc, inline, md, table, ui, svgIcon, root, iconDir, ladders, byId, families } = h;
  const tk = loadTokens();
  const raw = JSON.parse(fs.readFileSync(TOKENS_FILE, 'utf8'));
  const usage = cssUsage([path.join(root, 'site', 'styles.css'), path.join(root, 'site', 'climb-card.css')]);
  const VOICE = fs.readFileSync(path.join(root, 'brand', 'VOICE.md'), 'utf8');
  const PACKET = fs.readFileSync(path.join(root, 'ops', 'PACKET.md'), 'utf8');
  const tokenCount = { primitive: tk.primitive.size, semantic: tk.themes.light.size, component: tk.component.size };

  // Every token name the page shows is marked data-token, so tests/design-system.test.mjs can find each one.
  const tname = (v) => `<code class="ds-tok" data-token="${esc(v)}">${esc(v)}</code>`;
  const refLabel = (v) => { const r = refOf(v); return r ? `<span class="ds-ref">${esc(r)}</span>` : ''; };
  // References to a token, from other tokens (semantic and component) and from the style sheets.
  const referrers = (refKey) => {
    const out = [];
    for (const theme of ['light', 'dark']) for (const [k, v] of tk.themes[theme]) if (String(v).includes(`{${refKey}}`) && !out.includes(`--${k}`)) out.push(`--${k}`);
    for (const [k, v] of tk.component) if (String(v).includes(`{${refKey}}`)) out.push(`--${k}`);
    return out;
  };
  const usedIn = (cssVar, refKey) => {
    const toks = refKey ? referrers(refKey) : [];
    const sels = [...(usage.get(cssVar) || [])];
    const parts = [];
    if (toks.length) parts.push(`Tokens: ${toks.slice(0, 6).map((t) => `<code>${esc(t)}</code>`).join(', ')}${toks.length > 6 ? ` and ${toks.length - 6} more` : ''}`);
    if (sels.length) parts.push(`CSS: ${sels.slice(0, 4).map((s) => `<code>${esc(s)}</code>`).join(', ')}${sels.length > 4 ? ` and ${sels.length - 4} more` : ''}`);
    return parts.length ? parts.join('<br>') : '<span class="hint">Not used yet</span>';
  };
  const swatch = (v) => (isColor(v) ? `<span class="ds-sw" style="background:${esc(v)}"></span>` : '');
  const valueCell = (rawV, theme) => {
    const lit = resolve(rawV, tk, theme);
    if (/^shadow-/.test(rawV) || /\{shadow\./.test(rawV) || /\d+px \d+px/.test(lit)) return `<span class="ds-shadow" style="box-shadow:${esc(lit)}"></span><code>${esc(lit)}</code>${refLabel(rawV)}`;
    return `${swatch(lit)}<code>${esc(lit)}</code>${refLabel(rawV)}`;
  };
  // On phones each row stacks; data-label carries the column name into the cell.
  const labelRow = (head) => (r) => { let i = 0; return r.replace(/<(th scope="row"|td)([ >])/g, (m, tag, after) => `<${tag} data-label="${esc(String(head[i++] || '').replace(/<[^>]+>/g, ''))}"${after}`); };
  const wrapTable = (head, rows, cls = '') => `<div class="tablewrap ds-tablewrap stack" role="region" tabindex="0" aria-label="${head.map((x) => String(x).replace(/<[^>]+>/g, '')).join(', ')}"><table class="ds-table ${cls}"><thead><tr>${head.map((x) => `<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${rows.map(labelRow(head)).join('')}</tbody></table></div>`;

  // ---------- principles and brand ----------
  const fixed = mdSection(VOICE, 'The fixed lines');
  const purpose = mdSection(PACKET, 'What First Rungs is');
  const modelBullets = mdSection(PACKET, 'The model').split('\n').filter((l) => /^- \*\*(Scale|Status|Evidence levels):/.test(l));
  const mastery = mdSection(PACKET, 'Rulings since this packet was first written').split('\n').filter((l) => /^- \*\*Mastery framing/.test(l));
  const neutral = mdSection(PACKET, 'The model').split('\n').filter((l) => /^- \*\*(Guardrails|Licenses):/.test(l))
    .map((l) => l.replace(/(never content control\.).*$/, '$1')); // the guardrail itself; the sponsorship rulings after it stay in the packet
  const credit = mdSection(VOICE, 'Register').split('\n').filter((l) => /^- \*\*Generous with credit/.test(l));
  const register = mdSection(VOICE, 'Register');
  const look = mdSection(VOICE, 'Look, in one line');
  const zonesTable = wrapTable(['Zone', 'From', 'To', 'Meaning'], h.ZONES.map(([k, name, a, b]) => `<tr><th scope="row">${esc(name)}</th><td>${a}</td><td>${b}</td><td>${k === 'explore' ? 'The knowledge and habits the chosen field rests on.' : k === 'commit' ? 'Choose one field and go deep.' : 'Master level in that field.'}</td></tr>`));
  const demoField = h.demoLadder;
  const principles = `
<p class="ds-src">From <code>ops/PACKET.md</code>, <code>brand/VOICE.md</code> and the site's own constants in <code>site/build.mjs</code>.</p>
<h3>Purpose</h3>${md(purpose, 2)}
<h3>The fixed lines</h3>${md(fixed, 2)}
<h3>The mastery arc</h3>${md([...modelBullets.slice(0, 1), ...mastery].join('\n'), 2)}
${zonesTable}
<div class="ds-demo">${h.rungTrack(demoField)}</div>
${md(modelBullets.slice(1).join('\n'), 2)}
<h3>Three pillars</h3><p class="hint">The <code>PILLARS</code> constant, as <code>pillarList()</code> renders it on the homepage, /how-it-works and /about.</p>${h.pillarList()}
<h3>Neutrality and credit</h3>${md([...neutral, ...credit].join('\n'), 2)}
<h3>Voice in brief</h3>${md(register, 2)}
<h3>Look</h3>${md(look, 2)}`;

  // ---------- color ----------
  const semRows = (names) => names.map((k) => `<tr><th scope="row">${tname(`--${k}`)}</th><td data-theme="light" class="ds-cell-light">${valueCell(tk.themes.light.get(k), 'light')}</td><td data-theme="dark" class="ds-cell-dark">${valueCell(tk.themes.dark.get(k), 'dark')}</td><td class="ds-use">${usedIn(`--${k}`, `semantic.${k}`)}</td></tr>`);
  const semKeys = [...tk.themes.light.keys()];
  const seen = new Set();
  const semGroups = SEMANTIC_GROUPS.map(([title, re]) => { const ks = semKeys.filter((k) => !seen.has(k) && re.test(k)); ks.forEach((k) => seen.add(k)); return [title, ks]; });
  const rest = semKeys.filter((k) => !seen.has(k));
  if (rest.length) semGroups.push(['Other', rest]);
  const semantic = semGroups.filter(([, ks]) => ks.length).map(([title, ks]) => `<h4>${esc(title)} <span class="count">${ks.length}</span></h4>${wrapTable(['Token', 'Light', 'Dark', 'Where it is used'], semRows(ks), 'ds-colors')}`).join('');

  const leafKeys = (obj, trail = []) => Object.entries(obj).filter(([k]) => !k.startsWith('$')).flatMap(([k, v]) => (v && typeof v === 'object' && '$value' in v ? [[...trail, k].join('-')] : leafKeys(v, [...trail, k])));
  const compGroups = Object.entries(raw.component).filter(([k]) => !k.startsWith('$')).map(([group, obj]) => ({ group, desc: obj.$description || '', keys: leafKeys(obj, [group]) }));
  const compRow = (k) => {
    const v = tk.component.get(k);
    const lightLit = resolve(v, tk, 'light'), darkLit = resolve(v, tk, 'dark');
    const themed = lightLit !== darkLit;
    return `<tr><th scope="row">${tname(`--${k}`)}</th><td class="ds-full"><code>${esc(v)}</code></td><td>${swatch(lightLit)}<code>${esc(lightLit)}</code></td><td>${themed ? `${swatch(darkLit)}<code>${esc(darkLit)}</code>` : '<span class="hint">same</span>'}</td><td class="ds-use">${usedIn(`--${k}`)}</td></tr>`;
  };
  const component = compGroups.map(({ group, desc, keys }) => `<h4>${esc(group)} <span class="count">${keys.length}</span></h4>${desc ? `<p class="hint">${inline(desc)}</p>` : ''}${wrapTable(['Token', 'Points to', 'Light', 'Dark', 'Where it is used'], keys.map(compRow))}`).join('');
  const compCovered = new Set(compGroups.flatMap((g) => g.keys));
  const compLeft = [...tk.component.keys()].filter((k) => !compCovered.has(k));
  const componentAll = component + (compLeft.length ? `<h4>Other</h4>${wrapTable(['Token', 'Points to', 'Light', 'Dark', 'Where it is used'], compLeft.map(compRow))}` : '');

  const primColors = [...tk.primitive].filter(([k]) => k.startsWith('color.'));
  const families_ = [...new Set(primColors.map(([k]) => k.split('.')[1]))];
  const ramps = families_.map((fam) => `<h4>${esc(fam)}</h4><ul class="ds-ramp">${primColors.filter(([k]) => k.split('.')[1] === fam).map(([k, v]) => `<li><span class="ds-chip" style="background:${esc(v)}"></span>${tname(primitiveVar(k))}<code>${esc(v)}</code><small>${referrers(k).slice(0, 3).map(esc).join(', ') || 'not referenced'}${referrers(k).length > 3 ? ` +${referrers(k).length - 3}` : ''}</small></li>`).join('')}</ul>`).join('');

  const contrastRows = CONTRAST_PAIRS.map(([fg, bg, min]) => {
    const cell = (theme) => {
      const f = resolve(tk.themes[theme].get(fg), tk, theme), b = resolve(tk.themes[theme].get(bg), tk, theme);
      const r = contrast(f, b);
      return `<td><span class="ds-aa" style="color:${esc(f)};background:${esc(b)}">Aa</span> <b>${r.toFixed(2)}</b>${r + 1e-9 >= min ? '' : ' <span class="ds-fail">below</span>'}</td>`;
    };
    return `<tr><th scope="row"><code>--${esc(fg)}</code> on <code>--${esc(bg)}</code></th><td class="ds-full">${min === 4.5 ? 'Text 4.5:1' : 'UI 3:1'}</td>${cell('light')}${cell('dark')}</tr>`;
  });
  const color = `
<p class="ds-src">From <code>brand/tokens.json</code>: ${tokenCount.semantic} semantic tokens, each with a light and a dark value, and ${tokenCount.component} component tokens that point at them. Swatches show resolved values; "where it is used" is read from <code>site/styles.css</code> and <code>site/climb-card.css</code>.</p>
<h3 id="color-semantic">Semantic tier</h3>${semantic}
<h3 id="color-contrast">Contrast</h3><p class="hint">The pairs <code>tests/tokens.test.mjs</code> holds to WCAG AA (from <code>CONTRAST_PAIRS</code> in <code>tools/tokens.mjs</code>). Text needs 4.5:1; UI parts and large text 3:1.</p>
${wrapTable(['Pair', 'Minimum', 'Light', 'Dark'], contrastRows)}
<h3 id="color-component">Component tier</h3>${componentAll}
<h3 id="color-primitive">Primitive colors</h3><p class="hint">Raw values. Pages never use these directly; semantic tokens point at them.</p>${ramps}`;

  // ---------- typography ----------
  const prim = (prefix) => [...tk.primitive].filter(([k]) => k.startsWith(prefix));
  const fixedLines = Object.fromEntries([...fixed.matchAll(/^- \*\*([^:*]+):?\*\*:?\s*(.*)$/gm)].map((m) => [m[1].replace(/\s*\(ruled\)/, '').trim(), m[2].replace(/\s*\(.*$/, '').trim()]));
  const HEADLINE = fixedLines.Headline || h.TAGLINE;
  const sample = h.TAGLINE;
  const typeStyles = [
    ['h1', `<h1 role="none">${esc(HEADLINE)}</h1>`],
    ['h2', `<h2 role="none">${esc(h.DESCRIPTOR)}</h2>`],
    ['h3', `<h3 role="none">${esc(sample)}</h3>`],
    ['.descriptor', `<p class="descriptor">${esc(h.DESCRIPTOR)}</p>`],
    ['.lede', `<p class="lede">${esc(sample)} ${esc(h.DESCRIPTOR)}</p>`],
    ['.sub', `<p class="sub">${esc(sample)}</p>`],
    ['body p', `<p>${esc(sample)} ${esc(h.DESCRIPTOR)}</p>`],
    ['.eyebrow', `<p class="eyebrow">Rung 100 · master level</p>`],
    ['.subhead', `<p class="subhead">Skill ladders</p>`],
    ['.fname', `<span class="fname">${esc(demoField.name)}</span>`],
    ['.facet', `<span class="facet">${ui('facet-head', 20)}Head</span>`],
    ['.mtitle', `<p class="mtitle">${esc(sample)}</p>`],
    ['.hint', `<p class="hint">${esc(sample)}</p>`],
    ['code', `<code>${esc(`${demoField.id}-80-head-1`)}</code>`],
  ];
  const typography = `
<p class="ds-src">From <code>brand/tokens.json</code> (font tokens) and the type rules in <code>site/styles.css</code>.</p>
<h3>Families</h3>${wrapTable(['Token', 'Value', 'Sample'], prim('font.family.').map(([k, v]) => `<tr><th scope="row">${tname(primitiveVar(k))}</th><td><code>${esc(v)}</code></td><td><span class="ds-big" style="font-family:var(${primitiveVar(k)})">${esc(sample)}</span></td></tr>`))}
<h3>Type styles</h3><p class="hint">Each style as the site's CSS renders it.</p>
<div class="ds-type">${typeStyles.map(([sel, html]) => `<div class="ds-trow"><code>${esc(sel)}</code><div class="ds-spec">${html}</div></div>`).join('')}</div>
<h3>Sizes</h3>${wrapTable(['Token', 'Value', 'Sample'], prim('font.size.').map(([k, v]) => `<tr><th scope="row">${tname(primitiveVar(k))}</th><td><code>${esc(v)}</code></td><td><span class="ds-line" style="font-size:var(${primitiveVar(k)})">${esc(sample)}</span></td></tr>`))}
<h3>Weights</h3>${wrapTable(['Token', 'Value', 'Sample'], prim('font.weight.').map(([k, v]) => `<tr><th scope="row">${tname(primitiveVar(k))}</th><td><code>${esc(v)}</code></td><td><span class="ds-big" style="font-weight:var(${primitiveVar(k)})">${esc(sample)}</span></td></tr>`))}
<h3>Line heights</h3>${wrapTable(['Token', 'Value', 'Sample'], prim('font.line-height.').map(([k, v]) => `<tr><th scope="row">${tname(primitiveVar(k))}</th><td><code>${esc(v)}</code></td><td><p class="ds-lh" style="line-height:var(${primitiveVar(k)})">${esc(sample)} ${esc(h.DESCRIPTOR)} ${esc(sample)}</p></td></tr>`))}
<h3>Letter spacing</h3>${wrapTable(['Token', 'Value', 'Sample'], prim('font.letter-spacing.').map(([k, v]) => `<tr><th scope="row">${tname(primitiveVar(k))}</th><td><code>${esc(v)}</code></td><td><span class="ds-caps" style="letter-spacing:var(${primitiveVar(k)})">${esc(sample)}</span></td></tr>`))}`;

  // ---------- spacing and sizes ----------
  const pxOf = (v) => { const m = String(v).match(/^(-?\d*\.?\d+)px$/); return m ? Number(m[1]) : (String(v) === '0' ? 0 : null); };
  const barRows = (prefix, scale = 1) => prim(prefix).map(([k, v]) => `<tr><th scope="row">${tname(primitiveVar(k))}</th><td><code>${esc(v)}</code></td><td><span class="ds-bar" style="width:${scale === 1 ? `var(${primitiveVar(k)})` : `calc(var(${primitiveVar(k)}) / ${scale})`}"></span></td></tr>`);
  const spacing = `
<p class="ds-src">From <code>brand/tokens.json</code>: <code>space</code>, <code>size</code> and <code>max-width</code>.</p>
<h3>Space</h3>${wrapTable(['Token', 'Value', 'Scale'], barRows('space.'))}
<h3>Sizes</h3><p class="hint">Icons, tiles, touch targets and layout sizes. Bars at full size.</p>${wrapTable(['Token', 'Value', 'Scale'], barRows('size.'))}
<h3>Max widths</h3><p class="hint">Bars at a quarter of full size.</p>${wrapTable(['Token', 'Value', 'Scale (÷4)'], barRows('max-width.', 4))}`;

  // ---------- rules ----------
  // From brand/DESIGN-RULES.md, one h3 per "## " section.
  const RULES = fs.readFileSync(path.join(root, 'brand', 'DESIGN-RULES.md'), 'utf8');
  const ruleHeads = [...RULES.matchAll(/^## (.+)$/gm)].map((m) => m[1].trim());
  const rules = `
<p class="ds-src">From <code>brand/DESIGN-RULES.md</code>. Change the rules there, not here.</p>
${ruleHeads.map((t) => `<h3>${esc(t)}</h3>${md(mdSection(RULES, t), 2)}`).join('\n')}`;

  // ---------- layout ----------
  // One standard for every page: the values come from component.layout in brand/tokens.json.
  const lay = (k) => resolve(tk.component.get(`layout-${k}`), tk, 'light');
  const layRows = [
    ['container', 'Header, page body and footer on every page, the app included. Their edges line up on every page.'],
    ['content', 'The default page body: reading pages, ladder and rung pages, forms, the app. Left-aligned to the container, so every page shares one left edge.'],
    ['measure', 'The longest line of running text (ledes, notes, prose).'],
    ['gutter', `Space between the screen edge and the container, wider than <code>${esc(tk.primitive.get('breakpoint.sm'))}</code>.`],
    ['gutter-mobile', `The gutter at <code>${esc(tk.primitive.get('breakpoint.sm'))}</code> and narrower.`],
  ];
  const pct = (k) => ((pxOf(lay(k)) / pxOf(lay('container'))) * 100).toFixed(2);
  const layout = `
<p class="ds-src">From <code>brand/tokens.json</code>: <code>component.layout</code>, used by <code>.wrap</code> and <code>.col</code> in <code>site/styles.css</code> and the <code>page()</code> template in <code>site/build.mjs</code>.</p>
<h3>The rule</h3>
<ol class="steps">
<li>Every page uses one container, <code>.wrap</code>, ${esc(lay('container'))} wide, for its header, its body and its footer. No page sets its own header or footer width.</li>
<li>Page bodies sit in the content column, <code>.col</code>, ${esc(lay('content'))} wide and left-aligned to the container. This is the default.</li>
<li>Pages built on grids (the homepage, Ladders, Institutions and this page) pass <code>wide: true</code> and use the whole container. A page goes wide only when it lays out cards or columns side by side, never for running text.</li>
<li>Running text keeps to the measure, ${esc(lay('measure'))}, inside either width.</li>
<li>Full-bleed is for the header and footer backgrounds and rules only. A section that needs a full-width band puts a <code>.wrap</code> inside it, so its content still lines up.</li>
<li>The gutter is ${esc(lay('gutter'))}, and ${esc(lay('gutter-mobile'))} at <code>${esc(tk.primitive.get('breakpoint.sm'))}</code> and narrower. Anything that reaches to the screen edge (the phone menu, sticky bars) pads by the same gutter.</li>
</ol>
<h3>Widths</h3>${wrapTable(['Token', 'Value', 'Used for'], layRows.map(([k, use]) => `<tr><th scope="row">${tname(`--layout-${k}`)}</th><td><code class="ds-tok">${esc(lay(k))}</code></td><td>${use}</td></tr>`))}
<figure class="ds-layout" aria-label="The container and the content column">
<div class="ds-lay-row"><span class="ds-lay-bar" style="width:100%"></span><span>Header, footer and wide pages · container ${esc(lay('container'))}</span></div>
<div class="ds-lay-row"><span class="ds-lay-bar" style="width:${pct('content')}%"></span><span>Page body · content ${esc(lay('content'))}</span></div>
<div class="ds-lay-row"><span class="ds-lay-bar" style="width:${pct('measure')}%"></span><span>Running text · measure ${esc(lay('measure'))}</span></div>
</figure>
<h3>Breakpoints</h3>
<p>Four breakpoints change the layout, each for one reason. Breakpoints and their uses in every style sheet are listed under <a href="#breakpoints">Breakpoints and z-index</a>.</p>
<ul class="zonelist">
<li><code>${esc(tk.primitive.get('breakpoint.lg'))}</code> (<code>lg</code>) and narrower: grids of three or four columns drop to two, and the homepage art hides.</li>
<li><code>${esc(tk.primitive.get('breakpoint.md'))}</code> (<code>md</code>) and narrower: the header's links fold into the Menu button.</li>
<li><code>${esc(tk.primitive.get('breakpoint.sm'))}</code> (<code>sm</code>) and narrower: phone layout, with the narrower gutter, smaller headings and one-column grids.</li>
<li><code>${esc(tk.primitive.get('breakpoint.xs'))}</code> (<code>xs</code>) and narrower: the rung track's side padding shrinks so its linked dots stay 24px apart on 320px screens, and the zone names lose their wide letter spacing so Commit and Master never touch.</li>
</ul>`;

  // ---------- radius ----------
  const radius = `
<p class="ds-src">From <code>brand/tokens.json</code>: <code>radius</code>.</p>
<ul class="ds-radii">${prim('radius.').map(([k, v]) => `<li><span class="ds-rbox" style="border-radius:var(${primitiveVar(k)})"></span>${tname(primitiveVar(k))}<code>${esc(v)}</code></li>`).join('')}</ul>`;

  // ---------- elevation and borders ----------
  const elevation = `
<p class="ds-src">From <code>brand/tokens.json</code>: <code>shadow</code>, <code>border</code> and <code>opacity</code>. The semantic shadows (<code>--shadow-card</code>, <code>--shadow-menu</code>) are under Color.</p>
<h3>Shadows</h3><ul class="ds-shadows">${prim('shadow.').map(([k, v]) => `<li><span class="ds-sbox" style="box-shadow:var(${primitiveVar(k)})"></span>${tname(primitiveVar(k))}<code>${esc(v)}</code></li>`).join('')}</ul>
<h3>Border widths</h3>${wrapTable(['Token', 'Value', 'Sample'], prim('border.').map(([k, v]) => `<tr><th scope="row">${tname(primitiveVar(k))}</th><td><code>${esc(v)}</code></td><td><span class="ds-border" style="border-top-width:var(${primitiveVar(k)})"></span></td></tr>`))}
<h3>Opacity</h3>${wrapTable(['Token', 'Value', 'Sample'], prim('opacity.').map(([k, v]) => `<tr><th scope="row">${tname(primitiveVar(k))}</th><td><code>${esc(v)}</code></td><td><span class="ds-chip ds-accent" style="opacity:var(${primitiveVar(k)})"></span></td></tr>`))}`;

  // ---------- motion ----------
  const durs = prim('motion.duration.'), eases = prim('motion.easing.');
  const motion = `
<p class="ds-src">From <code>brand/tokens.json</code>: <code>motion</code>. Hover borders and the menu bars use these.</p>
${wrapTable(['Token', 'Value', 'Try it'], [...durs, ...eases].map(([k, v]) => `<tr><th scope="row">${tname(primitiveVar(k))}</th><td><code>${esc(v)}</code></td><td><button type="button" class="ds-play" data-ds-play style="${k.includes('duration') ? `--ds-d:var(${primitiveVar(k)})` : `--ds-e:var(${primitiveVar(k)})`}"><span></span>Move</button></td></tr>`))}`;

  // ---------- breakpoints and z-index ----------
  const bps = prim('breakpoint.');
  // Which style sheets write each breakpoint into an @media rule (token(breakpoint.x) placeholders).
  const sheets = ['site/styles.css', 'site/climb-card.css', 'site/app.css', 'site/design-system.css'].map((f) => [f, fs.readFileSync(path.join(root, f), 'utf8')]);
  const bpUse = (k) => { const hits = sheets.map(([f, css]) => [f, (css.match(new RegExp(`@media \\((max|min)-width: token\\(${k.replace('.', '\\.')}\\)\\)`, 'g')) || [])]).filter(([, m]) => m.length);
    return hits.length ? hits.map(([f, m]) => `${f}: ${[...new Set(m.map((x) => x.match(/(max|min)-width/)[0]))].join(', ')} (${m.length})`).join('; ') : 'Not used yet'; };
  const maxBp = Math.max(...bps.map(([, v]) => pxOf(v) || 0)) * 1.12;
  const breakpoints = `
<p class="ds-src">From <code>brand/tokens.json</code>: <code>breakpoint</code> (written into <code>@media</code> rules at build time) and <code>z</code>.</p>
<h3>Breakpoints</h3>${table([`| Token | Value | Used for |`, `|---|---|---|`, ...bps.map(([k, v]) => `| \`${primitiveVar(k)}\` | ${v} | ${bpUse(k)} |`)]).replace(/<code>(--breakpoint-[a-z0-9-]+)<\/code>/g, (m, v) => tname(v))}
<div class="ds-ruler" aria-hidden="true">${bps.map(([k, v], i) => `<span style="left:${((pxOf(v) / maxBp) * 100).toFixed(2)}%;bottom:${i % 2 ? 'var(--space-6)' : '0'}"><b>${esc(k.split('.').pop())}</b> ${esc(v)}</span>`).join('')}</div>
<h3>Z-index</h3>${wrapTable(['Token', 'Value', 'Layer'], prim('z.').map(([k, v]) => `<tr><th scope="row">${tname(primitiveVar(k))}</th><td><code>${esc(v)}</code></td><td>${k.endsWith('base') ? 'Ordinary stacking (rung-track lines)' : k.endsWith('menu') ? 'Phone menu over the page' : k.endsWith('skip') ? 'Skip link over everything' : ''}</td></tr>`))}
<div class="ds-stack" aria-hidden="true">${prim('z.').map(([k, v], i) => `<span style="z-index:var(${primitiveVar(k)});top:calc(${i} * var(--space-8));left:calc(${i} * var(--space-10))">${esc(k.split('.').pop())} ${esc(v)}</span>`).join('')}</div>`;

  // ---------- icons ----------
  const uiCsv = Object.fromEntries(readCsv(path.join(root, 'brand', 'UI-ICONS.csv')).map((r) => [r.name, r]));
  const iconMap = readCsv(path.join(root, 'brand', 'ICON-MAP.csv'));
  const usersOf = (icon) => iconMap.filter((r) => r.icon === icon).map((r) => (byId[r.ladder_id] ? byId[r.ladder_id].name : r.ladder_id));
  const titleOf = (rel) => (fs.readFileSync(path.join(iconDir, rel), 'utf8').match(/<title>([\s\S]*?)<\/title>/) || [])[1] || '';
  const svgs = (dir) => fs.readdirSync(path.join(iconDir, dir)).filter((f) => f.endsWith('.svg')).sort();
  const iconTile = (rel, name, meaning, use) => `<li class="ds-icon"><span class="ds-icon-48">${svgIcon(rel, 48)}</span><span class="ds-icon-24">${svgIcon(rel, 24)}</span><b>${esc(name)}</b><small>${meaning}</small>${use ? `<small class="ds-use">${esc(use)}</small>` : ''}</li>`;
  const ladderIcons = svgs('.').filter((f) => !f.startsWith('family-'));
  const familyIcons = svgs('.').filter((f) => f.startsWith('family-'));
  const uiIcons = svgs('ui');
  const decode = (s) => s.replace(/&amp;/g, '&');
  const icons = `
<p class="ds-src">Every SVG in <code>icons/</code> and <code>icons/ui/</code>, at 48 and 24 pixels, inlined so they follow the theme. Meanings from <code>brand/UI-ICONS.csv</code>, <code>brand/ICON-MAP.csv</code> and each file's title. Style rules: <code>brand/ICONS.md</code>.</p>
<h3>UI icons <span class="count">${uiIcons.length}</span></h3><ul class="ds-icons">${uiIcons.map((f) => { const n = f.replace(/\.svg$/, ''); const r = uiCsv[n]; return iconTile(`ui/${f}`, n, esc(r ? r.meaning : decode(titleOf(`ui/${f}`))), r ? r.use : ''); }).join('')}</ul>
<h3>Field families <span class="count">${familyIcons.length}</span></h3><ul class="ds-icons">${familyIcons.map((f) => iconTile(f, f.replace(/\.svg$/, ''), esc(decode(titleOf(f))), '')).join('')}</ul>
<h3>Ladder icons <span class="count">${ladderIcons.length}</span></h3><ul class="ds-icons">${ladderIcons.map((f) => { const n = f.replace(/\.svg$/, ''); const us = usersOf(n); return iconTile(f, n, esc(us.length ? us.join(', ') : decode(titleOf(f)) || 'Fallback for ladders without their own icon'), ''); }).join('')}</ul>`;
  const iconCount = uiIcons.length + familyIcons.length + ladderIcons.length;

  // ---------- components ----------
  const fieldWithSkills = ladders.find((l) => l.size === 'field' && h.groupedUnder(l).length) || demoField;
  const skill = byId.skiing || ladders.find((l) => l.size === 'skill');
  const reference = ladders.find((l) => l.kind === 'reference');
  const fr = demoField.rungsData;
  const dr = h.demoRung, di = fr.indexOf(dr);
  const gated = ladders.flatMap((l) => l.rungsData.map((r) => ({ l, r }))).find(({ r }) => (r.safety || []).some((s) => (s.tier || 'gate') === 'gate'));
  const credRung = ladders.flatMap((l) => l.rungsData.map((r) => ({ l, r, items: l.kind === 'reference' ? [] : h.credentialItems((h.bodySections(r.body).find((x) => x.title === 'Credentials') || {}).text) }))).find((x) => x.items.length);
  const waysRung = fr.find((r) => (r.ways_to_learn || []).length) || dr;
  const sr = skill.rungsData, si = Math.min(1, sr.length - 1);
  const formKey = Object.keys(h.FORMS)[0];
  const formFields = Object.entries(h.FORMS[formKey].fields);
  const pick = (t) => formFields.find(([, f]) => f.type === t);
  const COMPONENTS = [];
  const comp = (id, title, src, html, note = '') => COMPONENTS.push([id, title, src, html, note]);
  comp('c-buttons', 'Buttons', '.btn.primary · .btn.secondary · button.send · .showall', `<p class="actions"><a class="btn primary" href="#c-buttons">Find a ladder</a> <a class="btn secondary" href="#c-buttons">Foundations, commit, master</a></p><p><button class="send" type="button">Send</button> <button class="send" type="button" disabled>Sending</button></p><p><button type="button" class="showall" aria-pressed="false">${ui('mentor-check', 20)}<span>Show all mentor checks</span></button></p>`);
  comp('c-controls', 'Control row: field and button', '.sbox · .sharerow · tokens control.height, control.radius, control.padding-x', `<form class="search" data-ds-demo-form><label for="ds-q">Search the ladders</label><div class="sbox"><input id="ds-q" type="search" placeholder="Try skiing, cooking, robots, writing"><button type="button">Search</button></div></form><form class="pick" data-ds-demo-form><label class="f" for="ds-pick">Pick a ladder to review</label><div class="sbox"><span class="select-box"><select class="f" id="ds-pick"><option value="">Choose a ladder</option>${ladders.slice(0, 5).map((l) => `<option>${esc(l.name)}</option>`).join('')}</select></span><button type="button">Start review</button></div></form><p class="sharerow"><button type="button" class="btn secondary">Copy the link</button><a class="btn secondary" href="#c-controls">Share on LinkedIn</a><a class="btn secondary" href="#c-controls">Email it</a></p>`, 'Standards: every control in a field-and-button row (.sbox) or a button row (.sharerow) is control.height tall, and no button wraps its label onto a second line. A field and its button sit level in an .sbox: the field takes the room, the button keeps its width. Fields and buttons in a row share control.radius; standalone call-to-action buttons (.btn) stay pills. Labels sit above their field, never beside it. Buttons in a row are spaced by space.2.');
  comp('c-select', 'Select (dropdown)', 'span.select-box > select.f · tokens input.*, size.touch, size.icon-2xs · icon chevron-down', `<form class="search ds-selects" data-ds-demo-form><div><label for="ds-sel-a">Category</label><span class="select-box"><select class="f" id="ds-sel-a"><option value="">All categories</option><option>Arts and Design</option><option>Foundations and Life Skills</option></select></span></div><div><label for="ds-sel-b">What it needs</label><span class="select-box"><select class="f" id="ds-sel-b"><option value="">All needs</option><option>Expert review</option><option>Maintainer</option></select></span></div><div><label for="ds-sel-c">Disabled</label><span class="select-box"><select class="f" id="ds-sel-c" disabled><option>Not available yet</option></select></span></div><div><label for="ds-sel-q">Search field, for comparison</label><input id="ds-sel-q" type="search" placeholder="Try nursing, welding, piano"></div></form>`, 'The one dropdown on the site: a native select with class f inside span.select-box. The native control keeps the phone\'s own picker, the keyboard and screen readers; the wrapper hides the browser\'s arrow and draws the chevron-down UI icon in the text color, so it follows light and dark. It matches the search field exactly: size.touch tall (control.height in an .sbox row), input.border, input.radius, input.bg, input.font-size, the same padding and the same focus ring. Hover turns the border to the accent; disabled fades to opacity.disabled. The label sits above, bold, as every field label does. Never cut an option short: in a filter row let the row wrap so each select keeps the width of its longest option, and keep option labels short (All needs, not Expert review or Maintainer). Beside a button in an .sbox row, the select takes the whole row on phones and the button sits below it, so long choices are not cut short. npm run check fails on any select without class f inside a .select-box. For type-to-find among hundreds of choices, use the compare page\'s combobox instead.');
  comp('c-header', 'Header', 'page() in site/build.mjs', `<div class="ds-frame">${h.HEADER_HTML}</div>`, 'The site header, cut from the page template. Below 700 px the links fold into the Menu.');
  if (h.term) comp('c-term', 'Definition tooltip', 'term(label, definition) · .term', `<p>${h.term('Automation Risk', 'How much of a job\'s work current AI or robots can already do or speed up, compared with other U.S. jobs. It is not a forecast of job loss.')}: Higher</p>`, 'Use for any term a reader may want defined. Shows on hover, keyboard focus or tap; screen readers hear it through aria-describedby.');
  comp('c-theme', 'Theme toggle', 'THEME_TOGGLE', `<p>${h.THEME_TOGGLE}</p>`, 'Works here as everywhere: it switches this whole page.');
  comp('c-tile', 'Category tile', "familyTiles('/ladders/', list)", h.familyTiles('/ladders/', families.slice(0, 3)));
  comp('c-fcard', 'Field ladder card', `fieldCard(byId['${demoField.id}'])`, `<div class="ds-narrow">${h.fieldCard(demoField)}</div>`);
  comp('c-fgroup', 'Field ladder with its skill ladders', `fieldGroup(byId['${fieldWithSkills.id}'])`, `<ul class="fgroups ds-one">${h.fieldGroup(fieldWithSkills)}</ul>`);
  comp('c-chip', 'Skill ladder chip', `skillChip(byId['${skill.id}'])`, `<div class="ds-narrow">${h.skillChip(skill)}</div>`);
  comp('c-kinds', 'Kind and status chips', 'kindChip() · refChip() · draftChip()', `<p class="chiprow">${h.kindChip({ size: 'field' })}${h.kindChip({ size: 'skill' })}${reference ? h.refChip(reference) : ''}${h.draftChip({ status: 'draft', name: demoField.name })}${h.draftChip({ status: 'under-review', name: demoField.name })}${h.draftChip({ status: 'expert-reviewed', name: demoField.name })}</p><p class="chiprow">${h.kindChip({ size: 'field' }, { link: false, short: true })}${h.kindChip({ size: 'skill' }, { link: false, short: true })} <span class="tag">tag</span><span class="tag prop">proposal</span></p>`);
  comp('c-track', 'Rung bar and track', `rungBar() · rungTrack(byId['${demoField.id}']) · rungTrack(l, ${dr.rung})`, `<div class="ds-narrow"><span class="ds-label">Card bar</span>${h.rungBar(demoField)}</div><span class="ds-label">Ladder page track</span>${h.rungTrack(demoField)}<span class="ds-label">Track with the current rung lit (rung ${dr.rung})</span><div class="rnav">${h.rungTrack(demoField, dr.rung)}</div>`, 'Zones: Foundations 0 to 50, Commit 50 to 80, Master 90 to 100. Larger dots are rungs a skill ladder counts toward.');
  comp('c-rnav', 'Rung navigator', `rungNav(byId['${demoField.id}'], rung ${dr.rung}) · rungNav(byId['${skill.id}'], rung ${sr[si].order})`, `${h.rungNav(demoField, dr, fr[di - 1], fr[di + 1])}${h.rungNav(skill, sr[si], sr[si - 1], sr[si + 1])}`);
  comp('c-candos', 'Can-do cards with Head, Hands and Heart blocks', `canDosSection(${demoField.id} rung ${dr.rung})`, h.canDosSection(dr), 'Each card holds its mentor-check disclosure. The # copies the can-do ID.');
  comp('c-check', 'Mentor-check disclosure', 'details.check', `<div class="cando"><p class="cdtext">${inline((dr.can_dos || [])[0]?.text || '')}</p><details class="check" open><summary>${ui('mentor-check', 20)}How a mentor checks it</summary><p>${inline((dr.can_dos || [])[0]?.mentor_check || '')}</p></details></div>`);
  if (gated) comp('c-gate', 'Safety Gate badge', `gateBadge() from ${gated.l.id}, ${gated.l.size === 'skill' ? `rung ${gated.r.order}` : `rung ${gated.r.rung}`}`, `<div class="cando">${h.gateBadge(gated.r.safety[0].why)}</div><p class="safety-line">${ui('safety-gate', 20)}<span>One can-do here has a Safety Gate, marked above: a qualified adult confirms it first.</span></p>`);
  comp('c-rhead', 'Rung page heading with the big rung number', `rungHead(byId['${demoField.id}'], rung ${dr.rung}) · rungHead(byId['${skill.id}'], rung ${sr[si].order})`, `${h.rungHead(demoField, dr, 'p')}${h.rungHead(skill, sr[si], 'p')}`, 'The number leads the page so the reader always knows which rung they are on. Shown here with a paragraph in place of the page h1.');
  comp('c-rlist', 'Rung list on a ladder page', `rungJump(byId['${(ladders.find((l) => l.size === 'field' && l.workforce_entry) || demoField).id}']) · rungList(same) · rungList(byId['${skill.id}'])`, `${(() => { const jf = ladders.find((l) => l.size === 'field' && l.workforce_entry) || demoField; return h.rungJump(jf) + h.rungList(jf); })()}${h.rungList(skill)}`, 'The first section after the ladder heading, drawn as a ladder: two rails, a rung across them at each row, the top rung first. Each rung is one link card: title, one-line summary, chevron. On a field ladder a dashed marker sits under the first-job rung: job ready from about there up. The marker is a list item so it is read in order. Jump links above long lists go to the top rung, the first-job rung and the first rung.');
  {
    const onet = [demoField, ...ladders].find((l) => l.size === 'field' && l.who_masters?.basis?.method === 'onet-careers');
    const authored = ladders.find((l) => l.size === 'field' && l.who_masters?.basis?.method === 'authored');
    // The demo keeps its own heading id so the page has no duplicate IDs.
    const demo = (l, n) => h.whoMastersBlock(l).replace(/who-h/g, `ds-who-h${n}`).replace(/id="who-masters"/g, `id="ds-who-masters${n}"`);
    if (onet) comp('c-who', 'Who masters this field', `whoMastersBlock(byId['${onet.id}'])${authored ? ` · whoMastersBlock(byId['${authored.id}'])` : ''}`, `<span class="ds-label">Drawn from O*NET careers, with the credit line</span>${demo(onet, 1)}${authored ? `<span class="ds-label">Authored from the ladder's own rungs</span>${demo(authored, 2)}` : ''}`, 'Field ladder pages only, after the track and the mastery block. Habits that grow on the rungs, never gifts (docs/WHO-MASTERS.md).');
  }
  comp('c-acc', 'Section accordion', "accordion(id, icon, title, body, meta)", h.accordion('ds-acc', 'ways-to-learn', 'Ways to learn', h.waysList(waysRung.ways_to_learn || []), `${(waysRung.ways_to_learn || []).length} links`), 'Secondary rung-page sections (How to tell, Safety, Credentials, Ways to learn) fold under their headings. A link to a section anchor opens it.');
  comp('c-tell', 'How-to-tell rows', `tellSection(${demoField.id} rung ${dr.rung})`, h.tellSection(demoField, dr));
  comp('c-ways', 'Ways to learn', `waysList(${demoField.id} rung ${waysRung.rung})`, h.waysList(waysRung.ways_to_learn || []));
  if (credRung) comp('c-creds', 'Credential list', `credsList() from ${credRung.l.id}`, h.credsList(credRung.items));
  comp('c-draft', 'Draft banner and chip', `draftBanner(byId['${demoField.id}']) · draftChip()`, `${h.draftBanner({ ...demoField, status: 'draft' })}<p class="rpos">${ui('ladder-field', 20)}<span>Rung ${dr.rung} of 100</span>${h.draftChip({ ...demoField, status: 'draft' })}</p>`);
  comp('c-search', 'Search input', 'searchBox() with resultItem()', `${h.searchBox({ mode: 'peek', scope: 'ds-results', empty: 'ds-empty', status: 'ds-status', label: 'Search the ladders', action: '/ladders/' })}<ul class="results" id="ds-results" hidden>${ladders.slice().sort((a, b) => a.name.localeCompare(b.name)).map(h.resultItem).join('')}</ul><p class="hint" id="ds-empty" hidden>No ladder matches that yet.</p>`, 'Type to see results, as on the homepage.');
  comp('c-form', 'Form fields', `field() with FORMS.${formKey}`, `<form class="ds-form" data-ds-demo-form>${[pick('text') || formFields[0], pick('textarea'), pick('ladder') || pick('select')].filter(Boolean).map(([k, f]) => h.field(`ds-${k}`, f)).join('')}${h.field('ds-email', h.COMMON.email)}<label class="check"><input type="checkbox" checked> Credit me by name if I left one</label><div class="rv-opts"><label><input type="radio" name="ds-v" value="keep" checked>Keep</label><label><input type="radio" name="ds-v" value="change">Change</label><label><input type="radio" name="ds-v" value="remove">Remove</label></div><p><button class="send" type="button">Send</button></p></form><div class="notice ok"><strong>Thank you.</strong> It is with the Ladder Maintainers now.</div><div class="notice err">Could not reach the server.</div>`);
  comp('c-disclosure', 'Disclosure', 'details.about · details.more', `<details class="about" open><summary>Scope</summary><p>${esc(demoField.scope)}</p></details><details class="about"><summary>Sources consulted <span class="count">(${(demoField.sources || []).length})</span></summary><p class="hint">Cited, never copied.</p></details><details class="more"><summary>More</summary><p>${esc(demoField.why_it_matters)}</p></details>`);
  {
    // Wide tables: the reference ladder with the most standards side by side is the widest table on the site.
    const refs = ladders.filter((l) => l.kind === 'reference' && Array.isArray(l.external_standard));
    const widest = refs.sort((a, b) => b.external_standard.length - a.external_standard.length || a.id.localeCompare(b.id))[0];
    const wide = widest && h.standardsTable ? h.standardsTable(widest).replace(/<h2>[\s\S]*?<\/h2><p>[\s\S]*?<\/p>\n/, '').replace(/\n<p class="hint">[\s\S]*$/, '') : '';
    comp('c-table', 'Table: wide tables scroll inside themselves', `tableWrap(html, label, cls) · table() Markdown helper${widest ? ` · standardsTable(byId['${widest.id}'])` : ''} · .tablewrap · .stack`, `${table(['| Rung | Zone |', '|---|---|', ...fr.filter((r) => r.rung % 50 === 0 || r.rung === 80).map((r) => `| ${r.rung} | ${h.zoneOf(r.rung)} |`)])}${wide ? `<span class="ds-label">The widest table on the site: ${esc(widest.name)}, ${widest.external_standard.length} standards side by side</span>${wide}` : ''}`, 'Every table on the site sits in one .tablewrap: a region with an aria-label and tabindex="0", so keyboard users can scroll it, that scrolls sideways on its own, so the page is never wider than the screen (html and body clip any sideways overflow as a backstop). Cells keep at least size.stat-min so text is not squeezed; the first column (Rung, or the row label) stays put while the rest scrolls, with a rule beside it once scrolled. While more of the table lies to the right, its right edge fades (.tw-more, set by the site script), and the fade goes once the end is reached; on phones a "Scroll →" pill (.tw-hint, aria-hidden) sits over its top right until the reader scrolls. Tables whose rows are read one at a time and become cards on phones (ladders needing contributors and institutions, these token tables) add .stack and keep their cards on phones. tools/page-width.mjs, run in CI, fails if any sampled page is wider than a 375 px phone.');
  }
  if (h.instRowHtml && h.institutions.length) comp('c-inst', 'Institutions table row', 'instRowHtml() · instThead', `<div class="insttable tablewrap stack" role="region" tabindex="0" aria-label="Institutions table row"><table>${h.instThead}<tbody>${h.institutions.slice(0, 2).map(h.instRowHtml).join('')}</tbody></table></div>`, 'Below 640 px each row stacks as a card.');
  comp('c-totop', 'Back to top button', 'SITE_UI in site/build.mjs · .totop · icon arrow-up', `<p><button class="totop ds-totop is-on" type="button" aria-label="Back to top">${ui('arrow-up', 20)}</button></p>`, 'On every page but the Climb Card and the mentor guide (a print view), and never printed. Fixed at the bottom right, clear of the iPhone home bar and toolbar (safe-area insets), and above the page (z.menu). It appears once the reader is about one and a half screens down, and steps aside while a form button or the Field of the week close button is under it. A button with aria-label "Back to top": it scrolls smoothly to the top, or jumps there when the device asks for reduced motion, then moves focus to the logo link. Surface raised, strong border, menu shadow and the text color, so it follows light and dark; the border turns to the accent on hover. Being fixed, it never moves the page.');
  comp('c-cite', 'Citation line', `citation(byId['${demoField.id}'])`, `<p class="cite">${esc(h.citation(demoField))}</p>`);
  comp('c-quote', 'Founder quote', 'FOUNDER_FIGURE', h.FOUNDER_FIGURE);
  comp('c-trust', 'Trust band', 'trustBand()', h.trustBand());
  comp('c-made', 'Made band', 'madeBand()', h.madeBand());
  comp('c-people', 'Ladder Maintainers and expert reviewers', 'peopleStrip()', h.peopleStrip());
  comp('c-adopters', 'Adopters and backers band', 'adoptersBand()', h.adoptersBand([{ name: 'Example Academy', role: 'adopter', tagline: 'Hands-on learning since 1950.', url: 'https://example.org' }]), 'Organization cards: the banner carries the organization\'s own brand; name, tagline and link rows are its own words; the frame stays First Rungs\'. Shown with a placeholder organization (no banner, so the plain band). Then the dashed call to adopt.');
  comp('c-stats', 'Stats strip', 'STAT_LINE', h.STAT_LINE);
  comp('c-steps', 'Step strips', 'madeLine() · checkSteps()', `${h.madeLine()}${h.checkSteps()}`);
  {
    // The First Rungs app (site/app/, site/app.css, docs/FAMILY-APP.md): the components it adds to the system.
    const appIcon = (n) => ui(n, 20);
    const row = (text, facet, state) => `<li class="checkrow"><p class="cdtext"><span class="facet ${facet}">${appIcon(`facet-${facet}`)}<span class="vh">${facet}: </span></span>${esc(text)}</p>${state}</li>`;
    comp('c-app-switch', 'App: side switch', 'site/app.css .sideswitch', '<div class="sideswitch" role="group" aria-label="Side"><button type="button" aria-pressed="true">Parent</button><button type="button" aria-pressed="false">Mentor</button></div>', 'Shown in the app header when a parent has also turned on the mentor side.');
    comp('c-app-check', 'App: check rows', 'site/app.css .checklist .checkrow .state', `<ul class="checklist">${[
      row('Can say back in their own words what a familiar adult just told them.', 'head', '<div class="acts"><button class="btn primary sm" type="button">Yes, I\'ve seen this</button><button class="btn secondary sm" type="button">Not yet</button></div>'),
      row('Can tell a familiar person what happened, loud enough to be heard.', 'hands', `<span class="state parent">${appIcon('can-dos')}Checked by you</span>`),
      row('Can give a researched talk of about ten minutes that holds a group\'s attention.', 'hands', `<span class="state mentor">${appIcon('mentor-check')}Mentor-checked by Ms. Okafor</span>`),
      row('Can go on with a talk even when anxious.', 'heart', `<span class="state notyet">${appIcon('not-yet')}Not yet</span>`),
    ].join('')}</ul>`, 'Parent checks and mentor checks never look the same (docs/LEARNER-RECORD.md section 5).');
    comp('c-app-child', 'App: child card', 'site/app.css .childcard', `<ul class="stack"><li><a class="card childcard" href="#c-app-child"><span class="avatar" aria-hidden="true">W</span><span><b>Wren</b><small>Public Speaking, Robotics, Piano</small></span>${appIcon('chevron-right')}</a></li></ul>`, 'A nickname only, never a real name or photo.');
    comp('c-app-handoff', 'App: hand-off panel', 'site/app.css .handoff', '<div class="handoff"><p><b>Rung 40: Speaks prepared and off the cuff</b><br><span class="hint">6 can-dos · open until 19 Dec 2026</span></p><p class="acts"><button class="btn primary" type="button">Share the link</button><button class="btn secondary" type="button">Copy</button><button class="btn secondary" type="button">Save as a file</button></p></div>', 'How a request goes to a mentor, and a record comes back, with no server in between.');
    comp('c-app-tabs', 'App: tab bar', 'site/app.css .tabs', `<nav class="tabs" aria-label="App demo"><a href="#c-app-tabs" aria-current="page">${appIcon('can-dos')}<span>Children</span></a><a href="#c-app-tabs">${appIcon('evidence')}<span>Inbox <b class="count">1</b></span></a><a href="#c-app-tabs">${appIcon('mentor-check')}<span>Mentors</span></a><a href="#c-app-tabs">${appIcon('menu')}<span>Settings</span></a></nav>`, 'Fixed to the bottom of the screen in the app.');
  }
  comp('c-climb', 'Climb Card tile states', 'site/public/js/climb-card.js with docs/examples/*.example.json', `<span class="ds-label">Verified card, field and skill tiles</span><div class="ds-climb" data-ds-card="demo"></div><span class="ds-label">Partly verified: a check made for another nickname</span><div class="ds-climb" data-ds-card="mismatched"></div>
<script type="application/json" id="ds-card-demo">${JSON.stringify(h.cardExample).replace(/</g, '\\u003c')}</script><script type="application/json" id="ds-card-mismatched">${JSON.stringify(h.cardMismatched).replace(/</g, '\\u003c')}</script>`, 'Rendered by the real widget, checked in the browser. Tile states: Verified, Partly verified, Not checked, Expired; dots: empty, part, on.');
  const components = `
<p class="ds-src">Live examples rendered with the site's own CSS and the markup helpers in <code>site/build.mjs</code>, from real ladder files. ${COMPONENTS.length} components.</p>
<nav class="ds-cnav" aria-label="Components">${COMPONENTS.map(([id, title]) => `<a href="#${id}">${esc(title)}</a>`).join('')}</nav>
${COMPONENTS.map(([id, title, src, html, note]) => `<section class="ds-comp" id="${id}" aria-labelledby="${id}-h"><h3 id="${id}-h">${esc(title)}</h3><p class="ds-src"><code>${esc(src)}</code>${note ? ` · ${esc(note)}` : ''}</p><div class="ds-demo">${html}</div></section>`).join('\n')}`;

  // ---------- voice ----------
  const voice = `
<p class="ds-src">From <code>brand/VOICE.md</code>, as ruled. Change the voice there, not here.</p>
<h3>Do and don't</h3>${md(mdSection(VOICE, "Do and don't"), 2).replace('class="tablewrap"', 'class="tablewrap ds-tablewrap"')}
<h3>Word list</h3>${md(mdSection(VOICE, 'Word list'), 2).replace('class="tablewrap"', 'class="tablewrap ds-tablewrap"')}
<h3>Who is named, and how</h3>${md(mdSection(VOICE, 'Who is named, and how'), 2).replace('class="tablewrap"', 'class="tablewrap ds-tablewrap"')}
<h3>Defined terms</h3>${md(mdSection(VOICE, 'Defined terms'), 2)}
<h3>Other rules</h3>${md(mdSection(VOICE, 'Other rules'), 2)}`;

  const BODY = { principles, layout, rules, color, typography, spacing, radius, elevation, motion, breakpoints, icons, components, voice };
  const body = `<div class="ds">
<nav class="ds-nav" aria-label="Design system sections"><p class="ds-navtitle">Design system</p><ol>${SECTIONS.map(([id, t]) => `<li><a href="#${id}">${esc(t)}</a></li>`).join('')}</ol></nav>
<div class="ds-main">
<p class="eyebrow">Reference · not linked from the site</p><h1>First Rungs design system</h1>
<p class="lede">Every token, icon and component, built from the repository on each deploy, so it always matches the site.</p>
<p class="ds-stats"><span><b>${tokenCount.primitive}</b> primitive tokens</span><span><b>${tokenCount.semantic}</b> semantic tokens × 2 themes</span><span><b>${tokenCount.component}</b> component tokens</span><span><b>${iconCount}</b> icons</span><span><b>${COMPONENTS.length}</b> components</span></p>
${SECTIONS.map(([id, t]) => `<section class="ds-sec" id="${id}" aria-labelledby="${id}-title"><h2 id="${id}-title">${esc(t)}</h2>${BODY[id]}</section>`).join('\n')}
</div></div>`;
  return { body, counts: { tokens: tokenCount.primitive + tokenCount.semantic + tokenCount.component, ...tokenCount, icons: iconCount, components: COMPONENTS.length } };
}

// Page script: the motion demos, then the two Climb Cards through the real widget.
export const DS_JS = `
(function(){
  [].forEach.call(document.querySelectorAll('[data-ds-play]'),function(b){b.addEventListener('click',function(){b.classList.toggle('on')})});
  [].forEach.call(document.querySelectorAll('form[data-ds-demo-form]'),function(f){f.addEventListener('submit',function(e){e.preventDefault()})});
  if(window.FirstRungs)[].forEach.call(document.querySelectorAll('[data-ds-card]'),function(el){var d=document.getElementById('ds-card-'+el.getAttribute('data-ds-card'));if(d)FirstRungs.renderClimbCard(el,JSON.parse(d.textContent),{theme:'inherit'})});
})();`;
