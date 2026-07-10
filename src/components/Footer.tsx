import { QUICK_LINKS, SOCIAL_LINKS } from "../data/content";

/**
 * Footer
 * -----------------------------------------------------------------------
 * Standard footer: two columns of quick links + social icons + a
 * copyright line. `new Date().getFullYear()` grabs the current year at
 * render time instead of hard-coding "2026", so the copyright never
 * goes stale.
 */
export default function Footer() {
  return (
    <footer className="border-t border-brand-border bg-brand-black">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <span className="font-display text-lg text-brand-red">
              BOT<span className="text-white">LEAGUE</span>
            </span>
            <p className="mt-2 max-w-xs text-sm text-brand-muted">
              India's ultimate robotics arena. Build. Compete. Rank.
            </p>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold text-white">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-2">
              {QUICK_LINKS.column1.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-brand-muted transition-colors hover:text-white"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold text-white">&nbsp;</h4>
            <ul className="flex flex-col gap-2">
              {QUICK_LINKS.column2.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-brand-muted transition-colors hover:text-white"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>

            <h4 className="mt-6 mb-3 text-sm font-semibold text-white">
              Social Media
            </h4>
            <div className="flex gap-3">
              {SOCIAL_LINKS.map(({ id, icon: Icon, href, label }) => (
                <a
                  key={id}
                  href={href}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-brand-border text-brand-muted transition-colors hover:border-brand-red hover:text-brand-red"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-10 border-t border-brand-border pt-6 text-center text-xs text-brand-muted">
          &copy; {new Date().getFullYear()} BotLeague. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
