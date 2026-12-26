/** Small shared helpers for the scenes: icons, torn paper, word split, tilt, parallax, reveal. */
import { gsap, ScrollTrigger, $$, RM, hasFinePointer } from "./util";
import { Draggable } from "gsap/Draggable";

gsap.registerPlugin(Draggable);

export const icons = {
  github: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4z"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2.5"/><path d="m22 7-10 6L2 7"/></svg>`,
  download: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m0 0-4-4m4 4 4-4M4 20h16"/></svg>`,
  arrow: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>`,
  up: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5m0 0-6 6m6-6 6 6"/></svg>`,
};

/** Section heading: eyebrow, split-word title, handwritten note and a drawn squiggle. */
export const sectionHead = (no: string, label: string, title: string, note: string) => `
<header class="sec-head">
  <p class="eyebrow rv">${no} — ${label}</p>
  <h2 class="display split">${title}</h2>
  <svg class="squig" viewBox="0 0 220 14" aria-hidden="true"><path pathLength="1" d="M2 9 Q 28 0 55 8 T 110 8 T 165 8 T 218 6"/></svg>
  <p class="hand rv">${note}</p>
</header>`;

/** Deterministic torn-edge polygon (percent based) */
export function tornPolygon(seed: number, amp = 1.1): string {
  let s = seed * 9301 + 49297;
  const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const pts: string[] = [];
  for (let x = 0; x <= 100; x += 3.5) pts.push(`${x.toFixed(1)}% ${(r() * amp).toFixed(2)}%`);
  for (let y = 0; y <= 100; y += 3.5) pts.push(`${(100 - r() * amp).toFixed(2)}% ${y.toFixed(1)}%`);
  for (let x = 100; x >= 0; x -= 3.5) pts.push(`${x.toFixed(1)}% ${(100 - r() * amp).toFixed(2)}%`);
  for (let y = 100; y >= 0; y -= 3.5) pts.push(`${(r() * amp).toFixed(2)}% ${y.toFixed(1)}%`);
  return `polygon(${pts.join(",")})`;
}

export function applyTorn(root: ParentNode = document) {
  $$("[data-tear]", root).forEach((el, i) => (el.style.clipPath = tornPolygon(i + 3, parseFloat(el.dataset.tear || "1.1"))));
}

/** Wrap each word of `.split` headings so it can slide up from behind a mask. */
export function splitWords(root: ParentNode = document) {
  $$(".split", root).forEach((h) => {
    const walk = (node: Node): Node => {
      if (node.nodeType === 3) {
        const frag = document.createDocumentFragment();
        (node.textContent || "").split(/(\s+)/).forEach((t) => {
          if (!t) return;
          if (/^\s+$/.test(t)) return void frag.appendChild(document.createTextNode(" "));
          const w = document.createElement("span"); w.className = "w";
          const i = document.createElement("span"); i.className = "wi"; i.textContent = t;
          w.appendChild(i); frag.appendChild(w);
        });
        return frag;
      }
      const el = node as HTMLElement;
      if (el.tagName === "EM") {
        const clone = el.cloneNode(false) as HTMLElement;
        el.childNodes.forEach((c) => clone.appendChild(walk(c)));
        return clone;
      }
      return el.cloneNode(true);
    };
    const kids = Array.from(h.childNodes).map(walk);
    h.replaceChildren(...kids);
    h.setAttribute("aria-label", h.textContent || "");
  });
}

/** Scroll-in animations shared by every section. Only transform / opacity are animated. */
export function initReveals() {
  if (RM) { $$(".squig path").forEach((p) => (p.style.strokeDashoffset = "0")); return; }

  $$(".sec-head").forEach((h) => {
    const words = $$(".wi", h);
    gsap.set(words, { yPercent: 115 });
    gsap.set($$(".rv", h), { y: 18, opacity: 0 });
    ScrollTrigger.create({
      trigger: h, start: "top 82%", once: true,
      onEnter: () => {
        gsap.to(words, { yPercent: 0, duration: 1.1, ease: "power4.out", stagger: 0.07 });
        gsap.to($$(".rv", h), { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", stagger: 0.12, delay: 0.25 });
        gsap.to($$(".squig path", h), { strokeDashoffset: 0, duration: 1.4, ease: "power2.inOut", delay: 0.5 });
      },
    });
  });

  // generic fade-up for anything marked [data-in]
  ScrollTrigger.batch("[data-in]", {
    start: "top 88%", once: true,
    onEnter: (els) => gsap.to(els, { y: 0, opacity: 1, rotation: (_i, t) => Number((t as HTMLElement).dataset.rot || 0), duration: 1, ease: "power3.out", stagger: 0.12 }),
  });
  $$("[data-in]").forEach((el) => gsap.set(el, { y: 44, opacity: 0, rotation: Number(el.dataset.rot || 0) + 2 }));

  // parallax drift for stickers / frames
  $$("[data-par]").forEach((el) => {
    const v = parseFloat(el.dataset.par || "0.3");
    gsap.fromTo(el, { yPercent: -18 * v }, { yPercent: 18 * v, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 } });
  });

  // count-up numbers
  $$("[data-count]").forEach((el) => {
    const end = Number(el.dataset.count), o = { v: 0 };
    ScrollTrigger.create({ trigger: el, start: "top 90%", once: true, onEnter: () => gsap.to(o, { v: end, duration: 1.6, ease: "power2.out", onUpdate: () => (el.textContent = String(Math.round(o.v))) }) });
  });
}

/** Stickers you can pick up and move around (mouse, touch, pen). */
export function initDraggables() {
  $$("[data-drag]").forEach((el) => {
    Draggable.create(el, {
      type: "x,y", edgeResistance: 0.9, dragClickables: false, minimumMovement: 4,
      onPress() { gsap.to(el, { scale: 1.06, rotation: "+=2", duration: 0.25, ease: "power2.out" }); el.classList.add("grabbing"); },
      onRelease() { gsap.to(el, { scale: 1, duration: 0.5, ease: "elastic.out(1,0.5)" }); el.classList.remove("grabbing"); },
    });
  });
}

/** Gentle 3D tilt that follows the pointer over a card. */
export function hoverTilt(el: HTMLElement, max = 7) {
  if (RM || !hasFinePointer) return;
  const rx = gsap.quickTo(el, "rotationX", { duration: 0.6, ease: "power3.out" });
  const ry = gsap.quickTo(el, "rotationY", { duration: 0.6, ease: "power3.out" });
  gsap.set(el, { transformPerspective: 900 });
  el.addEventListener("pointermove", (e) => {
    const r = el.getBoundingClientRect();
    ry(((e.clientX - r.left) / r.width - 0.5) * 2 * max);
    rx(-((e.clientY - r.top) / r.height - 0.5) * 2 * max);
  });
  el.addEventListener("pointerleave", () => { rx(0); ry(0); });
}
