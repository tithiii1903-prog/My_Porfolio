import { content } from "../content";
import { gsap, $, $$, RM } from "../util";
import { sectionHead } from "../ui";

const e = content.experience;
export const experienceTemplate = () => `
<section class="sec" id="experience" aria-labelledby="exp-title">
  <div class="wrap">
    ${sectionHead("02", "experience", "Where I've <em>been</em>", "the story so far").replace("<h2", '<h2 id="exp-title"')}
    <ol class="tl">
      <li class="tl-line" aria-hidden="true"><i></i></li>
      ${e.items.map((it, i) => `
      <li class="tl-item ${i % 2 ? "r" : "l"}">
        <span class="dot" aria-hidden="true"></span>
        <article class="pw card-pw">
          <div class="paper" data-tear="0.9">
            <p class="meta"><span class="tag">${it.kind}</span><time>${it.when}</time></p>
            <h3>${it.title}</h3>
            <p class="org">${it.org}</p>
            <p>${it.text}</p>
          </div>
          <i class="tape"></i>
        </article>
      </li>`).join("")}
    </ol>

    <div class="env-block" data-in>
      <p class="hand big">${e.openTo.title}</p>
      <div class="env-wrap">
        <div class="letter pw"><div class="paper" data-tear="1.4">
          <ul>${e.openTo.lines.map((l) => `<li>${l}</li>`).join("")}</ul>
          <a class="btn solid sm" href="mailto:${content.email}" data-hot>Write to me</a>
        </div></div>
        <button class="env" type="button" aria-expanded="false" aria-label="Open the envelope to see availability" data-hot>
          <img src="/assets/v/envelope.webp" width="681" height="630" loading="lazy" alt="">
        </button>
      </div>
      <p class="tip env-tip">click the wax seal</p>
    </div>
  </div>
</section>`;

export function initExperience(sec: HTMLElement) {
  const line = $(".tl-line i", sec), list = $(".tl", sec);
  if (!RM) {
    gsap.fromTo(line, { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: list, start: "top 65%", end: "bottom 70%", scrub: 0.6 } });
    $$(".tl-item", sec).forEach((it) => {
      const left = it.classList.contains("l");
      gsap.set(it, { opacity: 0, x: window.innerWidth < 800 ? 30 : left ? -70 : 70, rotation: left ? -2 : 2 });
      gsap.set($(".dot", it), { scale: 0 });
      gsap.timeline({ scrollTrigger: { trigger: it, start: "top 82%", once: true } })
        .to($(".dot", it), { scale: 1, duration: 0.5, ease: "back.out(2.4)" })
        .to(it, { opacity: 1, x: 0, rotation: 0, duration: 1, ease: "power3.out" }, 0.05);
    });
  } else gsap.set(line, { scaleY: 1 });

  // the envelope
  const env = $<HTMLButtonElement>(".env", sec), letter = $(".letter", sec), wrap = $(".env-wrap", sec);
  gsap.set(letter, { yPercent: 0, opacity: 0, scale: 0.9 });
  let open = false;
  env.addEventListener("click", () => {
    open = !open;
    env.setAttribute("aria-expanded", String(open));
    wrap.classList.toggle("open", open);
    if (open) {
      gsap.timeline()
        .to(env, { rotation: -6, x: -8, duration: 0.15, yoyo: true, repeat: 3, ease: "sine.inOut" })
        .to(env, { rotation: 0, x: 0, y: 70, duration: 0.5, ease: "power3.inOut" }, ">-0.05")
        .to(letter, { opacity: 1, scale: 1, yPercent: -92, duration: 0.9, ease: "power3.out" }, "<0.1");
    } else {
      gsap.timeline().to(letter, { yPercent: 0, opacity: 0, scale: 0.9, duration: 0.5, ease: "power3.in" }).to(env, { y: 0, duration: 0.5, ease: "power3.inOut" }, "<0.1");
    }
  });
}
