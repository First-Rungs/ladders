// Fails if the site's CSS uses a raw color or px value instead of a design token,
// or names a custom property that brand/tokens.json does not define.
// Usage: node tools/check-tokens.mjs   (also run by npm test). Apache-2.0.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadTokens, definedVars, applyPlaceholders } from './tokens.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const SITE_CSS = path.join(root, 'site', 'styles.css');
export const BUILD = path.join(root, 'site', 'build.mjs');
// Other site style sheets held to the same rule (the Climb Card widget's sheet, the /design-system/ page's sheet).
export const EXTRA_CSS = [path.join(root, 'site', 'climb-card.css'), path.join(root, 'site', 'design-system.css'), path.join(root, 'site', 'app.css'), path.join(root, 'site', 'portal', 'portal.css')];

// Other files that write markup with inline styles: the /design-system/ and questionnaire page builders, the app.
export const MARKUP = ['site/design-system.mjs', 'site/questionnaire.mjs', 'site/compare.mjs', 'site/public/js/compare.js', 'site/app/app.js', 'site/portal/portal.js', 'site/portal/core.js', 'site/portal/check.js', 'site/portal/improve.js', 'site/portal/family.js', 'site/portal/decide.js'].map((f) => path.join(root, f));

const RAW = [
  [/#[0-9a-fA-F]{3,8}\b/g, 'raw hex color'],
  [/(?<![\w.-])-?\d*\.?\d+px\b/g, 'raw px value'],
  [/\b(?:rgba?|hsla?|hwb|lab|lch|oklch|oklab)\(/g, 'raw color function'],
];
// Per-element custom properties set by the build (positions on the rung track), not tokens.
export const LOCAL_VARS = ['--at', '--fill'];
const lineOf = (text, i) => text.slice(0, i).split('\n').length;

export function scanCss(css, label, { tokens = loadTokens(), allowVars = LOCAL_VARS } = {}) {
  const errors = [];
  const text = css.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '));
  for (const [re, what] of RAW) for (const m of text.matchAll(re)) errors.push(`${label}:${lineOf(text, m.index)}: ${what} "${m[0]}"; use a token from brand/tokens.json`);
  const defined = definedVars(tokens);
  for (const m of text.matchAll(/(--[a-z0-9-]+)\s*:/gi)) defined.add(m[1]);
  for (const v of allowVars) defined.add(v);
  for (const m of text.matchAll(/var\(\s*(--[a-z0-9-]+)/gi)) if (!defined.has(m[1])) errors.push(`${label}:${lineOf(text, m.index)}: var(${m[1]}) is not a token`);
  for (const m of text.matchAll(/token\(([a-z0-9.-]+)\)/gi)) { try { applyPlaceholders(m[0], tokens); } catch { errors.push(`${label}:${lineOf(text, m.index)}: token(${m[1]}) is not a primitive token`); } }
  return errors;
}

export function checkTokens({ cssFile = SITE_CSS, buildFile = BUILD } = {}) {
  const tokens = loadTokens();
  const errors = scanCss(fs.readFileSync(cssFile, 'utf8'), path.relative(root, cssFile), { tokens });
  if (cssFile === SITE_CSS) for (const f of EXTRA_CSS) if (fs.existsSync(f)) errors.push(...scanCss(fs.readFileSync(f, 'utf8'), path.relative(root, f), { tokens }));
  // Inline style attributes (either quote) written by the build, the page builders and the app count as site CSS too.
  const build = fs.readFileSync(buildFile, 'utf8');
  for (const file of [buildFile, ...(buildFile === BUILD ? MARKUP : [])]) {
    if (!fs.existsSync(file)) continue;
    const src = file === buildFile ? build : fs.readFileSync(file, 'utf8');
    for (const m of src.matchAll(/style=(?:"([^"]*)"|'([^']*)')/g)) {
      const at = path.relative(root, file) + ':' + lineOf(src, m.index);
      errors.push(...scanCss(m[1] ?? m[2], at, { tokens }));
    }
  }
  if (/const CSS = `[^`]*#[0-9a-fA-F]{3,8}/.test(build)) errors.push('site/build.mjs: keep site CSS in site/styles.css');
  return errors;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const errors = checkTokens();
  if (errors.length) { console.error(errors.join('\n')); console.error(`\n${errors.length} token problem(s).`); process.exit(1); }
  console.log('Site CSS uses design tokens only.');
}
