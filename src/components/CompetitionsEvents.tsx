import { UPCOMING_EVENTS, PAST_RESULTS } from "../data/content";

/**
 * CompetitionsEvents
 * -----------------------------------------------------------------------
 * Three-column layout: what's live right now, what's upcoming (with a
 * register button per event), and a short list of past results.
 *
 * The "bracket" under Live Now is drawn with plain <div> boxes and
 * connecting lines rather than an external charting library -- for a
 * simple static tournament-bracket visual, pulling in a whole chart
 * library would be overkill. Plain CSS keeps the bundle small and the
 * code easy to read for a beginner.
 */
export default function CompetitionsEvents() {
  return (
    <section id="events" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-wide text-brand-red">
        Live Now
      </p>
      <h2 className="font-display mt-1 text-3xl text-white sm:text-4xl">
        Competitions &amp; Events
      </h2>

      <div className="mt-10 grid gap-8 lg:grid-cols-3">
        {/* Column 1: Live bracket */}
        <div className="rounded-lg border border-brand-border bg-brand-card p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-semibold text-white">Bengaluru Regionals</h3>
            <span className="rounded-full bg-brand-red/20 px-2 py-0.5 text-xs font-semibold text-brand-red">
              Ongoing
            </span>
          </div>
          <p className="mb-6 text-sm text-brand-muted">Lorem ipsum</p>
          <BracketPreview />
        </div>

        {/* Column 2: Upcoming events */}
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-brand-muted">
            Upcoming
          </h3>
          <div className="flex flex-col gap-4">
            {UPCOMING_EVENTS.map((event) => (
              <div
                key={event.id}
                className="rounded-lg border border-brand-border bg-brand-card p-5"
              >
                <h4 className="font-semibold text-white">{event.title}</h4>
                <div className="mt-3 grid grid-cols-3 gap-2 text-xs text-brand-muted">
                  <div>
                    <p className="text-[10px] uppercase">Date</p>
                    <p className="text-gray-300">{event.date}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase">Location</p>
                    <p className="text-gray-300">{event.location}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase">Category</p>
                    <p className="text-gray-300">{event.category}</p>
                  </div>
                </div>
                <button className="mt-4 w-full rounded bg-brand-red py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-red-dark">
                  REGISTER
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Column 3: Past results */}
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-brand-muted">
            Past Results
          </h3>
          <div className="flex flex-col divide-y divide-brand-border rounded-lg border border-brand-border bg-brand-card">
            {PAST_RESULTS.map((result, i) => (
              <div key={`${result.id}-${i}`} className="p-4">
                <p className="font-semibold text-white">{result.title}</p>
                <p className="text-xs text-brand-muted">Lorem ipsum</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * BracketPreview
 * A small, self-contained sub-component that draws a stylized 3-round
 * tournament bracket purely with CSS boxes. It doesn't need any real
 * data (the original design just shows a decorative preview graphic),
 * so it takes no props.
 */
function BracketPreview() {
  const roundSizes = [4, 2, 1];
  return (
    <div className="flex items-center gap-4">
      {roundSizes.map((count, roundIndex) => (
        <div
          key={roundIndex}
          className="flex flex-1 flex-col justify-around gap-3"
          style={{ height: "140px" }}
        >
          {Array.from({ length: count }).map((_, i) => (
            <div
              key={i}
              className={`h-6 rounded border ${
                roundIndex === 0
                  ? "border-brand-border bg-brand-charcoal"
                  : "border-brand-red/50 bg-brand-red/10"
              }`}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
