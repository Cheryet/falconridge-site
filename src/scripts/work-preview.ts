/**
 * Work preview (Corbin, 2026-12-17): loads the long screenshots for PanShot.astro, and keeps the shared page
 * transition of the Hansen's screen to the one move it is meant for.
 */

// 1. Long screenshots: fetched only once the visitor starts to use the page (the first scroll, wheel, tap, click or
// key), and then only for frames near the screen, and only where the pan can run. Nothing loads for a visitor who
// just reads the first screen, and the first screen's own loading is untouched. Shown once decoded, so a half-loaded
// image never appears; it fades in over the first-screen photo.
const pans = [...document.querySelectorAll<HTMLElement>("[data-pan]")];
const canPan = CSS.supports("animation-timeline: scroll()") && !matchMedia("(prefers-reduced-motion: reduce)").matches;

if (pans.length && canPan) {
  const load = (el: HTMLElement) => {
    const img = new Image();
    img.alt = "";
    img.decoding = "async";
    img.src = el.dataset.pan ?? "";
    img
      .decode()
      .then(() => {
        el.append(img);
        requestAnimationFrame(() => el.classList.add("pan-ready"));
      })
      .catch(() => {});
  };
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        io.unobserve(e.target);
        load(e.target as HTMLElement);
      }
    },
    { rootMargin: "50% 0px" },
  );
  const events = ["scroll", "wheel", "touchstart", "pointerdown", "keydown"] as const;
  const start = () => {
    events.forEach((t) => removeEventListener(t, start));
    pans.forEach((p) => io.observe(p));
  };
  events.forEach((t) => addEventListener(t, start, { once: true, passive: true }));
  // Arriving already scrolled (back navigation, a #link): start straight away.
  if (scrollY > 0) start();
}

// 2. Shared transition: the Hansen's screen carries between the homepage hero and the case study hero, in either
// direction, and only when it is on screen on both sides; otherwise it would fly in from off screen. Elsewhere the
// normal page fade runs.
const pairs = (from: string, to: string) =>
  (from === "/" && to.startsWith("/work/hansens-excavating")) || (from.startsWith("/work/hansens-excavating") && to === "/");
const onScreen = (el: Element) => {
  const r = el.getBoundingClientRect();
  return r.bottom > 0 && r.top < innerHeight;
};
type NavEvent = Event & { activation?: { entry?: { url?: string } } };
const path = (url?: string) => (url ? new URL(url).pathname.replace(/\/$/, "") || "/" : "");

addEventListener("pageswap", (e) => {
  const el = document.querySelector<HTMLElement>("[data-vt-work]");
  if (!el) return;
  const to = path((e as NavEvent).activation?.entry?.url);
  if (!pairs(location.pathname.replace(/\/$/, "") || "/", to) || !onScreen(el)) el.style.viewTransitionName = "none";
});
// Coming back to this page from the back/forward cache: restore the name for the next navigation.
addEventListener("pageshow", () => document.querySelector<HTMLElement>("[data-vt-work]")?.style.removeProperty("view-transition-name"));
// The arriving page's half of the check ("pagereveal") lives in public/js/motion-first.js: it must be registered
// before the first render, which a deferred module script can miss.

export {};
