# Workspace Agent Instructions

## Authoritative Tech Stack (Overrides Conflicting Skill Defaults)

- **Framework:** React 19, TypeScript, Vite, Tailwind CSS v4 (`@tailwindcss/vite`)
- **3D Rendering:** WebGL2 primary via Three.js (`~0.187.0`), `@react-three/fiber`, `@react-three/drei`
- **Animation & Scroll:** GSAP (`gsap`, `ScrollTrigger`, `@gsap/react`) + `lenis` (never `@studio-freight/lenis`)
- **Cinematic Rendering:** `@react-three/postprocessing` + `postprocessing`, PBR materials (`MeshStandardMaterial` / `MeshPhysicalMaterial`), HDRI `<Environment>`
- **Asset Optimization:** `@gltf-transform/cli` (Draco, Meshopt, KTX2), local decoders in `public/draco/` and `public/basis/`
- **Debug & QA:** `leva`, `r3f-perf`, `r3f-mcp` (dev), ESLint, Prettier

## Skill Resolution & Conflict Rules

1. **WebGL Primary:** Ignore any skill default recommending WebGPU/TSL or single-file vanilla HTML unless the user explicitly asks for them.
2. **Post-processing Stack:** Use `@react-three/postprocessing` + `postprocessing` inside R3F `<Canvas>`, not raw Three.js `EffectComposer` or `unslop`/vanilla overrides.
3. **Scroll Source of Truth:** Always use one scroll driver (`Lenis` synced to `GSAP ScrollTrigger` via `gsap.ticker`, or `drei ScrollControls` for purely virtual-canvas scenes—never both on the same scroll container, and never CSS `scroll-behavior: smooth`).
4. **Anti-Slop & Design Discipline:** Apply `unslop` / `no-ai-design-slop` / `impeccable` for DOM UI restraint so HUD, typography, and controls remain clean and intentional alongside rich 3D scenes.
5. **Skill Discovery:** Project skills live in `.agents/skills/*/SKILL.md` (and `.agent/skills/impeccable`). Read relevant `SKILL.md` files on demand before starting each specialized phase (architecture, R3F implementation, GLSL shaders, scroll choreography, asset compression, performance audit, UI polish).

## MCP Tools

- Use `context7` (`resolve-library-id`, `query-docs`) before guessing current APIs for Three.js, R3F, Drei, GSAP, Lenis, or Postprocessing.
- Use `playwright` (or the `browser` subagent) for desktop/mobile visual verification and console error checks.
- Use `r3f-mcp` (configured in `~/.gemini/config/mcp_config.json`) for live R3F scene inspection when `<MCPProvider>` is mounted in dev mode.
