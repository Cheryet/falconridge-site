/**
 * The automation demo on the Automations page (HeroAutomation.astro, `demo` prop). One made-up enquiry plays through
 * the six steps: steps 1 to 3 advance on their own, step 4 waits for Approve or Edit, then 5 and 6 follow and Replay
 * starts again. It sends nothing and stores nothing: every view is already in the HTML and this only switches which
 * one is shown. Each step is read out through a polite live region; focus stays inside the panel. Reduced motion:
 * the CSS drops the transitions, so each step switches instantly at the same pace.
 */
const fig = document.querySelector<HTMLElement>("[data-auto-demo]");

if (fig) {
  const views = fig.querySelector<HTMLElement>("[data-views]")!;
  const live = fig.querySelector<HTMLElement>("[data-live]")!;
  const nodes = [...fig.querySelectorAll<HTMLElement>("[data-node]")];
  const draft = fig.querySelector<HTMLTextAreaElement>("[data-draft]")!;
  const draftText = fig.querySelector<HTMLElement>("[data-draft-text]")!;
  const original = draft.value;
  // How long steps 1, 2, 3 and 5 stay before moving on: long enough to read the step, and for a screen reader to
  // finish it.
  const hold: Record<string, number> = { "1": 2600, "2": 1800, "3": 2600, "5": 2200 };
  let timer = 0;

  const show = (view: string, focus?: HTMLElement | null) => {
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
    live.textContent = say;
    (focus ?? views).focus({ preventScroll: true });
    const next = hold[view];
    if (next) timer = window.setTimeout(() => show(String(step + 1), stepFocus(step + 1)), next);
  };

  // Where focus goes when a step opens: its first button if it has one, otherwise the panel itself.
  const stepFocus = (step: number) => views.querySelector<HTMLElement>(`[data-view="${step}"] button`);

  fig.addEventListener("click", (e) => {
    const act = (e.target as HTMLElement).closest<HTMLElement>("[data-act]")?.dataset.act;
    if (!act) return;
    if (act === "play" || act === "replay") {
      draft.value = original;
      draftText.textContent = original;
      show("1");
    } else if (act === "edit") {
      show("edit", draft);
      draft.setSelectionRange(draft.value.length, draft.value.length);
    } else if (act === "approve") {
      draftText.textContent = draft.value.trim() || original;
      show("5");
    }
  });
}

export {};
