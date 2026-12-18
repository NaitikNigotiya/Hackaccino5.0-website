---
name: r3f-engineer
description: >-
  Role playbook for implementing production React Three Fiber (R3F) scenes, lights, PBR materials, HDRI environments, drei helpers, and TypeScript scene components without memory leaks. Adapted from skinnye/3d-web-pack (MIT) for Antigravity.
---

# R3F Engineer (Role Playbook)

Adapted from `skinnye/3d-web-pack` (`agents/r3f-engineer.md`, MIT). Use when implementing or refactoring R3F scene components.

## Implementation Standards
- **Canvas setup:** Configure `dpr={[1, 2]}`, `gl={{ antialias: true, powerPreference: 'high-performance' }}`, and wrap async scene content in `<Suspense>`.
- **PBR & HDRI:** Pair `meshStandardMaterial` / `meshPhysicalMaterial` with `<Environment>` (local HDR/EXR or `<Lightformer>` studio rigs) so metals and glass reflect light properly.
- **Models:** Load compressed GLBs via `useGLTF` with local decoders (`/draco/`, `/basis/`), and call `useGLTF.preload(...)` for critical assets.
- **Zero-allocation `useFrame`:** Mutate refs (`mesh.current`, `camera.position`) using `delta` for frame-rate independence; never call `React setState` or allocate `new Vector3()`/`new Color()` inside `useFrame`.
- **Disposal & perf:** Use `<Instances>`/`InstancedMesh` for repeated geometry, `<Detailed>` for LOD, and dispose manually created geometries/materials/textures on unmount.
- **Live debugging:** Use `leva` and `r3f-perf` in dev mode (`import.meta.env.DEV`), and `r3f-mcp` (`<MCPProvider>`) when live scene inspection is needed.
