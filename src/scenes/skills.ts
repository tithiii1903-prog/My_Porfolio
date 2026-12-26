import { content } from "../content";
import { gsap, $, $$, RM } from "../util";
import { sectionHead } from "../ui";

export const skillsTemplate = () => `
<section class="sec tint-sage" id="skills" aria-labelledby="skills-title">
  <div class="wrap skills-grid">
    <div class="skills-art">
      <div class="art-par" data-par="0.5">
        <figure class="print wide" data-in data-rot="2.5">
          <img src="/assets/v/takeTime.webp" width="736" height="1104" loading="lazy" alt="A vintage print of daisies, a teacup on a stack of books and a pocket watch, with the words: take time to make your soul happy">
          <i class="tape t1"></i><i class="tape t2"></i>
        </figure>
      </div>
      <div class="stk-par" data-par="0.9"><img class="sticker journal" data-drag src="/assets/v/journal.webp" width="550" height="658" loading="lazy" alt="Travel journal sticker — drag me"></div>
    </div>

    <div class="skills-main">
      ${sectionHead("03", "skills", "Tools in my <em>satchel</em>", "pick a drawer to peek inside").replace("<h2", '<h2 id="skills-title"')}
      <div class="tabs" role="tablist" aria-label="Skill categories" data-in>
        ${content.skills.map((g, i) => `<button class="tab" role="tab" id="tab-${i}" aria-selected="${i === 0}" aria-controls="panel" tabindex="${i === 0 ? 0 : -1}" data-hot>${g.name}</button>`).join("")}
      </div>
      <div class="pw index-pw" data-in>
        <div class="paper index-card" id="panel" role="tabpanel" aria-labelledby="tab-0" data-tear="0.8" tabindex="0">
          <p class="count"><span id="skill-count"></span></p>
          <ul class="chips" id="chips"></ul>
        </div>
        <i class="tape"></i>
      </div>
    </div>
  </div>
</section>`;

export function initSkills(sec: HTMLElement) {
  const tabs = $$<HTMLButtonElement>(".tab", sec), chips = $("#chips", sec), panel = $("#panel", sec), count = $("#skill-count", sec);

  const show = (i: number, animate = true) => {
    const g = content.skills[i];
    tabs.forEach((t, k) => { t.setAttribute("aria-selected", String(k === i)); t.tabIndex = k === i ? 0 : -1; });
    panel.setAttribute("aria-labelledby", `tab-${i}`);
    count.textContent = `${g.name} — ${g.items.length} things I reach for`;
    chips.innerHTML = g.items.map((s, k) => `<li style="--r:${(((k * 7 + i * 3) % 9) - 4) * 0.7}deg"><span>${s}</span></li>`).join("");
    if (animate && !RM) gsap.from($$("li", chips), { y: 24, opacity: 0, scale: 0.85, duration: 0.55, ease: "back.out(1.7)", stagger: 0.035, overwrite: true });
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => show(i));
    t.addEventListener("keydown", (e) => {
      const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!d) return;
      const n = (i + d + tabs.length) % tabs.length;
      tabs[n].focus(); show(n);
    });
  });
  show(0, false);
  if (!RM) ScrollTrigger_once(chips, () => gsap.from($$("li", chips), { y: 24, opacity: 0, scale: 0.85, duration: 0.6, ease: "back.out(1.7)", stagger: 0.04 }));
}

import { ScrollTrigger } from "../util";
function ScrollTrigger_once(el: Element, fn: () => void) {
  gsap.set($$("li", el), { opacity: 0 });
  ScrollTrigger.create({ trigger: el, start: "top 85%", once: true, onEnter: () => { gsap.set($$("li", el), { opacity: 1 }); fn(); } });
}
