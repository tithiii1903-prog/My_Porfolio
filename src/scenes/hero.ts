/**
 * SCENE 1 — Avatar hero.
 * The 240 video frames live in horizontal WebP sprite sheets (25 frames each, see /public/assets/hero).
 * The head follows the cursor by scrubbing through the frames ordered by head yaw, with eased interpolation
 * and neighbouring-frame cross-fade so it never pops.
 */
import { content } from "../content";
import { $, RM, clamp, isMobile, pinScene, visibleLoop, gsap } from "../util";

const FW = 640, FH = 720, PER = 25;
/**
 * Frames ordered by head yaw: far-left → centre → far-right (indexes into the original 24fps video).
 * Blink frames (24, 52, 56, 84) are deliberately left out so tracking never winks mid-turn.
 */
const range = (a: number, b: number, step: number) => { const o: number[] = []; for (let f = a; step > 0 ? f <= b : f >= b; f += step) o.push(f); return o; };
const TRACK = [
  ...range(48, 26, -2), // head turning to the viewer's left (far → near)
  22, 20, 16, 12, 8, 4, 0, // settling to the front-facing idle pose
  ...range(60, 82, 2), // head turning to the viewer's right
];
const CENTER = TRACK.indexOf(0);

export const heroTemplate = () => `
<section class="scene" id="hero" data-scene="0" aria-label="Introduction">
  <div class="stage">
    <div class="hero-bg" aria-hidden="true"></div>
    <div class="hero-text">
      
      <h1 class="display hero-h l" data-hl="l">${content.hero.headline[0]}</h1>
      <h1 class="display hero-h r" data-hl="r" aria-hidden="true"><em>${content.hero.headline[1]}</em></h1>
      <p class="hero-name">
        <span style="font-size: 55px;">${content.name}</span>
        <span class="role-badge" aria-live="polite">
          <i class="role-dot" aria-hidden="true">✿</i>
          <span class="role-slot"><span class="role-text">${content.hero.roles[0]}</span></span>
        </span>
      </p>
      <p class="hero-sub">${content.hero.sub}</p>
    </div>
    <div class="hero-glow" aria-hidden="true"></div>
    <div class="hero-char" data-tilt="0.6"><canvas id="hero-canvas" width="${FW}" height="${FH}" role="img" aria-label="Animated portrait of the designer, whose gaze follows your cursor"></canvas></div>
    <p class="hero-hint">${content.hero.hint}</p>
  </div>
</section>`;

/** Load the sprite chunks the tracker needs; resolves when ready (used by the preloader). */
export async function loadHeroAssets(onProgress: (p: number) => void) {
  const need = [...new Set(TRACK.map((f) => Math.floor(f / PER)))];
  const imgs = new Map<number, HTMLImageElement>();
  let done = 0;
  await Promise.all(
    need.map(
      (c) =>
        new Promise<void>((res) => {
          const im = new Image();
          im.decoding = "async";
          im.onload = im.onerror = () => { imgs.set(c, im); onProgress(++done / need.length); res(); };
          im.src = `/assets/hero/sprite-${String(c).padStart(2, "0")}.webp`;
        })
    )
  );
  return imgs;
}

export function initHero(sec: HTMLElement, sprites: Map<number, HTMLImageElement>) {
  const canvas = $<HTMLCanvasElement>("#hero-canvas", sec);
  const ctx = canvas.getContext("2d")!;
  const draw = (frame: number, alpha: number) => {
    const sheet = sprites.get(Math.floor(frame / PER));
    if (!sheet || !sheet.naturalWidth) return;
    ctx.globalAlpha = alpha;
    ctx.drawImage(sheet, (frame % PER) * FW, 0, FW, FH, 0, 0, FW, FH);
  };
  const render = (p: number) => {
    const i = clamp(Math.floor(p), 0, TRACK.length - 1);
    const f = p - i;
    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, FW, FH);
    draw(TRACK[i], 1);
    // cross-fade only between poses that are close in yaw; the centre→right hop is a snap (no double exposure)
    if (i === CENTER) { if (f > 0.5) { ctx.clearRect(0, 0, FW, FH); draw(TRACK[i + 1], 1); } }
    else if (f > 0.01 && i < TRACK.length - 1) draw(TRACK[i + 1], f);
    ctx.globalAlpha = 1;
  };

  let target = CENTER, cur = CENTER, inside = false;
  const setFromX = (x: number) => {
    const r = canvas.getBoundingClientRect();
    const nx = clamp((x - (r.left + r.width / 2)) / (innerWidth * 0.42), -1, 1);
    target = nx < 0 ? CENTER + nx * CENTER : CENTER + nx * (TRACK.length - 1 - CENTER);
    inside = true;
  };
  addEventListener("pointermove", (e) => setFromX(e.clientX), { passive: true });
  addEventListener("touchmove", (e) => setFromX(e.touches[0].clientX), { passive: true });
  document.documentElement.addEventListener("mouseleave", () => { target = CENTER; inside = false; });
  addEventListener("blur", () => { target = CENTER; inside = false; });

  render(CENTER);
  if (!RM)
    visibleLoop(sec, () => {
      // eased pursuit; the smooth return to idle is a touch slower than the follow
      cur += (target - cur) * (inside ? 0.085 : 0.045);
      if (Math.abs(target - cur) > 0.002) render(cur);
    });

  /* scroll: pinned ~150vh — camera pushes in, headline parts, everything melts into the next scene */
  const hl = sec.querySelectorAll(".hero-h"), char = $(".hero-char", sec);
  pinScene(sec, 150, 0, (tl) => {
    tl.to(char, { scale: 1.22, yPercent: 7, ease: "power2.in", duration: 1 }, 0)
      .to($(".hero-h.l", sec), { xPercent: -26, duration: 1 }, 0)
      .to($(".hero-h.r", sec), { xPercent: 26, duration: 1 }, 0)
      .to([".hero-sub", ".hero-name", ".hero-hint", ".eyebrow"].map((s) => $(s, sec)), { opacity: 0, yPercent: -30, duration: 0.35, ease: "power2.out" }, 0)
      .to($(".hero-glow", sec), { scale: 1.6, opacity: 0, duration: 1 }, 0)
      .to($(".hero-bg", sec), { scale: 1.12, duration: 1 }, 0)
      .to(sec.querySelector(".stage")!, { opacity: 0, duration: 0.28, ease: "power2.in" }, 0.72);
  });

  // entrance (after the preloader)
  if (!RM && !isMobile()) gsap.from(hl, { yPercent: 14, opacity: 0, duration: 1.6, ease: "power3.out", stagger: 0.12, delay: 0.5 });

  // rotating opaque role badge
  const roleText = $(".role-text", sec), roleDot = $(".role-dot", sec);
  const roles = content.hero.roles;
  if (roleText && roles.length > 1) {
    let idx = 0;
    setInterval(() => {
      idx = (idx + 1) % roles.length;
      if (RM) {
        roleText.textContent = roles[idx];
        return;
      }
      gsap.timeline()
        .to(roleText, { yPercent: -115, opacity: 0, duration: 0.32, ease: "power2.in" })
        .call(() => { roleText.textContent = roles[idx]; })
        .fromTo(roleText, { yPercent: 115, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.44, ease: "power3.out" })
        .to(roleDot, { rotation: "+=90", duration: 0.55, ease: "power2.out" }, "<");
    }, 2800);
  }
}
