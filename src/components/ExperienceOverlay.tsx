import { EVENT_CONFIG } from '../lib/eventConfig';

export interface ExperienceOverlayProps {
  containerRef: React.RefObject<HTMLDivElement | null>;
}

export function ExperienceOverlay({ containerRef }: ExperienceOverlayProps) {
  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 mx-auto flex max-w-[1440px] flex-col justify-between px-5 pt-20 pb-8 opacity-0 sm:px-8 sm:pt-24 sm:pb-10 lg:px-14"
    >
      {/* Mobile: top block sits above mug, bottom block sits below mug; Desktop: flanking 3-col split */}
      <div className="flex flex-1 flex-col justify-between py-4 md:grid md:grid-cols-12 md:items-center md:gap-4 md:py-0">
        <div className="md:col-span-4">
          <h2
            data-exp-left
            className="font-display text-[clamp(2.35rem,5vw,4.5rem)] leading-[1.06] tracking-[0.03em] text-white uppercase"
          >
            FUELED BY
            <br />
            COFFEE.
          </h2>
        </div>

        {/* Center void reserved for the floating HAIL CSI mug */}
        <div className="hidden md:col-span-4 md:block" />

        <div className="text-right md:col-span-4">
          <h2
            data-exp-right
            className="font-display text-[clamp(2.35rem,5vw,4.5rem)] leading-[1.06] tracking-[0.03em] text-white uppercase"
          >
            DRIVEN BY
            <br />
            CODE.
          </h2>
        </div>
      </div>

      <div data-exp-sub className="mx-auto max-w-[52ch] pt-3 text-center md:pt-0">
        <p className="text-xs leading-relaxed text-[#D4D4D4] sm:text-sm">
          {EVENT_CONFIG.supportingExperienceCopy}
        </p>
      </div>
    </div>
  );
}
