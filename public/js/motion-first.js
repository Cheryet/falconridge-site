/* Motion, first view: hero objects settle only when the visitor arrives from outside the site (src/styles/motion.css).
   Loaded as a blocking file from BaseLayout so it runs before first paint without an inline script. */
(function () {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var same = false;
  try {
    same = !!document.referrer && new URL(document.referrer).origin === location.origin;
  } catch {
    same = false;
  }
  var nav = performance.getEntriesByType ? performance.getEntriesByType("navigation")[0] : null;
  if (!same || (nav && nav.type === "reload")) document.documentElement.classList.add("motion-first");
})();
