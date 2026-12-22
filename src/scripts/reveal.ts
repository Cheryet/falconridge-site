/**
 * Reveal contract (src/styles/motion.css): blocks below the fold wait hidden and fade in once on entry.
 * Content is visible by default: only this script hides anything, so with JavaScript off (or failing) every section
 * shows. Skipped entirely for reduced motion or without IntersectionObserver.
 */
// Tap states (content.css, link cards and buttons): iOS Safari only applies :active on touch when the page listens
// for touchstart. An empty passive listener is the standard switch; it never delays scrolling.
document.addEventListener("touchstart", () => {}, { passive: true });

if (matchMedia("(prefers-reduced-motion: no-preference)").matches && "IntersectionObserver" in window) {
  const els = document.querySelectorAll("[data-reveal], [data-reveal-group]");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.replace("rv-wait", "rv-in");
        io.unobserve(e.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px" },
  );
  const fold = innerHeight;
  els.forEach((el) => {
    if (el.getBoundingClientRect().top < fold) return;
    el.classList.add("rv-wait");
    io.observe(el);
  });
  document.documentElement.classList.add("js-reveal");
}
export {};
