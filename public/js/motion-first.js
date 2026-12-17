/* Sets html.js, then motion, first view: hero objects settle only when the visitor arrives from outside the site (src/styles/motion.css).
   Loaded as a blocking file from BaseLayout so it runs before first paint without an inline script. */
(function () {
  // "js" before first paint: interactive extras (the automation demo) show only when scripts run, so nothing jumps
  // in later and nothing useless shows with JavaScript off.
  document.documentElement.classList.add("js");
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
