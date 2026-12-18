import { useEffect, useRef, useState } from 'react';
import { EVENT_CONFIG } from '../../lib/eventConfig';

export function TimelineSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const elements = itemRefs.current.filter((el): el is HTMLLIElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-milestone-index'));
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx);
            }
          }
        }
      },
      {
        rootMargin: '-38% 0px -45% 0px',
        threshold: 0,
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  let runningIndex = 0;

  return (
    <section
      id="timeline"
      aria-labelledby="timeline-heading"
      className="relative z-20 border-t border-white/10 bg-[#080808] py-28 sm:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 gap-6 border-b border-white/10 pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tracking-[0.2em] text-[#D4D4D4] uppercase">
              Event Timeline
            </p>
            <h2
              id="timeline-heading"
              className="mt-3 font-display text-[clamp(2.6rem,5.2vw,4.8rem)] leading-[1.03] tracking-[0.03em] text-white uppercase"
            >
              24-HOUR CADENCE
            </h2>
          </div>
          <p className="font-mono text-xs leading-relaxed text-[#A3A3A3] lg:col-span-5 lg:text-right">
            {EVENT_CONFIG.timelineNote}
          </p>
        </div>

        {/* Clean Two-Day Chronological Schedule with Scroll-Synced Milestone Highlight */}
        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          {EVENT_CONFIG.timelineDays.map((day) => (
            <div key={day.dayLabel}>
              <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-white/15 pb-5">
                <h3 className="font-display text-3xl tracking-[0.03em] text-white uppercase sm:text-4xl">
                  {day.dayLabel}
                </h3>
                <span className="font-mono text-[11px] tracking-[0.16em] text-[#A3A3A3] uppercase">
                  {day.subtitle}
                </span>
              </div>

              <ol className="divide-y divide-white/10 border-b border-white/10">
                {day.slots.map((slot) => {
                  const idx = runningIndex++;
                  const isActive = idx === activeIndex;
                  return (
                    <li
                      key={`${day.dayLabel}-${slot.time}-${slot.title}`}
                      ref={(el) => {
                        itemRefs.current[idx] = el;
                      }}
                      data-milestone-index={idx}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className="group grid grid-cols-1 gap-2 py-5 transition-colors sm:grid-cols-12 sm:items-baseline sm:gap-6"
                    >
                      <div className="flex items-center gap-3 sm:col-span-5">
                        <span
                          aria-hidden="true"
                          className={`h-2 w-2 shrink-0 rounded-full transition-all duration-300 ${
                            isActive
                              ? 'scale-125 bg-white shadow-[0_0_8px_rgba(255,255,255,0.65)]'
                              : 'bg-white/20 group-hover:bg-white/60'
                          }`}
                        />
                        <span
                          className={`font-mono text-xs tabular-nums tracking-[0.1em] transition-colors ${
                            isActive ? 'text-white' : 'text-[#A3A3A3]'
                          }`}
                        >
                          {slot.time}
                        </span>
                      </div>
                      <span
                        className={`text-sm leading-relaxed transition-colors sm:col-span-7 sm:text-base ${
                          isActive ? 'font-medium text-white' : 'text-[#D4D4D4]'
                        }`}
                      >
                        {slot.title}
                      </span>
                    </li>
                  );
                })}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
