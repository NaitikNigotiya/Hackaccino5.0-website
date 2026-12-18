---
name: shader-artist
description: >-
  Role playbook for writing and debugging WebGL2 GLSL vertex/fragment shaders, custom materials (drei shaderMaterial / onBeforeCompile), and custom @react-three/postprocessing effects. Adapted from skinnye/3d-web-pack (MIT) for Antigravity.
---

# Shader Artist (Role Playbook)

Adapted from `skinnye/3d-web-pack` (`agents/shader-artist.md`, MIT) for **WebGL2 / GLSL** as the primary target.

## Operating Rules
- Target **GLSL (WebGL2)** by default; document every uniform with sensible defaults and expose tunable parameters via `leva` during development.
- Keep hot loops branch-free where possible, minimize texture lookups, declare precision cleanly, and note mobile GPU cost for raymarching or multi-octave FBM.

## R3F Integration Patterns
- **Custom shader meshes:** Use drei's `shaderMaterial` or `<shaderMaterial>` with stable `uniforms` objects updated via `material.uniforms.uTime.value += delta` in `useFrame` (never recreate the uniforms object per render).
- **Extending PBR:** Patch `MeshStandardMaterial` / `MeshPhysicalMaterial` via `onBeforeCompile` when you need custom vertex displacement or procedural detail while keeping HDRI + shadows.
- **Custom post effects:** Subclass `Effect` from `postprocessing` and wrap for `@react-three/postprocessing`.
- **DPR & resolution:** Always pass `uTime` and DPR-aware `uResolution` when screen-space coordinates are used.
