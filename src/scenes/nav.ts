import { content } from "../content";
import { gsap, $, $$, ScrollTrigger, RM } from "../util";

export const navTemplate = () => `
<div id="progress" aria-hidden="true"><i></i></div>
<header id="nav">
  <a class="logo" href="#hero" data-go="hero" aria-label="${content.name} — home"><span>${content.short}</span><i aria-hidden="true">✿</i></a>
  <nav class="pill" aria-label="Primary">
    <span class="slider" aria-hidden="true"></span>
    ${content.nav.map((n) => `<a href="#${n.id}" data-go="${n.id}" data-hot>${n.label}</a>`).join("")}
  </nav>
  <button class="burger" type="button" aria-label="Menu" aria-expanded="false" aria-controls="sheet"><i></i><i></i></button>
</header>
<div id="sheet" aria-hidden="true">
  <nav aria-label="Mobile">
    ${content.nav.map((n, i) => `<a href="#${n.id}" data-go="${n.id}"><small>${String(i + 1).padStart(2, "0")}</small>${n.label}</a>`).join("")}
  </nav>
</div>`;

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

  // progress hairline & initial sync after browser scroll restoration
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

  // mobile sheet
  function closeSheet() { sheet.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); sheet.setAttribute("aria-hidden", "true"); document.documentElement.classList.remove("menu-open"); }
  burger.addEventListener("click", () => {
    const o = !sheet.classList.contains("open");
    sheet.classList.toggle("open", o); burger.setAttribute("aria-expanded", String(o)); sheet.setAttribute("aria-hidden", String(!o));
    document.documentElement.classList.toggle("menu-open", o);
  });
  addEventListener("keydown", (e) => e.key === "Escape" && closeSheet());
}
