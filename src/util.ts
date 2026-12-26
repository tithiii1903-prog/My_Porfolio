import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  root.querySelector(sel) as T;
export const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll(sel)) as T[];

export const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
export const isMobile = () => innerWidth < 768;
export const hasFinePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Responsive image served as WebP with 1x/2x srcset (see README for the 3x note). */
export function picture(name: string, alt: string, w: number, h: number, cls = "", lazy = true): string {
  return `<img class="${cls}" src="/assets/${name}.webp" srcset="/assets/${name}.webp 1x, /assets/${name}@2x.webp 2x" width="${w}" height="${h}" alt="${alt}" decoding="async" ${lazy ? 'loading="lazy"' : ""} draggable="false">`;
}

/** Toggle `.live` on an element while it is on screen — CSS loops pause off-screen. */
export function liveWhileVisible(el: Element, cb?: (v: boolean) => void) {
  const io = new IntersectionObserver(
    (es) => es.forEach((e) => { el.classList.toggle("live", e.isIntersecting); cb?.(e.isIntersecting); }),
    { rootMargin: "10% 0px" }
  );
  io.observe(el);
  return io;
}

/** requestAnimationFrame loop that only runs while `el` is visible. */
export function visibleLoop(el: Element, fn: (dt: number, t: number) => void) {
  let vis = false;
  new IntersectionObserver((es) => (vis = es[0].isIntersecting), { rootMargin: "5% 0px" }).observe(el);
  let last = performance.now();
  gsap.ticker.add(() => {
    const now = performance.now();
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (vis) fn(dt, now / 1000);
  });
}

/**
 * Pinned, scrubbed scene. Build a timeline on a 0..1 scale.
 * Under prefers-reduced-motion nothing is pinned: the scene is shown as a calm static composition (`calm` progress).
 */
export function pinScene(
  sec: HTMLElement,
  scrollPercent: number,
  calm: number,
  build: (tl: gsap.core.Timeline) => void
) {
  const tl = gsap.timeline({
    defaults: { ease: "none" },
    paused: RM,
    scrollTrigger: RM
      ? undefined
      : {
          trigger: sec,
          start: "top top",
          end: () => `+=${Math.round(scrollPercent * (isMobile() ? 0.7 : 1)) / 100 * innerHeight}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
  });
  build(tl);
  tl.to({}, { duration: 0.0001 }, 1); // fix total length at 1
  if (RM) tl.progress(calm);
  return tl;
}

/** Magnetic pull for buttons. */
export function magnetic(el: HTMLElement, strength = 0.35) {
  const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
  const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });
  el.addEventListener("pointermove", (e) => {
    const r = el.getBoundingClientRect();
    xTo((e.clientX - (r.left + r.width / 2)) * strength);
    yTo((e.clientY - (r.top + r.height / 2)) * strength);
  });
  el.addEventListener("pointerleave", () => { xTo(0); yTo(0); });
}

/* ---------- projective maths (used to fit the note UI onto the tablet screen) ---------- */
type P = [number, number];

/** Solve the 8-parameter homography mapping 4 source points to 4 destination points. */
export function homography(src: P[], dst: P[]): number[] {
  const A: number[][] = [];
  for (let i = 0; i < 4; i++) {
    const [x, y] = src[i], [u, v] = dst[i];
    A.push([x, y, 1, 0, 0, 0, -x * u, -y * u, u]);
    A.push([0, 0, 0, x, y, 1, -x * v, -y * v, v]);
  }
  for (let c = 0; c < 8; c++) {
    let p = c;
    for (let r = c + 1; r < 8; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
    [A[c], A[p]] = [A[p], A[c]];
    for (let r = 0; r < 8; r++) {
      if (r === c) continue;
      const f = A[r][c] / A[c][c];
      for (let k = c; k < 9; k++) A[r][k] -= f * A[c][k];
    }
  }
  return A.map((row, i) => row[8] / row[i]).slice(0, 8);
}

/** CSS matrix3d() that maps a w×h rectangle (origin 0 0) onto the given quad (TL,TR,BR,BL). */
export function quadToMatrix3d(w: number, h: number, quad: P[]): string {
  const [a, b, c, d, e, f, g, hh] = homography([[0, 0], [w, 0], [w, h], [0, h]], quad);
  return `matrix3d(${a},${d},0,${g},${b},${e},0,${hh},0,0,1,0,${c},${f},0,1)`;
}

/** Map a point inside the quad back into local w×h rectangle coordinates. */
export function quadPointToLocal(w: number, h: number, quad: P[], x: number, y: number): P {
  const H = homography(quad, [[0, 0], [w, 0], [w, h], [0, h]]);
  const den = H[6] * x + H[7] * y + 1;
  return [(H[0] * x + H[1] * y + H[2]) / den, (H[3] * x + H[4] * y + H[5]) / den];
}

export { gsap, ScrollTrigger };
