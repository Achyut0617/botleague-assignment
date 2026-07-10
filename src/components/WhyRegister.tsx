import { Trophy } from "lucide-react";
import { BENEFITS, LEADERBOARD_ENTRIES } from "../data/content";

/**
 * WhyRegister
 * -----------------------------------------------------------------------
 * Left side: a list of benefits (icon + title + quote-style description).
 * Right side: a mock phone-shaped leaderboard widget.
 *
 * We render the leaderboard rows with `.map()` over the LEADERBOARD_ENTRIES
 * array rather than writing out 7 near-identical <div>s by hand. This is
 * one of the most important React habits to build early: whenever you
 * see repeated, near-identical JSX driven by a list of data, that's a
 * signal to map over an array instead of copy-pasting markup.
 */
export default function WhyRegister() {
  return (
    <section id="leaderboard" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
        {/* Benefits list */}
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-red">
            Why Register?
          </p>
          <h2 className="font-display mt-1 mb-8 text-3xl text-white sm:text-4xl">
            The League Advantage
          </h2>

          <div className="flex flex-col gap-6">
            {BENEFITS.map(({ icon: Icon, title, description }) => (
              <div key={title} className="flex gap-4">
                <Icon size={22} className="mt-1 shrink-0 text-brand-red" />
                <div>
                  <h3 className="font-semibold text-white">{title}</h3>
                  <p className="mt-1 text-sm text-brand-muted">
                    "{description}"
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Leaderboard widget */}
        <div className="mx-auto w-full max-w-xs rounded-2xl border border-brand-border bg-brand-card p-4">
          <div className="mb-4 flex items-center gap-2">
            <Trophy size={18} className="text-brand-gold" />
            <p className="text-sm font-semibold text-white">Leaderboard</p>
          </div>

          {/* "You" highlight row, matching the reference design's #31 row */}
          <div className="mb-3 flex items-center justify-between rounded-lg bg-brand-gold/10 px-3 py-2">
            <span className="text-xs font-semibold text-brand-gold">#31</span>
            <span className="text-xs text-gray-300">Player Name</span>
            <span className="text-xs font-semibold text-white">508754</span>
          </div>

          <div className="flex flex-col gap-2">
            {LEADERBOARD_ENTRIES.map((entry) => (
              <div
                key={entry.rank}
                className="flex items-center justify-between rounded-lg bg-brand-charcoal px-3 py-2"
              >
                <span className="text-xs text-brand-muted">
                  {String(entry.rank).padStart(2, "0")}
                </span>
                <span className="text-xs text-gray-300">{entry.name}</span>
                <span className="text-xs font-semibold text-white">
                  {entry.points.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
