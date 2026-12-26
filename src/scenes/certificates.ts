import { content } from "../content";
import { gsap, $, $$, RM } from "../util";
import { sectionHead, hoverTilt } from "../ui";

export const certificatesTemplate = () => `
<section class="sec tint-rose" id="certificates" aria-labelledby="cert-title">
  <div class="wrap">
    ${sectionHead("05", "certificates", "Pinned <em>keepsakes</em>", "little proofs along the way").replace("<h2", '<h2 id="cert-title"')}
    <div class="line-wrap">
      <svg class="twine" viewBox="0 0 1200 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0 14 Q 300 74 600 40 T 1200 14"/></svg>
      <ul class="certs">
        ${content.certificates.map((c, i) => `
        <li class="cert-slot" style="--i:${i}">
          <button class="cert" type="button" aria-pressed="false" aria-label="${c.title} — flip for details" data-hot>
            <i class="peg" aria-hidden="true"></i>
            <span class="face front">
              <span class="frame-in">
                <small>${c.kind}</small>
                <span class="seal" aria-hidden="true">✦</span>
                <strong>${c.title}</strong>
                <em>${c.issuer}</em>
              </span>
            </span>
            <span class="face back">
              <span class="frame-in">
                <small>${c.kind}</small>
                <strong>${c.issuer}</strong>
                ${c.file ? `<a class="btn solid sm" href="${c.file}" target="_blank" rel="noopener">View certificate</a>` : `<em class="soft">Certificate file can be linked here — set <code>file</code> in content.ts</em>`}
              </span>
            </span>
          </button>
        </li>`).join("")}
      </ul>
    </div>
  </div>
</section>`;

export function initCertificates(sec: HTMLElement) {
  const certs = $$<HTMLButtonElement>(".cert", sec);
  certs.forEach((c, i) => {
    gsap.set(c, { transformOrigin: "50% 0%" });
    c.addEventListener("click", () => {
      const flipped = c.getAttribute("aria-pressed") !== "true";
      c.setAttribute("aria-pressed", String(flipped));
      c.classList.toggle("flipped", flipped);
      if (!RM) gsap.fromTo(c, { rotation: flipped ? 6 : -6 }, { rotation: 0, duration: 1.4, ease: "elastic.out(1,0.35)" });
    });
    if (!RM) {
      c.addEventListener("pointerenter", () => gsap.to(c, { rotation: i % 2 ? -3 : 3, duration: 0.6, ease: "elastic.out(1,0.4)" }));
      c.addEventListener("pointerleave", () => gsap.to(c, { rotation: 0, duration: 1.2, ease: "elastic.out(1,0.35)" }));
    }
  });
  hoverTilt; // (tilt is skipped here: swing + flip is the interaction)
  if (!RM) {
    gsap.set(certs, { rotation: (i: number) => (i % 2 ? -10 : 10), opacity: 0, y: -30 });
    gsap.to(certs, { rotation: 0, opacity: 1, y: 0, duration: 2, ease: "elastic.out(1,0.3)", stagger: 0.18, scrollTrigger: { trigger: $(".line-wrap", sec), start: "top 78%", once: true } });
    gsap.from($(".twine path", sec), { opacity: 0, duration: 0.8, scrollTrigger: { trigger: $(".line-wrap", sec), start: "top 85%", once: true } });
  }
}
