import { useState } from 'react';
import { EVENT_CONFIG } from '../../lib/eventConfig';

export function TracksSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activeTrack = EVENT_CONFIG.tracks[selectedIndex];

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSelectedIndex((idx + 1) % EVENT_CONFIG.tracks.length);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSelectedIndex((idx - 1 + EVENT_CONFIG.tracks.length) % EVENT_CONFIG.tracks.length);
    }
  };

  return (
    <section
      id="tracks"
      aria-labelledby="tracks-heading"
      className="relative z-20 border-t border-white/10 bg-[#080808] py-28 sm:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-[#D4D4D4] uppercase">
              Tracks & Problem Domains
            </p>
            <h2
              id="tracks-heading"
              className="mt-3 font-display text-[clamp(2.6rem,5.2vw,4.8rem)] leading-[1.03] tracking-[0.03em] text-white uppercase"
            >
              BUILD DIRECTIONS
            </h2>
          </div>
          <p className="max-w-[42ch] font-mono text-xs leading-relaxed text-[#A3A3A3] md:text-right">
            {EVENT_CONFIG.tracksNote}
          </p>
        </div>

        {/* Clean Unboxed Editorial Showcase */}
        <div
          role="tabpanel"
          id={`track-panel-${activeTrack.index}`}
          aria-labelledby={`track-tab-${activeTrack.index}`}
          className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-16"
        >
          <div className="lg:col-span-5">
            <p className="font-mono text-xs tracking-[0.2em] text-[#D4D4D4] uppercase">
              Track {activeTrack.index} · {activeTrack.focus}
            </p>
            <h3 className="mt-4 font-display text-[clamp(2.75rem,5vw,4.6rem)] leading-[1.02] tracking-[0.03em] text-white uppercase">
              {activeTrack.title}
            </h3>
          </div>

          <div className="space-y-6 lg:col-span-7">
            <p className="max-w-[52ch] text-base leading-[1.75] text-[#F1F1F1] sm:text-xl sm:leading-[1.75]">
              {activeTrack.brief}
            </p>
            <p className="border-t border-white/10 pt-5 font-mono text-[11px] leading-relaxed text-[#A3A3A3]">
              Reference track from Hackaccino 4.0 · Final 5.0 problem briefs unlock at opening
              ceremony.
            </p>
          </div>
        </div>

        {/* Horizontal Track Selector Strip Below */}
        <div
          role="tablist"
          aria-label="Hackathon track selector"
          className="mt-14 grid grid-cols-2 border-t border-white/15 sm:grid-cols-3 lg:grid-cols-5"
        >
          {EVENT_CONFIG.tracks.map((track, idx) => {
            const isSelected = idx === selectedIndex;
            return (
              <button
                key={track.index}
                id={`track-tab-${track.index}`}
                role="tab"
                type="button"
                aria-selected={isSelected}
                aria-controls={`track-panel-${track.index}`}
                onClick={() => setSelectedIndex(idx)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={`group relative flex cursor-pointer items-baseline gap-3 border-b border-white/10 py-5 pr-4 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                  isSelected ? 'text-white' : 'text-[#777777] hover:text-[#D4D4D4]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-[2px] transition-opacity duration-300 ${
                    isSelected
                      ? 'bg-white opacity-100'
                      : 'bg-white/25 opacity-0 group-hover:opacity-40'
                  }`}
                />
                <span className="font-mono text-[11px] tabular-nums">{track.index}</span>
                <span className="font-display text-xl tracking-[0.04em] uppercase sm:text-2xl">
                  {track.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
