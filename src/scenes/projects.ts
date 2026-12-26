import { content } from "../content";
import { gsap, $, $$, RM, ScrollTrigger } from "../util";
import { icons, sectionHead, hoverTilt } from "../ui";

const stickerSize: Record<string, [number, number]> = { envelope: [681, 630], tulip: [385, 666], journal: [550, 658], quill: [527, 987], lamp: [655, 1010] };

export const projectsTemplate = () => `
<section class="sec tint-butter" id="projects" aria-labelledby="proj-title">
  <div class="proj-pin">
    <div class="wrap">${sectionHead("04", "projects", "Things I've <em>built</em>", "scroll sideways — each one is a small story").replace("<h2", '<h2 id="proj-title"')}</div>
    <div class="proj-viewport">
      <ul class="proj-track">
        ${content.projects.map((p, i) => {
          const [w, h] = stickerSize[p.sticker];
          return `
        <li class="proj-card pw">
          <article class="paper" data-tear="0.9" aria-labelledby="pj-${i}">
            <span class="num" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
            <img class="pj-stk ${p.sticker}" src="/assets/v/${p.sticker}.webp" width="${w}" height="${h}" loading="lazy" alt="">
            <h3 id="pj-${i}">${p.title}</h3>
            <ul class="stack" aria-label="Tech stack">${p.stack.map((s) => `<li>${s}</li>`).join("")}</ul>
            <ul class="points">${p.points.map((t) => `<li>${t}</li>`).join("")}</ul>
            <div class="links">
              ${p.live ? `<a class="btn solid sm" href="${p.live}" target="_blank" rel="noopener" data-hot><span>Live demo</span>${icons.arrow}</a>` : ""}
              ${p.source ? `<a class="btn line sm" href="${p.source}" target="_blank" rel="noopener" data-hot>${icons.github}<span>Code</span></a>` : ""}
              ${!p.live && !p.source ? `<span class="soft">demo available on request</span>` : ""}
            </div>
          </article>
          <i class="tape"></i>
        </li>`;
        }).join("")}
      </ul>
    </div>
    <div class="proj-prog" aria-hidden="true"><i></i></div>
  </div>
</section>`;

export function initProjects(sec: HTMLElement) {
  $$(".proj-card", sec).forEach((c) => hoverTilt(c, 5));
  const track = $(".proj-track", sec), pin = $(".proj-pin", sec), bar = $(".proj-prog i", sec);
  const mm = gsap.matchMedia();
  mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
    const dist = () => Math.max(0, track.scrollWidth - window.innerWidth + 2 * parseFloat(getComputedStyle(track).paddingLeft));
    gsap.to(track, {
      x: () => -dist(), ease: "none",
      scrollTrigger: {
        trigger: pin, start: "top top", end: () => `+=${dist() * 1.05}`, pin: true, scrub: 1, anticipatePin: 1, invalidateOnRefresh: true,
        onUpdate: (s) => gsap.set(bar, { scaleX: s.progress }),
      },
    });
    gsap.from($$(".proj-card", sec), { y: 60, opacity: 0, rotation: 3, duration: 1, ease: "power3.out", stagger: 0.1, scrollTrigger: { trigger: pin, start: "top 70%", once: true } });
    return () => gsap.set(track, { clearProps: "transform" });
  });
  // touch / small screens: native swipe row with a progress hairline
  mm.add("(max-width: 899px), (prefers-reduced-motion: reduce)", () => {
    const vp = $(".proj-viewport", sec);
    const upd = () => gsap.set(bar, { scaleX: vp.scrollLeft / Math.max(1, vp.scrollWidth - vp.clientWidth) });
    vp.addEventListener("scroll", upd, { passive: true });
    upd();
    return () => vp.removeEventListener("scroll", upd);
  });
  void ScrollTrigger;
}
