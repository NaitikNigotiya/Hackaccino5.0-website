import { EVENT_CONFIG } from '../../lib/eventConfig';

export function PrizesSection() {
  return (
    <section
      id="prizes"
      aria-labelledby="prizes-heading"
      className="border-t border-white/10 bg-[#080808] py-28 sm:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] tracking-[0.22em] text-[#777777] uppercase">
              Prizes & Opportunities
            </p>
            <h2
              id="prizes-heading"
              className="mt-4 font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] tracking-[0.03em] text-white uppercase"
            >
              HONORS & AWARDS
            </h2>
            <p className="mt-6 max-w-[36ch] text-sm leading-[1.7] text-[#777777]">
              {EVENT_CONFIG.prizesNote}
            </p>
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10 lg:col-span-8">
            {EVENT_CONFIG.prizes.map((prize) => (
              <div
                key={prize.tier}
                className="grid grid-cols-1 gap-4 py-8 sm:grid-cols-12 sm:items-baseline"
              >
                <span className="font-mono text-xs tracking-[0.18em] text-[#777777] sm:col-span-2">
                  TIER {prize.tier}
                </span>
                <h3 className="font-display text-2xl leading-[1.08] tracking-[0.03em] text-white uppercase sm:col-span-4 sm:text-3xl">
                  {prize.title}
                </h3>
                <p className="text-sm leading-[1.75] text-[#D4D4D4] sm:col-span-6">
                  {prize.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
