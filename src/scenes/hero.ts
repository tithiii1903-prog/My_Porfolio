/**
 * SCENE 1 — Avatar hero.
 * The 240 video frames live in horizontal WebP sprite sheets (25 frames each, see /public/assets/hero & /public/assets/hero-dark).
 * The head follows the cursor by scrubbing through the frames ordered by head yaw, with eased interpolation
 * and neighbouring-frame cross-fade so it never pops.
 */
import { content } from "../content";
import { $, RM, clamp, isMobile, pinScene, visibleLoop, gsap } from "../util";

const FW = 640, FH = 720, PER = 25;
/**
 * Light-mode frames ordered by head yaw: far-left → centre → far-right (indexes into the original 24fps video).
 * Blink frames (24, 52, 56, 82, 84) are deliberately left out so tracking never winks mid-turn.
 */
const range = (a: number, b: number, step: number) => { const o: number[] = []; for (let f = a; step > 0 ? f <= b : f >= b; f += step) o.push(f); return o; };
const LIGHT_TRACK = [
  ...range(48, 26, -2), // head turning to the viewer's left (far → near)
  22, 20, 16, 12, 8, 4, 0, // settling to the front-facing idle pose
  ...range(60, 80, 2), // head turning to the viewer's right
];
const LIGHT_CENTER = LIGHT_TRACK.indexOf(0);

/**
 * Dark-mode frames ordered by head yaw: far-left (40) → centre (0) → far-right (88).
 * Blink frames (20..24 and 63..70) are excluded so turning left or right never blinks/stutters.
 */
const DARK_TRACK = [
  ...range(40, 26, -2),
  18, 16, 12, 8, 4, 0,
  71,
  ...range(72, 88, 2),
];
const DARK_CENTER = DARK_TRACK.indexOf(0);

export const heroTemplate = () => `
<section class="scene" id="hero" data-scene="0" aria-label="Introduction">
  <div class="stage">
    <div class="hero-bg" aria-hidden="true"></div>
    <div class="hero-text">
      <h1 class="display hero-h l" data-hl="l">${content.hero.headline[0]}</h1>
      <h1 class="display hero-h r" data-hl="r" aria-hidden="true"><em>${content.hero.headline[1]}</em></h1>
      <p class="hero-name">
        <span>${content.name}</span>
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

async function loadSpriteSet(folder: string, track: number[], onProgress?: (p: number) => void) {
  const need = [...new Set(track.map((f) => Math.floor(f / PER)))];
  const imgs = new Map<number, HTMLImageElement>();
  let done = 0;
  await Promise.all(
    need.map(
      (c) =>
        new Promise<void>((res) => {
          const im = new Image();
          im.decoding = "async";
          im.onload = im.onerror = () => { imgs.set(c, im); onProgress?.(++done / need.length); res(); };
          im.src = `/assets/${folder}/sprite-${String(c).padStart(2, "0")}.webp`;
        })
    )
  );
  return imgs;
}

/** Load the light-mode sprite chunks the tracker needs; resolves when ready (used by the preloader). */
export async function loadHeroAssets(onProgress: (p: number) => void) {
  return loadSpriteSet("hero", LIGHT_TRACK, onProgress);
}

export function initHero(sec: HTMLElement, sprites: Map<number, HTMLImageElement>) {
  const canvas = $<HTMLCanvasElement>("#hero-canvas", sec);
  const ctx = canvas.getContext("2d")!;
  let darkSprites: Map<number, HTMLImageElement> | null = null;
  let isDark = document.documentElement.dataset.theme === "dark";

  const activeTrack = () => (isDark && darkSprites ? DARK_TRACK : LIGHT_TRACK);
  const activeCenter = () => (isDark && darkSprites ? DARK_CENTER : LIGHT_CENTER);

  loadSpriteSet("hero-dark", DARK_TRACK).then((ds) => {
    darkSprites = ds;
    if (isDark) {
      target = cur = DARK_CENTER;
      render(cur);
    }
  });

  const draw = (frame: number, alpha: number) => {
    const active = isDark && darkSprites ? darkSprites : sprites;
    const sheet = active.get(Math.floor(frame / PER));
    if (!sheet || !sheet.naturalWidth) return;
    ctx.globalAlpha = alpha;
    ctx.drawImage(sheet, (frame % PER) * FW, 0, FW, FH, 0, 0, FW, FH);
  };

  const render = (p: number) => {
    const track = activeTrack();
    const center = activeCenter();
    const i = clamp(Math.floor(p), 0, track.length - 1);
    const f = p - i;
    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, FW, FH);
    draw(track[i], 1);
    // cross-fade only between poses that are close in yaw; light mode's centre→right hop is a snap
    if (!isDark && i === center) { if (f > 0.5) { ctx.clearRect(0, 0, FW, FH); draw(track[i + 1], 1); } }
    else if (f > 0.01 && i < track.length - 1) draw(track[i + 1], f);
    ctx.globalAlpha = 1;
  };

  let target = activeCenter(), cur = activeCenter(), inside = false, lastNx = 0;
  const setFromX = (x: number) => {
    const r = canvas.getBoundingClientRect();
    const nx = clamp((x - (r.left + r.width / 2)) / (innerWidth * 0.42), -1, 1);
    lastNx = nx;
    const track = activeTrack();
    const center = activeCenter();
    target = nx < 0 ? center + nx * center : center + nx * (track.length - 1 - center);
    inside = true;
  };
  addEventListener("pointermove", (e) => setFromX(e.clientX), { passive: true });
  addEventListener("touchmove", (e) => setFromX(e.touches[0].clientX), { passive: true });
  document.documentElement.addEventListener("mouseleave", () => { target = activeCenter(); lastNx = 0; inside = false; });
  addEventListener("blur", () => { target = activeCenter(); lastNx = 0; inside = false; });

  render(cur);

  new MutationObserver(() => {
    const nextDark = document.documentElement.dataset.theme === "dark";
    if (nextDark !== isDark) {
      isDark = nextDark;
      const track = activeTrack();
      const center = activeCenter();
      cur = target = inside
        ? (lastNx < 0 ? center + lastNx * center : center + lastNx * (track.length - 1 - center))
        : center;
      render(cur);
    }
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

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
      .to([".hero-sub", ".hero-name", ".hero-hint"].map((s) => $(s, sec)), { opacity: 0, yPercent: -30, duration: 0.35, ease: "power2.out" }, 0)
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
      if (RM) { roleText.textContent = roles[idx]; return; }
      gsap.timeline()
        .to(roleText, { yPercent: -115, opacity: 0, duration: 0.32, ease: "power2.in" })
        .call(() => { roleText.textContent = roles[idx]; })
        .fromTo(roleText, { yPercent: 115, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.44, ease: "power3.out" })
        .to(roleDot, { rotation: "+=90", duration: 0.55, ease: "power2.out" }, "<");
    }, 2800);
  }
}
