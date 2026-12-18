import { EVENT_CONFIG } from '../../lib/eventConfig';
import { HISTORICAL_SPONSORS_4 } from '../../data/ecosystemData';
import { SiteFooter } from '../sections/RegistrationAndFooter';

export interface SponsorsPageProps {
  onBackToTop: () => void;
}

export function SponsorsPage({ onBackToTop }: SponsorsPageProps) {
  const leadPartners = HISTORICAL_SPONSORS_4.tiered.slice(0, 2);
  const tieredRest = HISTORICAL_SPONSORS_4.tiered.slice(2);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#080808] text-white">
      {/* Soft studio overhead illumination & recessed architectural light strips (CSS-only, zero WebGL overhead) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_75%_50%_at_50%_0%,rgba(212,212,212,0.085),rgba(13,13,14,0.65)_48%,transparent_80%)]"
      />

      <main className="relative z-10">
        {/* Compact Editorial Opening */}
        <section
          aria-labelledby="sponsors-page-heading"
          className="relative overflow-hidden border-b border-white/10 pt-36 pb-20 sm:pt-44 sm:pb-24"
        >
          {/* Minimal brushed-metal ring & recessed studio strips */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-[6%] hidden h-[340px] w-[340px] rounded-full border border-white/[0.08] shadow-[inset_0_0_60px_rgba(255,255,255,0.03)] lg:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-24 mx-auto h-px max-w-[1440px] bg-gradient-to-r from-transparent via-white/15 to-transparent"
          />

          <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="font-mono text-xs tracking-[0.22em] text-[#A3A3A3] uppercase">
                  {EVENT_CONFIG.organizer} · The Hackaccino Ecosystem
                </p>
                <h1
                  id="sponsors-page-heading"
                  className="mt-4 font-display text-[clamp(3.2rem,8vw,6.8rem)] leading-[0.95] tracking-[0.03em] text-white uppercase"
                >
                  SPONSORS
                </h1>
              </div>
              <div className="lg:col-span-5 lg:pb-2">
                <p className="max-w-[44ch] text-base leading-[1.7] text-[#D4D4D4] sm:text-lg">
                  Organizations, developer platforms, and communities enabling builders at Bennett
                  University to turn raw concepts into working prototypes in 24 hours.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Confirmed 5.0 Status + Direct Partnership CTA */}
        <section
          aria-labelledby="sponsors-5-status"
          className="border-b border-white/10 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] tracking-[0.2em] text-[#A3A3A3] uppercase">
                  Hackaccino 5.0 · Partner Roster Status
                </p>
                <h2
                  id="sponsors-5-status"
                  className="mt-3 font-display text-3xl tracking-[0.03em] text-white uppercase sm:text-4xl"
                >
                  2026–27 PARTNERS FORMING
                </h2>
                <p className="mt-3 max-w-[56ch] text-sm leading-relaxed text-[#A3A3A3] sm:text-base">
                  Confirmed Hackaccino 5.0 sponsors and challenge partners have not been announced
                  yet. Verified 5.0 commitments will appear here first once confirmed by CSI Bennett
                  University.
                </p>
              </div>
              <div className="flex flex-col items-start gap-3 lg:col-span-5 lg:items-end">
                <a
                  href={`mailto:${EVENT_CONFIG.contactEmail}?subject=Hackaccino%205.0%20Sponsorship%20Inquiry`}
                  className="inline-block bg-white px-6 py-3 font-mono text-xs font-medium tracking-[0.16em] text-[#080808] uppercase transition-colors hover:bg-[#D4D4D4] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  [PARTNER WITH US]
                </a>
                <p className="font-mono text-xs text-[#777777]">
                  Direct inquiries:{' '}
                  <a
                    href={`mailto:${EVENT_CONFIG.contactEmail}`}
                    className="text-[#D4D4D4] underline decoration-white/30 underline-offset-4 hover:text-white"
                  >
                    {EVENT_CONFIG.contactEmail}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Historical Previous Edition Partners (Hackaccino 4.0) */}
        <section aria-labelledby="archive-4-heading" className="py-20 sm:py-28">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
            <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-8 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-xs tracking-[0.2em] text-[#777777] uppercase">
                  Previous Edition Archive · Historical Record
                </p>
                <h2
                  id="archive-4-heading"
                  className="mt-3 font-display text-[clamp(2.2rem,4.5vw,3.8rem)] leading-[1.03] tracking-[0.03em] text-white uppercase"
                >
                  HACKACCINO 4.0 PARTNERS
                </h2>
              </div>
              <p className="max-w-[44ch] font-mono text-xs leading-relaxed text-[#777777] md:text-right">
                Partners listed below supported Hackaccino 4.0 (April 2026) and do not represent
                active Hackaccino 5.0 commitments.
              </p>
            </div>

            {/* Platform Partner & Co-Host — Large Editorial Placement */}
            <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
              {leadPartners.map((partner) => (
                <article
                  key={partner.name}
                  className="group flex flex-col justify-between border-b border-white/10 pb-10 transition-colors duration-300"
                >
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.2em] text-[#A3A3A3] uppercase">
                      {partner.tier} · 4.0
                    </p>
                    <div
                      className={`mt-5 flex h-40 items-center justify-center rounded-sm px-8 transition-transform duration-300 group-hover:-translate-y-0.5 sm:h-48 ${
                        partner.lightPlate
                          ? 'bg-[#F4F4F5]'
                          : 'bg-[radial-gradient(circle_at_50%_50%,#1C1C1E_0%,#101012_100%)]'
                      }`}
                    >
                      <img
                        src={partner.logoUrl}
                        alt={partner.name}
                        loading="lazy"
                        className="max-h-24 w-auto max-w-[260px] object-contain sm:max-h-28"
                      />
                    </div>
                  </div>
                  <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="font-display text-2xl tracking-[0.03em] text-white uppercase">
                      {partner.name}
                    </h3>
                    {partner.description && (
                      <p className="max-w-[44ch] text-xs leading-relaxed text-[#A3A3A3] sm:text-right">
                        {partner.description}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>

            {/* Tiered Sponsors (Gold, Silver, Bronze, Coffee, Sponsor) */}
            <div className="mt-16">
              <p className="font-mono text-[11px] tracking-[0.2em] text-[#777777] uppercase">
                Tiered & Track Sponsors (Hackaccino 4.0)
              </p>
              <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-5">
                {tieredRest.map((partner) => (
                  <article key={partner.name} className="group flex flex-col justify-between">
                    <div>
                      <div
                        className={`flex h-28 items-center justify-center rounded-sm px-5 transition-transform duration-300 group-hover:-translate-y-0.5 ${
                          partner.lightPlate
                            ? 'bg-[#F4F4F5]'
                            : 'bg-[radial-gradient(circle_at_50%_50%,#1B1B1D_0%,#101012_100%)]'
                        }`}
                      >
                        <img
                          src={partner.logoUrl}
                          alt={partner.name}
                          loading="lazy"
                          className="max-h-16 w-auto max-w-[160px] object-contain"
                        />
                      </div>
                      <p className="mt-4 font-mono text-[10px] tracking-[0.16em] text-[#A3A3A3] uppercase">
                        {partner.tier}
                      </p>
                      <h3 className="mt-1 font-display text-xl tracking-[0.03em] text-white uppercase">
                        {partner.name}
                      </h3>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Media & In-Kind Sponsors */}
            <div className="mt-20 border-t border-white/10 pt-14">
              <p className="font-mono text-[11px] tracking-[0.2em] text-[#777777] uppercase">
                Digital Media & In-Kind Sponsors (Hackaccino 4.0)
              </p>
              <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                {HISTORICAL_SPONSORS_4.inKindAndMedia.map((partner) => (
                  <div key={partner.name} className="group flex flex-col">
                    <div
                      className={`flex h-20 items-center justify-center rounded-sm px-4 transition-transform duration-300 group-hover:-translate-y-0.5 ${
                        partner.lightPlate
                          ? 'bg-[#F4F4F5]'
                          : 'bg-[radial-gradient(circle_at_50%_50%,#19191B_0%,#0F0F11_100%)]'
                      }`}
                    >
                      <img
                        src={partner.logoUrl}
                        alt={partner.name}
                        loading="lazy"
                        className="max-h-12 w-auto max-w-[120px] object-contain"
                      />
                    </div>
                    <p className="mt-3 text-xs font-medium text-[#D4D4D4]">{partner.name}</p>
                    <p className="font-mono text-[10px] tracking-[0.12em] text-[#777777] uppercase">
                      {partner.tier}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Community Partners */}
            <div className="mt-20 border-t border-white/10 pt-14">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <p className="font-mono text-[11px] tracking-[0.2em] text-[#777777] uppercase">
                    Community Partners (Hackaccino 4.0)
                  </p>
                  <p className="mt-3 max-w-[34ch] text-xs leading-relaxed text-[#A3A3A3]">
                    Student technical chapters and regional developer communities that amplified
                    Hackaccino 4.0 across campuses.
                  </p>
                </div>
                <ul className="grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-4 lg:col-span-8">
                  {HISTORICAL_SPONSORS_4.communityPartners.map((community) => (
                    <li
                      key={community}
                      className="border-b border-white/10 pb-3 font-mono text-xs tracking-[0.14em] text-[#D4D4D4] uppercase"
                    >
                      {community}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter onBackToTop={onBackToTop} />
    </div>
  );
}
