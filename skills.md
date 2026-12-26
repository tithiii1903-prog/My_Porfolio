# Agent Skills — Cinema Portfolio

Curated technical, motion, and UI/UX skills for any AI coding agent working on `cinema-portfolio`.

---

## 1. Motion & Scroll Choreography (GSAP + Lenis)
- **Pinned Scrubbed Scenes**: Use `pinScene(sec, scrollPercent, calmProgress, build)` from `src/util.ts`. Always build timelines on a normalized `0..1` duration scale so `ScrollTrigger` scrub stays proportional across viewports.
- **Lenis + ScrollTrigger Sync**: Never attach raw `window.onscroll` listeners for animation. Use `ScrollTrigger` synced with `lenis` via `gsap.ticker` in `src/main.ts`.
- **GPU-Only Properties**: Animate `transform` (`x`, `y`, `xPercent`, `yPercent`, `scale`, `rotation`) and `opacity` (plus `clip-path` or `strokeDashoffset` for SVG/paper reveals). Avoid animating `width`, `height`, `top`, `left`, or `box-shadow` in continuous loops.
- **Reduced Motion First**: Always check `RM` (`prefers-reduced-motion: reduce`) from `src/util.ts`. Provide calm static fallback states (e.g., `tl.progress(calm)` or immediate reveal) when `RM` is `true`.
- **Off-Screen Pausing**: Use `visibleLoop(el, fn)` or `liveWhileVisible(el)` from `src/util.ts` so `requestAnimationFrame` work pauses when a section is outside the viewport.

## 2. Canvas & Interactive Media Engineering
- **Sprite-Sheet Scrubbing**: Understand how `src/scenes/hero.ts` maps pointer X position to yaw-ordered frames (`TRACK`) across 25-frame WebP sprite sheets (`640×720` per frame) with eased interpolation and neighbor cross-fading.
- **2D Canvas Preloader & Paper Physics**: Use DPR-aware `<canvas>` sizing (`Math.min(window.devicePixelRatio || 1, 2)`) for crisp rendering without excessive fill-rate cost on 4K/Retina screens.
- **Procedural Grain & Particles**: Keep ambient canvas effects (`#petals`, `#grain` in `src/fx.ts`) lightweight and non-blocking (`pointer-events: none`).

## 3. Tactile Paper & Vintage Editorial UI
- **Torn Paper System**: Use `.pw` (drop-shadow wrapper) + `.paper[data-tear]` (deterministic `clip-path` polygon applied by `applyTorn()` in `src/ui.ts`) + `.tape` overlays.
- **Design Tokens**: Style exclusively through CSS custom properties in `src/styles.css` (`--paper`, `--cream`, `--blush`, `--sage`, `--butter`, `--ink`, `--ink-dim`, `--rose`, `--gold`, `--font-display`, `--font-ui`, `--font-hand`, `--font-type`).
- **Tactile Interactions**:
  - Draggable stickers via `Draggable.create` (`[data-drag]`).
  - 3D card tilt via `hoverTilt()` in `src/ui.ts`.
  - Magnetic buttons via `magnetic()` in `src/util.ts`.
  - Projective `matrix3d()` homography (`quadToMatrix3d` in `src/util.ts`) when fitting UI onto angled surfaces.

## 4. Accessibility & Semantic HTML
- **Keyboard & ARIA**: Maintain `aria-expanded`, `aria-pressed`, `aria-selected`, `aria-current`, `aria-hidden`, and keyboard arrow navigation (e.g., skill tabs in `src/scenes/skills.ts`, mobile sheet Escape handler in `src/scenes/nav.ts`).
- **Contrast over Textures**: When placing typography over textured paper backgrounds (`.hero-bg`, `.paper`), pair soft translucent scrims or subtle `text-shadow` so `--ink` (`#4a3b33`) maintains strong readability.

## 5. TypeScript, Vite & Asset Pipeline
- **Zero-Framework Modularity**: Keep components as pure template string functions (`*Template()`) paired with imperative lifecycle initializers (`init*(sec)`).
- **Content Separation**: Keep all portfolio copy, links, projects, skills, and certificates inside `src/content.ts`—never hardcode user copy inside scene templates.
- **Type-Safe Verification**: Always run `npm run build` (`tsc --noEmit && vite build`) after edits to guarantee zero TypeScript or bundler errors.
