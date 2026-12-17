// Cuve à ondes : deux sources en phase ; chaque point additionne les deux ondes. Clic, glisser ou flèches pour déplacer.
(function () {
  const canvas = document.getElementById("tank");
  const context = canvas.getContext("2d");
  // en plein fond : la grille suit les proportions de la zone, pour que les ondes restent rondes
  let width, height, image;
  const sources = [{}, {}];
  // au hasard à chaque visite, une de chaque côté : le titre occupe le milieu. Tirées une seule fois, gardées au redimensionnement.
  const between = (low, high) => low + Math.random() * (high - low);
  const start = [{ x: between(0.05, 0.22), y: between(0.15, 0.75) }, { x: between(0.78, 0.95), y: between(0.15, 0.75) }];
  function resize() {
    width = canvas.width = canvas.clientWidth < 700 ? 240 : 420;
    height = canvas.height = Math.max(1, Math.round(width * canvas.clientHeight / canvas.clientWidth));
    image = context.createImageData(width, height);
  }
  resize();
  let active = 0, time = 0, visible = true, held = false;
  let running = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  // dérive lente autour du point de départ : la figure d'interférences se transforme d'elle-même
  const phase = start.map(() => Math.random() * 6.3);
  const drift = (i) => ({ x: 0.04 * Math.sin(0.031 * time + phase[i]), y: 0.09 * Math.sin(0.023 * time + 2 * phase[i]) });
  const clamp = (v, max) => Math.max(4, Math.min(max - 4, v));

  function draw() {
    start.forEach((s, i) => {
      const d = drift(i);
      sources[i] = { x: clamp(width * (s.x + d.x), width), y: clamp(height * (s.y + d.y), height) };
    });
    const data = image.data;
    let i = 0;
    for (let y = 0; y < height; y++)
      for (let x = 0; x < width; x++, i += 4) {
        let u = 0;
        for (const s of sources) {
          const r = Math.hypot(x - s.x, y - s.y);
          u += Math.sin(0.34 * r - time) / Math.sqrt(1 + r / 18);
        }
        const t = Math.max(0, Math.min(1, 0.5 + 0.34 * u)), c = t * t;
        data[i] = 8 + 215 * c * t;
        data[i + 1] = 22 + 218 * c;
        data[i + 2] = 44 + 208 * t;
        data[i + 3] = 255;
      }
    context.putImageData(image, 0, 0);
    context.fillStyle = "#fff";
    for (const s of sources) {
      context.beginPath();
      context.arc(s.x, s.y, 4, 0, 7);
      context.fill();
    }
  }

  function place(x, y) {
    const d = drift(active);   // la dérive repart de là où la source est posée, sans saut
    start[active] = { x: clamp(x, width) / width - d.x, y: clamp(y, height) / height - d.y };
    if (!running) draw();
  }
  function point(event) {
    const box = canvas.getBoundingClientRect();
    return [(event.clientX - box.left) * width / box.width, (event.clientY - box.top) * height / box.height];
  }
  canvas.addEventListener("pointerdown", (event) => {
    const [x, y] = point(event);
    const d = sources.map((s) => Math.hypot(s.x - x, s.y - y));
    active = d[0] <= d[1] ? 0 : 1;
    held = true;
    canvas.setPointerCapture(event.pointerId);
    place(x, y);
  });
  canvas.addEventListener("pointermove", (event) => held && place(...point(event)));
  canvas.addEventListener("pointerup", () => (held = false));
  canvas.addEventListener("pointercancel", () => (held = false));
  canvas.addEventListener("keydown", (event) => {
    const step = { ArrowLeft: [-6, 0], ArrowRight: [6, 0], ArrowUp: [0, -6], ArrowDown: [0, 6] }[event.key];
    if (event.key === "Enter" || event.key === " ") active = 1 - active;
    else if (step) place(sources[active].x + step[0], sources[active].y + step[1]);
    else return;
    event.preventDefault();
  });

  addEventListener("resize", () => { resize(); draw(); });
  new IntersectionObserver((entries) => (visible = entries[0].isIntersecting)).observe(canvas);
  draw();
  addEventListener("motion", (event) => (running = event.detail));   // les boutons d'animation de la page
  (function frame() {
    if (running && visible) {
      time += 0.12;
      draw();
    }
    requestAnimationFrame(frame);
  })();
})();
