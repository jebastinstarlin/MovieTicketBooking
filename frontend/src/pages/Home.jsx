import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight, Bell, Calendar, ChevronDown, ChevronLeft, ChevronRight, Clock, Crown,
  Film, Glasses, Heart, MapPin, PlayCircle, Search, Sparkles, Star,
  Ticket, Volume2
} from "lucide-react";
import dunePoster from "../assets/images/hero_dune_2.png";
import kunfuPandaPoster from "../assets/images/kunfu_panda.jpg";
import oppenHeimer from "../assets/images/oppen.png";
import avengersPoster from "../assets/images/avengers.jpg";
import spidermanPoster from "../assets/images/spiderman1.png";

import bahu from "../assets/images/bahubali.png";
import ramayana from "../assets/images/rama.png";
import ranabali from "../assets/posters/ranabali.jpg";
import ranabaliBanner from "../assets/banner/ranabali_banner.png";


import dune2Poster from "../assets/posters/poster_dune_2.jpg";
import rrrPoster from "../assets/posters/rrr.jpg";
import narashimaPoster from "../assets/posters/narashimaPoster.jpg";
import premam from "../assets/posters/premamPoster.jpg";
import sitaramPoster from "../assets/posters/sita.jpg";
import conjuringPoster from "../assets/posters/conjuring.jpg";





const NOW_SHOWING = [
  { id: "dune-part-two", title: "Dune: Part Two", rating: "8.8", genres: ["Sci-Fi", "Adventure", "Drama"], languages: ["English", "Hindi"], formats: ["2D", "IMAX"], poster: dune2Poster },
  { id: "deadpool-wolverine", title: "Deadpool & Wolverine", rating: "8.1", genres: ["Action", "Comedy"], languages: ["English", "Hindi", "Tamil", "Telugu"], formats: ["2D", "3D", "IMAX"], poster: ranabali },
  { id: "kunfu", title: "Kunfu Panda 4", rating: "7.9", genres: ["Animation", "Comedy"], languages: ["English", "Hindi"], formats: ["2D", "3D"], poster: rrrPoster },
  { id: "oppenheimer", title: "Oppenheimer", rating: "8.3", genres: ["Biography", "Drama"], languages: ["English"], formats: ["2D", "IMAX"], poster: narashimaPoster },
  { id: "the-batman", title: "The Batman", rating: "7.8", genres: ["Action", "Crime"], languages: ["English", "Hindi"], formats: ["2D", "IMAX"], poster: premam },
  { id: "kung-fu-panda-4", title: "Kung Fu Panda 4", rating: "7.7", genres: ["Animation", "Adventure"], languages: ["English", "Hindi", "Tamil"], formats: ["2D", "3D"], poster: sitaramPoster },
  { id: "kung-fu-panda-5", title: "Kung Fu Panda 5", rating: "7.7", genres: ["Animation", "Adventure"], languages: ["English", "Hindi", "Tamil"], formats: ["2D", "3D"], poster: conjuringPoster },

 


];

const COMING_SOON = [
  { id: "gladiator-2", title: "Gladiator II", rating: "8.8", date: "Nov 15, 2024", poster: "/images/upcoming_gladiator_2.jpg" },
  { id: "wicked", title: "Wicked", rating: "8.1", date: "Nov 22, 2024", poster: "/images/upcoming_wicked.jpg" },
  { id: "moana-2", title: "Moana 2", rating: "8.3", date: "Nov 29, 2024", poster: "/images/upcoming_moana_2.jpg" },
  { id: "mufasa", title: "Mufasa", rating: "8.5", date: "Dec 20, 2024", poster: "/images/upcoming_mufasa.jpg" }
];

const EXPERIENCES = [
  { title: "IMAX Laser", desc: "Giant screen & 4K dual clarity", count: "4 Movies", icon: Sparkles },
  { title: "Dolby Atmos", desc: "360° spatial surround audio", count: "6 Movies", icon: Volume2 },
  { title: "RealD 3D", desc: "Crisp depth & vibrant action", count: "3 Movies", icon: Glasses }
];

// Hero carousel slides. Images live in: public/images/
const HERO_SLIDES = [
  { id: "dune-part-two", title: "DUNE: PART TWO", tagline: "Bigger. Bolder. More Epic.", rating: "8.8", genres: "Sci-Fi • Adventure • Drama", duration: "2h 46m", image: dunePoster},
  { id: "amazing-spider-man", title: "AMAZING SPIDER-MAN", tagline: "One choice changes everything. A new hero rises in New York.", rating: "6.9", genres: "Action • Adventure • Drama", duration: "2h 16m", image: spidermanPoster}, 
  { id: "oppenheimer", title: "OPPENHEIMER", tagline: "The world forever changes.", rating: "8.3", genres: "Biography • Drama", duration: "3h 0m", image: ranabaliBanner },
  { id: "kung-fu-panda-4", title: "MONKEY KING", tagline: "The world forever changes.", rating: "7.9", genres: "Animation • Comedy", duration: "1h 36m", image: bahu },
  { id: "kung-fu-panda-4", title: "MONKEY KING", tagline: "The world forever changes.", rating: "7.9", genres: "Animation • Comedy", duration: "1h 36m", image: ramayana }
];

function SectionHeading({ children, href = "#now-showing" }) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2.5">
        <span className="w-1 h-6 rounded-full bg-accent-gold" />
        <h2 className="font-headline text-xl font-bold">{children}</h2>
      </div>
      <a href={href} className="inline-flex items-center gap-1 text-xs font-medium text-on-surface-muted hover:text-on-surface">
        View All <ArrowRight className="w-4 h-4" />
      </a>
    </div>
  );
}

function MovieCard({ movie, comingSoon = false, onBook }) {
  return (
    <article className="group min-w-0">
      <div className="movie-poster relative overflow-hidden rounded-xl border border-outline shadow-sm">
        <img
          src={movie.poster}
          alt={movie.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          onError={(event) => { event.currentTarget.style.display = "none"; }}
        />
        <div className="absolute inset-0 flex items-end p-3 bg-gradient-to-t from-black/80 via-transparent to-transparent">
          <span className="inline-flex items-center gap-1 rounded-md bg-black/70 px-2 py-1 text-xs font-semibold text-white">
            <Star className="w-3.5 h-3.5 fill-primary text-primary" /> {movie.rating}
          </span>
        </div>
        {!comingSoon && (
          <button onClick={() => onBook(movie.id)} className="absolute inset-x-3 bottom-3 translate-y-16 group-hover:translate-y-0 transition-transform rounded-full bg-primary px-3 py-2 text-xs font-bold text-on-primary">
            Book Tickets
          </button>
        )}
      </div>
      <h3 className="mt-3 font-headline text-sm font-bold leading-snug">{movie.title}</h3>
      {comingSoon ? (
        <p className="mt-1 flex items-center gap-1 text-xs text-on-surface-muted"><Calendar className="w-3.5 h-3.5" /> {movie.date}</p>
      ) : (
        <p className="mt-1 text-xs text-on-surface-muted">{movie.genres.join(" • ")}</p>
      )}
    </article>
  );
}

export default function HomePage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [language, setLanguage] = useState("all");
  const [genre, setGenre] = useState("all");
  const [format, setFormat] = useState("all");

  // Hero carousel state
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const current = HERO_SLIDES[slide];

  const nextSlide = () => setSlide((i) => (i + 1) % HERO_SLIDES.length);
  const prevSlide = () => setSlide((i) => (i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  // Auto-advance every 3s, pause on hover
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setSlide((i) => (i + 1) % HERO_SLIDES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [paused]);

  const filteredMovies = useMemo(() => {
    const query = search.trim().toLowerCase();
    return NOW_SHOWING.filter((movie) => {
      const matchesSearch = !query || movie.title.toLowerCase().includes(query);
      const matchesLanguage = language === "all" || movie.languages.includes(language);
      const matchesGenre = genre === "all" || movie.genres.includes(genre);
      const matchesFormat = format === "all" || movie.formats.includes(format);
      return matchesSearch && matchesLanguage && matchesGenre && matchesFormat;
    });
  }, [search, language, genre, format]);

  function bookMovie(id) {
  navigate(`/movies/${id}`);
}

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
      

      {/* Hero carousel */}
      <section
        id="top"
        className="relative w-full bg-surface-dark overflow-hidden"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="relative min-h-[360px] lg:min-h-[480px] flex items-center">
          {/* Stacked images that cross-fade */}
          {HERO_SLIDES.map((s, i) => (
            <img
              key={s.id}
              src={s.image}
              alt={s.title}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${i === slide ? "opacity-100" : "opacity-0"}`}
            />
          ))}
          <div className="hero-overlay absolute inset-0" />

          <div className="relative z-10 max-w-[1360px] w-full mx-auto px-4 lg:px-6 py-10 flex items-center justify-between gap-3">
            <button onClick={prevSlide} aria-label="Previous slide" className="hidden sm:inline-flex w-10 h-10 shrink-0 rounded-full bg-surface-dark-elevated/80 text-on-surface-dark items-center justify-center border border-outline-strong/40">
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div key={current.id} className="max-w-xl w-full space-y-3 mr-auto animate-[fadeIn_.6s_ease]">
              <span className="inline-flex px-3 py-1 rounded-full bg-surface-dark-elevated/90 border border-primary/40 text-primary text-xs font-semibold">In Theatres Now</span>
              <h1 className="font-headline text-3xl lg:text-5xl font-bold text-on-surface-dark uppercase tracking-wide">{current.title}</h1>
              <p className="text-sm text-on-surface-dark-elevated">{current.tagline}</p>
              <div className="flex flex-wrap items-center gap-3 text-xs text-on-surface-dark-elevated">
                <span className="inline-flex items-center gap-1 text-on-surface-dark font-semibold"><Star className="w-4 h-4 text-primary fill-primary" /> {current.rating}/10 (IMDb)</span>
                <span>|</span><span>{current.genres}</span><span>|</span>
                <span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-primary" /> {current.duration}</span>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <button onClick={() => bookMovie(current.id)} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary hover:bg-primary-hover text-on-primary text-sm font-semibold">
                  <Ticket className="w-4 h-4" /> Book Tickets <ArrowRight className="w-4 h-4" />
                </button>
                <button
  onClick={() => navigate(`/movies/${current.id}`)}
  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-surface-dark-elevated/90 text-on-surface-dark border border-primary/60 text-sm font-semibold"
>
  <PlayCircle className="w-4 h-4 text-primary" />
  View Details
</button>
              </div>
            </div>

            <button onClick={nextSlide} aria-label="Next slide" className="hidden sm:inline-flex w-10 h-10 shrink-0 rounded-full bg-surface-dark-elevated/80 text-on-surface-dark items-center justify-center border border-outline-strong/40">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Dots */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2">
            {HERO_SLIDES.map((s, i) => (
              <button
                key={s.id}
                onClick={() => setSlide(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-2 rounded-full transition-all ${i === slide ? "w-6 bg-primary" : "w-2 bg-on-surface-dark-elevated/60"}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Main content */}
      <main className="flex-1 max-w-[1360px] w-full mx-auto px-4 lg:px-6 py-6 space-y-8">
        {/* Search and filters */}
        <section className="bg-surface-card border border-outline rounded-xl p-4 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="relative w-full lg:max-w-xs">
              <Search className="w-4 h-4 text-on-surface-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search movies..." className="w-full pl-9 pr-3 py-2 rounded-lg bg-surface border border-outline text-sm focus:border-accent-gold focus:ring-1 focus:ring-accent-gold" />
            </div>
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-3">
              <label className="flex items-center gap-2 w-full sm:w-auto text-xs font-semibold text-on-surface-muted">
                <span>Language</span>
                <select value={language} onChange={(event) => setLanguage(event.target.value)} className="w-full sm:w-40 rounded-lg bg-surface border border-outline text-sm text-on-surface py-2">
                  <option value="all">All Languages</option><option>English</option><option>Hindi</option><option>Tamil</option><option>Telugu</option>
                </select>
              </label>
              <label className="flex items-center gap-2 w-full sm:w-auto text-xs font-semibold text-on-surface-muted">
                <span>Genre</span>
                <select value={genre} onChange={(event) => setGenre(event.target.value)} className="w-full sm:w-40 rounded-lg bg-surface border border-outline text-sm text-on-surface py-2">
                  <option value="all">All Genres</option><option>Action</option><option>Sci-Fi</option><option>Drama</option><option>Comedy</option><option>Animation</option>
                </select>
              </label>
              <div className="flex items-center gap-1 bg-surface p-1 rounded-lg border border-outline w-full sm:w-auto">
                {["all", "2D", "3D", "IMAX"].map((item) => (
                  <button key={item} type="button" onClick={() => setFormat(item)} className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors ${format === item ? "bg-primary text-on-primary" : "text-on-surface-muted hover:text-on-surface"}`}>
                    {item === "all" ? "All" : item}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Now showing */}
        <section id="now-showing" className="space-y-4">
          <SectionHeading>Now Showing</SectionHeading>
          {filteredMovies.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-5">
              {filteredMovies.map((movie) => <MovieCard key={movie.id} movie={movie} onBook={bookMovie} />)}
            </div>
          ) : (
            <div className="rounded-xl border border-outline bg-surface-card p-8 text-center text-on-surface-muted">No movies match your filters.</div>
          )}
        </section>

        {/* Coming soon */}
        <section id="coming-soon" className="space-y-4">
          <SectionHeading href="#coming-soon">Coming Soon</SectionHeading>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-5">
            {COMING_SOON.map((movie) => <MovieCard key={movie.id} movie={movie} comingSoon />)}
          </div>
        </section>

        {/* Premium experiences */}
        <section id="experiences" className="space-y-4">
          <SectionHeading href="#experiences">Movie Experiences</SectionHeading>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {EXPERIENCES.map(({ title, desc, count, icon: Icon }) => (
              <div key={title} className="flex items-center gap-4 rounded-xl border border-outline bg-surface-card p-5 shadow-sm">
                <div className="w-12 h-12 shrink-0 rounded-full bg-surface-muted text-accent-gold flex items-center justify-center"><Icon className="w-6 h-6" /></div>
                <div className="min-w-0">
                  <h3 className="font-headline font-bold">{title}</h3>
                  <p className="text-xs text-on-surface-muted mt-1">{desc}</p>
                  <p className="text-xs font-semibold text-accent-gold mt-2">{count}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      
    </div>
  );
}