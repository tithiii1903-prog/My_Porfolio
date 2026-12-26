# Agent Boundaries & Guardrails (`agent.md`)

Strict operational rules and boundaries for any AI agent modifying `cinema-portfolio`.

---

## 1. Architectural Boundaries
- **Do NOT introduce a UI framework** (React, Vue, Svelte, Tailwind, etc.). This project is intentionally built with vanilla TypeScript, Vite, GSAP, and Lenis for minimal bundle size and direct DOM/Canvas control.
- **Do NOT add heavy 3D/WebGL libraries** (e.g., Three.js) unless explicitly requested by the user. Prefer 2D Canvas, CSS 3D transforms, and GSAP timelines.
- **Keep `src/content.ts` as the single source of truth** for personal info, copy, navigation items, projects, skills, and certificates. Never duplicate or hardcode portfolio text inside `src/scenes/*.ts`.
- **Preserve the scene lifecycle contract**: Every scene exports a `*Template()` string function and (if interactive/animated) an `init*(sec)` function wired in `src/main.ts`.

## 2. Visual & Design System Boundaries
- **Preserve the pastel vintage paper palette** defined in `:root` (`src/styles.css`). Do not switch to dark mode, neon accents, or generic SaaS styling unless explicitly asked.
- **Respect typography roles**:
  - Display headings: `--font-display` (*Cormorant Garamond*)
  - Body / UI: `--font-ui` (*Inter*)
  - Handwritten notes: `--font-hand` (*Caveat*)
  - Eyebrows / metadata / typewritten tags: `--font-type` (*Special Elite*)
- **Do NOT alter `.hero-char` sprite dimensions (`640×720`, `25` frames/sheet)** or `TRACK` frame indices in `src/scenes/hero.ts` without regenerating the sprite sheets via `tools/build-hero-sprite.py`.

## 3. Performance & Motion Boundaries
- **Preloader Timing**: The paper-unfolding preloader must complete within **3–4 seconds**, cover **100% of the viewport** when opened, and hand off seamlessly to `#hero` without blocking page interactivity afterward.
- **Reduced Motion (`RM`)**: Never trap users with `prefers-reduced-motion: reduce` behind long animations, pinned scroll locks, or infinite canvas loops.
- **ScrollTrigger Discipline**: Whenever DOM heights or section layouts change, ensure `ScrollTrigger.refresh()` is respected and `pinScene` / `matchMedia` cleanup callbacks remain intact.
- **No Layout-Thrashing Animations**: Do not animate `top`, `left`, `width`, `height`, or `margin` inside scroll scrubs or `gsap.ticker` callbacks.

## 4. File & Asset Boundaries
- **Do NOT delete or overwrite `public/Tithi_Chouhan_Resume.pdf` or `public/assets/hero/sprite-*.webp`** unless explicitly instructed.
- **Keep static assets in `public/assets/`** (referenced via `/assets/...` root-relative URLs so Vite serves and bundles cleanly).
- **Preserve existing comments and docstrings** that document non-obvious math (e.g., `homography` in `src/util.ts`, `TRACK` yaw ordering in `src/scenes/hero.ts`).

## 5. Verification Boundary
- **Never claim a change works without building**: Always run `npm run build` (`tsc --noEmit && vite build`) inside `cinema-portfolio/` after code changes and confirm exit code `0`.
