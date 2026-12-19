import { useState } from 'react';
import { EVENT_CONFIG } from '../lib/eventConfig';
import { type AppRoute, navigateTo } from '../lib/router';

export interface NavbarProps {
  currentRoute: AppRoute;
  onRegisterClick: () => void;
}

const ROUTE_LINKS: { label: string; route: AppRoute }[] = [
  { label: 'Sponsors', route: '/sponsors' },
  { label: 'Baristas', route: '/baristas' },
];

export function Navbar({ currentRoute, onRegisterClick }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="pointer-events-auto fixed inset-x-0 top-0 z-30 bg-gradient-to-b from-[#080808] via-[#080808]/92 to-transparent pb-3">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-4 sm:px-8 sm:py-5 lg:px-14"
      >
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            navigateTo('/');
          }}
          className="group flex items-center gap-2.5 text-white sm:gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          <img
            src="/logos/hackaccino%20logo.png"
            alt="Hackaccino logo"
            className="h-8 w-auto shrink-0 object-contain sm:h-9"
          />
          <span className="flex items-baseline gap-1.5 sm:gap-2">
            <span className="font-title text-lg leading-none font-bold tracking-[0.04em] uppercase sm:text-2xl">
              HACKACCINO
            </span>
            <span className="font-mono text-xs leading-none font-medium tracking-[0.06em] text-[#D4D4D4] sm:text-sm">
              5.0
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {ROUTE_LINKS.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={item.route}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(item.route);
                }}
                className={`relative text-xs font-medium tracking-[0.08em] uppercase transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
                  isActive ? 'text-white' : 'text-[#A3A3A3] hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-1.5 h-px bg-white"
                  />
                )}
              </a>
            );
          })}

          <button
            type="button"
            onClick={onRegisterClick}
            className="cursor-pointer border border-white/25 bg-transparent px-4 py-2 font-mono text-[11px] font-medium tracking-[0.14em] text-white uppercase transition-colors duration-200 hover:border-white hover:bg-white hover:text-[#080808] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Register
          </button>
        </div>

        <button
          type="button"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="cursor-pointer border border-[#343434] px-3 py-1.5 font-mono text-[11px] tracking-[0.14em] text-white uppercase transition-colors hover:border-white md:hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          {mobileMenuOpen ? 'Close' : 'Menu'}
        </button>
      </nav>

      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[#343434] bg-[#080808]/95 px-5 py-5 md:hidden"
        >
          <div className="flex flex-col gap-4">
            {ROUTE_LINKS.map((item) => {
              const isActive = currentRoute === item.route;
              return (
                <a
                  key={item.route}
                  href={item.route}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    setMobileMenuOpen(false);
                    navigateTo(item.route);
                  }}
                  className={`text-sm font-medium tracking-[0.08em] uppercase transition-colors ${
                    isActive ? 'text-white' : 'text-[#D4D4D4] hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onRegisterClick();
              }}
              className="mt-1 w-full cursor-pointer bg-white px-4 py-2.5 font-mono text-xs font-medium tracking-[0.14em] text-[#080808] uppercase transition-colors hover:bg-[#D4D4D4]"
            >
              {EVENT_CONFIG.registration.ctaLabel}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
