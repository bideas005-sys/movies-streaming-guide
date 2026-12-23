#!/usr/bin/env node
/*
  Compares streaming_options in movies.js with JustWatch's US data (via TMDB)
  and prints what changed. It doesn't edit anything.

      TMDB_API_KEY=your_key node check-availability.js

  After fixing movies.js, update LAST_CHECKED and LAST_UPDATED in build.js
  and run build.js.
*/

const { moviesData } = require("./movies.js");

// Our name for a service -> JustWatch's name for it.
const SERVICES = {
  "Netflix": /^Netflix$/,
  "Hulu": /^Hulu$/,
  "Peacock": /^Peacock Premium$/,
  "Disney+": /^Disney Plus$/,
  "HBO Max": /^HBO Max$/,
  "Paramount+": /^Paramount Plus/,
  "Prime Video": /^Amazon Prime Video$/,
  "Apple TV": /^Apple TV$/,
  "Tubi": /^Tubi/,
  "Pluto TV": /^Pluto TV$/,
  "Kanopy (library card)": /^Kanopy$/
};
const STORES = { "Prime Video": /^Amazon Video$/, "Apple TV": /^Apple TV Store$/ };

// What movies.js should say, as "service|type".
function expected(us) {
  const names = (...keys) => keys.flatMap(k => us[k] || []).map(p => p.provider_name);
  const sub = names("flatrate"), free = names("free", "ads"), rent = names("rent"), buy = names("buy");
  const out = new Set();
  for (const [name, re] of Object.entries(SERVICES)) {
    const isFree = /Tubi|Pluto|Kanopy/.test(name);
    const included = (isFree ? [...free, ...sub] : sub).some(n => re.test(n));
    const store = STORES[name];
    if (included) out.add(`${name}|${isFree ? "Free" : "Subscription"}`);
    else if (store && rent.some(n => store.test(n))) out.add(`${name}|Rent / Buy`);
    else if (store && buy.some(n => store.test(n))) out.add(`${name}|Buy`);
  }
  return out;
}

async function check(m, key) {
  const res = await fetch(`https://api.themoviedb.org/3/movie/${m.tmdb_id}/watch/providers?api_key=${key}`);
  if (!res.ok) throw new Error(`${m.title}: TMDB answered ${res.status}`);
  const want = expected((await res.json()).results?.US || {});
  const have = new Set(m.streaming_options.filter(o => !/theater/i.test(o.platform)).map(o => `${o.platform}|${o.type}`));
  return {
    slug: m.slug,
    remove: [...have].filter(x => !want.has(x)),
    add: [...want].filter(x => !have.has(x))
  };
}

async function main() {
  const key = process.env.TMDB_API_KEY;
  if (!key) throw new Error("Set TMDB_API_KEY first (free key from themoviedb.org).");
  const results = [];
  for (let i = 0; i < moviesData.length; i += 10) {
    results.push(...await Promise.all(moviesData.slice(i, i + 10).map(m => check(m, key))));
  }
  const changed = results.filter(r => r.add.length || r.remove.length);
  for (const r of changed) {
    console.log(r.slug);
    r.remove.forEach(x => console.log(`  - ${x.replace("|", " (")})`));
    r.add.forEach(x => console.log(`  + ${x.replace("|", " (")})`));
  }
  console.log(`${moviesData.length} movies checked, ${changed.length} with changes`);
}

main().catch(e => { console.error(e.message); process.exit(1); });
