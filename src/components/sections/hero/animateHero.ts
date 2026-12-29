import gsap from "gsap";

const searches = ["shop near me", "clinic near me", "2 BHK near me", "shoes near me"];

/**
 * Ongoing motion for the hero. The entrance itself is CSS, so the headline
 * shows immediately and never flashes while JavaScript loads.
 */
export function animateHero(root: HTMLElement) {
  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const floats = gsap.utils.toArray<SVGGElement>("[data-float]", root).map((el, i) =>
      gsap.to(el, { y: -10, duration: 2.2 + i * 0.4, delay: 2.4, ease: "sine.inOut", yoyo: true, repeat: -1 }),
    );

    // Type what customers search for.
    const label = root.querySelector<SVGTextElement>("[data-search]");
    const typing = gsap.timeline({ delay: 2.6, repeat: -1 });
    if (label) {
      searches.forEach((text, i) => {
        const next = searches[(i + 1) % searches.length];
        const state = { n: text.length };
        typing
          .to(state, { n: 0, duration: 0.4, ease: "none", onUpdate: () => { label.textContent = text.slice(0, Math.round(state.n)); } }, "+=2")
          .to({ n: 0 }, { n: next.length, duration: 0.9, ease: "none", onUpdate() { label.textContent = next.slice(0, Math.round(this.targets()[0].n)); } });
      });
    }

    // Rest while the banner is off screen.
    const loops = [...floats, typing];
    const seen = new IntersectionObserver(([entry]) =>
      loops.forEach((loop) => (entry.isIntersecting ? loop.play() : loop.pause())),
    );
    seen.observe(root);

    return () => {
      seen.disconnect();
      if (label) label.textContent = searches[0];
    };
  });

  // Depth on mouse move, only for devices with a real pointer.
  mm.add("(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)", () => {
    const layers = gsap.utils.toArray<SVGGElement>("[data-depth]", root).map((el) => ({
      depth: Number(el.dataset.depth),
      x: gsap.quickTo(el, "x", { duration: 0.8, ease: "power3" }),
      y: gsap.quickTo(el, "y", { duration: 0.8, ease: "power3" }),
    }));
    const move = (e: PointerEvent) => {
      const box = root.getBoundingClientRect();
      const px = (e.clientX - box.left) / box.width - 0.5;
      const py = (e.clientY - box.top) / box.height - 0.5;
      layers.forEach((l) => { l.x(px * l.depth); l.y(py * l.depth); });
    };
    root.addEventListener("pointermove", move);
    return () => root.removeEventListener("pointermove", move);
  });

  return () => mm.revert();
}
