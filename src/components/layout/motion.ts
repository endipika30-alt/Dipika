/**
 * Movement on the pages. The movement itself is in the CSS files; this only tells it
 * which [data-reveal] blocks are still further down (data-wait), when they come into view (data-seen) and where the mouse is (--px, --mx and so on).
 * Without this, or when a visitor prefers reduced motion, everything is simply visible and still.
 */
export function startMotion(root: HTMLElement) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};

  const sections = [...root.querySelectorAll<HTMLElement>("[data-reveal]")];
  // Only blocks below the screen wait. Whatever is already visible stays as it is, so nothing blinks.
  // All positions are read before anything is changed; doing both block by block makes phones lay out the page again each time.
  const visible = sections.map((el) => el.getBoundingClientRect().top < innerHeight * 0.9);
  sections.forEach((el, i) => el.setAttribute(visible[i] ? "data-seen" : "data-wait", ""));
  root.setAttribute("data-motion", "");
  const seen = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.removeAttribute("data-wait");
        e.target.setAttribute("data-seen", "");
        seen.unobserve(e.target);
      }),
    { rootMargin: "0px 0px -18% 0px" },
  );
  sections.forEach((el) => seen.observe(el));

  const move = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const el = (e.target as Element).closest<HTMLElement>("[data-pointer]");
    if (!el) return;
    const box = el.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width;
    const y = (e.clientY - box.top) / box.height;
    el.style.setProperty("--px", (x - 0.5).toFixed(3));
    el.style.setProperty("--py", (y - 0.5).toFixed(3));
    el.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
  };
  root.addEventListener("pointermove", move);

  return () => {
    seen.disconnect();
    root.removeEventListener("pointermove", move);
    sections.forEach((el) => el.removeAttribute("data-wait"));
    root.removeAttribute("data-motion");
  };
}
