
import { Link } from "react-router-dom";
import {
  Film,
  Bell,
  ChevronDown,
  Crown,
  MapPin,
  Search,
} from "lucide-react";

export default function Navbar() {
  return (
    <header className="bg-surface-dark text-on-surface-dark border-b border-surface-dark-elevated sticky top-0 z-30">
      <div className="max-w-[1360px] mx-auto px-4 lg:px-6 h-16 flex items-center justify-between gap-4">

        <div className="flex items-center gap-4 lg:gap-6 min-w-0">
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <span className="w-9 h-9 rounded-full bg-primary text-on-primary inline-flex items-center justify-center">
              <Film className="w-5 h-5" />
            </span>
            <span className="font-headline text-lg sm:text-xl font-bold">
              BookMyMovie
            </span>
          </Link>

          <button className="hidden sm:inline-flex items-center gap-1 text-sm text-on-surface-dark-elevated hover:text-primary">
            <MapPin className="w-4 h-4 text-primary" />
            Bengaluru
            <ChevronDown className="w-4 h-4" />
          </button>

          <div className="hidden md:flex items-center relative w-64 lg:w-80">
            <Search className="w-4 h-4 text-on-surface-dark-elevated absolute left-3" />
            <input
              type="search"
              placeholder="Search for movies, cinemas..."
              className="w-full pl-9 pr-4 py-1.5 rounded-full bg-surface-dark-elevated border border-outline-strong/25 text-xs text-on-surface-dark placeholder:text-on-surface-dark-elevated/70 focus:outline-none focus:border-primary"
            />
          </div>
        </div>

        <nav className="hidden xl:flex items-center gap-6 text-sm font-medium">
          <Link to="/" className="text-primary border-b-2 border-primary pb-1">
            Home
          </Link>

          <Link to="/#now-showing" className="text-on-surface-dark-elevated hover:text-primary pb-1">
            Movies
          </Link>

          <Link to="/#coming-soon" className="text-on-surface-dark-elevated hover:text-primary pb-1">
            Cinemas
          </Link>

          <Link to="/#experiences" className="text-on-surface-dark-elevated hover:text-primary pb-1">
            Experiences
          </Link>

          <Link to="/#footer" className="text-on-surface-dark-elevated hover:text-primary pb-1">
            About
          </Link>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-primary hover:bg-primary-hover text-on-primary text-xs font-semibold">
            <Crown className="w-3.5 h-3.5" />
            Premium
          </button>

          <button
            aria-label="Notifications"
            className="relative w-9 h-9 rounded-full inline-flex items-center justify-center hover:bg-surface-dark-elevated"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-primary" />
          </button>

          <Link
            to="/login"
            className="px-3 sm:px-4 py-1.5 rounded-full bg-primary hover:bg-primary-hover text-on-primary text-xs font-semibold"
          >
            Login / Sign Up
          </Link>
        </div>

      </div>
    </header>
  );
}
