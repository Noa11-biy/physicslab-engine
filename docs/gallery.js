// Les boucles de simulation ne jouent que lorsqu'elles sont à l'écran ; un bouton les arrête. Un clic agrandit une image.
(function () {
  const videos = [...document.querySelectorAll("main video")];
  const toggles = [...document.querySelectorAll("button.motion")];
  const dialog = document.getElementById("zoom");
  const onScreen = new Set();
  let paused = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function update() {
    for (const v of videos) {
      if (!paused && onScreen.has(v)) v.play().catch(() => {});
      else v.pause();
    }
    for (const t of toggles) t.textContent = paused ? t.dataset.play : t.dataset.pause;
    dispatchEvent(new CustomEvent("motion", { detail: !paused }));
  }
  const observer = new IntersectionObserver((entries) => {
    for (const e of entries) e.isIntersecting ? onScreen.add(e.target) : onScreen.delete(e.target);
    update();
  });
  videos.forEach((v) => observer.observe(v));
  toggles.forEach((t) => t.addEventListener("click", () => { paused = !paused; update(); }));

  document.querySelectorAll("button.zoom").forEach((button) =>
    button.addEventListener("click", () => {
      const copy = button.firstElementChild.cloneNode(true);
      copy.removeAttribute("loading");
      if (copy.tagName === "VIDEO") { copy.controls = true; copy.muted = true; copy.autoplay = !paused; }
      dialog.querySelector("div").replaceChildren(copy);
      dialog.showModal();
    }));
  dialog.addEventListener("click", (event) => { if (event.target === dialog || event.target.closest("form")) dialog.close(); });
  dialog.addEventListener("close", () => dialog.querySelector("div").replaceChildren());
  update();
})();
