import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "@fontsource/allura/400.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/caveat/500.css";
import "@fontsource/caveat/600.css";
import "@fontsource/special-elite/400.css";
import "./styles.css";

import Lenis from "lenis";
import { gsap, ScrollTrigger, $, RM } from "./util";
import { content } from "./content";
import { initGrain, initPetals, initCursor } from "./fx";
import { applyTorn, splitWords, initReveals, initDraggables } from "./ui";
import { heroTemplate, loadHeroAssets, initHero } from "./scenes/hero";
import { runPaperPreloader } from "./preloader";
import { aboutTemplate } from "./scenes/about";
import { experienceTemplate, initExperience } from "./scenes/experience";
import { skillsTemplate, initSkills } from "./scenes/skills";
import { projectsTemplate, initProjects } from "./scenes/projects";
import { certificatesTemplate, initCertificates } from "./scenes/certificates";
import { footerTemplate, initFooter } from "./scenes/footer";
import { navTemplate, initNav } from "./scenes/nav";

gsap.registerPlugin(ScrollTrigger);

async function boot() {
  const preloaderEl = $("#preloader");
  $("#nav-root").innerHTML = navTemplate();
  $("#app").innerHTML = [heroTemplate(), aboutTemplate(), experienceTemplate(), skillsTemplate(), projectsTemplate(), certificatesTemplate(), footerTemplate()].join("");
  splitWords();
  applyTorn();

  const lenis = new Lenis({ lerp: 0.085, smoothWheel: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  if (RM) lenis.destroy();
  else lenis.stop();

  const [sprites] = await Promise.all([
    loadHeroAssets(() => {}),
    runPaperPreloader(),
    Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 2500))]),
  ]);

  initGrain(); initPetals(); initCursor();

  const sec = (id: string) => document.getElementById(id) as HTMLElement;
  initHero(sec("hero"), sprites);
  initReveals();
  initExperience(sec("experience"));
  initSkills(sec("skills"));
  initProjects(sec("projects"));
  initCertificates(sec("certificates"));
  initFooter(sec("footer"));
  initDraggables();
  initNav(
    RM ? { scrollTo: (t) => window.scrollTo(0, t as number) } : lenis,
    Object.fromEntries(content.nav.map((n) => [n.id, sec(n.id)]))
  );

  ScrollTrigger.refresh();
  preloaderEl.classList.add("done");
  if (!RM) lenis.start();
  addEventListener("load", () => ScrollTrigger.refresh());
  (window as any).__lenis = lenis;
}
boot();
