// /news/: short updates, one Markdown file per post in docs/news/ (docs/SITE-PLAN.md).
// File name: YYYY-MM-DD-slug.md. Front matter: title, date (YYYY-MM-DD, same as the file name), summary.
// The page URL is /news/<slug>/ (the date is dropped from the URL, kept on the page).
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const NAME = /^(\d{4}-\d{2}-\d{2})-([a-z0-9]+(?:-[a-z0-9]+)*)\.md$/;
const iso = (d) => (d instanceof Date ? d.toISOString().slice(0, 10) : String(d ?? ''));

// Returns posts newest first; throws with a clear message on any malformed file.
export function loadNews(dir) {
  if (!fs.existsSync(dir)) return [];
  const posts = [];
  for (const f of fs.readdirSync(dir).sort()) {
    if (!f.endsWith('.md') || f.toUpperCase() === 'README.MD') continue;
    const m = NAME.exec(f);
    if (!m) throw new Error(`docs/news/${f}: name must be YYYY-MM-DD-slug.md (lowercase, hyphens)`);
    const g = matter(fs.readFileSync(path.join(dir, f), 'utf8'));
    const date = iso(g.data.date);
    for (const k of ['title', 'summary']) if (typeof g.data[k] !== 'string' || !g.data[k].trim()) throw new Error(`docs/news/${f}: front matter needs a ${k}`);
    if (date !== m[1]) throw new Error(`docs/news/${f}: date ${date || '(missing)'} must match the file name (${m[1]})`);
    if (Number.isNaN(Date.parse(`${date}T00:00:00Z`))) throw new Error(`docs/news/${f}: date ${date} is not a real date`);
    if (!g.content.trim()) throw new Error(`docs/news/${f}: the post has no text`);
    posts.push({ file: f, slug: m[2], date, title: g.data.title.trim(), summary: g.data.summary.trim(), body: g.content });
  }
  const seen = new Set();
  for (const p of posts) { if (seen.has(p.slug)) throw new Error(`docs/news: two posts use the slug "${p.slug}"`); seen.add(p.slug); }
  return posts.sort((a, b) => (a.date === b.date ? a.slug.localeCompare(b.slug) : b.date.localeCompare(a.date)));
}

export const newsDate = (d) => new Date(`${d}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

// Atom feed (RFC 4287) for feed readers. `esc` is the site's HTML/XML escaper; `html(p)` renders a post body.
export function newsAtom(posts, { site, esc, html }) {
  const updated = posts.length ? `${posts[0].date}T00:00:00Z` : '2026-12-04T00:00:00Z';
  const entry = (p) => `<entry><title>${esc(p.title)}</title><link href="${site}/news/${p.slug}/"/><id>${site}/news/${p.slug}/</id><published>${p.date}T00:00:00Z</published><updated>${p.date}T00:00:00Z</updated><summary>${esc(p.summary)}</summary><content type="html">${esc(html(p))}</content></entry>`;
  return `<?xml version="1.0" encoding="utf-8"?>\n<feed xmlns="http://www.w3.org/2005/Atom"><title>First Rungs news</title><link href="${site}/news/"/><link rel="self" href="${site}/news/feed.xml"/><id>${site}/news/</id><updated>${updated}</updated><author><name>First Rungs</name></author>\n${posts.map(entry).join('\n')}\n</feed>\n`;
}
