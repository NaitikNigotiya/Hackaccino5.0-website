import type Lenis from 'lenis';

export interface ScrollState {
  /** Normalized progress [0..1] across the pinned cinematic intro */
  introProgress: number;
  /** Progress [0..1] of #about entering the viewport (0 = top at bottom edge, 1 = aligned for reading) */
  aboutEnterProgress: number;
  /** Progress [0..1] of #about exiting past the top toward #tracks */
  aboutExitProgress: number;
  /** Visibility weight [0..1] and scroll progress [0..1] when #faqs is active in the viewport */
  faqWeight: number;
  faqProgress: number;
  /** Viewport NDC Y [-1..1] and visibility weight [0..1] of the FAQ DOM mug slot */
  faqSlotNdcY: number;
  faqSlotVisible: number;
  /** Optional dev-only scrubber override [0..1] for inspecting exact phases */
  devProgressOverride: number | null;
  /** Normalized pointer coordinates [-1..1] for subtle desktop interactions */
  pointerX: number;
  pointerY: number;
  /** Accessibility & device capability flags */
  reducedMotion: boolean;
  isTouchDevice: boolean;
  webglSupported: boolean;
  /** Active Lenis instance for programmatic smooth scrolling */
  lenis: Lenis | null;
}

export const scrollStore: ScrollState = {
  introProgress: 0,
  aboutEnterProgress: 0,
  aboutExitProgress: 0,
  faqWeight: 0,
  faqProgress: 0.55,
  faqSlotNdcY: -0.1,
  faqSlotVisible: 0,
  devProgressOverride: null,
  pointerX: 0,
  pointerY: 0,
  reducedMotion: false,
  isTouchDevice: false,
  webglSupported: true,
  lenis: null,
};

export function resetScrollProgress(): void {
  scrollStore.introProgress = 0;
  scrollStore.aboutEnterProgress = 0;
  scrollStore.aboutExitProgress = 0;
  scrollStore.faqWeight = 0;
  scrollStore.faqProgress = 0.55;
  scrollStore.faqSlotNdcY = -0.1;
  scrollStore.faqSlotVisible = 0;
}

export function getEffectiveIntroProgress(): number {
  if (scrollStore.devProgressOverride !== null) {
    return scrollStore.devProgressOverride;
  }
  if (scrollStore.reducedMotion) {
    return 0;
  }
  return scrollStore.introProgress;
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export function clamp01(x: number): number {
  return Math.max(0, Math.min(1, x));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}
