import { content } from "../content";
import { gsap, $, $$, RM, magnetic, hasFinePointer } from "../util";
import { icons } from "../ui";

export const footerTemplate = () => `
<footer id="footer" class="tint-footer">
  <div class="wrap foot-grid">
    <div class="lamp-wrap" aria-hidden="true"><i class="lamp-glow"></i><img class="lamp" src="/assets/v/lamp.webp" width="655" height="1010" loading="lazy" alt=""></div>
    <div class="foot-copy">
      <p class="hand big rv-f">say hello</p>
      <h2 class="display foot-line rv-f">${content.footer.line}</h2>
      <p class="foot-sub rv-f">${content.footer.sub}</p>
      <nav class="socials rv-f" aria-label="Contact links">
        <a class="soc" href="${content.github}" target="_blank" rel="noopener" aria-label="GitHub" data-hot data-magnetic>${icons.github}<span>GitHub</span></a>
        <a class="soc" href="${content.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn" data-hot data-magnetic>${icons.linkedin}<span>LinkedIn</span></a>
        <a class="soc" href="mailto:${content.email}" aria-label="Email" data-hot data-magnetic>${icons.mail}<span>Email</span></a>
      </nav>
    </div>
  </div>
  <div class="foot-bar">
    <p>© ${content.year} ${content.name} · made with tea &amp; code</p>
    <button class="totop" type="button" data-top aria-label="Back to top" data-hot>${icons.up}<span>Back to top</span></button>
  </div>
</footer>`;

export function initFooter(sec: HTMLElement) {
  if (!RM) {
    gsap.from($$(".rv-f", sec), { y: 36, opacity: 0, duration: 1, ease: "power3.out", stagger: 0.12, scrollTrigger: { trigger: sec, start: "top 65%", once: true } });
    gsap.from($(".lamp-wrap", sec), { y: 60, rotation: -6, opacity: 0, duration: 1.4, ease: "power3.out", scrollTrigger: { trigger: sec, start: "top 70%", once: true } });
  }
  if (hasFinePointer) $$("[data-magnetic]", sec).forEach((a) => magnetic(a as HTMLElement, 0.3));
  // the lamp: hover (or tap) to switch the light up
  const lamp = $(".lamp-wrap", sec);
  sec.addEventListener("pointermove", (e) => {
    const r = lamp.getBoundingClientRect();
    const d = Math.hypot(e.clientX - (r.left + r.width * 0.65), e.clientY - (r.top + r.height * 0.3));
    lamp.classList.toggle("bright", d < r.width * 0.7);
  });
}
