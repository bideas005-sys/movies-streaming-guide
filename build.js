#!/usr/bin/env node
/*
  Builds the movie pages for moviesstreamingguide.online.

  Run it after you change movies.js:

      node build.js

  It writes:
    - movies/<slug>.html  one page per movie, with Movie, FAQ and breadcrumb schema
    - the movie grid on index.html (between the MOVIES:START and MOVIES:END comments)
    - <list>.html  the service and genre pages set up in lists.js
    - 404.html
    - the shared <head> links and footer on the hand-written pages
    - sitemap.xml

  No packages to install. Any recent version of Node works.
  If you use new Tailwind classes, rebuild styles.css too (see README.md).
*/

const fs = require("fs");
const path = require("path");
const { moviesData, SITE_DOMAIN } = require("./movies.js");
const lists = require("./lists.js");

const SITE = SITE_DOMAIN;
const SITE_NAME = "StreamScope";
const LAST_CHECKED = "2026-12-23"; // when we last checked availability
const LAST_UPDATED = "2026-12-23"; // when page content last changed (sitemap lastmod)
const OG_IMAGE = `${SITE}/og-image.png`;
const TMDB_IMG = "https://image.tmdb.org/t/p";

// ---------- helpers ----------

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function prettyDate(iso) {
  const d = new Date(iso + "T12:00:00Z");
  return d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
}

function isoDuration(runtime) {
  const mins = parseInt(runtime, 10);
  if (!mins) return undefined;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return `PT${h ? h + "H" : ""}${m ? m + "M" : ""}`;
}

function jsonLd(obj) {
  // Escape "<" so a stray "</script>" in data can never close the tag.
  return `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, "\\u003c")}</script>`;
}

function trimTo(s, max) {
  if (s.length <= max) return s;
  const cut = s.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ")) + "…";
}

// Amazon and Apple have a public search page, so send people to the movie
// rather than the store's front page.
function watchUrl(o, m) {
  const q = encodeURIComponent(m.title);
  if (o.platform === "Prime Video") return `https://www.amazon.com/s?k=${q}&i=instant-video`;
  if (o.platform === "Apple TV") return `https://tv.apple.com/us/search?term=${q}`;
  return o.url;
}

// src, srcset and sizes for a poster. Real URLs in the HTML, so search engines
// and visitors without JavaScript get the right image.
function posterAttrs(m, sizes) {
  if (!m.poster) throw new Error(`${m.title} has no poster. Run posters.js first (see README.md).`);
  const url = w => `${TMDB_IMG}/w${w}${m.poster}`;
  return `src="${url(500)}" srcset="${[342, 500, 780].map(w => `${url(w)} ${w}w`).join(", ")}" sizes="${sizes}"`;
}

function joinNames(names) {
  if (names.length < 2) return names.join("");
  return names.slice(0, -1).join(", ") + " and " + names[names.length - 1];
}

// ---------- shared layout (also used for the hand-written pages) ----------

const HEAD_LINKS = `<link rel="icon" href="/favicon.ico" sizes="48x48" />
  <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
  <link rel="stylesheet" href="/styles.css" />`;

// Opens the connection to the poster server early on pages that show posters.
const PRECONNECT = `  <link rel="preconnect" href="https://image.tmdb.org" />`;

function head({ title, description, urlPath, ogType = "website", schema = [], extra = "", noindex = false }) {
  const url = SITE + urlPath;
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <!-- Google tag (gtag.js) -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-574LMNMJZL"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-574LMNMJZL');
  </script>

  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="google-site-verification" content="T6v5L-DdMRQK6-M8F__DLtKP-XMXHTY8t9Mjw5UzQko" />

  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <meta name="robots" content="${noindex ? "noindex, follow" : "index, follow, max-image-preview:large"}" />
  <link rel="canonical" href="${url}" />

  <meta property="og:type" content="${ogType}" />
  <meta property="og:site_name" content="${SITE_NAME}" />
  <meta property="og:locale" content="en_US" />
  <meta property="og:url" content="${url}" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:image" content="${OG_IMAGE}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(title)}" />
  <meta name="twitter:description" content="${esc(description)}" />
  <meta name="twitter:image" content="${OG_IMAGE}" />
  <meta name="theme-color" content="#020617" />
${extra}
  ${HEAD_LINKS}
  ${schema.map(jsonLd).join("\n  ")}
</head>`;
}

function header(active = "") {
  const link = (href, label, key) =>
    `<a href="${href}" class="${active === key ? "text-amber-400 font-semibold" : "hover:text-amber-400"} transition"${active === key ? ' aria-current="page"' : ""}>${label}</a>`;
  return `<body class="bg-slate-950 text-slate-100 min-h-screen flex flex-col font-sans">

  <header class="border-b border-slate-800 bg-slate-900/90 sticky top-0 z-50 backdrop-blur">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-20">
      <a href="/" class="flex items-center gap-3 group" aria-label="StreamScope home">
        <div class="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 group-hover:bg-amber-500/20 transition">
          <svg class="w-5 h-5 fill-current ml-0.5" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
        </div>
        <span class="text-xl font-extrabold tracking-tight text-white">Stream<span class="text-amber-400">Scope</span></span>
      </a>

      <nav aria-label="Main navigation" class="hidden md:flex items-center space-x-6 text-sm font-medium text-slate-300">
        ${link("/", "Movies", "home")}
        ${link("/blog.html", "Guides", "blog")}
        ${link("/about.html", "About", "about")}
        ${link("/contact.html", "Contact", "contact")}
      </nav>

      <a href="/blog.html" class="md:hidden text-sm font-semibold text-amber-400">Guides</a>
    </div>
  </header>
`;
}

function footer() {
  return `
  <footer class="bg-slate-950 border-t border-slate-800 mt-16 text-slate-400 text-sm">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 pb-10 border-b border-slate-800">
        <div>
          <a href="/" class="text-lg font-extrabold text-white flex items-center gap-3 mb-3">
            <span class="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <svg class="w-4 h-4 fill-current ml-0.5" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
            </span>
            <span>StreamScope</span>
          </a>
          <p class="text-xs text-slate-400 leading-relaxed">
            We look up where movies are streaming in the US so you don't have to open five apps to find out.
          </p>
        </div>
        <div>
          <p class="text-amber-400 font-bold mb-3 uppercase tracking-wider text-xs">Site</p>
          <ul class="space-y-2">
            <li><a href="/" class="hover:text-white transition">All movies</a></li>
            <li><a href="/blog.html" class="hover:text-white transition">Streaming guides</a></li>
            <li><a href="/about.html" class="hover:text-white transition">About us</a></li>
            <li><a href="/contact.html" class="hover:text-white transition">Contact</a></li>
          </ul>
        </div>
        <div>
          <p class="text-amber-400 font-bold mb-3 uppercase tracking-wider text-xs">Browse</p>
          <ul class="space-y-2">
${lists.map(l => `            <li><a href="/${l.slug}.html" class="hover:text-white transition">${esc(l.label)}</a></li>`).join("\n")}
          </ul>
        </div>
        <div>
          <p class="text-amber-400 font-bold mb-3 uppercase tracking-wider text-xs">Legal</p>
          <ul class="space-y-2">
            <li><a href="/privacy.html" class="hover:text-white transition">Privacy policy</a></li>
            <li><a href="/terms.html" class="hover:text-white transition">Terms &amp; disclaimer</a></li>
          </ul>
        </div>
        <div>
          <p class="text-amber-400 font-bold mb-3 uppercase tracking-wider text-xs">Good to know</p>
          <p class="text-xs text-slate-400 leading-relaxed">
            We don't host or stream any videos. Every link goes to an official service. Availability is for the US and can change without notice.
          </p>
        </div>
      </div>
      <div class="pt-8 text-center text-xs text-slate-500">
        &copy; 2026 StreamScope, moviesstreamingguide.online. Movie data and posters from <a href="https://www.themoviedb.org/" rel="noopener" class="hover:text-slate-300 underline">TMDB</a>. Streaming availability from <a href="https://www.justwatch.com/" rel="noopener" class="hover:text-slate-300 underline">JustWatch</a>.
      </div>
    </div>
  </footer>
`;
}

const ORG = {
  "@type": "Organization",
  "@id": `${SITE}/#organization`,
  name: SITE_NAME,
  url: `${SITE}/`,
  logo: { "@type": "ImageObject", url: `${SITE}/logo.png`, width: 512, height: 512 }
};

function breadcrumb(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: SITE + it.path
    }))
  };
}

// Guides to link from a movie's page.
const MOVIE_GUIDES = [
  {
    path: "/dune-movies-in-order.html",
    label: "Dune movies in order",
    movies: ["dune", "dune-part-two", "dune-part-three"]
  },
  {
    path: "/what-to-watch-before-avengers-doomsday.html",
    label: "What to watch before Avengers: Doomsday",
    movies: ["avengers-doomsday", "avengers-endgame", "avengers-infinity-war", "the-avengers", "black-panther", "deadpool-and-wolverine", "spider-man-no-way-home", "spider-man-brand-new-day"]
  }
];

// ---------- movie pages ----------

function platformList(m) {
  return joinNames(m.streaming_options.map(o => o.platform));
}

function movieFaq(m) {
  const subs = m.streaming_options.filter(o => o.type === "Subscription").map(o => o.platform);
  const rent = m.streaming_options.filter(o => /rent|buy/i.test(o.type)).map(o => o.platform);
  const theaters = m.streaming_options.some(o => /theater/i.test(o.platform));
  const qa = [];

  if (theaters) {
    qa.push([`Is ${m.title} streaming yet?`,
      `Not yet. When we last checked on ${prettyDate(LAST_CHECKED)}, ${m.title} was only showing in theaters. We'll add the streaming service here as soon as it's announced.`]);
  } else {
    qa.push([`Where can I watch ${m.title}?`,
      `As of ${prettyDate(LAST_CHECKED)}, you can watch ${m.title} in the US on ${platformList(m)}.`]);
  }
  if (subs.length) {
    qa.push([`Can I watch ${m.title} with a subscription?`,
      `Yes. It's included with ${/^[AEIOU]|^HBO/.test(subs[0]) ? "an" : "a"} ${subs.join(" or ")} subscription, so there's nothing extra to pay if you already have it.`]);
  } else if (!theaters) {
    qa.push([`Is ${m.title} on Netflix?`,
      `Not right now. In the US it isn't included with any big subscription service at the moment, but you can rent or buy it digitally${rent.length ? " on " + rent.join(" or ") : ""}.`]);
  }
  const free = m.streaming_options.filter(o => o.type === "Free").map(o => o.platform.replace(/ \(library card\)/, ""));
  if (free.length) {
    const library = free.filter(f => /Kanopy|Hoopla/.test(f));
    const withAds = free.filter(f => !library.includes(f));
    qa.push([`Can I watch ${m.title} for free?`, [
      "Yes, legally.",
      withAds.length ? `It's free with ads on ${withAds.join(" and ")}.` : "",
      library.length ? `It's ${withAds.length ? "also " : ""}free on ${library.join(" and ")} if your local library takes part. You just sign in with your library card.` : ""
    ].filter(Boolean).join(" ")]);
  }
  const rentable = m.streaming_options.filter(o => /rent/i.test(o.type)).map(o => o.platform);
  if (rentable.length && subs.length) {
    qa.push([`Can I rent ${m.title} instead?`,
      `Yes, you can rent it on ${joinNames(rentable)}. Renting usually makes sense if you only plan to watch it once.`]);
  } else if (rent.length && subs.length) {
    qa.push([`Can I rent ${m.title} instead?`,
      `Not right now, but you can buy it digitally on ${joinNames(rent)}.`]);
  }
  qa.push([`How long is ${m.title}?`,
    `${m.title} runs ${m.runtime} and is rated ${m.rating}.`]);
  return qa;
}

function relatedMovies(m, n = 4) {
  return moviesData
    .filter(o => o.slug !== m.slug)
    .map(o => ({ o, score: o.genres.filter(g => m.genres.includes(g)).length }))
    .filter(x => x.score > 0)
    .sort((a, b) => b.score - a.score || b.o.release_year - a.o.release_year)
    .slice(0, n)
    .map(x => x.o);
}

function moviePage(m) {
  const urlPath = `/movies/${m.slug}.html`;
  // Keep titles under ~60 characters so Google doesn't cut them off.
  const title = [
    `Where to Watch ${m.title} (${m.release_year}) Online | StreamScope`,
    `Where to Watch ${m.title} (${m.release_year}) | StreamScope`,
    `Where to Watch ${m.title} (${m.release_year})`,
    `${m.title} (${m.release_year}): Where to Watch`
  ].find(t => t.length <= 60) || `${m.title}: Where to Watch`;
  const theaters = m.streaming_options.some(o => /theater/i.test(o.platform));
  const description = trimTo(
    theaters
      ? `${m.title} (${m.release_year}) is in theaters now. See when it's expected on streaming, plus runtime, rating and our quick take.`
      : `Stream ${m.title} (${m.release_year}) on ${platformList(m)}. Runtime ${m.runtime}, rated ${m.rating}. Checked ${prettyDate(LAST_CHECKED)}.`,
    158
  );
  const faq = movieFaq(m);
  const related = relatedMovies(m);

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Movie",
      "@id": `${SITE}${urlPath}#movie`,
      name: m.title,
      url: SITE + urlPath,
      image: `${TMDB_IMG}/w780${m.poster}`,
      dateCreated: String(m.release_year),
      description: m.synopsis,
      genre: m.genres,
      contentRating: `MPAA ${m.rating}`,
      duration: isoDuration(m.runtime),
      director: m.director.split(",").map(n => ({ "@type": "Person", name: n.trim() })),
      // No "review" here: Google only accepts review markup that has a rating.
      sameAs: `https://www.themoviedb.org/movie/${m.tmdb_id}`
    },
    breadcrumb([
      { name: "Movies", path: "/" },
      { name: m.title, path: urlPath }
    ]),
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map(([q, a]) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a }
      }))
    }
  ];

  const options = m.streaming_options.map(o => `
              <li>
                <a href="${esc(watchUrl(o, m))}" target="_blank" rel="nofollow noopener" class="flex items-center justify-between gap-3 bg-slate-950 border border-slate-800 hover:border-amber-500/60 px-4 py-3.5 rounded-xl transition">
                  <span class="font-semibold text-white">${esc(o.platform)}</span>
                  <span class="text-xs text-slate-400">${esc(o.type)} &rarr;</span>
                </a>
              </li>`).join("");

  const facts = [
    ["Released", m.release_year],
    ["Rated", m.rating],
    ["Runtime", m.runtime],
    ["Genre", m.genres.join(", ")],
    ["Directed by", m.director]
  ].map(([k, v]) => `<div class="flex justify-between gap-4 py-2 border-b border-slate-800 last:border-0"><dt class="text-slate-400">${k}</dt><dd class="text-slate-200 text-right">${esc(v)}</dd></div>`).join("\n                ");

  const relatedHtml = related.map(r => `
          <li><a href="/movies/${r.slug}.html" class="block bg-slate-900 border border-slate-800 hover:border-amber-500/50 rounded-xl p-4 transition">
            <span class="block font-semibold text-white">${esc(r.title)}</span>
            <span class="text-xs text-slate-400">${r.release_year} &middot; ${esc(r.genres.slice(0, 2).join(", "))}</span>
          </a></li>`).join("");

  return `${head({ title, description, urlPath, ogType: "video.movie", schema, extra: PRECONNECT })}
${header("home")}
  <main class="max-w-5xl mx-auto px-4 py-10 flex-grow w-full">
    <nav aria-label="Breadcrumb" class="text-xs text-slate-400 mb-6">
      <ol class="flex flex-wrap gap-2">
        <li><a href="/" class="hover:text-amber-400">Movies</a></li>
        <li aria-hidden="true">/</li>
        <li class="text-slate-200" aria-current="page">${esc(m.title)}</li>
      </ol>
    </nav>

    <article class="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-10 shadow-xl">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        <div class="md:col-span-1">
          <img ${posterAttrs(m, "(min-width: 768px) 290px, 90vw")} alt="${esc(m.title)} (${m.release_year}) movie poster" width="500" height="750" fetchpriority="high" class="w-full rounded-xl shadow-2xl border border-slate-800 object-cover aspect-[2/3]" />
          <dl class="mt-6 text-sm">
                ${facts}
          </dl>
        </div>

        <div class="md:col-span-2 space-y-8">
          <header>
            <p class="text-xs text-amber-400 font-semibold mb-2">${esc(m.genres.join(" · "))}</p>
            <h1 class="text-3xl sm:text-4xl font-extrabold text-white leading-tight">Where to watch ${esc(m.title)} (${m.release_year})</h1>
            <p class="text-xs text-slate-500 mt-3">Last checked <time datetime="${LAST_CHECKED}">${prettyDate(LAST_CHECKED)}</time> &middot; US availability</p>
          </header>

          <section aria-labelledby="watch-h">
            <h2 id="watch-h" class="text-xl font-bold text-white mb-3">${theaters ? "Now showing" : "Streaming, rent or buy"}</h2>
            <ul class="grid grid-cols-1 sm:grid-cols-2 gap-3">${options}
            </ul>
            <p class="text-xs text-slate-500 mt-3">Services add and drop movies every month. If a link is out of date, <a href="/contact.html" class="underline hover:text-amber-400">tell us</a> and we'll fix it.</p>
          </section>

          <section aria-labelledby="story-h">
            <h2 id="story-h" class="text-xl font-bold text-white mb-2">What it's about</h2>
            <p class="text-slate-300 leading-relaxed">${esc(m.synopsis)}</p>
          </section>

          <section aria-labelledby="take-h" class="bg-slate-950 border border-slate-800 rounded-xl p-5">
            <h2 id="take-h" class="text-lg font-bold text-amber-400 mb-2">Our take</h2>
            <p class="text-slate-300 leading-relaxed">${esc(m.editorial_review)}</p>${MOVIE_GUIDES.filter(g => g.movies.includes(m.slug)).map(g => `
            <p class="text-sm text-slate-400 mt-3">Our guide: <a href="${g.path}" class="text-amber-400 underline hover:text-amber-300">${esc(g.label)}</a></p>`).join("")}
          </section>

          <section aria-labelledby="faq-h">
            <h2 id="faq-h" class="text-xl font-bold text-white mb-3">Questions people ask</h2>
            <div class="space-y-4">
              ${faq.map(([q, a]) => `<div>
                <h3 class="font-semibold text-slate-100">${esc(q)}</h3>
                <p class="text-slate-400 text-sm leading-relaxed mt-1">${esc(a)}</p>
              </div>`).join("\n              ")}
            </div>
          </section>
        </div>
      </div>
    </article>

    ${related.length ? `<section aria-labelledby="more-h" class="mt-12">
      <h2 id="more-h" class="text-xl font-bold text-white mb-4">If you like ${esc(m.title)}, try these</h2>
      <ul class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">${relatedHtml}
      </ul>
    </section>` : ""}
${browseSection("Keep browsing", lists.filter(l => inList(l, m)))}
  </main>
${footer()}</body>
</html>
`;
}

// ---------- list pages ----------

function inList(l, m) {
  return l.service
    ? m.streaming_options.some(o => o.platform === l.service)
    : m.genres.some(g => l.genres.includes(g));
}

function browseSection(heading, items) {
  if (!items.length) return "";
  return `
    <section aria-labelledby="browse-h" class="mt-12">
      <h2 id="browse-h" class="text-xl font-bold text-white mb-4">${heading}</h2>
      ${listLinks(items)}
    </section>`;
}

function listLinks(items, cls = "") {
  return `<ul class="flex flex-wrap gap-3${cls}">
${items.map(l => `        <li><a href="/${l.slug}.html" class="inline-block bg-slate-900 border border-slate-800 hover:border-amber-500/50 rounded-xl px-4 py-3 text-sm font-semibold text-white transition">${esc(l.label)}</a></li>`).join("\n")}
      </ul>`;
}

function whereToWatch(m) {
  if (m.streaming_options.some(o => /theater/i.test(o.platform))) return "In theaters only.";
  const on = re => m.streaming_options.filter(o => re.test(o.type)).map(o => o.platform);
  const incl = on(/subscription/i), free = on(/free/i), rent = on(/rent/i), buy = on(/^buy/i);
  return [
    incl.length ? `Included with ${joinNames(incl)}.` : "Not included with a subscription we track.",
    free.length ? `Free on ${joinNames(free)}.` : "",
    rent.length ? `Rent or buy on ${joinNames(rent)}.` : "",
    buy.length ? `Buy on ${joinNames(buy)}.` : ""
  ].filter(Boolean).join(" ");
}

function listPage(l) {
  const urlPath = `/${l.slug}.html`;
  const movies = moviesData.filter(m => inList(l, m));
  const n = movies.length;
  const heading = l.service ? `${n} movies on ${l.service} worth watching` : l.heading;
  const base = l.service ? `${n} Movies on ${l.service} Worth Watching (${LAST_CHECKED.slice(0, 4)})` : l.heading;
  const title = [`${base} | StreamScope`, base].find(t => t.length <= 60) || base;
  const picks = joinNames(movies.map(m => m.title).filter(t => t.length < 24).slice(0, 3));
  const description = trimTo(l.service
    ? `${n} movies streaming on ${l.service} in the US, including ${picks}, with a short take on each.`
    : `${n} ${l.noun} movies and where to stream, rent or buy each one in the US, including ${picks}.`, 158);

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": SITE + urlPath,
      url: SITE + urlPath,
      name: heading,
      inLanguage: "en-US",
      isPartOf: { "@id": `${SITE}/#website` },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: n,
        itemListElement: movies.map((m, i) => ({
          "@type": "ListItem", position: i + 1, url: `${SITE}/movies/${m.slug}.html`, name: m.title
        }))
      }
    },
    breadcrumb([{ name: "Movies", path: "/" }, { name: l.label, path: urlPath }])
  ];

  const items = movies.map(m => `
      <li class="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <h2 class="text-xl font-bold text-white mb-1"><a href="/movies/${m.slug}.html" class="hover:text-amber-400 transition">${esc(m.title)} (${m.release_year})</a></h2>
        <p class="text-xs text-slate-400 mb-3">${esc(m.genres.join(", "))} &middot; ${esc(m.runtime)} &middot; Rated ${esc(m.rating)}</p>
        <p class="text-slate-300 leading-relaxed mb-3">${esc(m.editorial_review)}</p>
        <p class="text-sm text-slate-400"><span class="text-amber-400 font-semibold">Where:</span> ${esc(whereToWatch(m))}</p>
      </li>`).join("");

  return `${head({ title, description, urlPath, schema })}
${header()}
  <main class="max-w-5xl mx-auto px-4 py-10 flex-grow w-full">
    <nav aria-label="Breadcrumb" class="text-xs text-slate-400 mb-6">
      <ol class="flex flex-wrap gap-2">
        <li><a href="/" class="hover:text-amber-400">Movies</a></li>
        <li aria-hidden="true">/</li>
        <li class="text-slate-200" aria-current="page">${esc(l.label)}</li>
      </ol>
    </nav>
    <h1 class="text-3xl sm:text-4xl font-extrabold text-white leading-tight mb-3">${esc(heading)}</h1>
    <p class="text-xs text-slate-500 mb-6">Availability last checked <time datetime="${LAST_CHECKED}">${prettyDate(LAST_CHECKED)}</time> &middot; US only</p>
    <div class="space-y-4 text-slate-300 leading-relaxed max-w-3xl mb-10">
${l.intro.map(p => `      <p>${esc(p)}</p>`).join("\n")}
    </div>
    <ul class="space-y-5">${items}
    </ul>
    <p class="text-slate-400 leading-relaxed mt-10">Only want one of these? Renting can be cheaper than a month of another app. Our <a href="/subscription-vs-renting-movies-guide.html" class="text-amber-400 underline hover:text-amber-300">subscribe vs. rent guide</a> has a simple rule for it.</p>
${browseSection("More lists", lists.filter(o => o !== l))}
  </main>
${footer()}</body>
</html>
`;
}

function notFoundPage() {
  // A 404 has no address of its own, so it gets no canonical.
  const top = head({ title: "Page Not Found | StreamScope", description: "That page does not exist. Browse our movie list instead.", urlPath: "/404.html", noindex: true })
    .replace(/  <link rel="canonical".*\n/, "");
  return `${top}
${header()}
  <main class="max-w-5xl mx-auto px-4 py-20 flex-grow w-full text-center">
    <h1 class="text-3xl sm:text-4xl font-extrabold text-white mb-4">We can't find that page</h1>
    <p class="text-slate-400 mb-8">The link may be old or mistyped. <a href="/" class="text-amber-400 underline hover:text-amber-300">See all movies</a> or try one of these lists.</p>
      ${listLinks(lists, " justify-center")}
  </main>
${footer()}</body>
</html>
`;
}

// ---------- hand-written pages ----------

// Keeps the icon/stylesheet links and the footer the same on every page.
function syncLayout() {
  const files = [...STATIC_PAGES.map(p => (p.path === "/" ? "index.html" : p.path.slice(1))), "movie.html"];
  for (const f of files) {
    const file = path.join(__dirname, f);
    const html = fs.readFileSync(file, "utf8");
    const links = /<link rel="icon"[\s\S]*?(?:<script src="https:\/\/cdn\.tailwindcss\.com"><\/script>|<link rel="stylesheet" href="\/styles\.css" \/>)/;
    const foot = /  <footer[\s\S]*?<\/footer>/;
    if (!links.test(html) || !foot.test(html)) throw new Error(`${f}: could not find the head links or the footer`);
    fs.writeFileSync(file, html.replace(links, () => HEAD_LINKS).replace(foot, () => footer().trim().replace(/^/, "  ")));
  }
}

// ---------- index grid ----------

function movieCard(m, i) {
  return `        <a href="/movies/${m.slug}.html" data-title="${esc(m.title.toLowerCase())}" data-genres="${esc(m.genres.join("|"))}" class="movie-card group bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-lg hover:border-amber-500/50 hover:-translate-y-1 transition-all duration-200 flex flex-col">
          <div class="relative overflow-hidden">
            <img ${posterAttrs(m, "(min-width: 1024px) 270px, (min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw")} alt="${esc(m.title)} poster" width="500" height="750"${i < 4 ? "" : ' loading="lazy"'} class="poster w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300" />
            <span class="absolute top-3 right-3 bg-slate-950/80 backdrop-blur text-amber-400 text-xs font-bold px-2.5 py-1 rounded-md border border-slate-700">${esc(m.rating)}</span>
          </div>
          <div class="p-4 flex flex-col flex-grow">
            <p class="text-xs text-amber-400 font-medium mb-1">${esc(m.genres.join(" · "))}</p>
            <h3 class="text-lg font-bold text-white group-hover:text-amber-400 transition mb-2">${esc(m.title)} (${m.release_year})</h3>
            <p class="text-sm text-slate-400 mb-4 line-clamp-2">${esc(m.synopsis)}</p>
            <p class="mt-auto text-xs text-slate-300"><span class="text-slate-500">Watch on:</span> ${esc(m.streaming_options.map(o => o.platform).join(", "))}</p>
          </div>
        </a>`;
}

function buildIndexGrid() {
  const file = path.join(__dirname, "index.html");
  let html = fs.readFileSync(file, "utf8");
  const start = "<!-- MOVIES:START -->";
  const end = "<!-- MOVIES:END -->";
  const i = html.indexOf(start);
  const j = html.indexOf(end);
  if (i === -1 || j === -1) throw new Error("index.html is missing the MOVIES:START / MOVIES:END markers");
  const cards = moviesData.map(movieCard).join("\n");
  html = html.slice(0, i + start.length) + "\n" + cards + "\n        " + html.slice(j);

  // Links to the list pages, above the grid.
  html = html.replace(/<!-- LISTS:START -->[\s\S]*?<!-- LISTS:END -->/,
    () => `<!-- LISTS:START -->\n      ${listLinks(lists)}\n      <!-- LISTS:END -->`);

  // Keep the ItemList schema in step with the grid.
  const list = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Movies and where to stream them",
    numberOfItems: moviesData.length,
    itemListElement: moviesData.map((m, k) => ({
      "@type": "ListItem",
      position: k + 1,
      url: `${SITE}/movies/${m.slug}.html`,
      name: m.title
    }))
  };
  html = html.replace(/<script type="application\/ld\+json" id="movie-list-schema">[\s\S]*?<\/script>/,
    `<script type="application/ld+json" id="movie-list-schema">${JSON.stringify(list).replace(/</g, "\\u003c")}</script>`);

  // Genre dropdown from the data.
  const genres = [...new Set(moviesData.flatMap(m => m.genres))].sort();
  html = html.replace(/(<select id="genre-filter"[^>]*>)[\s\S]*?(<\/select>)/,
    `$1\n          <option value="All">All genres</option>\n${genres.map(g => `          <option value="${esc(g)}">${esc(g)}</option>`).join("\n")}\n        $2`);

  fs.writeFileSync(file, html);
}

// ---------- sitemap ----------

const STATIC_PAGES = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/blog.html", changefreq: "weekly", priority: "0.8" },
  { path: "/dune-movies-in-order.html", changefreq: "weekly", priority: "0.7" },
  { path: "/what-to-watch-before-avengers-doomsday.html", changefreq: "weekly", priority: "0.7" },
  { path: "/how-to-find-where-to-watch-movies.html", changefreq: "monthly", priority: "0.7" },
  { path: "/subscription-vs-renting-movies-guide.html", changefreq: "monthly", priority: "0.7" },
  { path: "/best-free-ad-supported-streaming-services.html", changefreq: "monthly", priority: "0.7" },
  { path: "/about.html", changefreq: "yearly", priority: "0.4" },
  { path: "/contact.html", changefreq: "yearly", priority: "0.4" },
  { path: "/privacy.html", changefreq: "yearly", priority: "0.2" },
  { path: "/terms.html", changefreq: "yearly", priority: "0.2" }
];

function buildSitemap() {
  const urls = [
    ...STATIC_PAGES,
    ...lists.map(l => ({ path: `/${l.slug}.html`, changefreq: "weekly", priority: "0.8" })),
    ...moviesData.map(m => ({ path: `/movies/${m.slug}.html`, changefreq: "weekly", priority: "0.6" }))
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url>
    <loc>${SITE}${u.path}</loc>
    <lastmod>${LAST_UPDATED}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join("\n")}
</urlset>
`;
  fs.writeFileSync(path.join(__dirname, "sitemap.xml"), xml);
}

// ---------- run ----------

if (require.main === module) {
  const dir = path.join(__dirname, "movies");
  fs.mkdirSync(dir, { recursive: true });
  for (const m of moviesData) fs.writeFileSync(path.join(dir, `${m.slug}.html`), moviePage(m));
  for (const l of lists) fs.writeFileSync(path.join(__dirname, `${l.slug}.html`), listPage(l));
  fs.writeFileSync(path.join(__dirname, "404.html"), notFoundPage());
  buildIndexGrid();
  syncLayout();
  buildSitemap();
  console.log(`Built ${moviesData.length} movie pages, ${lists.length} list pages, the index grid and sitemap.xml`);
}

module.exports = { head, header, footer, breadcrumb, ORG, SITE, SITE_NAME, LAST_CHECKED, esc, prettyDate };
