import { Radio } from "lucide-react";

/**
 * Hero
 * -----------------------------------------------------------------------
 * The big banner at the top of the page. We use a background image with
 * a dark gradient overlay (rather than a plain solid color) because the
 * reference design shows an action photo behind the headline -- the
 * gradient keeps white text readable no matter what part of the photo
 * is behind it.
 *
 * The image URL points to Lorem Picsum (a free placeholder photo
 * service). Since this is a frontend-only assignment with no real CMS,
 * a placeholder image service is a normal, honest stand-in for "real"
 * event photography that would come from BotLeague in production.
 */
export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* Background image + dark overlay so text stays legible */}
      <div className="absolute inset-0">
        <img
          src="https://picsum.photos/seed/botleague-arena/1600/900"
          alt="Robots competing in an arena"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/80 to-brand-black/40" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        {/* Live event pill */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-red/40 bg-brand-red/10 px-3 py-1 text-xs font-semibold text-brand-red">
          <Radio size={14} className="animate-pulse" />
          LIVE: Episode 14 - Bengaluru Regionals
          <span className="ml-1 underline underline-offset-2">WATCH LIVE</span>
        </div>

        <h1 className="font-display max-w-3xl text-4xl leading-tight text-white sm:text-6xl">
          INDIA'S ULTIMATE
          <br />
          <span className="text-brand-red">ROBOTICS ARENA</span>
        </h1>

        <p className="mt-6 max-w-xl text-base text-gray-300 sm:text-lg">
          Build. Compete. Rank. The National Ecosystem for Robotics Arena
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <button className="rounded bg-brand-red px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-red-dark">
            CREATE ACCOUNT
          </button>
          <a
            href="#events"
            className="rounded border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white"
          >
            EXPLORE EVENTS
          </a>
        </div>
      </div>
    </section>
  );
}
