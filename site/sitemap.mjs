// /sitemap.xml with <lastmod> where the site knows when a page's content last changed (sitemaps.org protocol 0.9).
// Search engines use lastmod only while it is accurate, so a page gets one only from a dated source:
// - a ladder's pages (the ladder, its rungs, mentor guide and review form) take the date of the ladder's newest
//   CHANGELOG.md entry, and only when that newest heading carries a date and the ladder's current version
//   ("## 1.0.2 (20 Dec 2026)" for version 1.0.2); an undated newest entry, or a version bump with no changelog
//   entry, would give a date older than the change, so then there is none;
// - opportunities pages come from articles/, which carry no exact date, so they get none;
// - a news post takes its date, and /news/ its newest post's.
// Every other page is listed without lastmod; the build date is not a content date. Apache-2.0.
import { isoDate } from './structured-data.mjs';

const DATE = /(\d{1,2} [A-Z][a-z]+ \d{4})/;

// The ISO date (YYYY-MM-DD) of a changelog's newest entry, or '' when that entry has no date or, given a
// version, does not name it. `changelog` is CHANGELOG.md without its "# Changelog" title.
export function newestChangelogDate(changelog, version) {
  const head = String(changelog || '').match(/^##\s.*$/m);
  if (!head) return '';
  if (version && !new RegExp(`(^|[^\\d.])${String(version).replace(/\./g, '\\.')}([^\\d.]|$)`).test(head[0].slice(2))) return '';
  const m = head[0].match(DATE);
  return m ? isoDate(m[1]) : '';
}

// path (relative to the site root, no slashes at either end; '' is the home page) → YYYY-MM-DD, or ''.
// A date after `today` (the build's UTC date), as from a typo in a changelog heading, is dropped: lastmod is never in the future.
export function lastmodFinder({ ladders = [], posts = [], today = new Date().toISOString().slice(0, 10) } = {}) {
  const past = (d) => (d && d <= today ? d : '');
  const byLadder = new Map(ladders.map((l) => [l.id, past(newestChangelogDate(l.changelog, l.version))]));
  const byPost = new Map(posts.map((p) => [p.slug, past(p.date)]));
  const newestPost = [...byPost.values()].reduce((d, p) => (p > d ? p : d), '');
  return (rel) => {
    const seg = rel.split('/').filter(Boolean);
    if (seg[0] === 'ladders' && seg.length >= 2 && byLadder.has(seg[1])) return seg[2] === 'opportunities' ? '' : byLadder.get(seg[1]);
    if (seg[0] === 'news' && seg.length === 1) return newestPost;
    if (seg[0] === 'news' && seg.length === 2) return byPost.get(seg[1]) || '';
    return '';
  };
}

// urls: [{ loc, rel }]; esc: the site's XML escaper.
export function sitemapXml(urls, lastmodFor, esc) {
  const rows = urls.map(({ loc, rel }) => {
    const d = lastmodFor(rel);
    return `<url><loc>${esc(loc)}</loc>${/^\d{4}-\d{2}-\d{2}$/.test(d) ? `<lastmod>${d}</lastmod>` : ''}</url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows.join('\n')}\n</urlset>\n`;
}
