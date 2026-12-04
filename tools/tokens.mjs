// Design tokens: brand/tokens.json → CSS custom properties, used by site/build.mjs.
// Usage: node tools/tokens.mjs            → prints token counts per tier
//        node tools/tokens.mjs --css      → prints the generated CSS
// Apache-2.0.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const TOKENS_FILE = path.join(root, 'brand', 'tokens.json');

const isLeaf = (o) => o && typeof o === 'object' && '$value' in o;
// Walk a token group, yielding [pathArray, value] for every leaf; keys starting with $ are metadata.
function* leaves(obj, trail = []) {
  for (const [k, v] of Object.entries(obj || {})) {
    if (k.startsWith('$')) continue;
    if (isLeaf(v)) yield [[...trail, k], String(v.$value)];
    else if (v && typeof v === 'object') yield* leaves(v, [...trail, k]);
  }
}

export function loadTokens(file = TOKENS_FILE) {
  const t = JSON.parse(fs.readFileSync(file, 'utf8'));
  const primitive = new Map([...leaves(t.primitive)].map(([p, v]) => [p.join('.'), v]));
  const themes = {};
  for (const theme of ['light', 'dark']) themes[theme] = new Map([...leaves(t.semantic?.[theme])].map(([p, v]) => [p.join('-'), v]));
  const component = new Map([...leaves(t.component)].map(([p, v]) => [p.join('-'), v]));
  return { primitive, themes, component };
}

// CSS custom property names: primitives --color-ink-900, semantic --bg, component --button-primary-bg.
export const primitiveVar = (p) => `--${p.replace(/\./g, '-')}`;
const REF = /\{([^}]+)\}/g;

// Turn a token value into CSS: references become var(--…) so the theme can switch at runtime.
function toCss(value, tokens, where) {
  return value.replace(REF, (m, ref) => {
    if (ref.startsWith('semantic.')) {
      const k = ref.slice(9);
      if (!tokens.themes.light.has(k)) throw new Error(`${where}: unknown semantic token {${ref}}`);
      return `var(--${k})`;
    }
    if (ref.startsWith('component.')) {
      const k = ref.slice(10).replace(/\./g, '-');
      if (!tokens.component.has(k)) throw new Error(`${where}: unknown component token {${ref}}`);
      return `var(--${k})`;
    }
    if (!tokens.primitive.has(ref)) throw new Error(`${where}: unknown primitive token {${ref}}`);
    return `var(${primitiveVar(ref)})`;
  });
}

// Resolve a value all the way down to a literal (for contrast tests and media queries).
export function resolve(value, tokens, theme = 'light', depth = 0) {
  if (depth > 20) throw new Error(`token reference loop at ${value}`);
  return value.replace(REF, (m, ref) => {
    let v;
    if (ref.startsWith('semantic.')) v = tokens.themes[theme].get(ref.slice(9));
    else if (ref.startsWith('component.')) v = tokens.component.get(ref.slice(10).replace(/\./g, '-'));
    else v = tokens.primitive.get(ref);
    if (v === undefined) throw new Error(`unknown token {${ref}}`);
    return resolve(v, tokens, theme, depth + 1);
  });
}
export const semantic = (name, theme, tokens = loadTokens()) => {
  const v = tokens.themes[theme].get(name);
  if (v === undefined) throw new Error(`unknown semantic token ${name}`);
  return resolve(v, tokens, theme);
};

export function counts(tokens = loadTokens()) {
  return { primitive: tokens.primitive.size, semantic: tokens.themes.light.size, semanticValues: tokens.themes.light.size + tokens.themes.dark.size, component: tokens.component.size };
}

// Every custom property the generated CSS defines.
export function definedVars(tokens = loadTokens()) {
  return new Set([
    ...[...tokens.primitive.keys()].map(primitiveVar),
    ...[...tokens.themes.light.keys()].map((k) => `--${k}`),
    ...[...tokens.component.keys()].map((k) => `--${k}`),
  ]);
}

export function tokensCss(tokens = loadTokens()) {
  const { light, dark } = tokens.themes;
  const missing = [...light.keys()].filter((k) => !dark.has(k)).concat([...dark.keys()].filter((k) => !light.has(k)));
  if (missing.length) throw new Error(`semantic tokens must have light and dark values: ${missing.join(', ')}`);
  const clash = [...tokens.component.keys()].filter((k) => light.has(k) || tokens.primitive.has(k.replace(/-/g, '.')));
  if (clash.length) throw new Error(`component tokens clash with semantic names: ${clash.join(', ')}`);
  const decl = (name, v) => name === '--color-scheme' ? `color-scheme:${v};` : `${name}:${v};`;
  const themeBlock = (m, theme) => [...m].map(([k, v]) => decl(`--${k}`, toCss(v, tokens, `semantic.${theme}.${k}`))).join('');
  const prim = [...tokens.primitive].map(([k, v]) => `${primitiveVar(k)}:${toCss(v, tokens, k)};`).join('');
  const comp = [...tokens.component].map(([k, v]) => `--${k}:${toCss(v, tokens, `component.${k}`)};`).join('');
  return [
    '/* Generated from brand/tokens.json by tools/tokens.mjs. Do not edit by hand. */',
    `:root{${prim}}`,
    `:root,[data-theme="light"]{${themeBlock(light, 'light')}}`,
    `@media (prefers-color-scheme: dark){:root:not([data-theme="light"]){${themeBlock(dark, 'dark')}}}`,
    `[data-theme="dark"]{${themeBlock(dark, 'dark')}}`,
    `:root{${comp}}`,
  ].join('\n');
}

// Site CSS may use token(path.to.primitive) where custom properties cannot go (media queries).
export function applyPlaceholders(css, tokens = loadTokens()) {
  return css.replace(/token\(([a-z0-9.-]+)\)/gi, (m, ref) => resolve(`{${ref}}`, tokens));
}

// Theme-aware SVG: ink → currentColor, Rung Green → var(--accent-icon), and the other chart colors
// to their semantic tokens. Works for any icon drawn to brand/ICONS.md (icons/, icons/ui/) and for article charts.
// Presentation attributes cannot hold var(), so colors move into the element's style attribute.
export const SVG_COLOR_MAP = {
  '#14181f': 'currentColor',
  '#0b7a53': 'var(--accent-icon)',
  '#fff': 'var(--chart-bg)',
  '#ffffff': 'var(--chart-bg)',
  '#5b6370': 'var(--text-muted)',
  '#8a929c': 'var(--chart-axis)',
  '#8a929e': 'var(--chart-axis)',
};
export function themeSvg(svg) {
  return String(svg)
    .replace(/<\?xml[^>]*>\s*/, '')
    .replace(/<([a-zA-Z][\w:-]*)(\s[^<>]*?)?(\/?)>/g, (tag, name, attrs = '', self) => {
      if (!attrs) return tag;
      const moved = [];
      let rest = attrs.replace(/\s(fill|stroke|stop-color|color)="(#[0-9a-fA-F]{3,8})"/g, (m, prop, hex) => {
        const to = SVG_COLOR_MAP[hex.toLowerCase()];
        if (!to) return m;
        if (to === 'currentColor') return ` ${prop}="currentColor"`;
        moved.push(`${prop}:${to}`);
        return '';
      });
      if (!moved.length) return `<${name}${rest}${self}>`;
      if (/\sstyle="/.test(rest)) rest = rest.replace(/\sstyle="([^"]*)"/, (m, s) => ` style="${s.replace(/;?\s*$/, ';')}${moved.join(';')}"`);
      else rest += ` style="${moved.join(';')}"`;
      return `<${name}${rest}${self}>`;
    });
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const t = loadTokens();
  if (process.argv.includes('--css')) console.log(tokensCss(t));
  else { const c = counts(t); console.log(`tokens: ${c.primitive} primitive, ${c.semantic} semantic (×2 themes = ${c.semanticValues} values), ${c.component} component`); }
}
