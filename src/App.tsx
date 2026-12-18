import { Component, type ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scrollToTarget, useSmoothScroll } from './animations/useSmoothScroll';
import { ExperienceOverlay } from './components/ExperienceOverlay';
import { HackaccinoCanvas } from './components/HackaccinoCanvas';
import { HeroOverlay } from './components/HeroOverlay';
import { Navbar } from './components/Navbar';
import { BaristasPage } from './components/pages/BaristasPage';
import { SponsorsPage } from './components/pages/SponsorsPage';
import { AboutSection } from './components/sections/AboutSection';
import { FaqSection } from './components/sections/FaqSection';
import { SiteFooter } from './components/sections/RegistrationAndFooter';
import { TimelineSection } from './components/sections/TimelineSection';
import { TracksSection } from './components/sections/TracksSection';
import { navigateTo, useAppRoute } from './lib/router';
import { clamp01, lerp, resetScrollProgress, scrollStore, smoothstep } from './lib/scrollStore';

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface CanvasErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<{ children: ReactNode }, CanvasErrorBoundaryState> {
  state: CanvasErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): CanvasErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-0 bg-[radial-gradient(circle_at_68%_58%,#1a1a1a_0%,#080808_62%)]"
        />
      );
    }
    return this.props.children;
  }
}

interface HomeViewProps {
  registrationNoticeOpen: boolean;
  onRegisterClick: () => void;
  onCloseRegistrationNotice: () => void;
  onSkipIntro: () => void;
  onBackToTop: () => void;
}

function HomeView({
  registrationNoticeOpen,
  onRegisterClick,
  onCloseRegistrationNotice,
  onSkipIntro,
  onBackToTop,
}: HomeViewProps) {
  const [webglSupported, setWebglSupported] = useState(true);
  const [canvasActive, setCanvasActive] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );

  const cinematicIntroRef = useRef<HTMLElement | null>(null);
  const aboutWrapperRef = useRef<HTMLDivElement | null>(null);
  const faqWrapperRef = useRef<HTMLDivElement | null>(null);
  const heroFadeRef = useRef<HTMLDivElement | null>(null);
  const experienceOverlayRef = useRef<HTMLDivElement | null>(null);
  const introActiveRef = useRef(true);
  const aboutActiveRef = useRef(false);
  const faqActiveRef = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => {
      setReducedMotion(mq.matches);
      scrollStore.reducedMotion = mq.matches;
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const cinematicEnabled = webglSupported && !reducedMotion;
  useSmoothScroll(cinematicEnabled);

  useGSAP(
    () => {
      if (typeof window !== 'undefined' && !window.location.hash) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
      resetScrollProgress();
      introActiveRef.current = true;
      aboutActiveRef.current = false;
      faqActiveRef.current = false;

      const syncIntroVisuals = (progress: number) => {
        const p = clamp01(progress);
        scrollStore.introProgress = p;

        if (heroFadeRef.current) {
          const heroOpacity = 1 - smoothstep(0.07, 0.21, p);
          heroFadeRef.current.style.opacity = heroOpacity.toFixed(3);
          heroFadeRef.current.style.pointerEvents = heroOpacity > 0.05 ? 'auto' : 'none';
        }

        if (experienceOverlayRef.current) {
          const fadeIn = smoothstep(0.8, 0.87, p);
          const fadeOut = 1 - smoothstep(0.93, 0.99, p);
          const expOpacity = fadeIn * fadeOut;
          const translateY = lerp(18, 0, fadeIn) - lerp(0, 28, smoothstep(0.93, 1.0, p));
          experienceOverlayRef.current.style.opacity = expOpacity.toFixed(3);
          experienceOverlayRef.current.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0)`;
        }
      };

      if (!cinematicEnabled || !cinematicIntroRef.current) {
        syncIntroVisuals(0);
        return () => {
          resetScrollProgress();
        };
      }

      const syncCanvasActive = () => {
        setCanvasActive(introActiveRef.current || aboutActiveRef.current || faqActiveRef.current);
      };

      const introTrigger = ScrollTrigger.create({
        trigger: cinematicIntroRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => syncIntroVisuals(self.progress),
        onToggle: (self) => {
          introActiveRef.current = self.isActive;
          syncCanvasActive();
        },
      });

      const triggers: ScrollTrigger[] = [introTrigger];
      let aboutActiveTrigger: ScrollTrigger | null = null;
      let aboutEnterTrigger: ScrollTrigger | null = null;
      let aboutExitTrigger: ScrollTrigger | null = null;
      let faqTrigger: ScrollTrigger | null = null;

      if (aboutWrapperRef.current) {
        aboutActiveTrigger = ScrollTrigger.create({
          trigger: aboutWrapperRef.current,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: (self) => {
            aboutActiveRef.current = self.isActive;
            syncCanvasActive();
          },
        });
        aboutEnterTrigger = ScrollTrigger.create({
          trigger: aboutWrapperRef.current,
          start: 'top 95%',
          end: 'top 22%',
          scrub: true,
          onUpdate: (self) => {
            scrollStore.aboutEnterProgress = clamp01(self.progress);
          },
          onLeave: () => {
            scrollStore.aboutEnterProgress = 1;
          },
          onLeaveBack: () => {
            scrollStore.aboutEnterProgress = 0;
          },
        });
        aboutExitTrigger = ScrollTrigger.create({
          trigger: aboutWrapperRef.current,
          start: 'bottom 68%',
          end: 'bottom top',
          scrub: true,
          onUpdate: (self) => {
            scrollStore.aboutExitProgress = clamp01(self.progress);
          },
          onLeave: () => {
            scrollStore.aboutExitProgress = 1;
          },
          onLeaveBack: () => {
            scrollStore.aboutExitProgress = 0;
          },
        });
        triggers.push(aboutActiveTrigger, aboutEnterTrigger, aboutExitTrigger);
      }

      if (faqWrapperRef.current) {
        faqTrigger = ScrollTrigger.create({
          trigger: faqWrapperRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
          onToggle: (self) => {
            faqActiveRef.current = self.isActive;
            if (!self.isActive) scrollStore.faqWeight = 0;
            syncCanvasActive();
          },
          onUpdate: (self) => {
            const p = self.progress;
            scrollStore.faqProgress = clamp01(p);
            scrollStore.faqWeight = smoothstep(0.02, 0.25, p) * (1 - smoothstep(0.84, 1.0, p));
          },
          onLeave: () => {
            scrollStore.faqWeight = 0;
          },
          onLeaveBack: () => {
            scrollStore.faqWeight = 0;
          },
        });
        triggers.push(faqTrigger);
      }

      ScrollTrigger.refresh();
      syncIntroVisuals(introTrigger.progress);
      introActiveRef.current = introTrigger.isActive;
      aboutActiveRef.current = aboutActiveTrigger?.isActive ?? false;
      faqActiveRef.current = faqTrigger?.isActive ?? false;
      scrollStore.aboutEnterProgress = clamp01(aboutEnterTrigger?.progress ?? 0);
      scrollStore.aboutExitProgress = clamp01(aboutExitTrigger?.progress ?? 0);
      if (faqTrigger) {
        const fp = clamp01(faqTrigger.progress);
        scrollStore.faqProgress = fp;
        scrollStore.faqWeight = faqTrigger.isActive
          ? smoothstep(0.02, 0.25, fp) * (1 - smoothstep(0.84, 1.0, fp))
          : 0;
      }
      syncCanvasActive();

      void document.fonts?.ready.then(() => {
        ScrollTrigger.refresh();
      });

      return () => {
        triggers.forEach((trigger) => trigger.kill());
        resetScrollProgress();
      };
    },
    { dependencies: [cinematicEnabled] },
  );

  return (
    <>
      <CanvasErrorBoundary>
        <HackaccinoCanvas active={canvasActive} onWebGLStatusChange={setWebglSupported} />
      </CanvasErrorBoundary>

      {cinematicEnabled && <ExperienceOverlay containerRef={experienceOverlayRef} />}

      <section
        ref={cinematicIntroRef}
        id="cinematic-intro"
        aria-label="Beyond the Screen Introduction"
        className={`relative z-10 w-full ${
          cinematicEnabled ? 'h-[320vh] md:h-[460vh]' : 'h-screen'
        }`}
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <HeroOverlay
            scrollFadeRef={heroFadeRef}
            registrationNoticeOpen={registrationNoticeOpen}
            onRegisterClick={onRegisterClick}
            onCloseRegistrationNotice={onCloseRegistrationNotice}
            onSkipIntro={onSkipIntro}
            webglSupported={webglSupported}
          />
        </div>
      </section>

      <main id="main-content" className="relative z-20">
        <div ref={aboutWrapperRef}>
          <AboutSection cinematicEnabled={cinematicEnabled} />
        </div>
        <div className="relative bg-[#080808]">
          <TracksSection />
          <TimelineSection />
        </div>
        <div ref={faqWrapperRef}>
          <FaqSection cinematicEnabled={cinematicEnabled} />
        </div>
        <div className="relative bg-[#080808]">
          <SiteFooter onBackToTop={onBackToTop} />
        </div>
      </main>
    </>
  );
}

export default function App() {
  const route = useAppRoute();
  const [registrationNoticeOpen, setRegistrationNoticeOpen] = useState(false);

  const handleOpenRegistration = useCallback(() => {
    setRegistrationNoticeOpen(true);
    if (route !== '/') {
      navigateTo('/');
    } else if (window.scrollY > window.innerHeight * 0.15) {
      scrollToTarget(0);
    }
  }, [route]);

  const handleCloseRegistration = useCallback(() => {
    setRegistrationNoticeOpen(false);
  }, []);

  const handleSkipIntro = useCallback(() => {
    scrollToTarget('#about');
  }, []);

  const handleBackToTop = useCallback(() => {
    if (route !== '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      scrollToTarget(0);
    }
  }, [route]);

  return (
    <div className="relative min-h-screen w-full bg-[#080808] text-white selection:bg-white selection:text-[#080808]">
      <Navbar currentRoute={route} onRegisterClick={handleOpenRegistration} />

      {route === '/sponsors' ? (
        <SponsorsPage onBackToTop={handleBackToTop} />
      ) : route === '/baristas' ? (
        <BaristasPage onBackToTop={handleBackToTop} />
      ) : (
        <HomeView
          registrationNoticeOpen={registrationNoticeOpen}
          onRegisterClick={handleOpenRegistration}
          onCloseRegistrationNotice={handleCloseRegistration}
          onSkipIntro={handleSkipIntro}
          onBackToTop={handleBackToTop}
        />
      )}
    </div>
  );
}
