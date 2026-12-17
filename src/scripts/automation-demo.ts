/**
 * The automation demo on the Automations page (HeroAutomation.astro, `demo` prop). One made-up enquiry plays through
 * the six steps. It starts on its own when the panel comes into view: steps 1 to 3 advance in under 5 seconds in all
 * (WCAG 2.2.2: content that changes by itself stops within 5 seconds), then step 4 waits for Approve or Edit; 5 and 6
 * follow, and Replay starts again. It sends nothing and stores nothing: every view is already in the HTML and this
 * only switches which one is shown.
 *
 * While it plays by itself it never moves focus or speaks: the live region and focus only follow the visitor's own
 * presses (Approve, Edit, Replay). Reduced motion: no autoplay; the panel opens at step 4 with steps 1 to 3 done, and
 * every later step switches instantly (the CSS drops the transitions).
 */
const fig = document.querySelector<HTMLElement>("[data-auto-demo]");

if (fig) {
  const views = fig.querySelector<HTMLElement>("[data-views]")!;
  const panel = fig.querySelector<HTMLElement>("[data-demo-panel]")!;
  const live = fig.querySelector<HTMLElement>("[data-live]")!;
  const nodes = [...fig.querySelectorAll<HTMLElement>("[data-node]")];
  const draft = fig.querySelector<HTMLTextAreaElement>("[data-draft]")!;
  const draftText = fig.querySelector<HTMLElement>("[data-draft-text]")!;
  const original = draft.value;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // How long steps 1, 2, 3 and 5 stay before moving on. 1 to 3 together stay under 5 seconds.
  const hold: Record<string, number> = { "1": 1700, "2": 1200, "3": 1800, "5": 2200 };
  let timer = 0;

  // Where focus goes when a step opens after a press: its first button if it has one, otherwise the panel itself.
  const stepFocus = (step: number) => views.querySelector<HTMLElement>(`[data-view="${step}"] button`);

  const show = (view: string, mode: "auto" | "user", focus?: HTMLElement | null) => {
    window.clearTimeout(timer);
    const step = view === "edit" ? 4 : Number(view);
    fig.dataset.step = String(step);
    fig.toggleAttribute("data-sorted", step >= 2);
    for (const n of nodes) {
      const i = Number(n.dataset.node);
      n.dataset.state = step === 0 ? "" : i < step ? "done" : i === step ? "now" : "next";
    }
    let say = "";
    for (const v of views.querySelectorAll<HTMLElement>("[data-view]")) {
      const on = v.dataset.view === view;
      v.classList.toggle("on", on);
      if (on) say = v.dataset.say ?? "";
    }
    if (mode === "user") {
      live.textContent = say;
      (focus ?? views).focus({ preventScroll: true });
    }
    const next = hold[view];
    if (next) timer = window.setTimeout(() => show(String(step + 1), mode, stepFocus(step + 1)), next);
  };

  const reset = () => {
    draft.value = original;
    draftText.textContent = original;
  };

  // Autoplay once, when most of the panel is on screen.
  const start = () => (reduced ? show("4", "auto") : show("1", "auto"));
  const io = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      start();
    },
    { threshold: 0.6 },
  );
  io.observe(panel);

  fig.addEventListener("click", (e) => {
    const act = (e.target as HTMLElement).closest<HTMLElement>("[data-act]")?.dataset.act;
    if (!act) return;
    io.disconnect();
    if (act === "replay") {
      reset();
      show(reduced ? "4" : "1", "user", reduced ? stepFocus(4) : undefined);
    } else if (act === "edit") {
      show("edit", "user", draft);
      draft.setSelectionRange(draft.value.length, draft.value.length);
    } else if (act === "approve") {
      draftText.textContent = draft.value.trim() || original;
      show("5", "user");
    }
  });
}

export {};
