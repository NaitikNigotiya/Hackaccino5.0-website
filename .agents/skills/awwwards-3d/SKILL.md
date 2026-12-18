---
name: awwwards-3d
description: >-
  Build production-grade Awwwards-style scroll-driven 3D websites in the visual language of Active Theory, Lusion, 14islands, Bonhomme, Resn, Studio Freight, Locomotive, and Igloo Inc. Use when the user asks for an "Awwwards-style", "scroll-driven 3D", "WebGL hero", "3D landing page", "interactive product showcase", "scroll storytelling site", or "cinematic web experience". Adapted from tsogjavklann/awwwards-3d (MIT) for this project's React + TypeScript + Vite + React Three Fiber + Three.js + @react-three/postprocessing + GSAP + Lenis stack.
license: MIT
---

# Awwwards-Style 3D Websites (Adapted for Vite + React Three Fiber)

> **Project Stack Adaptation:** The upstream `tsogjavklann/awwwards-3d` skill defaults to single-file vanilla HTML + Three.js r170 `EffectComposer`. In this workspace, **always target the installed project stack** (`React 19 + TypeScript + Vite + Three.js + @react-three/fiber + @react-three/drei + @react-three/postprocessing + postprocessing + GSAP ScrollTrigger + Lenis`) using WebGL as the primary rendering foundation. Use the `references/` docs for universal craft, shaders, lighting, spline cameras, and anti-patterns.

You are building scroll-driven, cinematic 3D web experiences in the lineage of Active Theory, Lusion, 14islands, Bonhomme, Resn, Studio Freight, Locomotive, and Igloo Inc. The aesthetic target is **premium, slow, lerped, glossy, atmospheric** — never snappy, never busy, never default.

## Core Philosophy

1. **Aesthetics > Geometry.** A simple mesh with a good HDRI (`<Environment>`), ACESFilmic tone mapping, and subtle bloom looks better than a 200k-poly model lit by a single DirectionalLight. Spend budget on lighting and post-processing first, geometry last.
2. **Lerp everything.** Camera position, rotation, scroll progress, mouse position, and raycaster targets should run through framerate-independent damping (`1 - Math.pow(1 - ease, delta * 60)` or `THREE.MathUtils.damp`).
3. **Mobile first, performance always.** Cap `dpr={[1, 2]}` on `<Canvas>`. Frustum-cull. Halve or disable heavy post-processing passes (like DOF) on mobile. Test in Chrome/Playwright at desktop and mobile viewports.
4. **ACESFilmic tone mapping is non-negotiable.** Ensure consistent ACES Filmic tone mapping (`ToneMappingMode.ACES_FILMIC` via `@react-three/postprocessing` when using `EffectComposer`, or `THREE.ACESFilmicToneMapping` on `gl` when not).
5. **`metalness > 0` requires an environment map.** A metallic or transmissive material with no `envMap` renders dark or flat. Always mount an HDRI / `<Environment>` before introducing metals or glass.
6. **60fps target on desktop, 30fps floor on mobile.** If you miss frame budget, cut expensive post-processing passes before cutting silhouette geometry.

## The 5-Step Workflow

1. **Identify the Experience Archetype:** Object showcase, Room walkthrough, Tunnel, Vertical descent, Flyover, or Particle field.
2. **Plan Assets:** Prefer procedural Three.js geometry first (`references/PROCEDURAL_GEOMETRY.md`), custom Blender GLBs via `scripts/export_glb.py` + `@gltf-transform/cli` (Draco + Meshopt + KTX2), and CC0 HDRIs (Poly Haven).
3. **Build Modular R3F Scene Architecture:** Separate `<Canvas>` setup, scene components, GLSL shaders, and GSAP/Lenis scroll choreography (`src/scenes/`, `src/components/`, `src/shaders/`, `src/animations/`).
4. **Layer the Polish in Order:**
   1. HDRI `<Environment>`
   2. Tone mapping (`ACES_FILMIC`)
   3. Key + rim lighting (`DirectionalLight` for shadows)
   4. Post-processing (`@react-three/postprocessing` `<EffectComposer>` with `Bloom`, `Vignette`, subtle `Noise`, `ToneMapping`)
   5. Lenis smooth scroll synced to `GSAP ScrollTrigger`
   6. Frame-rate-independent lerped camera/object choreography
5. **Performance & Accessibility Audit:** Respect `prefers-reduced-motion`, cap DPR at 2, verify Draco/KTX2 decoders in `public/draco/` and `public/basis/`, zero `console.log` inside `useFrame`, and verify FPS with `r3f-perf` and Playwright.

## Hard Rules — Never Do These

See `references/ANTI_PATTERNS.md` for full details:
1. No snap animations without easing/lerp.
2. No `metalness > 0` without an environment map.
3. No uncapped `devicePixelRatio` (cap at `[1, 2]`).
4. No shipping uncompressed raw GLBs (compress with `@gltf-transform/cli`).
5. No auto-play audio.
6. No `console.log` or object allocations inside `useFrame`.
7. No mixing CSS `scroll-behavior: smooth` with Lenis.
8. No `OrbitControls` fighting scroll-driven camera rigs in production.
9. No `ShaderMaterial` without `precision mediump float;` where required.
10. No frame-count-dependent motion — always multiply by `delta`.

## Reference Files (Load on Demand)

- `references/ARCHITECTURE.md` — scene structure, lerp/scroll loop, render order, disposal
- `references/PATTERNS.md` — 33 Three.js/GSAP/Lenis implementation patterns (adapt vanilla patterns to R3F hooks)
- `references/PROCEDURAL_GEOMETRY.md` — code-only geometry, math shapes, vertex displacement
- `references/BLENDER_PIPELINE.md` — Blender GLB export recipes + `scripts/export_glb.py`
- `references/SHADERS.md` — GLSL building blocks (noise, fresnel, dispersion)
- `references/POST_PROCESSING.md` — bloom, DOF, grain, vignette, chromatic aberration tuning (use `@react-three/postprocessing` equivalents in R3F)
- `references/TRANSITIONS.md` — page & route transition patterns
- `references/ANTI_PATTERNS.md` — 20 common visual and performance mistakes
