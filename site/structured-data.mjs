// schema.org structured data (JSON-LD) for search engines (Site & Repo, 23 Dec 2026).
// The home page describes the site and First Rungs; each ladder page describes the ladder as a free learning
// resource under CC BY 4.0, with its version, review status (Draft stays Draft) and rungs; each rung page lists
// its can-dos as what it teaches; ladder, rung and mentor-guide pages carry a breadcrumb trail. Facts come from
// the same ladder files as the visible page and say nothing the page does not. Nothing here loads anything:
// "https://schema.org" is a vocabulary name, not a request, and the CSP leaves application/ld+json alone because
// it never runs. No ages, no data about anyone. Apache-2.0.

export const SITE_URL = 'https://firstrungs.org';
export const CONTENT_LICENSE = 'https://creativecommons.org/licenses/by/4.0/';
const CONTEXT = 'https://schema.org';
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export const ORG = { '@type': 'Organization', name: 'First Rungs', url: `${SITE_URL}/` };
export const STATUS = { draft: 'Draft', 'under-review': 'Under review', 'expert-reviewed': 'Expert reviewed' };

// "7 Dec 2026" or "7 December 2026" → "2026-12-07"; anything else → "".
export function isoDate(s) {
  const m = String(s || '').match(/^(\d{1,2}) ([A-Z][a-z]+) (\d{4})$/);
  if (!m) return '';
  const mi = MONTHS.findIndex((x) => x === m[2] || x.slice(0, 3) === m[2]);
  if (mi < 0) return '';
  const d = Number(m[1]);
  if (d < 1 || d > 31) return '';
  return `${m[3]}-${String(mi + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

// Site-relative path → absolute URL with the trailing slash the site uses.
export const abs = (p) => `${SITE_URL}${p.startsWith('/') ? p : `/${p}`}`;

// A <script type="application/ld+json"> block. "<" is written as \u003c so ladder text can never close the
// script element; the JSON parses to the same strings.
export function ldScript(obj) {
  const json = JSON.stringify({ '@context': CONTEXT, ...obj }).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
  return `\n<script type="application/ld+json">${json}</script>`;
}

// [[name, path], …]; the last item is the page itself and may have no path.
export function breadcrumbs(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, ...(p ? { item: abs(p) } : {}) })),
  };
}

export function siteLd({ description }) {
  return {
    '@graph': [
      { ...ORG, '@id': `${SITE_URL}/#org`, description },
      { '@type': 'WebSite', '@id': `${SITE_URL}/#site`, name: 'First Rungs', url: `${SITE_URL}/`, description, inLanguage: 'en', publisher: { '@id': `${SITE_URL}/#org` } },
    ],
  };
}

const kindLabel = (l) => (l.kind === 'reference' ? `Reference ${l.size === 'skill' ? 'skill' : 'field'} ladder` : `${l.size === 'skill' ? 'Skill' : 'Field'} ladder`);
const common = (l) => ({
  inLanguage: 'en',
  isAccessibleForFree: true,
  license: CONTENT_LICENSE,
  creativeWorkStatus: STATUS[l.status] || 'Draft',
  publisher: ORG,
});

// rungs: [{ key, title }] in ladder order; updated: the page's "Last updated" text.
export function ladderLd(l, { rungs = [], updated = '', family = '' } = {}) {
  const url = abs(`/ladders/${l.id}/`);
  const mod = isoDate(updated);
  return {
    '@type': 'LearningResource',
    '@id': url,
    name: l.name,
    description: String(l.summary || '').trim(),
    url,
    learningResourceType: kindLabel(l),
    ...(family ? { about: { '@type': 'Thing', name: family } } : {}),
    version: String(l.version || ''),
    ...(mod ? { dateModified: mod } : {}),
    ...common(l),
    encoding: { '@type': 'MediaObject', contentUrl: abs(`/feed/v1/ladders/${l.id}.json`), encodingFormat: 'application/json' },
    hasPart: rungs.map((r) => ({ '@type': 'LearningResource', name: r.title, url: abs(`/ladders/${l.id}/${r.key}/`) })),
  };
}

// canDos: the rung's can-do texts (none on reference ladders).
export function rungLd(l, r, { summary = '', canDos = [] } = {}) {
  const url = abs(`/ladders/${l.id}/${r.key}/`);
  return {
    '@type': 'LearningResource',
    '@id': url,
    name: `${l.name}: ${r.title}`,
    ...(summary ? { description: String(summary).trim() } : {}),
    url,
    learningResourceType: l.size === 'skill' ? 'Skill ladder rung' : 'Field ladder rung',
    ...(canDos.length ? { teaches: canDos } : {}),
    isPartOf: { '@type': 'LearningResource', '@id': abs(`/ladders/${l.id}/`), name: l.name },
    version: String(l.version || ''),
    ...common(l),
  };
}

// Every JSON-LD block in a page, parsed (for tests and the review).
export function ldBlocks(html) {
  return [...String(html).matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
}
