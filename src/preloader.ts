/**
 * Paper-roll unfolding preloader powered by `/assets/v/paper-unfold.mp4` (~2.67s).
 * Plays edge-to-edge (`object-fit: cover`) with synced paper-unfolding audio,
 * and cross-blends seamlessly into the exact hero background (`hero-paper.webp`).
 */
import { $, RM, gsap } from "./util";

export function runPaperPreloader(): Promise<void> {
  const root = $("#preloader");
  const video = $<HTMLVideoElement>("#pre-video", root);
  const cover = $(".pre-paper-cover", root);
  const label = $(".pre-label", root);

  // Preload hero-paper.webp so the final cross-blend into #hero is instant
  const img = new Image();
  img.decoding = "async";
  img.src = "/assets/v/hero-paper.webp";
  const imgReady = new Promise<void>((res) => {
    if (img.complete) return res();
    img.onload = img.onerror = () => res();
  });

  if (RM) {
    video.style.display = "none";
    cover.style.opacity = "1";
    return imgReady;
  }

  return new Promise<void>((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      window.removeEventListener("pointerdown", unlockAudio);
      window.removeEventListener("keydown", unlockAudio);
      resolve();
    };

    const unlockAudio = () => {
      video.muted = false;
      video.volume = 0.85;
      if (video.paused) video.play().catch(() => {});
    };

    const startMotion = () => {
      gsap.delayedCall(0.4, () => root.classList.add("unfolding"));
      // Cross-blend into the exact hero background (hero-paper.webp + warm scrim) once the paper is open
      gsap.to(cover, {
        opacity: 1,
        duration: 0.85,
        delay: 1.65,
        ease: "power2.inOut",
      });
    };

    video.addEventListener("ended", () => {
      imgReady.then(finish);
    }, { once: true });

    // Safety fallback in case video stalls
    const fallback = setTimeout(() => imgReady.then(finish), 3100);

    // Try unmuted autoplay first; if browser policy blocks unmuted autoplay, play muted and unmute on first tap/key
    video.muted = false;
    video.volume = 0.85;
    video
      .play()
      .then(() => {
        startMotion();
      })
      .catch(() => {
        video.muted = true;
        if (label) label.textContent = "unfolding · tap for sound";
        window.addEventListener("pointerdown", unlockAudio, { once: true });
        window.addEventListener("keydown", unlockAudio, { once: true });
        video
          .play()
          .then(() => {
            startMotion();
          })
          .catch(() => {
            clearTimeout(fallback);
            gsap.to(cover, { opacity: 1, duration: 0.5, onComplete: () => { imgReady.then(finish); } });
          });
      });
  });
}
