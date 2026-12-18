import { useState } from 'react';
import { HISTORICAL_BARISTAS_4, type BaristaMember } from '../../data/ecosystemData';
import { EVENT_CONFIG } from '../../lib/eventConfig';
import { SiteFooter } from '../sections/RegistrationAndFooter';

export interface BaristasPageProps {
  onBackToTop: () => void;
}

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

function BaristaPortraitCard({
  member,
  staggerOffset,
}: {
  member: BaristaMember;
  staggerOffset?: boolean;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  const socialEntries = [
    member.socials?.linkedin
      ? { label: 'LI', name: 'LinkedIn', href: member.socials.linkedin }
      : null,
    member.socials?.github ? { label: 'GH', name: 'GitHub', href: member.socials.github } : null,
    member.socials?.instagram
      ? { label: 'IG', name: 'Instagram', href: member.socials.instagram }
      : null,
  ].filter((item): item is { label: string; name: string; href: string } => item !== null);

  return (
    <article
      className={`group flex flex-col transition-transform duration-300 ${
        staggerOffset ? 'lg:translate-y-7' : ''
      }`}
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#121214]">
        {!imgFailed ? (
          <img
            src={member.photoUrl}
            alt={member.name}
            loading="lazy"
            decoding="async"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-top grayscale contrast-[1.06] brightness-[0.94] transition-all duration-500 group-hover:scale-[1.02] group-hover:grayscale-0 group-hover:brightness-100"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[#141416] font-display text-3xl tracking-[0.06em] text-white/30">
            {getInitials(member.name)}
          </div>
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#080808]/60 to-transparent"
        />
      </div>

      <div className="mt-3.5 flex items-baseline justify-between gap-2">
        <div className="min-w-0">
          <h3 className="truncate text-sm font-medium text-white sm:text-base">{member.name}</h3>
          <p className="mt-0.5 font-mono text-[10px] tracking-[0.16em] text-[#777777] uppercase">
            {member.role}
          </p>
        </div>

        {socialEntries.length > 0 && (
          <div className="flex shrink-0 items-center gap-2.5 font-mono text-[10px] tracking-[0.1em] text-[#777777]">
            {socialEntries.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${member.name} on ${link.name}`}
                className="transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

export function BaristasPage({ onBackToTop }: BaristasPageProps) {
  const [pointerShift, setPointerShift] = useState({ x: 0, y: 0 });

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
    setPointerShift({ x: nx, y: ny });
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#080808] text-white">
      {/* Soft studio overhead spotlight (CSS-only, lightweight & WebGL-independent) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_70%_48%_at_50%_0%,rgba(212,212,212,0.08),rgba(13,13,14,0.62)_50%,transparent_82%)]"
      />

      <main className="relative z-10">
        {/* Compact Editorial Opening */}
        <section
          aria-labelledby="baristas-page-heading"
          className="border-b border-white/10 pt-36 pb-20 sm:pt-44 sm:pb-24"
        >
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="font-mono text-xs tracking-[0.22em] text-[#A3A3A3] uppercase">
                  {EVENT_CONFIG.organizer} · People Behind the Brew
                </p>
                <h1
                  id="baristas-page-heading"
                  className="mt-4 font-display text-[clamp(3.1rem,7.8vw,6.5rem)] leading-[0.95] tracking-[0.03em] text-white uppercase"
                >
                  MEET THE BARISTAS
                </h1>
              </div>

              <div className="space-y-3 lg:col-span-5 lg:pb-2">
                <p className="max-w-[44ch] text-base leading-[1.7] text-[#D4D4D4] sm:text-lg">
                  The student organizers, designers, and engineers from Computer Society of India —
                  Bennett University who craft and run Hackaccino around the clock.
                </p>
                <p className="font-mono text-[11px] text-[#777777]">
                  Archive roster: Hackaccino 4.0 organizing collective · 5.0 committee forming.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Role Groups */}
        <div className="divide-y divide-white/10">
          {HISTORICAL_BARISTAS_4.map((group) => {
            const isLead = Boolean(group.featured);
            return (
              <section
                key={group.id}
                aria-labelledby={`group-${group.id}`}
                onPointerMove={isLead ? handleHeroPointerMove : undefined}
                onPointerLeave={isLead ? () => setPointerShift({ x: 0, y: 0 }) : undefined}
                className="py-20 sm:py-24"
              >
                <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
                  <div className="flex flex-col justify-between gap-4 pb-10 sm:flex-row sm:items-end">
                    <div>
                      <p className="font-mono text-[11px] tracking-[0.2em] text-[#777777] uppercase">
                        {group.subtitle}
                      </p>
                      <h2
                        id={`group-${group.id}`}
                        className="mt-3 font-display text-[clamp(2.1rem,4vw,3.4rem)] leading-[1.03] tracking-[0.03em] text-white uppercase"
                      >
                        {group.title}
                      </h2>
                    </div>
                    <span className="font-mono text-xs tabular-nums text-[#777777] uppercase">
                      {group.members.length} Members
                    </span>
                  </div>

                  {/* Staggered Editorial Grid on Desktop, Clean 2-Col Touch Flow on Mobile */}
                  <div
                    style={
                      isLead
                        ? {
                            transform: `translate3d(${(pointerShift.x * -6).toFixed(1)}px, ${(pointerShift.y * -4).toFixed(1)}px, 0)`,
                            transition: 'transform 280ms ease-out',
                          }
                        : undefined
                    }
                    className={`grid grid-cols-2 gap-x-5 gap-y-12 sm:grid-cols-3 sm:gap-x-7 lg:gap-x-8 ${
                      isLead
                        ? 'md:grid-cols-3 lg:grid-cols-5 lg:pb-8'
                        : 'md:grid-cols-4 lg:grid-cols-5 lg:pb-6'
                    }`}
                  >
                    {group.members.map((member, idx) => (
                      <BaristaPortraitCard
                        key={`${group.id}-${member.name}-${idx}`}
                        member={member}
                        staggerOffset={idx % 2 === 1}
                      />
                    ))}
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </main>

      <SiteFooter onBackToTop={onBackToTop} />
    </div>
  );
}
