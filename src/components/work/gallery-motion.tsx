"use client";

import { useEffect, useRef } from "react";
import { DUR, EASE, MQ } from "@/lib/motion/tokens";

/**
 * Desktop only: maps vertical scroll to the gallery's horizontal position,
 * updates the progress line, soft-snaps to slides and plays each slide's
 * miniature when it reaches the centre. Everything else is CSS.
 */
export function GalleryMotion() {
  const hostRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = hostRef.current?.closest("section");
    if (!section) return;
    const desktop = window.matchMedia(MQ.desktop);
    let revert = () => {};
    let disposed = false;

    const build = async () => {
      revert();
      revert = () => {};
      if (!desktop.matches) return;
      const [{ loadScrollEngine }, { gsap }] = await Promise.all([
        import("@/lib/motion/scroll-engine"),
        import("@/lib/motion/gsap"),
      ]);
      const { ScrollTrigger } = await loadScrollEngine();
      if (disposed || !desktop.matches) return;

      const wrapper = section.querySelector<HTMLElement>("[data-gallery-wrapper]");
      const track = section.querySelector<HTMLElement>("[data-gallery-track]");
      const slides = Array.from(section.querySelectorAll<HTMLElement>("[data-gallery-slide]"));
      const count = section.querySelector<HTMLElement>("[data-gallery-count]");
      const bar = section.querySelector<HTMLElement>("[data-gallery-bar]");
      if (!wrapper || !track || slides.length < 2) return;

      const distance = () => Math.max(0, track.scrollWidth - track.clientWidth);
      // Exact scroll length (CSS already reserved an estimate before paint).
      const setHeight = () => {
        wrapper.style.setProperty("--gallery-distance", `${distance()}px`);
      };
      setHeight();

      const ctx = gsap.context(() => {
        // The track follows scroll 1:1; snapping eases between slides.
        const move = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: wrapper,
            start: "top top+=64",
            end: "bottom bottom",
            scrub: true,
            invalidateOnRefresh: true,
            onRefreshInit: setHeight,
            snap: {
              snapTo: 1 / (slides.length - 1),
              duration: { min: DUR.base, max: DUR.slow },
              ease: EASE.inOut,
            },
            onUpdate: (self) => {
              if (bar) bar.style.transform = `scaleX(${self.progress})`;
              if (count) {
                const index = Math.round(self.progress * (slides.length - 1)) + 1;
                count.textContent = String(index).padStart(2, "0");
              }
            },
          },
        });

        slides.forEach((slide) => {
          ScrollTrigger.create({
            trigger: slide,
            containerAnimation: move,
            start: "left 60%",
            once: true,
            onEnter: () => slide.dispatchEvent(new CustomEvent("miniature:play", { bubbles: false })),
          });
        });
      }, section);

      section.dataset.galleryReady = "";
      revert = () => {
        ctx.revert();
        delete section.dataset.galleryReady;
      };
    };

    void build();
    const onChange = () => void build();
    desktop.addEventListener("change", onChange);
    return () => {
      disposed = true;
      desktop.removeEventListener("change", onChange);
      revert();
    };
  }, []);

  return <span ref={hostRef} hidden />;
}
