import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll motion shared by the sections. Add these to any element inside:
 * data-words   its spans darken one by one while scrolling
 * data-stagger its children rise in, one after another
 * data-grow    its [data-part] pieces grow up from their base
 * data-draw    an SVG path (pathLength="1") that draws itself; its number is its turn when several join up
 * A block that is already on screen when this loads stays still, so nothing blinks.
 * Nothing moves, and everything is visible, when a visitor prefers reduced motion.
 */
export function animateSection(el: HTMLElement) {
  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const all = (sel: string) => gsap.utils.toArray<HTMLElement>(sel, el);
    const later = (sel: string) => all(sel).filter((b) => b.getBoundingClientRect().top > innerHeight);

    all("[data-words]").forEach((block) =>
      gsap.from(block.children, {
        opacity: 0.28,
        stagger: 0.1,
        ease: "none",
        scrollTrigger: { trigger: block, start: "top 85%", end: "bottom 55%", scrub: true },
      }),
    );
    later("[data-stagger]").forEach((block) =>
      gsap.from(block.children, {
        y: 44,
        opacity: 0,
        duration: 0.8,
        stagger: 0.09,
        ease: "power3.out",
        scrollTrigger: { trigger: block, start: "top 85%", once: true },
      }),
    );
    later("[data-grow]").forEach((block, i) =>
      gsap.from(block.querySelectorAll("[data-part]"), {
        scale: 0,
        transformOrigin: "50% 100%",
        duration: 0.8,
        delay: i * 0.12,
        stagger: 0.12,
        ease: "back.out(1.5)",
        scrollTrigger: { trigger: block, start: "top 82%", once: true },
      }),
    );
    later("[data-draw]").forEach((path) =>
      gsap.fromTo(
        path,
        { strokeDasharray: 1, strokeDashoffset: 1 },
        {
          strokeDashoffset: 0,
          duration: 0.2,
          delay: Number(path.dataset.draw) * 0.2,
          ease: "none",
          clearProps: "strokeDasharray,strokeDashoffset",
          scrollTrigger: { trigger: path.closest("svg"), start: "top 82%", once: true },
        },
      ),
    );
  });
  return () => mm.revert();
}
