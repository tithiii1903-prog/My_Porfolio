import { content } from "../content";
import { gsap, $$, RM } from "../util";
import { icons, sectionHead } from "../ui";

const STAMP_ARTS = [
  "/assets/stamps/stamp-01.webp",
  "/assets/stamps/stamp-02.webp",
  "/assets/stamps/stamp-03.webp",
  "/assets/stamps/stamp-04.webp",
  "/assets/stamps/stamp-05.webp",
  "/assets/stamps/stamp-06.webp",
];

const postmarkSvg = `
<svg class="postmark" viewBox="0 0 110 56" aria-hidden="true">
  <circle cx="26" cy="28" r="21" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="2 1.5"/>
  <circle cx="26" cy="28" r="14" fill="none" stroke="currentColor" stroke-width="0.9"/>
  <text x="26" y="30" text-anchor="middle" font-size="6.2" letter-spacing="1" fill="currentColor">VERIFIED</text>
  <path d="M46 21 Q 60 15 74 21 T 104 21 M46 28 Q 60 22 74 28 T 104 28 M46 35 Q 60 29 74 35 T 104 35" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round"/>
</svg>`;

export const certificatesTemplate = () => `
<section class="sec tint-rose" id="certificates" aria-labelledby="cert-title">
  <div class="wrap">
    ${sectionHead("05", "certificates", "Collected <em>stamps</em>", "click any stamp to turn it over").replace("<h2", '<h2 id="cert-title"')}
    <ul class="stamps-grid">
      ${content.certificates
        .map((c, i) => {
          const art = STAMP_ARTS[i % STAMP_ARTS.length];
          return `
      <li class="stamp-slot" style="--rot:${((i % 2 ? 1 : -1) * (0.8 + (i % 3) * 0.6)).toFixed(1)}deg">
        <div class="stamp-shadow">
          <button class="stamp" type="button" aria-pressed="false" aria-label="${c.title} — click to view certificate link" data-hot>
            <span class="stamp-face front">
              <span class="stamp-perf">
                <span class="stamp-inner front-full">
                  <img class="stamp-full-img" src="${art}" alt="" loading="lazy" decoding="async" />
                  ${postmarkSvg}
                </span>
              </span>
            </span>
            <span class="stamp-face back">
              <span class="stamp-perf">
                <span class="stamp-inner back-in">
                  <small class="stamp-kind">${c.kind}</small>
                  <strong class="stamp-back-title">${c.title}</strong>
                  <em class="stamp-issuer">${c.issuer}</em>
                  ${
                    c.file
                      ? `<a class="btn solid sm stamp-link" href="${c.file}" target="_blank" rel="noopener" data-hot><span>View certificate</span>${icons.arrow}</a>`
                      : `<em class="soft">Set <code>file</code> in content.ts</em>`
                  }
                </span>
              </span>
            </span>
          </button>
        </div>
        <div class="stamp-caption">
          <h3>${c.title}</h3>
          <p>${c.issuer}</p>
        </div>
      </li>`;
        })
        .join("")}
    </ul>
  </div>
</section>`;

export function initCertificates(sec: HTMLElement) {
  const stamps = $$<HTMLButtonElement>(".stamp", sec);

  stamps.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      if ((e.target as Element).closest(".stamp-link")) return;
      const flipped = btn.getAttribute("aria-pressed") !== "true";
      btn.setAttribute("aria-pressed", String(flipped));
      btn.classList.toggle("flipped", flipped);
    });
  });

  $$(".stamp-link", sec).forEach((a) => {
    a.addEventListener("click", (e) => e.stopPropagation());
  });

  if (!RM) {
    const slots = $$(".stamp-slot", sec);
    gsap.set(slots, { y: 38, opacity: 0, scale: 0.94 });
    gsap.to(slots, {
      y: 0,
      opacity: 1,
      scale: 1,
      duration: 0.95,
      ease: "power3.out",
      stagger: 0.1,
      scrollTrigger: { trigger: ".stamps-grid", start: "top 80%", once: true },
    });
  }
}
