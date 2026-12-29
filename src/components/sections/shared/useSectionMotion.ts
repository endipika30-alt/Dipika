"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Scroll motion shared by the sections. Add these to any element inside:
 * data-words   its spans darken one by one while scrolling
 * data-stagger its children rise in, one after another
 * data-grow    its [data-part] pieces grow up from their base
 * data-draw    an SVG path (pathLength="1") that draws while scrolling
 * Nothing moves, and everything is visible, when a visitor prefers reduced motion.
 */
export function useSectionMotion<T extends HTMLElement>() {
  const root = useRef<T>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const all = (sel: string) => gsap.utils.toArray<HTMLElement>(sel, el);

        all("[data-words]").forEach((block) =>
          gsap.from(block.children, {
            opacity: 0.28,
            stagger: 0.1,
            ease: "none",
            scrollTrigger: { trigger: block, start: "top 85%", end: "bottom 55%", scrub: true },
          }),
        );
        all("[data-stagger]").forEach((block) =>
          gsap.from(block.children, {
            y: 44,
            opacity: 0,
            duration: 0.8,
            stagger: 0.09,
            ease: "power3.out",
            scrollTrigger: { trigger: block, start: "top 85%", once: true },
          }),
        );
        all("[data-grow]").forEach((block, i) =>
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
        all("[data-draw]").forEach((path) =>
          gsap.fromTo(
            path,
            { strokeDasharray: 1, strokeDashoffset: 1 },
            { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: path, start: "top 80%", end: "+=360", scrub: true } },
          ),
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return root;
}
