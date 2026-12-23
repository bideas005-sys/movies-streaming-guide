// Movie catalog for moviesstreamingguide.online
// Each entry builds a page at /movies/<slug>.html (see the build notes in README.md).
// "checked" is the date we last looked at where the movie is streaming.

const SITE_DOMAIN = "https://moviesstreamingguide.online";

const moviesData = [
  {
    slug: "dune-part-three",
    title: "Dune: Part Three",
    tmdb_id: 1170608,
    poster: "/d43fvHQsIMa4kpyhKXw0haEJIvI.jpg",
    release_year: 2026,
    rating: "PG-13",
    runtime: "150 min",
    director: "Denis Villeneuve",
    genres: ["Sci-Fi", "Drama", "Action"],
    synopsis: "Years after taking the throne, Paul Atreides is an emperor who has to live with what his rise set loose. Old allies come back, a conspiracy closes in around him, and Chani is at the center of it.",
    streaming_options: [
      { platform: "In theaters", type: "Now playing", url: "https://www.fandango.com" }
    ],
    editorial_review: "Out in theaters now, and it closes out Denis Villeneuve's trilogy. Watch the first two before you go, because this one picks up the story years later. We'll add the streaming service once a date is announced."
  },
  {
    slug: "the-odyssey",
    title: "The Odyssey",
    tmdb_id: 1368337,
    poster: "/5rhTDKUhPYvpdQIijFIs5VoWsON.jpg",
    release_year: 2026,
    rating: "R",
    runtime: "173 min",
    director: "Christopher Nolan",
    genres: ["Adventure", "Action", "Fantasy"],
    synopsis: "After the Trojan War, Odysseus sets out for home in Ithaca. Gods, monsters and his own pride turn the trip into a years-long fight to get back to his family.",
    streaming_options: [
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "Christopher Nolan takes on Homer with Matt Damon in the lead. It runs close to three hours, so start early. For now you have to rent or buy it, since no subscription service has it yet."
  },
  {
    slug: "project-hail-mary",
    title: "Project Hail Mary",
    tmdb_id: 687163,
    poster: "/kWZ7RkvFqxjgmSzveIF4NwOG9qW.jpg",
    release_year: 2026,
    rating: "PG-13",
    runtime: "157 min",
    director: "Phil Lord, Christopher Miller",
    genres: ["Sci-Fi", "Adventure", "Comedy"],
    synopsis: "A science teacher wakes up alone on a spaceship with no memory of how he got there. Bit by bit he works out that he was sent to stop whatever is killing the sun.",
    streaming_options: [
      { platform: "Prime Video", type: "Subscription", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "Based on the book by Andy Weir, who also wrote The Martian, and it has the same mix of problem solving and jokes. Try to go in without seeing the trailer. If you like it, watch The Martian next."
  },
  {
    slug: "sinners",
    title: "Sinners",
    tmdb_id: 1233413,
    poster: "/fWPgbnt2LSqkQ6cdQc0SZN9CpLm.jpg",
    release_year: 2025,
    rating: "R",
    runtime: "138 min",
    director: "Ryan Coogler",
    genres: ["Horror", "Action", "Drama"],
    synopsis: "In 1932, twin brothers come home to Mississippi to open a juke joint. On opening night, something evil turns up at the door and wants to be let in.",
    streaming_options: [
      { platform: "HBO Max", type: "Subscription", url: "https://www.hbomax.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "Takes its time setting up the characters, then turns into a full vampire siege. Michael B. Jordan plays both twins and you never mix them up. The music is as good as the scares. Stay for the credits."
  },
  {
    slug: "one-battle-after-another",
    title: "One Battle After Another",
    tmdb_id: 1054867,
    poster: "/lbBWwxBht4JFP5PsuJ5onpMqugW.jpg",
    release_year: 2025,
    rating: "R",
    runtime: "162 min",
    director: "Paul Thomas Anderson",
    genres: ["Crime", "Thriller", "Comedy"],
    synopsis: "Bob, a burned-out former revolutionary, lives off the grid with his teenage daughter. When an old enemy comes back and she goes missing, he has to pull himself together and find her.",
    streaming_options: [
      { platform: "HBO Max", type: "Subscription", url: "https://www.hbomax.com" },
      { platform: "Prime Video", type: "Subscription", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "Leonardo DiCaprio spends most of it panicking in a bathrobe, and it's a joy to watch. Under the jokes there's a real story about a father and daughter. Long, but it moves fast."
  },
  {
    slug: "superman",
    title: "Superman",
    tmdb_id: 1061474,
    poster: "/ombsmhYUqR4qqOLOxAyr5V8hbyv.jpg",
    release_year: 2025,
    rating: "PG-13",
    runtime: "130 min",
    director: "James Gunn",
    genres: ["Sci-Fi", "Adventure", "Action"],
    synopsis: "Clark Kent is already Superman when the public starts to turn on him. Lex Luthor sees his chance, and Clark has to decide what his two homes mean to him.",
    streaming_options: [
      { platform: "HBO Max", type: "Subscription", url: "https://www.hbomax.com" },
      { platform: "Prime Video", type: "Subscription", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "Bright, busy and a lot more hopeful than the last few Superman movies. It skips the origin story, so you can jump right in. Krypto the dog steals every scene he's in."
  },
  {
    slug: "f1-the-movie",
    title: "F1: The Movie",
    tmdb_id: 911430,
    poster: "/9PXZIUsSDh4alB80jheWX4fhZmy.jpg",
    release_year: 2025,
    rating: "PG-13",
    runtime: "156 min",
    director: "Joseph Kosinski",
    genres: ["Action", "Drama"],
    synopsis: "Sonny Hayes, a driver whose Formula 1 career ended decades ago, comes back to help a struggling team and its talented, stubborn rookie.",
    streaming_options: [
      { platform: "Apple TV", type: "Subscription", url: "https://tv.apple.com" },
      { platform: "Prime Video", type: "Buy", url: "https://www.amazon.com/gp/video/storefront" }
    ],
    editorial_review: "You can see every plot turn coming and it doesn't matter, because the racing looks incredible. From the director of Top Gun: Maverick. You don't need to know anything about Formula 1. Turn the sound up."
  },
  {
    slug: "zootopia-2",
    title: "Zootopia 2",
    tmdb_id: 1084242,
    poster: "/oJ7g2CifqpStmoYQyaLQgEU32qO.jpg",
    release_year: 2025,
    rating: "PG",
    runtime: "108 min",
    director: "Jared Bush, Byron Howard",
    genres: ["Animation", "Family", "Comedy", "Adventure"],
    synopsis: "Judy Hopps and Nick Wilde are partners on the force now, and not very good at it yet. A mysterious snake arrives in the city and pulls them into a case that goes back to its founding.",
    streaming_options: [
      { platform: "Disney+", type: "Subscription", url: "https://www.disneyplus.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "Packed with background jokes, so it holds up to the repeat viewings kids will ask for. Judy and Nick are still a great team. Watch the first one before it if it's been a while."
  },
  {
    slug: "wicked-for-good",
    title: "Wicked: For Good",
    tmdb_id: 967941,
    poster: "/si9tolnefLSUKaqQEGz1bWArOaL.jpg",
    release_year: 2025,
    rating: "PG",
    runtime: "137 min",
    director: "Jon M. Chu",
    genres: ["Fantasy", "Drama", "Music"],
    synopsis: "Elphaba is now the Wicked Witch in everyone's eyes and Glinda is the face of Oz. With a mob on the way, the two old friends have to face each other one more time.",
    streaming_options: [
      { platform: "Netflix", type: "Subscription", url: "https://www.netflix.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "The second half of the story, and a sadder one than the first. Cynthia Erivo and Ariana Grande carry it. Watch Wicked first, because this picks up where it stopped."
  },
  {
    slug: "kpop-demon-hunters",
    title: "KPop Demon Hunters",
    tmdb_id: 803796,
    poster: "/zT7Lhw3BhJbMkRqm9Zlx2YGMsY0.jpg",
    release_year: 2025,
    rating: "PG",
    runtime: "96 min",
    director: "Chris Appelhans, Maggie Kang",
    genres: ["Animation", "Family", "Fantasy", "Music"],
    synopsis: "Rumi, Mira and Zoey fill stadiums as a K-pop group and hunt demons on the side. Then a rival boy band shows up, and its members are demons.",
    streaming_options: [
      { platform: "Netflix", type: "Subscription", url: "https://www.netflix.com" }
    ],
    editorial_review: "The songs are the reason to watch, and yes, \"Golden\" will get stuck in your head. The animation is full of energy and it's short enough for a school night. You don't have to be a K-pop fan."
  },
  {
    slug: "wake-up-dead-man",
    title: "Wake Up Dead Man: A Knives Out Mystery",
    tmdb_id: 812583,
    poster: "/qCOGGi8JBVEZMc3DVby8rUivyXz.jpg",
    release_year: 2025,
    rating: "PG-13",
    runtime: "145 min",
    director: "Rian Johnson",
    genres: ["Mystery", "Comedy", "Crime"],
    synopsis: "A young priest is sent to a small church run by a fiery monsignor. After a murder that looks impossible, detective Benoit Blanc comes to town to work out how it was done.",
    streaming_options: [
      { platform: "Netflix", type: "Subscription", url: "https://www.netflix.com" }
    ],
    editorial_review: "The darkest of the three Knives Out movies and maybe the best mystery of them. Josh O'Connor is great as the priest. Each film stands alone, so you can start here."
  },
  {
    slug: "glass-onion",
    title: "Glass Onion: A Knives Out Mystery",
    tmdb_id: 661374,
    poster: "/vDGr1YdrlfbU9wxTOdpf3zChmv9.jpg",
    release_year: 2022,
    rating: "PG-13",
    runtime: "140 min",
    director: "Rian Johnson",
    genres: ["Comedy", "Crime", "Mystery"],
    synopsis: "A tech billionaire invites his old friends to a murder mystery party on his private Greek island. Detective Benoit Blanc turns up too, and then someone really dies.",
    streaming_options: [
      { platform: "Netflix", type: "Subscription", url: "https://www.netflix.com" }
    ],
    editorial_review: "Bigger and sillier than Knives Out, with a sunny vacation look. Janelle Monáe is the best thing in it. It rewards a second watch once you know what's really going on. No need to have seen the first one."
  },
  {
    slug: "frankenstein",
    title: "Frankenstein",
    tmdb_id: 1062722,
    poster: "/g4JtvGlQO7DByTI6frUobqvSL3R.jpg",
    release_year: 2025,
    rating: "R",
    runtime: "150 min",
    director: "Guillermo del Toro",
    genres: ["Horror", "Drama", "Fantasy"],
    synopsis: "Victor Frankenstein, a brilliant and arrogant scientist, brings a creature to life and then rejects it. Both of them pay for what he did.",
    streaming_options: [
      { platform: "Netflix", type: "Subscription", url: "https://www.netflix.com" }
    ],
    editorial_review: "More of a sad gothic drama than a scary movie. Guillermo del Toro clearly loves the creature, and Jacob Elordi makes you feel for him. The sets and costumes are gorgeous."
  },
  {
    slug: "jurassic-world-rebirth",
    title: "Jurassic World Rebirth",
    tmdb_id: 1234821,
    poster: "/1RICxzeoNCAO5NpcRMIgg1XT6fm.jpg",
    release_year: 2025,
    rating: "PG-13",
    runtime: "134 min",
    director: "Gareth Edwards",
    genres: ["Sci-Fi", "Adventure", "Action"],
    synopsis: "A covert team heads to an off-limits island to collect DNA from the three biggest dinosaurs alive. A shipwrecked family gets caught up in the mission.",
    streaming_options: [
      { platform: "Netflix", type: "Subscription", url: "https://www.netflix.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "A simple monster adventure with a new cast, so you don't need to remember the last few movies. The T. rex river scene is the highlight. If you only have time for one, the 1993 original is still the best."
  },
  {
    slug: "predator-badlands",
    title: "Predator: Badlands",
    tmdb_id: 1242898,
    poster: "/pHpq9yNUIo6aDoCXEBzjSolywgz.jpg",
    release_year: 2025,
    rating: "PG-13",
    runtime: "107 min",
    director: "Dan Trachtenberg",
    genres: ["Sci-Fi", "Action", "Adventure"],
    synopsis: "Dek, a young Predator thrown out by his clan, lands on a deadly planet to hunt something nobody has ever killed. His only help is a damaged android with a lot to say.",
    streaming_options: [
      { platform: "Hulu", type: "Subscription", url: "https://www.hulu.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "This time the Predator is the hero, and it works better than you'd think. Elle Fanning is very funny as the android. Rated PG-13, so it's less gory than the older films."
  },
  {
    slug: "how-to-train-your-dragon-2025",
    title: "How to Train Your Dragon",
    tmdb_id: 1087192,
    poster: "/53dsJ3oEnBhTBVMigWJ9tkA5bzJ.jpg",
    release_year: 2025,
    rating: "PG",
    runtime: "125 min",
    director: "Dean DeBlois",
    genres: ["Family", "Fantasy", "Adventure", "Action"],
    synopsis: "On the island of Berk, Vikings and dragons have always been enemies. Then a boy named Hiccup shoots down a rare dragon, can't bring himself to kill it, and makes a friend.",
    streaming_options: [
      { platform: "Peacock", type: "Subscription", url: "https://www.peacocktv.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "This is the live-action remake, and it stays very close to the 2010 cartoon. If you love that one, there aren't many surprises, but the flying scenes look wonderful and Toothless is as sweet as ever."
  },
  {
    slug: "a-minecraft-movie",
    title: "A Minecraft Movie",
    tmdb_id: 950387,
    poster: "/yFHHfHcUgGAxziP1C3lLt0q2T4s.jpg",
    release_year: 2025,
    rating: "PG",
    runtime: "101 min",
    director: "Jared Hess",
    genres: ["Family", "Fantasy", "Comedy", "Adventure"],
    synopsis: "Four misfits get pulled through a portal into a world made of cubes, where anything you can imagine can be built. To get home they need help from an expert crafter named Steve.",
    streaming_options: [
      { platform: "HBO Max", type: "Subscription", url: "https://www.hbomax.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "Loud and very silly, and kids who play the game will love it. Jack Black shouts most of his lines. If you've never touched Minecraft, you may wonder what everyone is cheering at."
  },
  {
    slug: "oppenheimer",
    title: "Oppenheimer",
    tmdb_id: 872585,
    poster: "/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
    release_year: 2023,
    rating: "R",
    runtime: "180 min",
    director: "Christopher Nolan",
    genres: ["Drama", "History"],
    synopsis: "J. Robert Oppenheimer is put in charge of the scientists building the first atomic bomb at Los Alamos. Years later, a closed-door security hearing picks apart everything he did.",
    streaming_options: [
      { platform: "Peacock", type: "Subscription", url: "https://www.peacocktv.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "Three hours that fly by. Cillian Murphy barely raises his voice and still holds the whole thing together, and the Trinity test scene is worth seeing on the biggest screen you have. Turn the volume up."
  },
  {
    slug: "dune-part-two",
    title: "Dune: Part Two",
    tmdb_id: 693134,
    poster: "/6izwz7rsy95ARzTR3poZ8H6c5pp.jpg",
    release_year: 2024,
    rating: "PG-13",
    runtime: "166 min",
    director: "Denis Villeneuve",
    genres: ["Sci-Fi", "Adventure"],
    synopsis: "Paul Atreides joins Chani and the Fremen on Arrakis and starts a war against the houses that wiped out his family, while a prophecy about him grows out of his control.",
    streaming_options: [
      { platform: "HBO Max", type: "Subscription", url: "https://www.hbomax.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "Better than the first one, and the first one was good. The sandworm ride alone earns the runtime. Watch Part One first or you will be lost in the first twenty minutes."
  },
  {
    slug: "inception",
    title: "Inception",
    tmdb_id: 27205,
    poster: "/ljsZTbVsrQSqZgWeep2B1QiDKuh.jpg",
    release_year: 2010,
    rating: "PG-13",
    runtime: "148 min",
    director: "Christopher Nolan",
    genres: ["Action", "Sci-Fi", "Thriller"],
    synopsis: "Dom Cobb steals secrets from people's dreams. For one last job, he has to do the opposite: plant an idea in a businessman's head without him noticing.",
    streaming_options: [
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "Still one of the most fun blockbusters of its era. The hallway fight holds up, and people are still arguing about the spinning top at the end. A good one to rewatch with someone who has never seen it."
  },
  {
    slug: "interstellar",
    title: "Interstellar",
    tmdb_id: 157336,
    poster: "/yQvGrMoipbRoddT0ZR8tPoR7NfX.jpg",
    release_year: 2014,
    rating: "PG-13",
    runtime: "169 min",
    director: "Christopher Nolan",
    genres: ["Adventure", "Drama", "Sci-Fi"],
    synopsis: "Crops are failing and Earth is running out of time. Former pilot Cooper leaves his kids behind to fly through a wormhole and look for a planet humans can live on.",
    streaming_options: [
      { platform: "Paramount+", type: "Subscription", url: "https://www.paramountplus.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Subscription", url: "https://tv.apple.com" }
    ],
    editorial_review: "The science gets heavy in places, but the father and daughter story is what people remember. The water planet scene and that organ score from Hans Zimmer stay with you."
  },
  {
    slug: "the-dark-knight",
    title: "The Dark Knight",
    tmdb_id: 155,
    poster: "/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    release_year: 2008,
    rating: "PG-13",
    runtime: "152 min",
    director: "Christopher Nolan",
    genres: ["Action", "Crime", "Drama"],
    synopsis: "Batman, Commissioner Gordon and Harvey Dent are close to breaking Gotham's mob. Then the Joker shows up and starts testing how far each of them will go.",
    streaming_options: [
      { platform: "HBO Max", type: "Subscription", url: "https://www.hbomax.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "Plays more like a crime movie than a superhero movie, which is why it has aged so well. Heath Ledger's Joker is as unsettling now as it was in 2008."
  },
  {
    slug: "gladiator-ii",
    title: "Gladiator II",
    tmdb_id: 558449,
    poster: "/2cxhvwyEwRlysAmRH4iodkvo0z5.jpg",
    release_year: 2024,
    rating: "R",
    runtime: "148 min",
    director: "Ridley Scott",
    genres: ["Action", "Adventure", "Drama"],
    synopsis: "Lucius, grandson of Marcus Aurelius, is captured when Rome takes his city and is sold to fight as a gladiator. In the arena he finds his way back toward the empire's throne.",
    streaming_options: [
      { platform: "Netflix", type: "Subscription", url: "https://www.netflix.com" },
      { platform: "Paramount+", type: "Subscription", url: "https://www.paramountplus.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "Not as good as the original, and it knows it. Still, Denzel Washington is clearly having a great time, and the flooded Colosseum fight is silly in the best way."
  },
  {
    slug: "inside-out-2",
    title: "Inside Out 2",
    tmdb_id: 1022789,
    poster: "/vpnVM9B6NMmQpWeZvzLvDESb2QY.jpg",
    release_year: 2024,
    rating: "PG",
    runtime: "96 min",
    director: "Kelsey Mann",
    genres: ["Animation", "Family", "Comedy", "Adventure"],
    synopsis: "Riley is 13 now, and a hockey camp weekend brings new emotions into her head. Anxiety takes over the controls, and Joy and the others get pushed out.",
    streaming_options: [
      { platform: "Disney+", type: "Subscription", url: "https://www.disneyplus.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "Parents tend to get more out of this one than kids do. The way it shows anxiety is spot on, and it manages to be funny the whole way through. Easy family movie night pick."
  },
  {
    slug: "john-wick-chapter-4",
    title: "John Wick: Chapter 4",
    tmdb_id: 603692,
    poster: "/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg",
    release_year: 2023,
    rating: "R",
    runtime: "169 min",
    director: "Chad Stahelski",
    genres: ["Action", "Crime", "Thriller"],
    synopsis: "With a huge bounty on his head, John Wick goes from Osaka to Berlin to Paris looking for a way to finally get free of the High Table.",
    streaming_options: [
      { platform: "Peacock", type: "Subscription", url: "https://www.peacocktv.com" },
      { platform: "Tubi", type: "Free", url: "https://tubitv.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "Long, but the action never gets lazy. The top-down shot in the Paris apartment and the stairs at Sacré-Cœur are some of the best fight scenes in years."
  },
  {
    slug: "the-batman",
    title: "The Batman",
    tmdb_id: 414906,
    poster: "/74xTEgt7R36Fpooo50r9T25onhq.jpg",
    release_year: 2022,
    rating: "PG-13",
    runtime: "176 min",
    director: "Matt Reeves",
    genres: ["Action", "Crime", "Drama"],
    synopsis: "In his second year as Batman, Bruce Wayne follows a killer called the Riddler, who is going after Gotham's elite and leaving clues that point back at the Wayne family.",
    streaming_options: [
      { platform: "HBO Max", type: "Subscription", url: "https://www.hbomax.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "A detective story first and an action movie second. It is dark, rainy and slow on purpose. If you liked Se7en or Zodiac, this is the Batman for you."
  },
  {
    slug: "avatar-the-way-of-water",
    title: "Avatar: The Way of Water",
    tmdb_id: 76600,
    poster: "/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg",
    release_year: 2022,
    rating: "PG-13",
    runtime: "192 min",
    director: "James Cameron",
    genres: ["Sci-Fi", "Adventure", "Action"],
    synopsis: "Jake Sully and Neytiri now have a family. When an old enemy comes back for them, they leave the forest and hide with an ocean clan on Pandora's reefs.",
    streaming_options: [
      { platform: "Disney+", type: "Subscription", url: "https://www.disneyplus.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "The story is simple, but the underwater scenes look unreal even on a TV. Give yourself an evening for it, it runs over three hours."
  },
  {
    slug: "spider-man-across-the-spider-verse",
    title: "Spider-Man: Across the Spider-Verse",
    tmdb_id: 569094,
    poster: "/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg",
    release_year: 2023,
    rating: "PG",
    runtime: "140 min",
    director: "Joaquim Dos Santos, Kemp Powers, Justin K. Thompson",
    genres: ["Animation", "Action", "Adventure", "Sci-Fi"],
    synopsis: "Miles Morales follows Gwen Stacy into the multiverse and meets a whole society of Spider-People. They have rules about what has to happen to him, and Miles does not agree.",
    streaming_options: [
      { platform: "Disney+", type: "Subscription", url: "https://www.disneyplus.com" },
      { platform: "Prime Video", type: "Subscription", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "Every world has its own art style and somehow it all works. Heads up: it ends on a cliffhanger, so do not expect a finished story."
  },
  {
    slug: "top-gun-maverick",
    title: "Top Gun: Maverick",
    tmdb_id: 361743,
    poster: "/n0YuM4f5lvGAP6MAW2kBIzugXnc.jpg",
    release_year: 2022,
    rating: "PG-13",
    runtime: "130 min",
    director: "Joseph Kosinski",
    genres: ["Action", "Drama"],
    synopsis: "Thirty years after the first film, Pete Mitchell is called back to train young Top Gun pilots for a near-impossible mission, including the son of his late friend Goose.",
    streaming_options: [
      { platform: "Netflix", type: "Subscription", url: "https://www.netflix.com" },
      { platform: "Paramount+", type: "Subscription", url: "https://www.paramountplus.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "A crowd pleaser in the old-school sense. The flying is real and you can feel it. You do not need to have seen the 1986 movie, but it helps with a couple of scenes."
  },
  {
    slug: "barbie",
    title: "Barbie",
    tmdb_id: 346698,
    poster: "/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg",
    release_year: 2023,
    rating: "PG-13",
    runtime: "114 min",
    director: "Greta Gerwig",
    genres: ["Comedy", "Adventure", "Fantasy"],
    synopsis: "Life in Barbieland is perfect until Barbie starts thinking about death. She and Ken head to the real world to find out what is wrong, and it does not go to plan.",
    streaming_options: [
      { platform: "HBO Max", type: "Subscription", url: "https://www.hbomax.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "Funnier than it had any right to be. Ryan Gosling steals most of his scenes, and \"I'm Just Ken\" will be stuck in your head for a week."
  },
  {
    slug: "everything-everywhere-all-at-once",
    title: "Everything Everywhere All at Once",
    tmdb_id: 545611,
    poster: "/u68AjlvlutfEIcpmbYpKcdi09ut.jpg",
    release_year: 2022,
    rating: "R",
    runtime: "139 min",
    director: "Daniel Kwan, Daniel Scheinert",
    genres: ["Action", "Sci-Fi", "Adventure", "Comedy"],
    synopsis: "Evelyn runs a laundromat, is behind on her taxes and her marriage is falling apart. Then she learns she can jump into other versions of her life, and only she can stop a threat to all of them.",
    streaming_options: [
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "Weird, loud and messy, and then it hits you with a quiet scene about family that you will not see coming. Go in knowing as little as possible."
  },
  {
    slug: "avatar",
    title: "Avatar",
    tmdb_id: 19995,
    poster: "/gKY6q7SjCkAU6FqvqWybDYgUKIF.jpg",
    release_year: 2009,
    rating: "PG-13",
    runtime: "162 min",
    director: "James Cameron",
    genres: ["Action", "Adventure", "Sci-Fi", "Fantasy"],
    synopsis: "Paralyzed ex-Marine Jake Sully is sent to the moon Pandora in a Na'vi body to win over the locals. He ends up switching sides when the mining company moves in.",
    streaming_options: [
      { platform: "Disney+", type: "Subscription", url: "https://www.disneyplus.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "The plot is familiar, but there is a reason it was the biggest movie in the world for years. Worth a rewatch before the sequels."
  },
  {
    slug: "the-avengers",
    title: "The Avengers",
    tmdb_id: 24428,
    poster: "/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg",
    release_year: 2012,
    rating: "PG-13",
    runtime: "143 min",
    director: "Joss Whedon",
    genres: ["Action", "Sci-Fi", "Adventure"],
    synopsis: "Loki steals the Tesseract and brings an alien army toward Earth. Nick Fury puts Iron Man, Captain America, Thor, Hulk, Black Widow and Hawkeye on one team, and they do not get along.",
    streaming_options: [
      { platform: "Disney+", type: "Subscription", url: "https://www.disneyplus.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "The one that made team-up movies a thing. The jokes still land and the Battle of New York is a blast. Good starting point if you are new to Marvel."
  },
  {
    slug: "avengers-endgame",
    title: "Avengers: Endgame",
    tmdb_id: 299534,
    poster: "/jtDv3lCnST0fZRvdYFwR5CVwK2x.jpg",
    release_year: 2019,
    rating: "PG-13",
    runtime: "181 min",
    director: "Anthony Russo, Joe Russo",
    genres: ["Action", "Adventure", "Sci-Fi"],
    synopsis: "Five years after Thanos wiped out half of all life, the Avengers who are left get one last chance to undo it, and it means going back in time.",
    streaming_options: [
      { platform: "Disney+", type: "Subscription", url: "https://www.disneyplus.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "A victory lap for ten years of Marvel movies. It works best if you have seen Infinity War and a few of the others. The final battle is pure fan service and that is fine."
  },
  {
    slug: "parasite",
    title: "Parasite",
    tmdb_id: 496243,
    poster: "/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
    release_year: 2019,
    rating: "R",
    runtime: "132 min",
    director: "Bong Joon Ho",
    genres: ["Comedy", "Thriller", "Drama"],
    synopsis: "The broke Kim family talks its way, one by one, into jobs with the rich Park family. The plan works well, until something in the Parks' house changes everything.",
    streaming_options: [
      { platform: "Kanopy (library card)", type: "Free", url: "https://www.kanopy.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "Starts as a dark comedy and turns into something much tenser. Do not read anything about it before watching. Subtitles are worth it, we promise."
  },
  {
    slug: "knives-out",
    title: "Knives Out",
    tmdb_id: 546554,
    poster: "/pThyQovXQrw2m0s9x82twj48Jq4.jpg",
    release_year: 2019,
    rating: "PG-13",
    runtime: "130 min",
    director: "Rian Johnson",
    genres: ["Comedy", "Crime", "Mystery", "Thriller"],
    synopsis: "Crime novelist Harlan Thrombey is found dead the morning after his 85th birthday. Detective Benoit Blanc moves in on his family, and everyone has a reason to lie.",
    streaming_options: [
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "A proper whodunit with a great cast who all seem to be having fun. Daniel Craig's accent alone is worth it. Then watch Glass Onion on Netflix."
  },
  {
    slug: "deadpool-and-wolverine",
    title: "Deadpool & Wolverine",
    tmdb_id: 533535,
    poster: "/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg",
    release_year: 2024,
    rating: "R",
    runtime: "128 min",
    director: "Shawn Levy",
    genres: ["Action", "Comedy", "Sci-Fi"],
    synopsis: "The TVA pulls Wade Wilson out of retirement with news that his world is ending. To save it, he teams up with a very reluctant Wolverine from another timeline.",
    streaming_options: [
      { platform: "Disney+", type: "Subscription", url: "https://www.disneyplus.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "Lots of cameos and in-jokes, so it plays better if you know your Marvel and Fox history. Not for kids, despite being on Disney+."
  },
  {
    slug: "furiosa-a-mad-max-saga",
    title: "Furiosa: A Mad Max Saga",
    tmdb_id: 786892,
    poster: "/iADOJ8Zymht2JPMoy3R7xceZprc.jpg",
    release_year: 2024,
    rating: "R",
    runtime: "148 min",
    director: "George Miller",
    genres: ["Action", "Sci-Fi", "Adventure"],
    synopsis: "Taken from her home as a child, Furiosa grows up between two warlords, Dementus and Immortan Joe, and spends years planning her way back.",
    streaming_options: [
      { platform: "HBO Max", type: "Subscription", url: "https://www.hbomax.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "Slower and more of an epic than Fury Road, but the war rig sequence in the middle is incredible. Chris Hemsworth makes a great, annoying villain."
  },
  {
    slug: "kingdom-of-the-planet-of-the-apes",
    title: "Kingdom of the Planet of the Apes",
    tmdb_id: 653346,
    poster: "/gKkl37BQuKTanygYQG1pyYgLVgf.jpg",
    release_year: 2024,
    rating: "PG-13",
    runtime: "145 min",
    director: "Wes Ball",
    genres: ["Sci-Fi", "Action", "Adventure"],
    synopsis: "Generations after Caesar, a young ape named Noa loses his clan to a ruler who has twisted Caesar's words. He sets out with a human girl who knows more than she says.",
    streaming_options: [
      { platform: "HBO Max", type: "Subscription", url: "https://www.hbomax.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "A solid adventure that you can watch without seeing the earlier trilogy. The effects on the apes are so good you stop noticing them."
  },
  {
    slug: "twisters",
    title: "Twisters",
    tmdb_id: 718821,
    poster: "/pjnD08FlMAIXsfOLKQbvmO0f0MD.jpg",
    release_year: 2024,
    rating: "PG-13",
    runtime: "122 min",
    director: "Lee Isaac Chung",
    genres: ["Action", "Adventure", "Thriller"],
    synopsis: "Former storm chaser Kate goes back to Oklahoma to test a new system and ends up working with Tyler, a YouTube tornado wrangler she cannot stand.",
    streaming_options: [
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "Exactly what you want from a summer disaster movie. Glen Powell is charming, the storms sound huge, and nobody is pretending this is high art."
  },
  {
    slug: "beetlejuice-beetlejuice",
    title: "Beetlejuice Beetlejuice",
    tmdb_id: 917496,
    poster: "/kKgQzkUCnQmeTPkyIwHly2t6ZFI.jpg",
    release_year: 2024,
    rating: "PG-13",
    runtime: "105 min",
    director: "Tim Burton",
    genres: ["Fantasy", "Comedy", "Horror"],
    synopsis: "After a family death, three generations of Deetz women go back to Winter River. When Lydia's daughter opens a door to the afterlife, the only one who can help is the ghost Lydia hoped to never see again.",
    streaming_options: [
      { platform: "HBO Max", type: "Subscription", url: "https://www.hbomax.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "Feels like a Tim Burton movie from the 90s, in a good way. Michael Keaton slips back into the role like he never left. A good pick for October."
  },
  {
    slug: "wicked",
    title: "Wicked",
    tmdb_id: 402431,
    poster: "/xDGbZ0JJ3mYaGKy4Nzd9Kph6M9L.jpg",
    release_year: 2024,
    rating: "PG",
    runtime: "160 min",
    director: "Jon M. Chu",
    genres: ["Fantasy", "Drama", "Romance", "Music"],
    synopsis: "Long before Dorothy, green-skinned Elphaba and popular Glinda become unlikely roommates at Shiz University. Their friendship gets tested once they meet the Wizard.",
    streaming_options: [
      { platform: "Hulu", type: "Subscription", url: "https://www.hulu.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "Cynthia Erivo and Ariana Grande are both great, and \"Defying Gravity\" is a goosebumps moment. It covers only the first act of the stage show, and Wicked: For Good finishes the story."
  },
  {
    slug: "moana-2",
    title: "Moana 2",
    tmdb_id: 1241982,
    poster: "/aLVkiINlIeCkcZIzb7XHzPYgO6L.jpg",
    release_year: 2024,
    rating: "PG",
    runtime: "100 min",
    director: "David G. Derrick Jr., Jason Hand, Dana Ledoux Miller",
    genres: ["Animation", "Adventure", "Family", "Fantasy"],
    synopsis: "Three years after her first trip, Moana gets a call from her ancestors. She puts together a new crew and sails toward a lost island cursed by an angry god.",
    streaming_options: [
      { platform: "Disney+", type: "Subscription", url: "https://www.disneyplus.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "Kids will love it. Adults may find the songs less catchy than the first film's, but the ocean looks gorgeous and Maui is still fun."
  },
  {
    slug: "nosferatu",
    title: "Nosferatu",
    tmdb_id: 426063,
    poster: "/d0B8xDdqBZlzlPEzES8lu5LlNQn.jpg",
    release_year: 2024,
    rating: "R",
    runtime: "132 min",
    director: "Robert Eggers",
    genres: ["Horror", "Fantasy", "Drama"],
    synopsis: "In 1830s Germany, young Ellen Hutter is haunted by an ancient vampire, Count Orlok. When her husband travels to his castle on business, the count follows him home.",
    streaming_options: [
      { platform: "Hulu", type: "Subscription", url: "https://www.hulu.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "Gothic horror done properly, cold, dark and genuinely creepy. Lily-Rose Depp throws herself into it. Watch with the lights off, not with the kids."
  },
  {
    slug: "avatar-fire-and-ash",
    title: "Avatar: Fire and Ash",
    tmdb_id: 83533,
    poster: "/bRBeSHfGHwkEpImlhxPmOcUsaeg.jpg",
    release_year: 2025,
    rating: "PG-13",
    runtime: "197 min",
    director: "James Cameron",
    genres: ["Sci-Fi", "Action", "Adventure"],
    synopsis: "Still grieving, the Sully family runs into the Ash People, a fire-worshipping Na'vi clan led by Varang, who has no interest in peace with anyone.",
    streaming_options: [
      { platform: "Disney+", type: "Subscription", url: "https://www.disneyplus.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "More of what you liked in The Way of Water, plus a properly scary new villain. Watch the second film first, this one picks up right after it."
  },
  {
    slug: "avengers-doomsday",
    title: "Avengers: Doomsday",
    tmdb_id: 1003596,
    poster: "/jzPwsojjFStf5lR5Nm07w2hH56G.jpg",
    release_year: 2026,
    rating: "PG-13",
    runtime: "151 min",
    director: "Anthony Russo, Joe Russo",
    genres: ["Action", "Adventure", "Sci-Fi"],
    synopsis: "Victor von Doom is coming for the multiverse, and the Avengers, the X-Men, the Fantastic Four and others have to work together to stop him.",
    streaming_options: [
      { platform: "In theaters", type: "Now playing", url: "https://www.fandango.com" }
    ],
    editorial_review: "Out in theaters now. Disney movies usually land on Disney+ a few months after release, and we will update this page once a date is announced."
  },
  {
    slug: "spider-man-brand-new-day",
    title: "Spider-Man: Brand New Day",
    tmdb_id: 969681,
    poster: "/bjiS5ipwxb9JFy3XRRN4OAilSeX.jpg",
    release_year: 2026,
    rating: "PG-13",
    runtime: "145 min",
    director: "Destin Daniel Cretton",
    genres: ["Action", "Adventure", "Sci-Fi"],
    synopsis: "Nobody remembers who Peter Parker is anymore. He is living alone in New York, working as Spider-Man full time, and trying to build a life from scratch.",
    streaming_options: [
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "A smaller, street-level Spider-Man story, and that is a nice change after the multiverse movies. Tom Holland is still the best part."
  },
  {
    slug: "the-godfather",
    title: "The Godfather",
    tmdb_id: 238,
    poster: "/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",
    release_year: 1972,
    rating: "R",
    runtime: "175 min",
    director: "Francis Ford Coppola",
    genres: ["Crime", "Drama"],
    synopsis: "Vito Corleone runs one of New York's most powerful crime families. When an attempt on his life goes wrong, his youngest son Michael, the one who wanted nothing to do with the business, is pulled in.",
    streaming_options: [
      { platform: "Paramount+", type: "Subscription", url: "https://www.paramountplus.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "It earns every bit of its reputation. Watch how Al Pacino changes from the first scene to the last. Slow by today's standards, so pick a night when you can give it your full attention."
  },
  {
    slug: "the-shawshank-redemption",
    title: "The Shawshank Redemption",
    tmdb_id: 278,
    poster: "/9cqNxx0GxF0bflZmeSMuL5tnGzr.jpg",
    release_year: 1994,
    rating: "R",
    runtime: "142 min",
    director: "Frank Darabont",
    genres: ["Drama", "Crime"],
    synopsis: "Banker Andy Dufresne gets two life sentences for a murder he says he didn't commit. Inside Shawshank prison he becomes friends with Red, the man who can get you anything.",
    streaming_options: [
      { platform: "Tubi", type: "Free", url: "https://tubitv.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "Flopped in theaters and then became the movie everyone's dad recommends, for good reason. Morgan Freeman's narration does a lot of the work, and the ending still gets people."
  },
  {
    slug: "forrest-gump",
    title: "Forrest Gump",
    tmdb_id: 13,
    poster: "/Cw4hIUIAmSYfK9QfaUW5igp9La.jpg",
    release_year: 1994,
    rating: "PG-13",
    runtime: "142 min",
    director: "Robert Zemeckis",
    genres: ["Comedy", "Drama", "Romance"],
    synopsis: "Sitting at a bus stop, Forrest tells strangers his life story: football star, war hero, shrimp boat captain, and the whole time in love with his childhood friend Jenny.",
    streaming_options: [
      { platform: "Paramount+", type: "Subscription", url: "https://www.paramountplus.com" },
      { platform: "Kanopy (library card)", type: "Free", url: "https://www.kanopy.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "Sweet, funny and a little sad. Tom Hanks makes a character that could have been a joke into someone you root for. Good one to watch with your parents."
  },
  {
    slug: "the-matrix",
    title: "The Matrix",
    tmdb_id: 603,
    poster: "/dXNAPwY7VrqMAo51EKhhCJfaGb5.jpg",
    release_year: 1999,
    rating: "R",
    runtime: "136 min",
    director: "Lana Wachowski, Lilly Wachowski",
    genres: ["Action", "Sci-Fi"],
    synopsis: "Office worker and part-time hacker Neo is contacted by Morpheus, who tells him the world he lives in isn't real. Taking the red pill shows him what is.",
    streaming_options: [
      { platform: "Pluto TV", type: "Free", url: "https://pluto.tv" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "Changed how action movies looked for the next decade. The lobby shootout and bullet time still feel cool. The sequels are optional, this one stands on its own."
  },
  {
    slug: "titanic",
    title: "Titanic",
    tmdb_id: 597,
    poster: "/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
    release_year: 1997,
    rating: "PG-13",
    runtime: "194 min",
    director: "James Cameron",
    genres: ["Drama", "Romance"],
    synopsis: "On the Titanic's first voyage, rich and unhappy Rose meets Jack, a broke artist who won the ticket in a card game. They fall for each other days before the ship hits an iceberg.",
    streaming_options: [
      { platform: "Paramount+", type: "Subscription", url: "https://www.paramountplus.com" },
      { platform: "Kanopy (library card)", type: "Free", url: "https://www.kanopy.com" },
      { platform: "Tubi", type: "Free", url: "https://tubitv.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Subscription", url: "https://tv.apple.com" }
    ],
    editorial_review: "You know how it ends and it still works. The second half, when the ship goes down, is some of the best disaster filmmaking ever. Long, so maybe split it over two nights."
  },
  {
    slug: "jurassic-park",
    title: "Jurassic Park",
    tmdb_id: 329,
    poster: "/oU7Oq2kFAAlGqbU4VoAE36g4hoI.jpg",
    release_year: 1993,
    rating: "PG-13",
    runtime: "127 min",
    director: "Steven Spielberg",
    genres: ["Adventure", "Sci-Fi"],
    synopsis: "A billionaire has brought dinosaurs back to life for a new theme park. He invites a few scientists for a preview weekend, and then the power goes out.",
    streaming_options: [
      { platform: "Peacock", type: "Subscription", url: "https://www.peacocktv.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "Over 30 years old and the T. rex still looks better than most CGI today. The kitchen scene with the raptors is a perfect bit of suspense. Better than every sequel."
  },
  {
    slug: "avengers-infinity-war",
    title: "Avengers: Infinity War",
    tmdb_id: 299536,
    poster: "/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg",
    release_year: 2018,
    rating: "PG-13",
    runtime: "149 min",
    director: "Anthony Russo, Joe Russo",
    genres: ["Action", "Adventure", "Sci-Fi"],
    synopsis: "Thanos is collecting the six Infinity Stones so he can wipe out half of all life with a snap. The Avengers and the Guardians of the Galaxy try to stop him.",
    streaming_options: [
      { platform: "Disney+", type: "Subscription", url: "https://www.disneyplus.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "Thanos is the main character here, and that's why it works. The ending was a genuine shock in theaters. Watch it right before Endgame."
  },
  {
    slug: "black-panther",
    title: "Black Panther",
    tmdb_id: 284054,
    poster: "/uxzzxijgPIY7slzFvMotPv8wjKA.jpg",
    release_year: 2018,
    rating: "PG-13",
    runtime: "134 min",
    director: "Ryan Coogler",
    genres: ["Action", "Adventure", "Sci-Fi"],
    synopsis: "After his father's death, T'Challa comes home to the hidden African nation of Wakanda to take the throne. Then Killmonger shows up with his own claim to it.",
    streaming_options: [
      { platform: "Disney+", type: "Subscription", url: "https://www.disneyplus.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "One of the few Marvel movies where the villain has a point. Chadwick Boseman is calm and regal, and Wakanda looks like nowhere else in the MCU."
  },
  {
    slug: "the-lion-king",
    title: "The Lion King",
    tmdb_id: 8587,
    poster: "/sKCr78MXSLixwmZ8DyJLrpMsd15.jpg",
    release_year: 1994,
    rating: "G",
    runtime: "89 min",
    director: "Roger Allers, Rob Minkoff",
    genres: ["Animation", "Family", "Drama"],
    synopsis: "Young lion Simba is meant to be king after his father Mufasa. When his uncle Scar takes the throne, Simba runs away and has to decide whether to go back.",
    streaming_options: [
      { platform: "Disney+", type: "Subscription", url: "https://www.disneyplus.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "The animated original, not the 2019 remake. The opening song is still an all-timer, and the stampede scene will hit harder than you remember. Keep tissues nearby."
  },
  {
    slug: "spider-man-no-way-home",
    title: "Spider-Man: No Way Home",
    tmdb_id: 634649,
    poster: "/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg",
    release_year: 2021,
    rating: "PG-13",
    runtime: "148 min",
    director: "Jon Watts",
    genres: ["Action", "Adventure", "Sci-Fi"],
    synopsis: "Everyone now knows Peter Parker is Spider-Man. He asks Doctor Strange to make the world forget, the spell goes wrong, and villains from other universes start showing up.",
    streaming_options: [
      { platform: "Disney+", type: "Subscription", url: "https://www.disneyplus.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "A huge crowd pleaser, especially if you grew up with the older Spider-Man movies. Watch it before Brand New Day, since that one picks up right after."
  },
  {
    slug: "joker",
    title: "Joker",
    tmdb_id: 475557,
    poster: "/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
    release_year: 2019,
    rating: "R",
    runtime: "122 min",
    director: "Todd Phillips",
    genres: ["Crime", "Thriller", "Drama"],
    synopsis: "Arthur Fleck is a struggling party clown and wannabe comedian in a run-down Gotham City. As one thing after another goes wrong in his life, he starts to fall apart.",
    streaming_options: [
      { platform: "HBO Max", type: "Subscription", url: "https://www.hbomax.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "Not a superhero movie at all. It's a grim character study, and Joaquin Phoenix won the Oscar for it. Heavy and uncomfortable, which is the point."
  },
  {
    slug: "mad-max-fury-road",
    title: "Mad Max: Fury Road",
    tmdb_id: 76341,
    poster: "/ulcAi4dKpAjHwYGS08vNyx9H6I9.jpg",
    release_year: 2015,
    rating: "R",
    runtime: "120 min",
    director: "George Miller",
    genres: ["Action", "Adventure", "Sci-Fi"],
    synopsis: "In a desert wasteland, Imperator Furiosa escapes a warlord with five of his wives. Max, a drifter who was just trying to survive, ends up driving alongside her.",
    streaming_options: [
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "Basically one two-hour car chase, and it never gets boring. Most of the stunts are real. Watch it before Furiosa, the prequel."
  },
  {
    slug: "dune",
    title: "Dune",
    tmdb_id: 438631,
    poster: "/v1tRXZ4JtD2Iv6fjkPvT4GiwslV.jpg",
    release_year: 2021,
    rating: "PG-13",
    runtime: "155 min",
    director: "Denis Villeneuve",
    genres: ["Sci-Fi", "Adventure"],
    synopsis: "House Atreides is given control of Arrakis, the desert planet that produces the most valuable substance in the universe. It's a trap, and young Paul Atreides is caught in the middle.",
    streaming_options: [
      { platform: "HBO Max", type: "Subscription", url: "https://www.hbomax.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "A lot of setup, and it ends mid-story, but it looks and sounds huge. You need this one to follow Part Two."
  },
  {
    slug: "back-to-the-future",
    title: "Back to the Future",
    tmdb_id: 105,
    poster: "/vN5B5WgYscRGcQpVhHl6p9DDTP0.jpg",
    release_year: 1985,
    rating: "PG",
    runtime: "116 min",
    director: "Robert Zemeckis",
    genres: ["Adventure", "Comedy", "Sci-Fi"],
    synopsis: "Teenager Marty McFly is accidentally sent back to 1955 in a time machine built from a DeLorean. He gets in the way of his parents meeting and has to fix it before he disappears.",
    streaming_options: [
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "As close to a perfect fun movie as it gets. Every setup pays off, and it works for all ages. If you have kids who haven't seen it, fix that this weekend."
  },
  {
    slug: "toy-story",
    title: "Toy Story",
    tmdb_id: 862,
    poster: "/uXDfjJbdP4ijW5hWSBrPrlKpxab.jpg",
    release_year: 1995,
    rating: "G",
    runtime: "81 min",
    director: "John Lasseter",
    genres: ["Animation", "Family", "Comedy"],
    synopsis: "Woody the cowboy is Andy's favorite toy, until Buzz Lightyear arrives for his birthday. The two rivals get lost outside the house and have to work together to get home.",
    streaming_options: [
      { platform: "Disney+", type: "Subscription", url: "https://www.disneyplus.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "The first fully computer-animated feature, and the story is why it lasted. Short, funny and sweet. All four movies are worth watching in order."
  },
  {
    slug: "star-wars",
    title: "Star Wars: A New Hope",
    tmdb_id: 11,
    poster: "/fai0rspsNeJCS69wHNjOdWxcI7P.jpg",
    release_year: 1977,
    rating: "PG",
    runtime: "121 min",
    director: "George Lucas",
    genres: ["Adventure", "Action", "Sci-Fi"],
    synopsis: "Farm boy Luke Skywalker finds a message from Princess Leia hidden in a droid. With an old Jedi, a smuggler and a Wookiee, he sets out to rescue her from the Empire.",
    streaming_options: [
      { platform: "Disney+", type: "Subscription", url: "https://www.disneyplus.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "Where it all started. Simple good-versus-evil story told really well, and it's still the best place to start the saga."
  },
  {
    slug: "harry-potter-and-the-sorcerers-stone",
    title: "Harry Potter and the Sorcerer's Stone",
    tmdb_id: 671,
    poster: "/wuMc08IPKEatf9rnMNXvIDxqP4W.jpg",
    release_year: 2001,
    rating: "PG",
    runtime: "152 min",
    director: "Chris Columbus",
    genres: ["Fantasy", "Adventure", "Family"],
    synopsis: "On his 11th birthday, Harry finds out he's a wizard and gets a place at Hogwarts. He makes his first real friends and learns the truth about how his parents died.",
    streaming_options: [
      { platform: "HBO Max", type: "Subscription", url: "https://www.hbomax.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "Cozy and full of wonder, more of a kids' movie than the later ones. Perfect for a holiday rewatch, and the rest of the series is usually on the same service."
  },
  {
    slug: "pulp-fiction",
    title: "Pulp Fiction",
    tmdb_id: 680,
    poster: "/vQWk5YBFWF4bZaofAbv0tShwBvQ.jpg",
    release_year: 1994,
    rating: "R",
    runtime: "154 min",
    director: "Quentin Tarantino",
    genres: ["Crime", "Thriller"],
    synopsis: "Two hitmen, a boxer who won't throw a fight, a gangster's wife and a pair of diner robbers. Their stories in Los Angeles cross over, told out of order.",
    streaming_options: [
      { platform: "Paramount+", type: "Subscription", url: "https://www.paramountplus.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "The dialogue is the star, people still quote it. Violent and very funny. Not one to put on with the family."
  },
  {
    slug: "gladiator",
    title: "Gladiator",
    tmdb_id: 98,
    poster: "/aDb548BOkFfI4nFm0kx8A3Ezh7H.jpg",
    release_year: 2000,
    rating: "R",
    runtime: "155 min",
    director: "Ridley Scott",
    genres: ["Action", "Drama", "Adventure"],
    synopsis: "Maximus, a Roman general, is betrayed by the emperor's son and loses his family and his freedom. He fights his way up through the arena for a chance at revenge.",
    streaming_options: [
      { platform: "Netflix", type: "Subscription", url: "https://www.netflix.com" },
      { platform: "Paramount+", type: "Subscription", url: "https://www.paramountplus.com" },
      { platform: "Peacock", type: "Subscription", url: "https://www.peacocktv.com" },
      { platform: "Kanopy (library card)", type: "Free", url: "https://www.kanopy.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "Still the one to beat for this kind of movie. Russell Crowe won the Oscar for it and Joaquin Phoenix is a great, slimy villain. Watch it before Gladiator II, which leans on it a lot."
  },
  {
    slug: "shrek",
    title: "Shrek",
    tmdb_id: 808,
    poster: "/zscUsmzDJFZjUY8f8BQqMSWlmNQ.jpg",
    release_year: 2001,
    rating: "PG",
    runtime: "90 min",
    director: "Andrew Adamson, Vicky Jenson",
    genres: ["Animation", "Family", "Comedy", "Fantasy"],
    synopsis: "An ogre who wants to be left alone finds his swamp full of fairy tale characters. To get it back, he agrees to rescue a princess, with a donkey who won't stop talking.",
    streaming_options: [
      { platform: "Netflix", type: "Subscription", url: "https://www.netflix.com" },
      { platform: "Peacock", type: "Subscription", url: "https://www.peacocktv.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "The animation shows its age but the jokes don't. Kids get the slapstick, adults get everything else. Only 90 minutes, so it's an easy pick for movie night."
  },
  {
    slug: "the-martian",
    title: "The Martian",
    tmdb_id: 286217,
    poster: "/5BHuvQ6p9kfc091Z8RiFNhCwL4b.jpg",
    release_year: 2015,
    rating: "PG-13",
    runtime: "141 min",
    director: "Ridley Scott",
    genres: ["Sci-Fi", "Adventure", "Drama"],
    synopsis: "Astronaut Mark Watney is left behind on Mars when his crew thinks he's dead. With little food and no way to call home, he has to figure out how to stay alive.",
    streaming_options: [
      { platform: "Hulu", type: "Subscription", url: "https://www.hulu.com" },
      { platform: "Tubi", type: "Free", url: "https://tubitv.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "A survival story that's surprisingly cheerful. Matt Damon is alone for most of it and never dull. Good for people who say they don't like sci-fi."
  },
  {
    slug: "the-devil-wears-prada",
    title: "The Devil Wears Prada",
    tmdb_id: 350,
    poster: "/8912AsVuS7Sj915apArUFbv6F9L.jpg",
    release_year: 2006,
    rating: "PG-13",
    runtime: "109 min",
    director: "David Frankel",
    genres: ["Comedy", "Drama"],
    synopsis: "Fresh out of college, Andy takes a job as assistant to Miranda Priestly, the most feared editor in fashion. It's supposed to be a stepping stone, and then it takes over her life.",
    streaming_options: [
      { platform: "Netflix", type: "Subscription", url: "https://www.netflix.com" },
      { platform: "Hulu", type: "Subscription", url: "https://www.hulu.com" },
      { platform: "Disney+", type: "Subscription", url: "https://www.disneyplus.com" },
      { platform: "Tubi", type: "Free", url: "https://tubitv.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "Meryl Streep barely raises her voice and she's terrifying. Emily Blunt gets the best one-liners. Endlessly rewatchable, and a good refresher before the 2026 sequel."
  },
  {
    slug: "the-grand-budapest-hotel",
    title: "The Grand Budapest Hotel",
    tmdb_id: 120467,
    poster: "/eWdyYQreja6JGCzqHWXpWHDrrPo.jpg",
    release_year: 2014,
    rating: "R",
    runtime: "100 min",
    director: "Wes Anderson",
    genres: ["Comedy", "Drama"],
    synopsis: "Between the wars, a famous hotel concierge is accused of murdering a rich guest. He goes on the run with his young lobby boy and a very valuable painting.",
    streaming_options: [
      { platform: "Hulu", type: "Subscription", url: "https://www.hulu.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "If you've never seen a Wes Anderson movie, start with this one. Every shot looks like a postcard, and Ralph Fiennes is hilarious. It's quick too, at about 100 minutes."
  },
  {
    slug: "schindlers-list",
    title: "Schindler's List",
    tmdb_id: 424,
    poster: "/sF1U4EUQS8YHUYjNl3pMGNIQyr0.jpg",
    release_year: 1993,
    rating: "R",
    runtime: "195 min",
    director: "Steven Spielberg",
    genres: ["Drama", "History"],
    synopsis: "Oskar Schindler, a German businessman, starts out making money from the war. As he sees what is happening to his Jewish workers, he spends everything he has to save them.",
    streaming_options: [
      { platform: "Peacock", type: "Subscription", url: "https://www.peacocktv.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "One of the most important movies ever made, and a very hard one to watch. Over three hours, mostly in black and white. Give it your full attention and don't plan anything after."
  },
  {
    slug: "e-t-the-extra-terrestrial",
    title: "E.T. the Extra-Terrestrial",
    tmdb_id: 601,
    poster: "/an0nD6uq6byfxXCfk6lQBzdL2J1.jpg",
    release_year: 1982,
    rating: "PG",
    runtime: "115 min",
    director: "Steven Spielberg",
    genres: ["Sci-Fi", "Family", "Adventure"],
    synopsis: "Ten-year-old Elliott finds an alien who was left behind on Earth and hides him in his bedroom. While the government searches, the kids try to help him get home.",
    streaming_options: [
      { platform: "Peacock", type: "Subscription", url: "https://www.peacocktv.com" },
      { platform: "Prime Video", type: "Rent / Buy", url: "https://www.amazon.com/gp/video/storefront" },
      { platform: "Apple TV", type: "Rent / Buy", url: "https://tv.apple.com" }
    ],
    editorial_review: "Sweet without being sappy, and the bike scene still gives you chills. A few parts are intense for very young kids. Have tissues ready for the end."
  }
];

// Lets build scripts (Node) read this file too. Browsers ignore it.
if (typeof module !== "undefined") { module.exports = { moviesData, SITE_DOMAIN }; }
