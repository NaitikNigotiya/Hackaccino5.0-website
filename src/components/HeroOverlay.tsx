import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { EVENT_CONFIG } from '../lib/eventConfig';

gsap.registerPlugin(useGSAP);

export interface HeroOverlayProps {
  scrollFadeRef?: React.RefObject<HTMLDivElement | null>;
  registrationNoticeOpen: boolean;
  onRegisterClick: () => void;
  onCloseRegistrationNotice: () => void;
  onSkipIntro?: () => void;
  webglSupported?: boolean;
}

export function HeroOverlay({
  scrollFadeRef,
  registrationNoticeOpen,
  onRegisterClick,
  onCloseRegistrationNotice,
  onSkipIntro,
  webglSupported = true,
}: HeroOverlayProps) {
  const containerRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reducedMotion) return;

      gsap.from('[data-hero-reveal]', {
        opacity: 0,
        y: 18,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.to('[data-scroll-tick]', {
        y: 14,
        opacity: 0.25,
        duration: 1.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    },
    { scope: containerRef },
  );

  return (
    <div ref={scrollFadeRef} className="h-full w-full">
      <section
        id="hero"
        ref={containerRef}
        aria-label="Hackaccino 5.0 Hero"
        className="pointer-events-none relative z-20 mx-auto flex h-full max-w-[1440px] flex-col justify-between px-5 pt-24 pb-6 sm:px-10 sm:pt-32 sm:pb-8 lg:px-16 lg:pt-36 lg:pb-10"
      >
        {/* Compact editorial title unit leaving clean negative space beside 3D laptop & mug */}
        <div className="mt-6 max-w-[560px] sm:mt-10 lg:mt-12">
          <p
            data-hero-reveal
            className="font-mono text-[11px] tracking-[0.18em] text-[#D4D4D4] uppercase sm:text-xs"
          >
            {EVENT_CONFIG.presenterLine}
          </p>

          <h1
            data-hero-reveal
            className="mt-2 font-title text-[clamp(2.25rem,6.8vw,5.4rem)] leading-[0.94] font-bold tracking-[0.02em] text-white uppercase sm:mt-2.5"
          >
            {EVENT_CONFIG.brandTitle}
          </h1>

          <p
            data-hero-reveal
            className="mt-2.5 max-w-[38ch] text-sm leading-snug font-normal tracking-[0.005em] text-[#D4D4D4] sm:mt-3 sm:text-base lg:text-lg"
          >
            {EVENT_CONFIG.tagline}
          </p>
        </div>

        {/* Lower-left CTA group anchored above the bottom scroll bar */}
        <div className="mt-auto">
          {registrationNoticeOpen && (
            <div
              role="status"
              aria-live="polite"
              className="pointer-events-auto mb-4 max-w-[440px] border border-[#343434] bg-[#080808]/95 px-4 py-3 text-xs leading-relaxed text-[#D4D4D4]"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.16em] text-[#777777] uppercase">
                    Registration Status · Pending
                  </p>
                  <p className="mt-1">{EVENT_CONFIG.registration.pendingNote}</p>
                </div>
                <button
                  type="button"
                  onClick={onCloseRegistrationNotice}
                  aria-label="Dismiss registration notice"
                  className="cursor-pointer font-mono text-[11px] text-[#777777] uppercase transition-colors hover:text-white"
                >
                  Close
                </button>
              </div>
            </div>
          )}

          <div
            data-hero-reveal
            className="pointer-events-auto mb-5 flex flex-wrap items-center gap-5 sm:mb-7"
          >
            <button
              type="button"
              onClick={onRegisterClick}
              className="cursor-pointer bg-white px-6 py-3 font-mono text-xs font-medium tracking-[0.16em] text-[#080808] uppercase transition-colors duration-200 hover:bg-[#D4D4D4] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              [{EVENT_CONFIG.registration.ctaLabel}]
            </button>

            {onSkipIntro && (
              <button
                type="button"
                onClick={onSkipIntro}
                className="cursor-pointer font-mono text-[11px] tracking-[0.14em] text-[#777777] uppercase transition-colors duration-200 hover:text-white md:hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Skip Intro
              </button>
            )}
          </div>

          {/* Minimal bottom studio metadata + scroll indicator */}
          <div
            data-hero-reveal
            className="flex items-end justify-between gap-6 border-t border-white/10 pt-4"
          >
            <div className="flex items-center gap-3">
              <div className="relative h-8 w-px bg-[#343434]" aria-hidden="true">
                <span data-scroll-tick className="absolute top-0 left-0 h-3 w-px bg-[#D4D4D4]" />
              </div>
              <span className="font-mono text-[10px] tracking-[0.18em] text-[#777777] uppercase sm:text-[11px]">
                Scroll to enter
              </span>
            </div>

            <span className="hidden font-mono text-[10px] tracking-[0.18em] text-[#777777] uppercase sm:inline">
              {webglSupported
                ? `${EVENT_CONFIG.durationLabel} · ${EVENT_CONFIG.concept}`
                : `${EVENT_CONFIG.durationLabel} · Static View`}
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
