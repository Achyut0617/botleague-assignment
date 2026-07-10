import { JOURNEY_STEPS } from "../data/content";

/**
 * UserJourney
 * -----------------------------------------------------------------------
 * Shows the 4-step path a user takes through the platform. Because this
 * genuinely IS a sequence (step 1 happens before step 2, etc.), numbering
 * the steps and connecting them with a line makes sense here -- unlike
 * decorative numbering, this order carries real meaning for the reader.
 */
export default function UserJourney() {
  return (
    <section className="bg-brand-charcoal py-16">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-red">
          User Journey
        </p>
        <h2 className="font-display mt-1 text-3xl text-white sm:text-4xl">
          Your Path To The League
        </h2>

        <div className="relative mt-14 grid grid-cols-2 gap-y-10 sm:grid-cols-4 sm:gap-y-0">
          {/* Connecting line behind the circles, desktop only */}
          <div className="absolute top-8 left-[12.5%] right-[12.5%] hidden h-px bg-brand-blue/40 sm:block" />

          {JOURNEY_STEPS.map(({ step, title, icon: Icon }) => (
            <div key={step} className="relative flex flex-col items-center gap-3">
              <div className="z-10 flex h-16 w-16 items-center justify-center rounded-full border-2 border-brand-blue bg-brand-black">
                <Icon size={26} className="text-brand-blue" />
              </div>
              <p className="text-xs font-semibold text-brand-red">STEP {step}</p>
              <p className="max-w-[10rem] text-sm font-medium text-white">
                {title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
