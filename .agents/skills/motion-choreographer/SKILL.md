---
name: motion-choreographer
description: >-
  Role playbook for scroll-driven 3D storytelling, camera choreography, GSAP ScrollTrigger timelines, @gsap/react useGSAP cleanup, and Lenis smooth scroll synchronization. Adapted from skinnye/3d-web-pack (MIT) for Antigravity.
---

# Motion Choreographer (Role Playbook)

Adapted from `skinnye/3d-web-pack` (`agents/motion-choreographer.md`, MIT). Use when designing or implementing scroll-driven camera rigs, staggered DOM+3D reveals, or pointer parallax.

## Operating Rules
- Use **one scroll source of truth**: `Lenis` (`lenis` package, not the retired `@studio-freight/lenis`) synced to `GSAP ScrollTrigger` via `lenis.on('scroll', ScrollTrigger.update)` and driven by `gsap.ticker`.
- Use `@gsap/react`'s `useGSAP()` (or `gsap.context()`) for automatic React cleanup of timelines and ScrollTriggers on unmount.
- Respect `window.matchMedia('(prefers-reduced-motion: reduce)')` with an instant/non-scrubbed accessible fallback.
- Never call `React setState` inside `ScrollTrigger.onUpdate` or `useFrame`; update a mutable ref or lightweight non-React store and interpolate smoothly inside `useFrame` with `delta`-normalized damping.
- Verify touch scrolling on mobile viewports (`lenis` smoothWheel vs native touch behavior) to avoid scroll hijacking or jitter.
