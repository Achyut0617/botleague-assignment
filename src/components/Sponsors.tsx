import { Puzzle } from "lucide-react";
import { SPONSORS } from "../data/content";

/**
 * Sponsors
 * -----------------------------------------------------------------------
 * A simple logo strip. Real sponsor logos aren't available in a
 * frontend-only assignment without a backend/CMS, so each "logo" is a
 * neutral placeholder icon in a circle next to the sponsor's name --
 * this keeps the layout accurate to the design without pretending to
 * have official brand assets we don't actually have permission to use.
 */
export default function Sponsors() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h2 className="mb-6 text-sm font-semibold uppercase tracking-wide text-white">
        Sponsors
      </h2>
      <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
        {SPONSORS.map((sponsor) => (
          <div key={sponsor.id} className="flex items-center gap-2">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-brand-border">
              <Puzzle size={16} className="text-brand-muted" />
            </div>
            <span className="text-xs font-medium text-gray-300">
              {sponsor.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
