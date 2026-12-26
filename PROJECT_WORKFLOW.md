# Project Summary & Workflow (`PROJECT_WORKFLOW.md`)

A complete reference map of `cinema-portfolio` so an agent can understand the entire project without reading every file.

---

## 1. Tech Stack & Commands
- **Stack**: Vite 5 + TypeScript 5.5 + GSAP 3.12 (`ScrollTrigger`, `Draggable`) + Lenis 1.1 (smooth scroll) + `@fontsource` self-hosted fonts.
- **Working Directory**: `cinema-portfolio/`
- **Commands**:
  - `npm run dev` — local Vite dev server (`http://localhost:5173`)
  - `npm run build` — runs `tsc --noEmit && vite build` (outputs to `dist/`)
  - `npm run preview` — preview production build

---

## 2. Directory & File Map

| Path | Purpose |
| :--- | :--- |
| `index.html` | App shell: `#preloader`, `#bg`, `#petals` canvas, `#nav-root`, `<main id="app">`, `#grain`, `#cursor`, and `/src/main.ts` entry. |
| `src/main.ts` | Boot sequence: injects nav + all 7 scene templates, runs `splitWords()` & `applyTorn()`, initializes Lenis + GSAP ticker, runs preloader + asset loading, initializes FX, scenes, draggables, nav, and `ScrollTrigger.refresh()`. |
| `src/content.ts` | Single source of truth for all copy, links, hero text, about facts/stats, experience timeline, skills tabs, projects, certificates, and footer. |
| `src/styles.css` | All CSS tokens (`:root`), fixed layers (`#bg`, `#petals`, `#grain`, `#preloader`, `#cursor`), nav, torn paper cards (`.pw`, `.paper`, `.tape`), hero stage, and section layouts. |
| `src/util.ts` | DOM helpers (`$`, `$$`), `RM` (reduced motion), `isMobile()`, `hasFinePointer`, `clamp`, `lerp`, `visibleLoop`, `pinScene`, `magnetic`, and projective `homography` / `quadToMatrix3d`. |
| `src/ui.ts` | SVG `icons`, `sectionHead()`, deterministic `tornPolygon()` + `applyTorn()`, `splitWords()`, `initReveals()` (scroll-triggered word/card/parallax/counter reveals), `initDraggables()`, and `hoverTilt()`. |
| `src/fx.ts` | `initGrain()` (220×220 procedural canvas noise), `initPetals()` (floating dried-petal particles), `initCursor()` (dot + lagging halo with `.hot` and `.grab` states). |
| `tools/build-hero-sprite.py` | Python utility to rebuild `public/assets/hero/sprite-*.webp` sprite sheets. |
| `public/assets/hero/` | `sprite-00.webp` .. `sprite-09.webp` (25 frames/sheet, 640×720 per frame, alpha-cutout portrait). |
| `public/assets/v/` | Vintage artwork & textures (`hero-paper.webp`, `paper-a.webp`, `paper-b.webp`, `nook.webp`, `window.webp`, `takeTime.webp`, `envelope.webp`, `tulip.webp`, `journal.webp`, `quill.webp`, `lamp.webp`). |

---

## 3. Scene-by-Scene Workflow (`src/scenes/`)

1. **`nav.ts` (`#nav-root`, `#progress`, `#nav`, `#sheet`)**
   - Top scroll-progress hairline, brand logo, floating glass pill nav with animated `.slider` indicator, and mobile full-screen `#sheet` drawer.
   - Smooth-scrolls via Lenis to each section (resolving `.pin-spacer` for pinned scenes).

2. **`hero.ts` (`#hero`, Scene 0)**
   - **Background**: `.hero-bg` displays the full-bleed crumpled kraft paper texture (`hero-paper.webp`) with a soft warm scrim for text contrast.
   - **Interactive Portrait**: `#hero-canvas` (`640×720`) tracks pointer X across `TRACK` yaw frames with eased pursuit (`visibleLoop`).
   - **Scroll**: `pinScene(sec, 150, 0, ...)` zooms the portrait in, parts `.hero-h.l` / `.hero-h.r` horizontally, fades secondary copy, and fades `.stage` out at `0.72..1.0`.

3. **`about.ts` (`#about`, Section 01)**
   - 2-column layout: framed `window.webp` print + draggable `tulip.webp` sticker on the left; bio, draggable `quill.webp`, facts list, animated `[data-count]` stats, and résumé/email CTAs on the right.

4. **`experience.ts` (`#experience`, Section 02)**
   - Vertical timeline (`.tl`) with scroll-scrubbed center line (`.tl-line i`) and alternating `.tl-item` torn-paper cards.
   - Interactive wax-sealed envelope (`.env`) that shakes, slides down, and reveals the availability `.letter` on click.

5. **`skills.ts` (`#skills`, Section 03)**
   - `takeTime.webp` print + draggable `journal.webp` sticker on the left; accessible ARIA `tablist` + torn-paper `tabpanel` with staggered skill chips on the right.

6. **`projects.ts` (`#projects`, Section 04)**
   - Desktop (`>= 900px`): `ScrollTrigger` pins `.proj-pin` and scrubs `.proj-track` horizontally with a bottom progress bar (`.proj-prog i`) and 3D `hoverTilt` on cards.
   - Mobile (`< 900px`) / Reduced Motion: native horizontal swipe row.

7. **`certificates.ts` (`#certificates`, Section 05)**
   - Hanging keepsake cards pinned to a curved SVG `.twine` path. Cards swing with elastic GSAP physics on hover/enter and flip in 3D on click.

8. **`footer.ts` (`#footer`)**
   - `lamp.webp` illustration whose `.lamp-glow` brightens as the pointer approaches the bulb, plus magnetic social links and a "Back to top" button.

---

## 4. Boot & Preloader Flow (`src/main.ts`)
1. Render `#nav-root` and `#app` templates; run `splitWords()` and `applyTorn()`.
2. Initialize Lenis smooth scroll synced to `gsap.ticker` and `ScrollTrigger.update`.
3. Start the **Paper Roll Unfolding Preloader** (`3.4s` duration) while loading `hero-paper.webp`, hero sprite sheets (`loadHeroAssets`), and document fonts in parallel.
4. Once assets are ready AND the paper roll has unfolded to cover 100% of the viewport, initialize `fx.ts` and all scenes, refresh `ScrollTrigger`, and cross-fade `#preloader` into `#hero` (matching `.hero-bg` seamlessly).
