/**
 * The step animation on the Automations page (HeroAutomation.astro, `demo` prop). When the graph comes into view it
 * plays one enquiry through the six steps once: steps not reached yet fade back, the current one gets a gold ring, and
 * "Quote request" turns gold once sorted. About 4.5 seconds in all, then the graph settles back to its normal state.
 * Visual only: the ordered list already carries the steps, so nothing is announced and focus never moves.
 * Reduced motion: it doesn't play.
 */
const fig = document.querySelector<HTMLElement>("[data-auto-demo]");

if (fig && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const nodes = [...fig.querySelectorAll<HTMLElement>("[data-node]")];
  // How long each step holds; "You approve" (4) a little longer. 6 steps plus the pause before: under 5 seconds.
  const hold = [0, 650, 650, 650, 1000, 650, 750];

  const show = (step: number) => {
    fig.toggleAttribute("data-sorted", step >= 2 && step <= 6);
    for (const n of nodes) {
      const i = Number(n.dataset.node);
      n.dataset.state = step === 0 ? "" : i < step ? "done" : i === step ? "now" : "next";
    }
    if (step >= 1 && step <= 6) window.setTimeout(() => show(step === 6 ? 0 : step + 1), hold[step]);
  };

  const io = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      // A short pause, so a first view's settle (motion.css) finishes before the steps play.
      window.setTimeout(() => show(1), 300);
    },
    { threshold: 0.6 },
  );
  io.observe(fig.querySelector(".graph") ?? fig);
}

export {};
