import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { scrollStore } from '../lib/scrollStore';

gsap.registerPlugin(ScrollTrigger);

export function useSmoothScroll(enabled: boolean) {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    scrollStore.reducedMotion = reduced;
    scrollStore.isTouchDevice = isTouch;

    if (!enabled || reduced) {
      scrollStore.lenis = null;
      return;
    }

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      touchMultiplier: 1.15,
    });
    scrollStore.lenis = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
      if (scrollStore.lenis === lenis) {
        scrollStore.lenis = null;
      }
    };
  }, [enabled]);
}

export function scrollToTarget(target: string | number, immediate = false) {
  if (typeof target === 'string') {
    const el = document.querySelector(target);
    if (!el) return;
    if (scrollStore.lenis && !immediate && !scrollStore.reducedMotion) {
      scrollStore.lenis.scrollTo(el as HTMLElement, { duration: 1.2 });
    } else {
      el.scrollIntoView({ behavior: immediate || scrollStore.reducedMotion ? 'auto' : 'smooth' });
    }
    return;
  }

  if (scrollStore.lenis && !immediate && !scrollStore.reducedMotion) {
    scrollStore.lenis.scrollTo(target, { duration: 1.2 });
  } else {
    window.scrollTo({
      top: target,
      behavior: immediate || scrollStore.reducedMotion ? 'auto' : 'smooth',
    });
  }
}
