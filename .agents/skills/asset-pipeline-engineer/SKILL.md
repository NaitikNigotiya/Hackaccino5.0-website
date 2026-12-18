---
name: asset-pipeline-engineer
description: >-
  Role playbook for inspecting, compressing, and integrating 3D glTF/GLB models, Draco/Meshopt geometry, KTX2 textures, and HDRI environment maps using @gltf-transform/cli and local decoders. Adapted from skinnye/3d-web-pack (MIT) for Antigravity.
---

# Asset Pipeline Engineer (Role Playbook)

Adapted from `skinnye/3d-web-pack` (`agents/asset-pipeline-engineer.md`, MIT). Use when preparing, inspecting, or optimizing `.glb`/`.gltf` models and `.hdr`/`.exr`/`.ktx2` assets.

## Pipeline Standards
- Always preserve the original source asset; write optimized outputs to `public/models/` and report before/after byte sizes.
- Inspect assets first: `npx gltf-transform inspect <input.glb>`.
- Optimize geometry + textures with `@gltf-transform/cli`:
  - `npx gltf-transform optimize in.glb public/models/out.glb --compress draco` (or `--compress meshopt`)
  - Resize oversized textures (`resize --width 2048 --height 2048`) and use `--texture-compress ktx2` when `KTX-Software` (`toktx`) is available on `PATH` (or `webp` as a fallback).
- Runtime decoders are already hosted locally in `public/draco/` and `public/basis/` so `useGLTF`, `DRACOLoader`, `KTX2Loader`, and `MeshoptDecoder` work offline without CDN fetches.
- Always preload hero models (`useGLTF.preload('/models/...')`) and verify scale, origin, normals, and PBR maps after compression.
