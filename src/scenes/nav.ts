import { content } from "../content";
import { gsap, $, $$, ScrollTrigger, RM } from "../util";

export const navTemplate = () => `
<div id="progress" aria-hidden="true"><i></i></div>
<header id="nav">
  <a class="logo" href="#hero" data-go="hero" aria-label="${content.name} — home"><span>${content.short}</span><i aria-hidden="true">✿</i></a>
  <div class="nav-right">
    <nav class="pill" aria-label="Primary">
      <span class="slider" aria-hidden="true"></span>
      ${content.nav.map((n) => `<a href="#${n.id}" data-go="${n.id}" data-hot>${n.label}</a>`).join("")}
    </nav>
    <button class="theme-toggle" type="button" role="switch" aria-checked="false" aria-label="Dark mode" data-hot>
      <svg class="balloon-trail" viewBox="-26 -38 110 68" aria-hidden="true">
        <path class="trail-path" pathLength="1" d="M 14 14 C 36 -18, 66 -28, 74 -4 C 80 14, 52 26, 44 14" />
      </svg>
      <span class="toggle-track" aria-hidden="true"></span>
      <span class="balloon-thumb" aria-hidden="true"></span>
    </button>
    <button class="burger" type="button" aria-label="Menu" aria-expanded="false" aria-controls="sheet"><i></i><i></i></button>
  </div>
</header>
<div id="sheet" aria-hidden="true">
  <nav aria-label="Mobile">
    ${content.nav.map((n, i) => `<a href="#${n.id}" data-go="${n.id}"><small>${String(i + 1).padStart(2, "0")}</small>${n.label}</a>`).join("")}
  </nav>
</div>`;

function applyTheme(dark: boolean, originEl?: HTMLElement) {
  const next = dark ? "dark" : "light";
  const applyDom = () => {
    if (dark) document.documentElement.setAttribute("data-theme", "dark");
    else document.documentElement.removeAttribute("data-theme");
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#151210" : "#f6eee3");
    try { localStorage.setItem("theme", next); } catch (_) {}
  };

  if (RM) {
    applyDom();
    return;
  }

  const doc = document as Document & {
    startViewTransition?: (cb: () => void) => { ready: Promise<void>; finished: Promise<void> };
  };

  if (doc.startViewTransition && originEl) {
    const r = originEl.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const endR = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const vt = doc.startViewTransition(applyDom);
    vt.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${endR}px at ${x}px ${y}px)`] },
        { duration: 700, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" }
      );
    }).catch(() => {});
  } else {
    document.documentElement.classList.add("theme-fading");
    applyDom();
    setTimeout(() => document.documentElement.classList.remove("theme-fading"), 420);
  }
}

export function initNav(lenis: { scrollTo: (t: number | HTMLElement, o?: object) => void }, sections: Record<string, HTMLElement>) {
  const links = $$<HTMLAnchorElement>(".pill a"), slider = $(".slider"), pill = $(".pill");
  const burger = $("#nav .burger"), sheet = $("#sheet");

  const place = (a: HTMLElement | undefined, instant = false) => {
    if (!a) return gsap.to(slider, { opacity: 0, duration: 0.3 });
    const pr = pill.getBoundingClientRect(), r = a.getBoundingClientRect();
    gsap.to(slider, { x: r.left - pr.left, width: r.width, opacity: 1, duration: instant || RM ? 0 : 0.55, ease: "power3.out" });
  };

  let current = "hero";
  const setActive = (id: string, instant = false) => {
    current = id;
    links.forEach((l) => { const on = l.dataset.go === id; l.classList.toggle("active", on); on ? l.setAttribute("aria-current", "true") : l.removeAttribute("aria-current"); });
    $$("#sheet a").forEach((l) => l.classList.toggle("active", l.dataset.go === id));
    place(links.find((l) => l.dataset.go === id), instant);
  };

  // scroll target: the pin-spacer when the section is pinned
  const targetY = (id: string) => {
    if (id === "hero") return 0;
    const el = sections[id];
    const holder = (el.closest(".pin-spacer") as HTMLElement) || el;
    return holder.getBoundingClientRect().top + window.scrollY;
  };
  $$("[data-go]").forEach((a) =>
    a.addEventListener("click", (e) => {
      e.preventDefault();
      closeSheet();
      lenis.scrollTo(targetY(a.getAttribute("data-go")!), { duration: RM ? 0 : 1.6, easing: (t: number) => 1 - Math.pow(1 - t, 4) });
    })
  );
  $$("[data-top]").forEach((b) => b.addEventListener("click", () => lenis.scrollTo(0, { duration: RM ? 0 : 1.8 })));

  // active section tracking
  const triggers = Object.entries(sections).map(([id, el]) => ({
    id,
    st: ScrollTrigger.create({
      trigger: (el.closest(".pin-spacer") as HTMLElement) || el,
      start: "top 55%",
      end: "bottom 55%",
      onToggle: (s) => s.isActive && setActive(id),
    }),
  }));

  const bar = $("#progress i");
  const syncActiveFromScroll = (instant = true) => {
    const active = triggers.find((t) => t.st.isActive);
    setActive(active ? active.id : "hero", instant);
    const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    gsap.set(bar, { scaleX: window.scrollY / max });
  };

  addEventListener("resize", () => place(links.find((l) => l.dataset.go === current), true));
  ScrollTrigger.addEventListener("refresh", () => syncActiveFromScroll(true));
  syncActiveFromScroll(true);
  requestAnimationFrame(() => syncActiveFromScroll(true));

  ScrollTrigger.create({ start: 0, end: "max", onUpdate: (s) => gsap.set(bar, { scaleX: s.progress }) });

  // "Let go" balloon toggle (default light)
  const toggle = $<HTMLButtonElement>(".theme-toggle");
  const thumb = $(".balloon-thumb", toggle);
  const trail = $<SVGPathElement>(".trail-path", toggle);
  let dark = document.documentElement.getAttribute("data-theme") === "dark";
  let toggling = false;
  const DIST = 28;

  toggle.setAttribute("aria-checked", String(dark));
  toggle.classList.toggle("on", dark);
  gsap.set(thumb, { x: dark ? DIST : 0 });
  if (trail) gsap.set(trail, { strokeDasharray: 1, strokeDashoffset: 1, opacity: 0 });

  toggle.addEventListener("click", () => {
    if (toggling) return;
    dark = !dark;
    toggle.setAttribute("aria-checked", String(dark));
    toggle.classList.toggle("on", dark);
    applyTheme(dark, toggle);

    const endX = dark ? DIST : 0;
    if (RM) {
      gsap.set(thumb, { x: endX, y: 0, scale: 1, rotation: 0 });
      return;
    }

    toggling = true;
    const fromX = dark ? 0 : DIST;
    const dir = dark ? 1 : -1;
    if (trail) {
      gsap.set(trail, {
        scaleX: dir,
        transformOrigin: "50% 50%",
        strokeDashoffset: 1,
        opacity: 0.85,
      });
    }

    gsap
      .timeline({
        onComplete: () => {
          toggling = false;
        },
      })
      .to(thumb, {
        scale: 1.24,
        y: -4,
        duration: 0.16,
        ease: "power2.out",
      })
      .to(
        thumb,
        {
          keyframes: [
            { x: fromX + dir * 24, y: -26, rotation: dir * 16, scale: 1.18, duration: 0.24, ease: "sine.out" },
            { x: fromX + dir * 44, y: -12, rotation: dir * -12, scale: 1.12, duration: 0.22, ease: "sine.inOut" },
            { x: endX - dir * 8, y: 6, rotation: dir * 8, scale: 1.08, duration: 0.18, ease: "sine.inOut" },
            { x: endX, y: 0, rotation: 0, scale: 1, duration: 0.28, ease: "elastic.out(1, 0.5)" },
          ],
        },
        ">-0.02"
      )
      .to(trail, { strokeDashoffset: 0, duration: 0.62, ease: "power2.inOut" }, "<")
      .to(trail, { opacity: 0, duration: 0.25, ease: "power2.out" }, ">-0.1");
  });

  // mobile sheet
  function closeSheet() { sheet.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); sheet.setAttribute("aria-hidden", "true"); document.documentElement.classList.remove("menu-open"); }
  burger.addEventListener("click", () => {
    const o = !sheet.classList.contains("open");
    sheet.classList.toggle("open", o); burger.setAttribute("aria-expanded", String(o)); sheet.setAttribute("aria-hidden", String(!o));
    document.documentElement.classList.toggle("menu-open", o);
  });
  addEventListener("keydown", (e) => e.key === "Escape" && closeSheet());
}
