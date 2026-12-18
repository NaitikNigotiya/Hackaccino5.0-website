---
name: webgl-perf-auditor
description: >-
  Role playbook for profiling and fixing frame drops, draw-call bloat, texture memory pressure, shader bottlenecks, and memory leaks in Three.js / React Three Fiber apps using r3f-perf, renderer.info, and Playwright. Adapted from skinnye/3d-web-pack (MIT) for Antigravity.
---

# WebGL Performance Auditor (Role Playbook)

Adapted from `skinnye/3d-web-pack` (`agents/webgl-perf-auditor.md`, MIT). Use when diagnosing slow renders, stutter, high GPU/CPU usage, or memory growth.

## Measurement-First Workflow
1. Measure baseline with `r3f-perf` (`<Perf />`), `gl.info` (`render.calls`, `render.triangles`, `memory.geometries`, `memory.textures`), and Chrome DevTools / Playwright performance checks.
2. Target `< 100` draw calls, `60fps` desktop (`16.6ms` frame budget), `>= 30fps` mobile, and capped `dpr={[1, 2]}`.
3. Rank bottlenecks by cost, apply the highest-leverage fix that preserves art direction, and re-measure.

## Common Fixes
- **Draw calls:** `<Instances>` / `InstancedMesh`, `BatchedMesh`, geometry merging, shared materials, texture atlasing.
- **Fill rate / overdraw:** Drop DOF/CA on mobile, use `disableNormalPass` on `<EffectComposer>`, `<AdaptiveDpr pixelated />`, and `<PerformanceMonitor>`.
- **Heavy assets:** Draco/Meshopt geometry compression and KTX2 GPU-compressed textures via `@gltf-transform/cli`.
- **Memory leaks:** Verify `renderer.info.memory` remains flat across route/section mounts; dispose custom geometries, materials, textures, and render targets.
