# News posts

Short updates shown at [firstrungs.org/news](https://firstrungs.org/news/) and in its Atom feed (`/news/feed.xml`).

- One file per post: `YYYY-MM-DD-slug.md` (lowercase letters, digits and hyphens). The page is `/news/<slug>/`.
- Front matter: `title`, `date` (the same `YYYY-MM-DD` as the file name) and `summary` (one sentence, shown on the list and in share previews).
- A few short paragraphs in plain words. Link to the pages that changed. Facts only: what shipped and where to find it, no counts that go stale, no claims about reviews or endorsements that have not happened.
- Nothing about any child, and nothing sent in Jordan's name: launch announcements go through `ops/FOR-JORDAN.md`.
- `npm test` (tests/news.test.mjs) checks every post; `node site/build.mjs` builds the pages.
