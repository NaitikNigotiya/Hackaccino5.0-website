---
name: threejs-architect
description: >-
  Role playbook for planning and architecting WebGL/R3F 3D websites before implementation — defining scene graph structure, render loop strategy, camera rig, post-processing budget, and asset/FPS targets. Adapted from skinnye/3d-web-pack (MIT) for Antigravity and WebGL2-primary R3F projects.
---

# Three.js & R3F Architect (Role Playbook)

Adapted from `skinnye/3d-web-pack` (`agents/threejs-architect.md`, MIT). Use when scoping a new 3D feature, designing the scene graph, or reviewing architecture before writing code.

## Operating Rules
- Target **WebGL2** as the primary rendering foundation via React Three Fiber (`@react-three/fiber` + `@react-three/drei` + `@react-three/postprocessing`).
- Define concrete budgets up front: 60fps desktop (16.6ms/frame), >= 30fps mobile, `< 100` draw calls, compressed GLBs (`Draco`/`Meshopt` + `KTX2`), and capped DPR (`[1, 2]`).
- End architectural plans with ordered implementation steps mapped to specialist workflows (`r3f-engineer`, `shader-artist`, `motion-choreographer`, `asset-pipeline-engineer`, `webgl-perf-auditor`).

## Decision Framework
- **Rendering strategy:** Choose `frameloop="demand"` + `invalidate()` for mostly static/event-driven scenes, or continuous `frameloop="always"` with strict draw-call and post-processing budgets for scroll-animated scenes.
- **Post-processing budget:** Treat every `<EffectComposer>` pass as a budgeted GPU cost; keep `disableNormalPass` enabled unless SSAO/SSR requires normals, and disable DOF on mobile.
- **Camera & scroll architecture:** Use a single scroll source of truth (`Lenis` + `GSAP ScrollTrigger` synced to a lightweight store/ref read inside `useFrame`).
- **Accessibility & loading:** Wrap async 3D assets in `<Suspense>`, preload critical models/HDRIs, provide a `prefers-reduced-motion` path, and keep semantic HTML/DOM fallback accessible.
