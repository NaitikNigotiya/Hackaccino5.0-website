import { EVENT_CONFIG } from '../../lib/eventConfig';
import { navigateTo } from '../../lib/router';

export interface RegistrationAndFooterProps {
  registrationNoticeOpen: boolean;
  onRegisterClick: () => void;
  onBackToTop: () => void;
}

export interface SiteFooterProps {
  onBackToTop: () => void;
}

export function SiteFooter({ onBackToTop }: SiteFooterProps) {
  return (
    <footer className="border-t border-white/10 bg-[#080808] py-14">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-5 sm:px-10 md:grid-cols-12 md:items-end lg:px-16">
        <div className="space-y-2 md:col-span-5">
          <p className="font-display text-2xl tracking-[0.03em] text-white uppercase">
            {EVENT_CONFIG.brandTitle}
          </p>
          <p className="font-mono text-xs text-[#D4D4D4]">{EVENT_CONFIG.organizerFull}</p>
          <p className="font-mono text-[11px] leading-relaxed text-[#777777]">
            {EVENT_CONFIG.venue.campus}, {EVENT_CONFIG.venue.addressLine}
          </p>
          <p className="font-mono text-[11px] text-[#777777]">
            <a
              href={`mailto:${EVENT_CONFIG.contactEmail}`}
              className="transition-colors hover:text-white"
            >
              {EVENT_CONFIG.contactEmail}
            </a>
          </p>
        </div>

        <div className="flex flex-col items-start gap-5 md:col-span-7 md:items-end">
          <div className="flex flex-wrap items-center gap-6 font-mono text-[11px] tracking-[0.14em] text-[#777777] uppercase">
            {EVENT_CONFIG.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-white"
              >
                {social.label}
              </a>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-6 font-mono text-[11px] tracking-[0.14em] text-[#777777] uppercase">
            {EVENT_CONFIG.navLinks.map((link) => (
              <a
                key={link.href}
                href={`/${link.href}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/', link.href);
                }}
                className="transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href="/sponsors"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/sponsors');
              }}
              className="transition-colors hover:text-white"
            >
              Sponsors
            </a>
            <a
              href="/baristas"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/baristas');
              }}
              className="transition-colors hover:text-white"
            >
              Baristas
            </a>
            <button
              type="button"
              onClick={onBackToTop}
              className="cursor-pointer border-l border-[#343434] pl-5 text-[#D4D4D4] transition-colors hover:text-white"
            >
              Back to Top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function RegistrationAndFooter({
  registrationNoticeOpen,
  onRegisterClick,
  onBackToTop,
}: RegistrationAndFooterProps) {
  return (
    <>
      <section
        id="register"
        aria-labelledby="register-heading"
        className="border-t border-white/10 bg-[#080808] py-32 sm:py-40"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
          <div className="flex flex-col items-start justify-between gap-12 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-[11px] tracking-[0.22em] text-[#777777] uppercase">
                {EVENT_CONFIG.organizer}
              </p>
              <h2
                id="register-heading"
                className="mt-5 font-display text-[clamp(3rem,7.2vw,6.2rem)] leading-[1.04] tracking-[0.03em] text-white uppercase"
              >
                STEP BEYOND
                <br />
                THE SCREEN.
              </h2>
            </div>

            <div className="flex flex-col items-start gap-4 lg:items-end">
              <button
                type="button"
                onClick={onRegisterClick}
                className="cursor-pointer bg-white px-7 py-3.5 font-mono text-xs font-medium tracking-[0.16em] text-[#080808] uppercase transition-colors duration-200 hover:bg-[#D4D4D4] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                [{EVENT_CONFIG.registration.ctaLabel}]
              </button>
              <p className="max-w-[42ch] font-mono text-xs leading-relaxed text-[#777777] lg:text-right">
                {registrationNoticeOpen
                  ? EVENT_CONFIG.registration.pendingNote
                  : 'Status: Registration opening soon.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter onBackToTop={onBackToTop} />
    </>
  );
}
