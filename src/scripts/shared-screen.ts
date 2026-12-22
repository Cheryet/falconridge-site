/**
 * Shared screen (Corbin, 2026-12-17): keeps the shared page transition of the Hansen's screen (HeroScreens `shared`,
 * motion.css "Shared screen") to the one move it is meant for.
 */

// The Hansen's screen carries between the homepage hero and the case study hero, in either
// direction, and only when it is on screen on both sides; otherwise it would fly in from off screen. Elsewhere the
// normal page fade runs.
const pairs = (from: string, to: string) =>
  (from === "/" && to.startsWith("/work/hansens-excavating")) ||
  (from.startsWith("/work/hansens-excavating") && to === "/");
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
addEventListener("pageshow", () =>
  document.querySelector<HTMLElement>("[data-vt-work]")?.style.removeProperty("view-transition-name"),
);
// The arriving page's half of the check ("pagereveal") lives in public/js/motion-first.js: it must be registered
// before the first render, which a deferred module script can miss.

export {};
