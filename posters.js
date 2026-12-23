#!/usr/bin/env node
/*
  Looks up the poster for any movie in movies.js that doesn't have one yet
  and writes it into movies.js. Run it after adding a movie, before build.js:

      TMDB_API_KEY=your_key node posters.js
*/

const fs = require("fs");
const path = require("path");
const { moviesData } = require("./movies.js");

async function main() {
  const missing = moviesData.filter(m => !m.poster);
  if (!missing.length) return console.log("Every movie already has a poster.");
  const key = process.env.TMDB_API_KEY;
  if (!key) throw new Error("Set TMDB_API_KEY first (free key from themoviedb.org).");

  const file = path.join(__dirname, "movies.js");
  let src = fs.readFileSync(file, "utf8");
  for (const m of missing) {
    const res = await fetch(`https://api.themoviedb.org/3/movie/${m.tmdb_id}?api_key=${key}&language=en-US`);
    if (!res.ok) throw new Error(`${m.title}: TMDB answered ${res.status}`);
    const d = await res.json();
    if (!d.poster_path) { console.log(`${m.title}: no poster on TMDB`); continue; }
    const line = `    tmdb_id: ${m.tmdb_id},\n`;
    if (src.split(line).length !== 2) throw new Error(`${m.title}: expected exactly one "tmdb_id: ${m.tmdb_id}," line in movies.js`);
    src = src.replace(line, () => `${line}    poster: "${d.poster_path}",\n`);
    console.log(`${m.title}: found "${d.title}" (${(d.release_date || "").slice(0, 4)})`);
  }
  fs.writeFileSync(file, src);
}

main().catch(e => { console.error(e.message); process.exit(1); });
