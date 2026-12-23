# Movies Streaming Guide (StreamScope)

Static site at https://moviesstreamingguide.online that shows where movies are streaming in the US.

## Adding or changing a movie

1. Edit `movies.js` (copy an existing entry and change the fields).
2. Run `TMDB_API_KEY=your_key node posters.js` to fill in the poster (only needed for new movies).
3. Run `node build.js`.

That rebuilds:
- `movies/<slug>.html`, one page per movie with Movie, FAQ and breadcrumb schema
- the movie grid and genre list on `index.html`
- the service and genre pages set up in `lists.js`, and `404.html`
- the footer and icon/stylesheet links on the hand-written pages
- `sitemap.xml`

Update `LAST_CHECKED` at the top of `build.js` when you re-check availability, and `LAST_UPDATED` whenever page content changes.

The other pages (blog posts, about, contact, privacy, terms) are plain HTML you can edit directly.
Old `movie.html?slug=...` links redirect to the new movie pages.

## Checking availability

`TMDB_API_KEY=your_key node check-availability.js` lists every movie whose services have changed. Do this about once a month.

## Styles

`styles.css` is a compiled Tailwind file. If you use a class that isn't in it yet, rebuild it after `node build.js`:

```bash
npx tailwindcss@3.4.19 -c tailwind.config.js -i styles.src.css -o styles.css --minify
```
