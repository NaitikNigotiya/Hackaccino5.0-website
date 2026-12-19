import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EVENT_CONFIG } from '../../lib/eventConfig';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export interface FaqSectionProps {
  cinematicEnabled?: boolean;
}

export function FaqSection({ cinematicEnabled = true }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      if (!cinematicEnabled || !sectionRef.current) return;
      const items = gsap.utils.toArray<HTMLElement>('[data-faq-reveal]', sectionRef.current);
      if (items.length === 0) return;

      gsap.from(items, {
        y: 20,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [cinematicEnabled] },
  );

  return (
    <section
      id="faqs"
      ref={sectionRef}
      aria-labelledby="faqs-heading"
      className="relative z-20 border-t border-white/10 bg-transparent py-28 sm:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div data-faq-reveal className="flex flex-col justify-between gap-8 lg:col-span-4">
            <div>
              <p className="font-mono text-xs tracking-[0.2em] text-[#D4D4D4] uppercase">
                Frequently Asked
              </p>
              <h2
                id="faqs-heading"
                className="mt-4 font-display text-[clamp(2.6rem,5.2vw,4.8rem)] leading-[1.03] tracking-[0.03em] text-white uppercase"
              >
                QUESTIONS
              </h2>
            </div>

            {cinematicEnabled ? (
              <div
                data-faq-mug-slot
                aria-hidden="true"
                className="h-[220px] w-full sm:h-[260px] lg:h-[310px]"
              />
            ) : (
              <dl className="divide-y divide-white/10 border-y border-white/10">
                {EVENT_CONFIG.faqEssentials.map((entry) => (
                  <div
                    key={entry.label}
                    className="flex items-baseline justify-between gap-4 py-3.5"
                  >
                    <dt className="font-mono text-[11px] tracking-[0.14em] text-[#777777] uppercase">
                      {entry.label}
                    </dt>
                    <dd className="text-right text-xs font-medium text-[#D4D4D4] sm:text-sm">
                      {entry.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}

            <p className="font-mono text-xs leading-relaxed text-[#A3A3A3]">
              Still have questions? Email{' '}
              <a
                href={`mailto:${EVENT_CONFIG.contactEmail}`}
                className="text-white underline decoration-white/35 underline-offset-4 transition-colors hover:text-[#D4D4D4]"
              >
                {EVENT_CONFIG.contactEmail}
              </a>
            </p>
          </div>

          <div
            data-faq-reveal
            className="divide-y divide-white/12 border-y border-white/12 lg:col-span-8"
          >
            {EVENT_CONFIG.faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              return (
                <div key={item.question}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left text-base font-medium text-white transition-colors hover:text-[#D4D4D4] sm:text-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                      <span>{item.question}</span>
                      <span
                        aria-hidden="true"
                        className="shrink-0 font-mono text-sm text-[#A3A3A3]"
                      >
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                  </h3>
                  {isOpen && (
                    <div id={panelId} className="pb-6 pr-8 text-sm leading-relaxed text-[#D4D4D4]">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
