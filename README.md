# Movies Streaming Guide (StreamScope)

Static site at https://moviesstreamingguide.online that shows where movies are streaming in the US.

## Adding or changing a movie

1. Edit `movies.js` (copy an existing entry and change the fields).
2. Run `node build.js`.

That rebuilds:
- `movies/<slug>.html`, one page per movie with Movie, FAQ and breadcrumb schema
- the movie grid and genre list on `index.html`
- `sitemap.xml`

Update `LAST_CHECKED` at the top of `build.js` when you re-check availability.

The other pages (blog posts, about, contact, privacy, terms) are plain HTML you can edit directly.
Old `movie.html?slug=...` links redirect to the new movie pages.
