/**
 * Movement on the Home page. The movement itself is in Home.module.css; this only tells it
 * when a section comes into view (data-seen) and where the mouse is (--px, --mx and so on).
 * Without this, or when a visitor prefers reduced motion, everything is simply visible and still.
 */
export function startMotion(root: HTMLElement) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};

  const sections = [...root.querySelectorAll<HTMLElement>("[data-reveal]")];
  // Whatever is already on screen stays as it is, so nothing blinks.
  sections.forEach((el) => el.getBoundingClientRect().top < innerHeight * 0.9 && el.setAttribute("data-seen", ""));
  root.setAttribute("data-motion", "");
  const seen = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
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
    root.removeAttribute("data-motion");
  };
}
