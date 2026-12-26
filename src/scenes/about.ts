import { content } from "../content";
import { icons, sectionHead } from "../ui";

const a = content.about;
export const aboutTemplate = () => `
<section class="sec tint-blush" id="about" aria-labelledby="about-title">
  <div class="wrap about-grid">
    <div class="about-art">
      <div class="art-par" data-par="0.55">
        <figure class="print" data-in data-rot="-3">
          <img src="/assets/v/window.webp" width="736" height="1307" loading="lazy" alt="A painted window with falling autumn leaves, a vase of dried flowers, an open book and a cup of tea">
          <i class="tape t1"></i><i class="tape t2"></i>
        </figure>
      </div>
      <div class="stk-par" data-par="0.9"><img class="sticker tulip" data-drag src="/assets/v/tulip.webp" width="385" height="666" loading="lazy" alt="Vintage tulip sticker — drag me"></div>
    </div>

    <div class="about-copy">
      ${sectionHead("01", "about me", `${a.lead} <em>${content.short}.</em>`, a.note).replace("<h2", '<h2 id="about-title"')}
      <div class="stk-par quill-par" data-par="0.7"><img class="sticker quill" data-drag src="/assets/v/quill.webp" width="527" height="987" loading="lazy" alt="Quill and inkwell sticker — drag me"></div>
      ${a.paragraphs.map((p) => `<p class="lede" data-in>${p}</p>`).join("")}
      <ul class="facts" data-in>
        ${a.facts.map(([k, v]) => `<li><span>${k}</span><b>${v}</b></li>`).join("")}
      </ul>
      <div class="stats" data-in>
        ${a.stats.map((s) => `<div><strong><span data-count="${s.n}">0</span>${s.suffix}</strong><small>${s.label}</small></div>`).join("")}
      </div>
      <div class="cta-row" data-in>
        <a class="btn solid" href="${content.resume}" download data-hot>${icons.download}<span>Download résumé</span></a>
        <a class="btn line" href="mailto:${content.email}" data-hot>${icons.mail}<span>Say hello</span></a>
      </div>
      <p class="tip">psst — the stickers can be dragged around ✿</p>
    </div>
  </div>
</section>`;
