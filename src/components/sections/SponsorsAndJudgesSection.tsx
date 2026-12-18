import { EVENT_CONFIG } from '../../lib/eventConfig';

export function SponsorsAndJudgesSection() {
  const { partnersArchive, baristasAndJury, contactEmail, brandTitle } = EVENT_CONFIG;

  return (
    <>
      <section
        id="sponsors"
        aria-labelledby="sponsors-heading"
        className="border-t border-white/10 bg-[#080808] py-28 sm:py-36"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
          <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-10 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-[11px] tracking-[0.22em] text-[#777777] uppercase">
                Sponsors & Partners · 5.0 Roster Pending
              </p>
              <h2
                id="sponsors-heading"
                className="mt-4 font-display text-[clamp(2.3rem,4.6vw,4.2rem)] leading-[1.05] tracking-[0.03em] text-white uppercase"
              >
                {partnersArchive.heading}
              </h2>
            </div>
            <div className="flex flex-col items-start gap-3 lg:items-end">
              <p className="max-w-[46ch] font-mono text-xs leading-relaxed text-[#777777] lg:text-right">
                {partnersArchive.note}
              </p>
              <a
                href={`mailto:${contactEmail}?subject=Hackaccino%205.0%20Sponsorship%20%26%20Partnership`}
                className="font-mono text-[11px] tracking-[0.16em] text-[#D4D4D4] underline decoration-white/30 underline-offset-4 transition-colors hover:text-white uppercase"
              >
                Partner With 5.0 → {contactEmail}
              </a>
            </div>
          </div>

          {/* Tiered 4.0 sponsors ledger */}
          <div className="mt-12">
            <p className="font-mono text-[10px] tracking-[0.2em] text-[#777777] uppercase">
              Title, Co-Host & Tiered Sponsors (Hackaccino 4.0)
            </p>
            <div className="mt-5 grid grid-cols-1 border-t border-white/10 sm:grid-cols-2 lg:grid-cols-4">
              {partnersArchive.tieredSponsors.map((partner) => (
                <div
                  key={partner.name}
                  className="border-b border-white/10 py-6 sm:px-6 sm:odd:border-r lg:border-r lg:py-7 lg:nth-[4n]:border-r-0"
                >
                  <p className="font-mono text-[10px] tracking-[0.16em] text-[#777777] uppercase">
                    {partner.role}
                  </p>
                  <p className="mt-2 font-display text-2xl tracking-[0.03em] text-white uppercase">
                    {partner.name}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Media, In-Kind & Community partners */}
          <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#777777] uppercase">
                Media & In-Kind Sponsors (Hackaccino 4.0)
              </p>
              <div className="mt-5 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/10 pt-6">
                {partnersArchive.inKindSponsors.map((partner) => (
                  <div key={partner.name} className="min-w-[140px]">
                    <p className="text-sm font-medium text-[#D4D4D4]">{partner.name}</p>
                    <p className="font-mono text-[10px] tracking-[0.12em] text-[#777777] uppercase">
                      {partner.role}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#777777] uppercase">
                Community Partners (Hackaccino 4.0)
              </p>
              <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-white/10 pt-6 font-mono text-xs tracking-[0.12em] text-[#D4D4D4] uppercase">
                {partnersArchive.communityPartners.map((community) => (
                  <li key={community}>{community}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section
        id="judges"
        aria-labelledby="judges-heading"
        className="border-t border-white/10 bg-[#080808] py-24 sm:py-32"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="font-mono text-[11px] tracking-[0.22em] text-[#777777] uppercase">
                Judges, Mentors & Organizing Baristas
              </p>
              <h2
                id="judges-heading"
                className="mt-4 font-display text-[clamp(2.1rem,4vw,3.4rem)] leading-[1.06] tracking-[0.03em] text-white uppercase"
              >
                {brandTitle} JURY PENDING
              </h2>
            </div>

            <div className="space-y-8 border-l border-[#343434] pl-6 lg:col-span-7">
              <p className="max-w-[58ch] text-sm leading-[1.75] text-[#D4D4D4] sm:text-base">
                {baristasAndJury.juryStatusNote}
              </p>
              <div className="border-t border-white/10 pt-6">
                <p className="font-mono text-[10px] tracking-[0.18em] text-[#777777] uppercase">
                  Hackaccino 4.0 Lead Organisers (“Our Baristas”) · CSI Bennett University
                </p>
                <p className="mt-2 font-mono text-xs leading-relaxed text-[#A3A3A3]">
                  {baristasAndJury.leadOrganisers4.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
