import { DISCIPLINES } from "../data/content";

/**
 * CompetitionDisciplines
 * -----------------------------------------------------------------------
 * A photo grid of the different "sports" BotLeague hosts. Each image
 * comes from Lorem Picsum using a "seed" string derived from the
 * discipline id -- this means the same discipline always gets the same
 * placeholder photo on every reload (a plain random image would change
 * every refresh, which looks buggy).
 */
export default function CompetitionDisciplines() {
  return (
    <section className="bg-brand-charcoal py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-red">
          Sports
        </p>
        <h2 className="font-display mt-1 mb-8 text-3xl text-white sm:text-4xl">
          Competition Disciplines
        </h2>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {DISCIPLINES.map((d) => (
            <div
              key={d.id}
              className="group relative aspect-square overflow-hidden rounded-lg border border-brand-border"
            >
              <img
                src={`https://picsum.photos/seed/${d.id}/500/500`}
                alt={d.title}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
              <p className="absolute bottom-3 left-3 text-sm font-semibold text-white">
                {d.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
