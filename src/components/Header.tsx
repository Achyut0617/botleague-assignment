import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "../data/content";

/**
 * Header
 * -----------------------------------------------------------------------
 * The site's top navigation bar. It is a "sticky" bar (stays fixed at
 * the top while the user scrolls) because that is how the reference
 * design behaves and it keeps "Register Now" always reachable, which is
 * the site's main call-to-action.
 *
 * We keep a tiny bit of local state (`isMenuOpen`) so the same component
 * also works on mobile screens: below the `md` breakpoint the links
 * collapse into a hamburger menu. This is a common, beginner-friendly
 * React pattern -- `useState` toggles a boolean, and we conditionally
 * render JSX based on it.
 */
export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-brand-border bg-brand-black/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Logo */}
        <a href="#top" className="flex items-center gap-2">
          <span className="font-display text-xl text-brand-red sm:text-2xl">
            BOT<span className="text-white">LEAGUE</span>
          </span>
        </a>

        {/* Desktop nav links */}
        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-gray-300 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA buttons */}
        <div className="hidden items-center gap-3 md:flex">
          <button className="text-sm font-semibold text-white transition-colors hover:text-brand-red">
            LOGIN
          </button>
          <button className="rounded bg-brand-red px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-red-dark">
            REGISTER NOW
          </button>
        </div>

        {/* Mobile hamburger toggle -- only visible on small screens */}
        <button
          className="text-white md:hidden"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-label="Toggle navigation menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu -- only rendered when open, keeps DOM small otherwise */}
      {isMenuOpen && (
        <nav className="flex flex-col gap-4 border-t border-brand-border bg-brand-black px-4 py-4 md:hidden">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-gray-300"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="mt-2 flex flex-col gap-3">
            <button className="text-left text-sm font-semibold text-white">
              LOGIN
            </button>
            <button className="rounded bg-brand-red px-4 py-2 text-sm font-semibold text-white">
              REGISTER NOW
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
