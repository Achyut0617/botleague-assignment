import { Cog, ClipboardList, Briefcase } from "lucide-react";
import { PILLARS } from "../data/content";

/**
 * WhatIsBotLeague
 * -----------------------------------------------------------------------
 * Explains the platform via 4 short "pillar" statements. On the right
 * (desktop only) we show a small decorative cluster of icons echoing the
 * original design's connected-gears/briefcase graphic, built with plain
 * lucide-react icons instead of a custom illustration -- keeps the
 * "frontend only" scope light while still giving visual interest.
 */
export default function WhatIsBotLeague() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[1fr_auto]">
        <div>
          <h2 className="font-display mb-8 text-3xl text-white sm:text-4xl">
            WHAT IS BOTLEAGUE?
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {PILLARS.map((pillar) => (
              <div key={pillar.number}>
                <p className="text-sm font-bold text-brand-red">
                  {pillar.number}.
                </p>
                <h3 className="mt-1 text-lg font-semibold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-1 text-sm text-brand-muted">
                  "{pillar.description}"
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Decorative icon cluster -- hidden on mobile to save space */}
        <div className="hidden items-center justify-center lg:flex">
          <div className="relative flex h-40 w-40 items-center justify-center rounded-full border border-brand-border">
            <Cog size={36} className="text-brand-red" />
            <ClipboardList
              size={22}
              className="absolute -top-2 -right-2 text-gray-400"
            />
            <Briefcase
              size={22}
              className="absolute -bottom-2 -left-2 text-gray-400"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
