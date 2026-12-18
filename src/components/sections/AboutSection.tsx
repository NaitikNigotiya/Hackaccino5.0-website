import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EVENT_CONFIG } from '../../lib/eventConfig';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export interface AboutSectionProps {
  cinematicEnabled?: boolean;
}

export function AboutSection({ cinematicEnabled = true }: AboutSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      if (!cinematicEnabled || !sectionRef.current) return;

      const items = gsap.utils.toArray<HTMLElement>('[data-about-reveal]', sectionRef.current);
      if (items.length === 0) return;

      gsap.from(items, {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: false,
          toggleActions: 'play none none reverse',
        },
      });
    },
    { scope: sectionRef, dependencies: [cinematicEnabled] },
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className={`relative z-20 min-h-[82vh] bg-transparent pb-28 sm:pb-36 lg:flex lg:min-h-[92vh] lg:items-center lg:py-40 ${
        cinematicEnabled ? 'pt-[280px] sm:pt-72 lg:pt-40' : 'pt-28 sm:pt-36'
      }`}
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left 5 columns remain open spatial studio stage for the floating HAIL CSI mug on desktop */}
          <div className="hidden lg:col-span-5 lg:block" aria-hidden="true" />

          {/* Right-hand editorial reading column */}
          <div className="space-y-10 lg:col-span-7 lg:col-start-6">
            <div data-about-reveal>
              <p className="font-mono text-xs tracking-[0.2em] text-[#D4D4D4] uppercase">
                About Hackaccino
              </p>
              <h2
                id="about-heading"
                className="mt-4 font-display text-[clamp(2.75rem,5.4vw,5.25rem)] leading-[1.03] tracking-[0.03em] text-white uppercase"
              >
                {EVENT_CONFIG.about.headline}
              </h2>
            </div>

            <div data-about-reveal className="space-y-6">
              <p className="max-w-[54ch] text-base leading-[1.75] text-[#F1F1F1] sm:text-lg sm:leading-[1.75]">
                {EVENT_CONFIG.about.lead}
              </p>
              <p className="max-w-[56ch] text-sm leading-[1.75] text-[#A3A3A3] sm:text-base sm:leading-[1.75]">
                {EVENT_CONFIG.about.csiSummary}
              </p>
            </div>

            <dl
              data-about-reveal
              className="grid grid-cols-1 gap-6 border-t border-white/15 pt-8 sm:grid-cols-3 sm:gap-8"
            >
              {EVENT_CONFIG.about.pillars.map((pillar) => (
                <div key={pillar.label}>
                  <dt className="font-mono text-[11px] tracking-[0.18em] text-[#A3A3A3] uppercase">
                    {pillar.label}
                  </dt>
                  <dd className="mt-2 text-base font-medium text-white">{pillar.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
