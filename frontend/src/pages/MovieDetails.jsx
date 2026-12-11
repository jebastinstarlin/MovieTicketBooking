import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import dune2Poster from "../assets/posters/poster_dune_2.jpg";
import duneBanner from "../assets/banner/duneBanner.png";
import ranabali from "../assets/posters/ranabali.jpg";
import ranabaliBanner from "../assets/banner/ranabali_banner.png";

/* Movie information
   The id must match the id used in your Home page. */

const MOVIES = {
  "dune-part-two": {
    title: "Dune: Part Two",
    rating: "8.8",
    genres: ["Sci-Fi", "Adventure", "Drama"],
    duration: "2h 46m",
    language: "English",
    certificate: "U/A 13+",
    releaseDate: "March 1, 2024",
    poster: dune2Poster,
    banner: duneBanner,
    trailerUrl: "https://www.youtube.com/embed/Way9Dexny3w",
    description:
      "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.",
    highlights:
      "A journey of power, survival and destiny in a vast desert world, where politics, prophecy and courage decide the fate of humanity.",
    cast: [
      { name: "Timothée Chalamet", role: "Paul Atreides" },
      { name: "Zendaya", role: "Chani" },
      { name: "Rebecca Ferguson", role: "Lady Jessica" },
      { name: "Josh Brolin", role: "Gurney Halleck" },
      { name: "Austin Butler", role: "Feyd-Rautha" },
    ],
    related: ["oppenheimer", "the-batman"],
  },

  "deadpool-wolverine": {
    title: "Deadpool & Wolverine",
    rating: "8.1",
    genres: ["Action", "Comedy"],
    duration: "2h 7m",
    language: "Hindi",
    certificate: "A",
    releaseDate: "July 26, 2024",
    poster: ranabali,
    banner: ranabaliBanner,
    trailerUrl: "https://www.youtube.com/embed/eItYEP2Gkks",
    description:
      "Deadpool joins forces with Wolverine for an unexpected adventure that changes both of their lives.",
    highlights:
      "An action-packed superhero adventure filled with humour, friendship and spectacular battles.",
    cast: [
      { name: "Ryan Reynolds", role: "Deadpool" },
      { name: "Hugh Jackman", role: "Wolverine" },
      { name: "Emma Corrin", role: "Cassandra Nova" },
    ],
    related: ["the-batman", "oppenheimer"],
  },

  kunfu: {
    title: "Kung Fu Panda",
    rating: "7.6",
    genres: ["Animation", "Comedy", "Adventure"],
    duration: "1h 32m",
    language: "English",
    certificate: "U",
    releaseDate: "May 16, 2008",
    poster: "",
    banner: "",
    trailerUrl: "",
    description:
      "Po, a clumsy panda, discovers that he may be the legendary Dragon Warrior and must learn kung fu to protect his home.",
    highlights:
      "A heartwarming animated adventure about courage, friendship and believing in yourself.",
    cast: [
      { name: "Jack Black", role: "Po" },
      { name: "Dustin Hoffman", role: "Shifu" },
      { name: "Angelina Jolie", role: "Tigress" },
    ],
    related: ["kung-fu-panda-4", "the-batman"],
  },

  "kung-fu-panda-4": {
    title: "Kung Fu Panda 4",
    rating: "6.3",
    genres: ["Animation", "Action", "Comedy"],
    duration: "1h 34m",
    language: "English",
    certificate: "U",
    releaseDate: "March 8, 2024",
    poster: "",
    banner: "",
    trailerUrl: "",
    description:
      "Po must find and train a new Dragon Warrior while facing a powerful new enemy known as the Chameleon.",
    highlights:
      "A fun-filled animated adventure about leadership, change and discovering your true potential.",
    cast: [
      { name: "Jack Black", role: "Po" },
      { name: "Awkwafina", role: "Zhen" },
      { name: "Viola Davis", role: "The Chameleon" },
    ],
    related: ["kunfu", "deadpool-wolverine"],
  },

  oppenheimer: {
    title: "Oppenheimer",
    rating: "8.3",
    genres: ["Biography", "Drama", "History"],
    duration: "3h",
    language: "English",
    certificate: "A",
    releaseDate: "July 21, 2023",
    poster: "",
    banner: "",
    trailerUrl: "",
    description:
      "The story follows J. Robert Oppenheimer and his role in the development of the first atomic bomb.",
    highlights:
      "A powerful historical drama exploring scientific ambition, responsibility and the consequences of discovery.",
    cast: [
      { name: "Cillian Murphy", role: "J. Robert Oppenheimer" },
      { name: "Emily Blunt", role: "Katherine Oppenheimer" },
      { name: "Matt Damon", role: "Leslie Groves" },
      { name: "Robert Downey Jr.", role: "Lewis Strauss" },
    ],
    related: ["dune-part-two", "the-batman"],
  },

  "the-batman": {
    title: "The Batman",
    rating: "7.8",
    genres: ["Action", "Crime", "Drama"],
    duration: "2h 56m",
    language: "English",
    certificate: "UA 13+",
    releaseDate: "March 4, 2022",
    poster: "",
    banner: "",
    trailerUrl: "",
    description:
      "Batman investigates corruption in Gotham City while pursuing a mysterious criminal known as the Riddler.",
    highlights:
      "A dark detective story featuring mystery, crime, action and the struggle to bring justice to Gotham.",
    cast: [
      { name: "Robert Pattinson", role: "Bruce Wayne" },
      { name: "Zoë Kravitz", role: "Selina Kyle" },
      { name: "Paul Dano", role: "The Riddler" },
      { name: "Colin Farrell", role: "The Penguin" },
    ],
    related: ["deadpool-wolverine", "oppenheimer"],
  },
};

const TABS = ["About", "Cast & Crew", "Videos", "Reviews"];

function MovieDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("About");
  const [wishlisted, setWishlisted] = useState(false);
  const [showTrailer, setShowTrailer] = useState(false);

  // Get the selected movie using the URL id.
  const movie = MOVIES[id];

  // Display this message if the URL id does not exist.
  if (!movie) {
    return (
      <div className="min-h-[60vh] bg-light-surface flex flex-col items-center justify-center gap-4 px-4">
        <h1 className="text-3xl font-bold text-light-on-surface">
          Movie Not Found
        </h1>
        <p className="text-light-on-surface-variant">
          Sorry, we couldn't find this movie.
        </p>
        <button
          onClick={() => navigate("/")}
          className="px-6 py-3 rounded-full bg-amber-gold text-on-amber-gold font-semibold"
        >
          Back to Home
        </button>
      </div>
    );
  }

  const relatedMovies = movie.related
    .map((relatedId) => ({
      id: relatedId,
      ...MOVIES[relatedId],
    }))
    .filter((relatedMovie) => relatedMovie.title);

  return (
    <div className="w-full">
      {/* ================= HERO BANNER ================= */}
      <section className="relative bg-espresso text-on-espresso overflow-hidden">
        {movie.banner && (
          <img
            src={movie.banner}
            alt={`${movie.title} banner`}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-r from-espresso via-espresso/75 to-espresso/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-transparent to-espresso/40" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-gutter-lg lg:gap-gutter-xl">
            {/* Movie Poster */}
            <div className="w-40 sm:w-48 lg:w-52 shrink-0 rounded-lg overflow-hidden border border-amber-gold/40 shadow-lg bg-espresso-surface">
              {movie.poster ? (
                <img
                  src={movie.poster}
                  alt={`${movie.title} poster`}
                  className="w-full aspect-[2/3] object-cover"
                />
              ) : (
                <div className="w-full aspect-[2/3] flex items-center justify-center p-4 bg-espresso-surface text-center">
                  <span className="text-on-espresso font-bold text-xl">
                    {movie.title}
                  </span>
                </div>
              )}
            </div>

            {/* Movie Title and Actions */}
            <div className="flex flex-col gap-gutter-md">
              <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-on-espresso text-balance">
                {movie.title}
              </h1>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-body-md text-on-espresso">
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <span
                    className="material-symbols-outlined text-[18px] text-amber-gold"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                  {movie.rating}/10 (IMDb)
                </span>

                <span className="text-on-espresso-muted">•</span>

                <span>{movie.genres.join(" • ")}</span>

                <span className="text-on-espresso-muted">•</span>

                <span className="inline-flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[17px] text-amber-gold">
                    schedule
                  </span>
                  {movie.duration}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-md pt-1">
                <button
                  type="button"
                  onClick={() =>
                    alert("The seat selection and booking page has not been added yet.")
                  }
                  className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded-full bg-amber-gold text-on-amber-gold font-body text-label-lg hover:opacity-90 transition-opacity"
                >
                  Book Tickets
                  <span className="material-symbols-outlined text-[18px]">
                    arrow_forward
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setWishlisted((previous) => !previous)}
                  className="inline-flex items-center justify-center gap-gutter-sm px-5 py-3 rounded-full border border-on-espresso-muted/45 bg-espresso/60 text-on-espresso font-body text-label-lg hover:bg-espresso-surface transition-colors"
                >
                  <span
                    className="material-symbols-outlined text-[18px] text-amber-gold"
                    style={{
                      fontVariationSettings: wishlisted
                        ? "'FILL' 1"
                        : "'FILL' 0",
                    }}
                  >
                    favorite
                  </span>
                  {wishlisted ? "Added to Wishlist" : "Add to Wishlist"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= MAIN CONTENT ================= */}
      <main className="flex-1 bg-light-surface">
        {/* Tabs */}
        <div className="border-b border-light-outline-variant/60 bg-light-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              role="tablist"
              aria-label="Movie details sections"
              className="flex items-center gap-2 overflow-x-auto pt-2"
            >
              {TABS.map((tab) => {
                const isActive = activeTab === tab;

                return (
                  <button
                    key={tab}
                    role="tab"
                    aria-selected={isActive}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={
                      isActive
                        ? "px-5 py-2.5 rounded-t-md bg-beige-tab text-light-on-surface font-body text-label-lg border-b-2 border-amber-gold shrink-0"
                        : "px-5 py-2.5 text-light-on-surface-variant font-body text-label-lg hover:text-light-on-surface transition-colors shrink-0"
                    }
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Tab Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-section">
          {/* ================= ABOUT TAB ================= */}
          {activeTab === "About" && (
            <>
              <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
                {/* About Movie */}
                <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
                  <div className="flex flex-col gap-gutter-sm">
                    <div className="flex items-center gap-2.5">
                      <span className="w-1 h-5 rounded-full bg-amber-gold" />
                      <h2 className="font-headline text-headline-md text-light-on-surface">
                        About the Movie
                      </h2>
                    </div>

                    <p className="text-body-md text-light-on-surface-variant max-w-prose">
                      {movie.description}
                    </p>
                  </div>

                  {/* Movie Metadata */}
                  <div className="bg-beige-card rounded-md border border-light-outline-variant/60 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-light-outline-variant/60">
                    <div className="flex items-center gap-gutter-sm p-4">
                      <span className="material-symbols-outlined text-light-on-surface-variant">
                        language
                      </span>
                      <div>
                        <p className="text-label-sm text-light-on-surface-variant">
                          Language
                        </p>
                        <p className="text-label-lg text-light-on-surface">
                          {movie.language}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-gutter-sm p-4">
                      <span className="material-symbols-outlined text-light-on-surface-variant">
                        verified_user
                      </span>
                      <div>
                        <p className="text-label-sm text-light-on-surface-variant">
                          Certificate
                        </p>
                        <p className="text-label-lg text-light-on-surface">
                          {movie.certificate}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-gutter-sm p-4">
                      <span className="material-symbols-outlined text-light-on-surface-variant">
                        calendar_today
                      </span>
                      <div>
                        <p className="text-label-sm text-light-on-surface-variant">
                          Release Date
                        </p>
                        <p className="text-label-lg text-light-on-surface">
                          {movie.releaseDate}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Story Highlights */}
                  <div className="flex flex-col gap-gutter-sm">
                    <div className="flex items-center gap-2.5">
                      <span className="w-1 h-5 rounded-full bg-amber-gold" />
                      <h2 className="font-headline text-headline-md text-light-on-surface">
                        Story Highlights
                      </h2>
                    </div>

                    <p className="text-body-md text-light-on-surface-variant max-w-prose">
                      {movie.highlights}
                    </p>
                  </div>
                </div>

                {/* Trailer Card */}
                <div className="lg:col-span-6">
                  <button
                    type="button"
                    onClick={() => setShowTrailer(true)}
                    className="group relative w-full aspect-[16/9] rounded-lg overflow-hidden bg-espresso shadow-sm border border-light-outline-variant/50 block text-left"
                  >
                    {(movie.banner || movie.poster) && (
                      <img
                        src={movie.banner || movie.poster}
                        alt={`${movie.title} trailer preview`}
                        className="w-full h-full object-cover opacity-70 group-hover:scale-[1.02] transition-transform"
                      />
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/20 to-transparent" />

                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="w-14 h-14 rounded-full bg-light-surface-container-lowest text-espresso flex items-center justify-center shadow-md">
                        <span
                          className="material-symbols-outlined text-[30px]"
                          style={{ fontVariationSettings: "'FILL' 1" }}
                        >
                          play_arrow
                        </span>
                      </span>
                    </div>

                    <div className="absolute bottom-4 inset-x-0 text-center">
                      <span className="font-title text-title-md text-on-espresso">
                        Watch Trailer
                      </span>
                    </div>
                  </button>
                </div>
              </section>

              {/* Cast and Related Movies */}
              <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
                {/* Cast */}
                <div className="lg:col-span-6 flex flex-col gap-gutter-md">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="w-1 h-5 rounded-full bg-amber-gold" />
                      <h2 className="font-headline text-headline-md text-light-on-surface">
                        Cast &amp; Crew
                      </h2>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveTab("Cast & Crew")}
                      className="text-label-lg text-light-on-surface-variant hover:text-light-on-surface"
                    >
                      View All →
                    </button>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-gutter-md">
                    {movie.cast.map((person) => (
                      <div
                        key={person.name}
                        className="flex flex-col items-center text-center gap-2"
                      >
                        <div className="w-16 h-16 rounded-full border border-light-outline-variant/60 bg-beige-card flex items-center justify-center">
                          <span className="text-xl font-bold text-light-on-surface">
                            {person.name.charAt(0)}
                          </span>
                        </div>

                        <p className="text-label-sm font-semibold text-light-on-surface leading-tight">
                          {person.name}
                        </p>

                        <p className="text-label-sm text-light-on-surface-variant leading-tight">
                          {person.role}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Related Movies */}
                <div className="lg:col-span-6 flex flex-col gap-gutter-md">
                  <div className="flex items-center gap-2.5">
                    <span className="w-1 h-5 rounded-full bg-amber-gold" />
                    <h2 className="font-headline text-headline-md text-light-on-surface">
                      Related Movies
                    </h2>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-gutter-md">
                    {relatedMovies.map((relatedMovie) => (
                      <button
                        key={relatedMovie.id}
                        type="button"
                        onClick={() => {
                          navigate(`/movies/${relatedMovie.id}`);
                          setActiveTab("About");
                          setWishlisted(false);
                        }}
                        className="group text-left flex flex-col rounded-md hover:-translate-y-0.5 transition-transform"
                      >
                        <div className="aspect-[4/3] w-full rounded-md overflow-hidden border border-light-outline-variant/60 bg-beige-card mb-2 flex items-center justify-center p-3">
                          <span className="text-light-on-surface font-semibold text-center">
                            {relatedMovie.title}
                          </span>
                        </div>

                        <h3 className="text-label-lg text-light-on-surface leading-snug">
                          {relatedMovie.title}
                        </h3>

                        <span className="text-label-sm text-light-on-surface-variant mt-1">
                          ⭐ {relatedMovie.rating}/10
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </section>
            </>
          )}

          {/* ================= CAST TAB ================= */}
          {activeTab === "Cast & Crew" && (
            <section className="flex flex-col gap-gutter-lg">
              <div className="flex items-center gap-2.5">
                <span className="w-1 h-5 rounded-full bg-amber-gold" />
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Full Cast &amp; Crew
                </h2>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-gutter-lg">
                {movie.cast.map((person) => (
                  <div
                    key={person.name}
                    className="bg-beige-card rounded-md p-4 border border-light-outline-variant/60 flex flex-col items-center text-center gap-gutter-sm"
                  >
                    <div className="w-20 h-20 rounded-full bg-light-surface flex items-center justify-center">
                      <span className="text-2xl font-bold text-light-on-surface">
                        {person.name.charAt(0)}
                      </span>
                    </div>

                    <div>
                      <p className="text-label-lg text-light-on-surface">
                        {person.name}
                      </p>
                      <p className="text-body-sm text-light-on-surface-variant">
                        {person.role}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* ================= VIDEOS TAB ================= */}
          {activeTab === "Videos" && (
            <section className="flex flex-col gap-gutter-lg">
              <div className="flex items-center gap-2.5">
                <span className="w-1 h-5 rounded-full bg-amber-gold" />
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Trailers &amp; Featurettes
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setShowTrailer(true)}
                className="group relative aspect-[16/9] max-w-2xl w-full rounded-lg overflow-hidden bg-espresso border border-light-outline-variant/60 text-left flex items-center justify-center"
              >
                {(movie.banner || movie.poster) && (
                  <img
                    src={movie.banner || movie.poster}
                    alt={`${movie.title} trailer preview`}
                    className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:scale-[1.02] transition-transform"
                  />
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/20 to-transparent" />

                <span className="relative z-10 w-14 h-14 rounded-full bg-light-surface-container-lowest text-espresso flex items-center justify-center shadow-md">
                  <span
                    className="material-symbols-outlined text-[30px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    play_arrow
                  </span>
                </span>

                <span className="absolute bottom-4 left-4 z-10 font-title text-title-md text-on-espresso">
                  {movie.title} – Trailer
                </span>
              </button>
            </section>
          )}

          {/* ================= REVIEWS TAB ================= */}
          {activeTab === "Reviews" && (
            <section className="flex flex-col gap-gutter-lg">
              <div className="flex items-center gap-2.5">
                <span className="w-1 h-5 rounded-full bg-amber-gold" />
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Audience Reviews
                </h2>
              </div>

              <div className="bg-beige-card rounded-md p-5 border border-light-outline-variant/60">
                <div className="flex items-center justify-between">
                  <span className="text-label-lg text-light-on-surface">
                    Movie Rating
                  </span>
                  <span className="font-semibold text-light-on-surface">
                    ⭐ {movie.rating}/10
                  </span>
                </div>

                <p className="mt-3 text-body-md text-light-on-surface-variant">
                  Audience reviews for {movie.title} will be available soon.
                </p>
              </div>
            </section>
          )}
        </div>
      </main>

      {/* ================= TRAILER MODAL ================= */}
      {showTrailer && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${movie.title} trailer`}
          className="fixed inset-0 z-50 bg-espresso/85 flex items-center justify-center p-4"
          onClick={() => setShowTrailer(false)}
        >
          <div
            className="bg-espresso border border-amber-gold/40 rounded-lg max-w-3xl w-full overflow-hidden"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3 border-b border-espresso-surface">
              <span className="font-title text-title-md text-on-espresso">
                {movie.title} – Trailer
              </span>

              <button
                type="button"
                onClick={() => setShowTrailer(false)}
                aria-label="Close trailer"
                className="w-8 h-8 rounded-full text-on-espresso-muted hover:text-on-espresso flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-[20px]">
                  close
                </span>
              </button>
            </div>

            <div className="aspect-[16/9] bg-black flex items-center justify-center text-center">
              {movie.trailerUrl ? (
                <iframe
                  src={`${movie.trailerUrl}?autoplay=1&rel=0`}
                  title={`${movie.title} trailer`}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <p className="text-on-espresso p-6">
                  Add the YouTube trailer link for {movie.title} in MOVIES.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MovieDetailsPage;