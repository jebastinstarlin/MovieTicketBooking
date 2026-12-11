
import { Link } from "react-router-dom";
import { Film } from "lucide-react";

export default function Footer() {
  return (
    <footer id="footer" className="bg-surface-dark text-on-surface-dark mt-8">

      <div className="max-w-[1360px] mx-auto px-4 lg:px-6 py-8 flex flex-col sm:flex-row justify-between gap-5">

        <div>
          <div className="flex items-center gap-2 font-headline font-bold text-lg">
            <Film className="w-5 h-5 text-primary" />
            BookMyMovie
          </div>

          <p className="text-xs text-on-surface-dark-elevated mt-2">
            Your ticket to unforgettable movie experiences.
          </p>
        </div>

        <div className="flex flex-wrap gap-5 text-xs text-on-surface-dark-elevated">

          <Link to="/" className="hover:text-primary">
            Home
          </Link>

          <Link to="/#now-showing" className="hover:text-primary">
            Movies
          </Link>

          <Link to="/#coming-soon" className="hover:text-primary">
            Coming Soon
          </Link>

          <Link to="/#experiences" className="hover:text-primary">
            Experiences
          </Link>

        </div>

      </div>

      <div className="border-t border-surface-dark-elevated py-4 text-center text-xs text-on-surface-dark-elevated">
        © 2026 BookMyMovie. All rights reserved.
      </div>

    </footer>
  );
}
