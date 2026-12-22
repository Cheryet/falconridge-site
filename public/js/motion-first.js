/* Sets html.js, then motion, first view: hero objects settle only when the visitor arrives from outside the site (src/styles/motion.css).
   Loaded as a blocking file from BaseLayout so it runs before first paint without an inline script. */
(function () {
  // "js" before first paint, for anything that should show only when scripts run (forms.ts success panel), so nothing jumps
  // in later and nothing useless shows with JavaScript off.
  document.documentElement.classList.add("js");
  // Shared screen: the Hansen's screen ([data-vt-work]) is shared between the homepage and the case study only when it
  // is on screen on arrival (a back navigation can restore a scrolled page); src/scripts/shared-screen.ts checks the
  // page being left.
  addEventListener("pagereveal", function (e) {
    var el = document.querySelector("[data-vt-work]");
    var act = e.activation;
    if (!el || !act || !act.from) return;
    var from = new URL(act.from.url).pathname.replace(/\/$/, "") || "/";
    var here = location.pathname.replace(/\/$/, "") || "/";
    var pair =
      (from === "/" && here.indexOf("/work/hansens-excavating") === 0) ||
      (here === "/" && from.indexOf("/work/hansens-excavating") === 0);
    var r = el.getBoundingClientRect();
    if (!pair || r.bottom <= 0 || r.top >= innerHeight) {
      el.style.viewTransitionName = "none";
      setTimeout(function () {
        el.style.removeProperty("view-transition-name");
      }, 1000);
    }
  });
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
