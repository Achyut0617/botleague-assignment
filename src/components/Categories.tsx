import { CATEGORIES } from "../data/content";

/**
 * Categories
 * -----------------------------------------------------------------------
 * A responsive card grid. We use Tailwind's grid utilities with
 * breakpoint prefixes (grid-cols-1 sm:grid-cols-2 lg:grid-cols-4) so the
 * SAME markup reflows from 1 column on phones to 4 columns on desktop --
 * this is the core idea behind "responsive design" and is exactly why
 * Tailwind was requested for this assignment: no separate mobile CSS
 * file needed.
 */
export default function Categories() {
  return (
    <section id="categories" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h2 className="font-display mb-8 text-3xl text-white sm:text-4xl">
        CATEGORIES
      </h2>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {CATEGORIES.map(({ id, title, tagline, icon: Icon, accent }) => (
          <div
            key={id}
            className="rounded-lg border border-brand-border bg-brand-card p-6 transition-colors hover:border-brand-gold/50"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-brand-gold/40">
              <Icon size={22} className={accent} />
            </div>
            <h3 className="font-semibold text-white">{title}</h3>
            <p className="mt-2 text-sm text-brand-muted">{tagline}</p>
            <button className="mt-4 text-xs font-semibold text-brand-red">
              LEARN MORE &rarr;
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
