// Opens and closes the left nav panel on small screens.
(() => {
  const btn = document.querySelector(".menu");
  const scrim = document.querySelector(".scrim");
  if (!btn || !scrim) return;
  const set = (open) => {
    document.body.classList.toggle("nav-open", open);
    btn.setAttribute("aria-expanded", String(open));
    scrim.hidden = !open;
  };
  btn.addEventListener("click", () => set(btn.getAttribute("aria-expanded") !== "true"));
  scrim.addEventListener("click", () => set(false));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") set(false); });
})();
