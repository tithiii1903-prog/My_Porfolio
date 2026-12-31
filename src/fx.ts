/** Atmosphere: soft paper grain, floating dried-petal specks and a gentle custom cursor. */
import { $, RM, hasFinePointer, isMobile, gsap } from "./util";

export function initGrain() {
  const el = $("#grain");
  const c = document.createElement("canvas");
  c.width = c.height = 220;
  const ctx = c.getContext("2d")!;
  const img = ctx.createImageData(220, 220);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = 110 + Math.random() * 145;
    img.data[i] = v; img.data[i + 1] = v - 4; img.data[i + 2] = v - 14; img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  el.style.backgroundImage = `url(${c.toDataURL("image/png")})`;
}

/** Slow drifting petals / paper specks — pure canvas, paused when the tab is hidden. */
export function initPetals() {
  if (RM) return;
  const cv = $<HTMLCanvasElement>("#petals");
  const ctx = cv.getContext("2d")!;
  let W = 0, H = 0;
  const fit = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; };
  fit(); addEventListener("resize", fit);
  const n = isMobile() ? 9 : 18;
  const cols = ["rgba(217,150,160,", "rgba(201,160,106,", "rgba(166,184,142,", "rgba(236,205,170,"];
  const ps = Array.from({ length: n }, () => ({
    x: Math.random() * W, y: Math.random() * H, r: 3 + Math.random() * 5, vy: 6 + Math.random() * 12,
    ph: Math.random() * 6.28, sw: 10 + Math.random() * 24, rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.8,
    c: cols[Math.floor(Math.random() * cols.length)], a: 0.18 + Math.random() * 0.3,
  }));
  gsap.ticker.add((t, dt) => {
    ctx.clearRect(0, 0, W, H);
    const d = Math.min(dt, 50) / 1000;
    for (const p of ps) {
      p.y += p.vy * d; p.rot += p.vr * d;
      const x = p.x + Math.sin(t * 0.5 + p.ph) * p.sw;
      if (p.y > H + 20) { p.y = -20; p.x = Math.random() * W; }
      ctx.save(); ctx.translate(x, p.y); ctx.rotate(p.rot);
      ctx.fillStyle = p.c + p.a + ")";
      ctx.beginPath(); ctx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, 6.283); ctx.fill();
      ctx.restore();
    }
  });
}

export function initCursor() {
  if (!hasFinePointer) return;
  document.body.classList.add("has-cursor");
  const cur = $("#cursor");
  const m = { x: innerWidth / 2, y: innerHeight / 2 };
  const move = () => {
    cur.style.transform = `translate3d(${m.x}px,${m.y}px,0)`;
  };
  move();
  addEventListener("pointermove", (e) => { m.x = e.clientX; m.y = e.clientY; }, { passive: true });
  addEventListener("pointerdown", () => cur.classList.add("down"), { passive: true });
  addEventListener("pointerup", () => cur.classList.remove("down"), { passive: true });
  document.addEventListener("pointerover", (e) => cur.classList.toggle("hot", !!(e.target as Element).closest("a,button,[role=tab],[data-hot]")));
  document.addEventListener("pointerover", (e) => cur.classList.toggle("grab", !!(e.target as Element).closest("[data-drag]")));
  gsap.ticker.add(move);
}
