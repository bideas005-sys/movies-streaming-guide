// List pages (movies by service or genre). build.js writes one page per entry.
// The movies on each page come from movies.js, so they update on their own.
//
//   service: name of a platform in streaming_options, or
//   genres:  a movie is listed if it has any of these
//   intro:   short paragraphs at the top. Re-read them when the movies change.

module.exports = [
  {
    slug: "movies-on-netflix",
    label: "Movies on Netflix",
    service: "Netflix",
    intro: [
      "Netflix is a mix of its own movies and ones it borrows from other studios. The originals, like KPop Demon Hunters, Frankenstein and the Knives Out sequels, aren't likely to go anywhere. The rest can leave when a deal runs out.",
      "So if you're deciding what to watch first, start with the borrowed ones, like Gladiator or Top Gun: Maverick. The originals will wait for you."
    ]
  },
  {
    slug: "movies-on-hulu",
    label: "Movies on Hulu",
    service: "Hulu",
    intro: [
      "This is a short list, but there's a good range: a Predator movie, a musical, a vampire story and a Wes Anderson comedy.",
      "The Martian is the safest pick if you can't agree on something. Nosferatu is the one to save for a dark, quiet night."
    ]
  },
  {
    slug: "movies-on-peacock",
    label: "Movies on Peacock",
    service: "Peacock",
    intro: [
      "Peacock belongs to Universal, so it's strong on Spielberg classics like Jurassic Park, E.T. and Schindler's List, along with newer Universal films like Oppenheimer.",
      "With kids around, go for Shrek or How to Train Your Dragon. For a grown-up night in, Oppenheimer is worth the three hours."
    ]
  },
  {
    slug: "movies-on-disney-plus",
    label: "Movies on Disney+",
    service: "Disney+",
    intro: [
      "Disney+ is the home of Marvel, Pixar, Star Wars and the Avatar films, so it covers more of our list than any other subscription.",
      "Two things to know before you sign up. Some of these are part of a series, so check the notes below for what to watch first. And not everything here is for kids: Deadpool & Wolverine is rated R."
    ]
  },
  {
    slug: "movies-on-hbo-max",
    label: "Movies on HBO Max",
    service: "HBO Max",
    intro: [
      "HBO Max is where most Warner Bros. movies end up, which is why this list leans on Batman, Dune and Harry Potter.",
      "If you only have one weekend, both Dune movies back to back is the best use of a month here. For something lighter, start with Barbie or Beetlejuice Beetlejuice."
    ]
  },
  {
    slug: "movies-on-paramount-plus",
    label: "Movies on Paramount+",
    service: "Paramount+",
    intro: [
      "Paramount+ is a good one for older favorites. The Godfather, Forrest Gump, Titanic and Pulp Fiction are all on this list, next to newer picks like Top Gun: Maverick.",
      "Before you subscribe, check the other services listed with each movie. Some of these are also on Netflix, or free through Kanopy with a library card."
    ]
  },
  {
    slug: "best-sci-fi-movies-streaming",
    label: "Sci-fi movies",
    heading: "Sci-Fi Movies and Where to Stream Them",
    noun: "sci-fi",
    genres: ["Sci-Fi"],
    intro: [
      "Space travel, time travel, giant worms and a few superheroes. These are the sci-fi movies we track, with the service that has each one in the US.",
      "New to the genre? Back to the Future and Jurassic Park work for almost anyone. If you want something bigger and slower, go for Interstellar or Dune."
    ]
  },
  {
    slug: "family-animated-movies-streaming",
    label: "Family & animated",
    heading: "Family and Animated Movies: Where to Stream Them",
    noun: "family and animated",
    genres: ["Animation", "Family"],
    intro: [
      "Movie night with kids is easier when you know which app to open. Here are the family and animated movies on our list and where each one is in the US.",
      "Check the rating next to each title. Toy Story is an easy pick for young kids, while Spider-Man: Across the Spider-Verse suits older ones better."
    ]
  },
  {
    slug: "crime-thriller-movies-streaming",
    label: "Crime & thrillers",
    heading: "Crime and Thriller Movies: Where to Stream Them",
    noun: "crime and thriller",
    genres: ["Crime", "Thriller"],
    intro: [
      "Mob families, heists, whodunits and a couple of Jokers. These are the crime movies and thrillers on our list, with where each one is streaming, renting or selling in the US.",
      "For a fun night, pick Knives Out. For something heavier, The Godfather or The Dark Knight. Parasite is best if you read nothing about it first."
    ]
  }
];
