# Project Guidelines — 3D Scroll-Animation Environment

> **Status:** Environment initialized and verified. No website UI, 3D scenes, models, or animations have been implemented yet.

---

## 1. Authoritative Technology Stack

| Layer              | Package / Tool                                   | Version                       | Role                                                                          |
| ------------------ | ------------------------------------------------ | ----------------------------- | ----------------------------------------------------------------------------- |
| Core Framework     | `react` / `react-dom`                            | `19.3.1`                      | UI & React 19 concurrent root                                                 |
| Language           | `typescript`                                     | `6.0.3`                       | Strict TypeScript (`tsc -b`)                                                  |
| Build Tool         | `vite` / `@vitejs/plugin-react`                  | `8.4.4` / `6.3.1`             | Dev server & Rollup/Rolldown bundling                                         |
| Styling            | `tailwindcss` / `@tailwindcss/vite`              | `4.3.5`                       | Utility CSS v4                                                                |
| 3D Rendering       | `three` / `@types/three`                         | `0.187.0`                     | Primary **WebGL2** engine (`< 0.188.0` for postprocessing peer compatibility) |
| R3F Ecosystem      | `@react-three/fiber` / `@react-three/drei`       | `9.8.2` / `10.7.9`            | Declarative React Three Fiber scene graph, `<Environment>`, `useGLTF`         |
| Animation & Scroll | `gsap` / `@gsap/react` / `lenis`                 | `3.15.1` / `2.1.2` / `1.3.31` | ScrollTrigger timelines, React `useGSAP` cleanup, smooth scrolling            |
| Post-Processing    | `@react-three/postprocessing` / `postprocessing` | `3.2.2` / `6.39.6`            | Bloom, DOF, Vignette, Noise, ToneMapping (`ACES_FILMIC`)                      |
| Asset Optimization | `@gltf-transform/cli`                            | `4.5.1`                       | GLB inspection, Draco, Meshopt, KTX2/WebP optimization                        |
| Dev & Debugging    | `leva`, `r3f-perf`, `r3f-mcp`                    | `0.10.1`, `7.2.3`, `0.5.2`    | Live GUI controls, FPS/draw-call profiler, live MCP scene bridge              |
| Code Quality       | `eslint`, `typescript-eslint`, `prettier`        | `10.17.0`, `8.76.0`, `3.10.3` | Flat ESLint + Prettier formatting                                             |

### Local Decoders

- **Draco:** `public/draco/` (`draco_decoder.js`, `draco_decoder.wasm`, `draco_wasm_wrapper.js`)
- **Basis / KTX2:** `public/basis/` (`basis_transcoder.js`, `basis_transcoder.wasm`)

---

## 2. Project Directory Structure

```text
website/
├── .agent/skills/impeccable/     # Post-build design review & polish bundle
├── .agents/skills/               # Auto-discovered Antigravity skills (109 total)
├── public/
│   ├── basis/                    # Local Basis/KTX2 transcoder
│   ├── draco/                    # Local Draco decoder
│   ├── hdri/                     # Local HDRI / environment maps
│   └── models/                   # Optimized GLB models
├── src/
│   ├── animations/               # GSAP ScrollTrigger & Lenis choreography
│   ├── components/               # Reusable DOM & R3F components
│   ├── hooks/                    # Custom React / R3F / scroll hooks
│   ├── lib/                      # Loaders, math helpers, config constants
│   ├── scenes/                   # 3D scene graphs & lighting rigs
│   ├── shaders/                  # Custom GLSL vertex/fragment shaders
│   ├── types/                    # Shared TypeScript definitions
│   ├── App.tsx                   # Root component placeholder
│   ├── index.css                 # Tailwind CSS v4 entry
│   ├── main.tsx                  # React root mount
│   └── vite-env.d.ts             # Vite client types
├── AGENTS.md                     # Workspace rules (stack & skill conflict precedence)
├── PROJECT_GUIDELINES.md         # This document
├── eslint.config.js              # ESLint v10 flat config + Prettier integration
├── index.html                    # Vite HTML entry
├── package.json                  # Dependencies & npm scripts
├── tsconfig.json                 # TypeScript project references
├── tsconfig.app.json             # App TS config
├── tsconfig.node.json            # Vite/Node TS config
└── vite.config.ts                # Vite + React + Tailwind v4 + chunk splitting
```

---

## 3. Integrated GitHub Agent Skills & Rules

### Workspace Rules

- **`AGENTS.md`** (repo root): Auto-discovered by Antigravity. Enforces WebGL2 primary rendering, the authoritative R3F + `@react-three/postprocessing` + `lenis` + GSAP stack, single scroll source of truth, and conflict-resolution rules across skills.

### Newly Integrated & Adapted Repositories

1. **`skinnye/3d-web-pack`** (MIT) — adapted into `.agents/skills/`:
   - Guided workflows: `scaffold-3d-site`, `scroll-3d-scene`, `add-postprocessing`, `optimize-3d-assets` (updated from `@studio-freight/lenis` to `lenis`).
   - Adapted specialist role playbooks (converted from Claude Code `agents/*.md` to Antigravity `SKILL.md` format, aligned to WebGL2/GLSL primary): `threejs-architect`, `r3f-engineer`, `shader-artist`, `motion-choreographer`, `webgl-perf-auditor`, `asset-pipeline-engineer`.
2. **`tsogjavklann/awwwards-3d`** (MIT) — adapted into `.agents/skills/awwwards-3d/`:
   - Preserves `references/` (`ARCHITECTURE.md`, `PATTERNS.md`, `PROCEDURAL_GEOMETRY.md`, `POST_PROCESSING.md`, `SHADERS.md`, `TRANSITIONS.md`, `BLENDER_PIPELINE.md`, `ANTI_PATTERNS.md`) and `scripts/` (`export_glb.py`, `init_project.py`).
   - `SKILL.md` adapted to target our React + Vite + R3F + `@react-three/postprocessing` stack instead of single-file CDN vanilla HTML.
3. **`heydamir/unslop`** (CC BY 4.0, Damir Sokolovsky `@heydamir`) — integrated into `.agents/skills/unslop/`:
   - Preserves `SKILL.md`, `references/`, and `scripts/` (`snapshot.mjs`, `story.mjs`, `story-path.mjs`).

### Previously Installed Skill Packs (Preserved)

- `.agents/skills/`: 97 skills across `frontend-design`, `design-taste-frontend`, `ui-ux-pro-max-skill` (7), `gsap-skills` (8), `emilkowalski/skills` (23), `threejs-skills` (13), and curated `MengTo/Skills` (44).
- `.agent/skills/`: `impeccable` (25 `/command` workflows).

---

## 4. Architectural Standards & Reference Patterns

### Key Takeaways from Reference Repositories (Not Cloned into App)

- **`14islands/r3f-scroll-rig`**: Single persistent `<GlobalCanvas />` pattern, DOM proxy tracking via `IntersectionObserver` / `ResizeObserver` instead of per-frame `getBoundingClientRect()`, and smooth scrollbar synchronization.
- **`Alex-DG/r3f-gsap-scrolltrigger-vite`**: Clean separation of `src/canvas/` (scene, lights, postprocessing, shaders, scroll hooks) and `src/dom/` (sections, DOM tweens).
- **`donmccurdy/glTF-Transform`**: Reproducible CLI/Node pipeline (`inspect`, `prune`, `dedup`, `draco`, `meshopt`, `resize`, `ktx2`) keeping raw source models separate from optimized `public/models/*.glb`.
- **`theatre-js/theatre`**: Keyframe sequence authoring pattern (`@theatre/core` + dev-only `@theatre/studio`); only add if bespoke visual timeline keyframing is requested later.

### Mandatory Engineering Rules

1. **WebGL2 Primary:** Use WebGL2 via Three.js (`~0.187.0`) and `@react-three/fiber`. Do not switch to WebGPU/TSL unless explicitly requested.
2. **Single Scroll Source of Truth:** Drive scroll via `Lenis` synced to `GSAP ScrollTrigger` via `gsap.ticker` (never CSS `scroll-behavior: smooth`, and never mix `ScrollControls` on the same scroll container).
3. **Zero-Allocation `useFrame`:** Mutate refs and uniforms in `useFrame((_, delta) => ...)` using `delta` for framerate independence. Never call React `setState`, `console.log`, or allocate `Vector3`/`Color` objects inside `useFrame`.
4. **PBR & Tone Mapping:** Pair `metalness > 0` or transmissive materials with `<Environment>` (HDRI or `<Lightformer>`). Use `ToneMappingMode.ACES_FILMIC` consistently.
5. **Performance & Accessibility Budgets:** Cap `dpr={[1, 2]}`, target `< 100` draw calls, `60fps` desktop / `>= 30fps` mobile, compress GLBs via `@gltf-transform/cli`, and provide `prefers-reduced-motion` fallbacks.

---

## 5. MCP Servers

Configured globally in `~/.gemini/config/mcp_config.json`:

- **`context7`** (`npx -y @upstash/context7-mcp`): Active. Resolve library IDs and query up-to-date docs before writing Three.js, R3F, Drei, GSAP, Lenis, or Postprocessing code.
- **`playwright`** (`npx -y @playwright/mcp@latest`): Active. Use for desktop/mobile viewport verification, screenshots, and console error checks.
- **`r3f-mcp`** (`npx -y r3f-mcp-server --port 3333`): Configured and stdio-verified (`v0.5.2`). Requires mounting `<MCPProvider port={3333}>` from `r3f-mcp` inside `<Canvas gl={{ preserveDrawingBuffer: true }}>` during dev and ensuring `r3f-mcp` is enabled in Antigravity's MCP Servers panel when live scene inspection is needed.
