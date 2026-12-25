const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const svg = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const ICON = {
  Volume: svg('<path d="M4 9v6h4l5 4V5L8 9zM16.5 8.5a5 5 0 0 1 0 7M19 6a9 9 0 0 1 0 12"/>'),
  Brightness: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>'),
  Seek: svg('<path d="M3 12h18"/><circle cx="9" cy="12" r="3.5" fill="currentColor"/>'), "Next track": svg('<path d="M5 5v14l9-7zM18 5v14"/>'),
};
ICON["Previous track"] = svg('<path d="M19 5v14l-9-7zM6 5v14"/>');
function hud(el, name, v) {
  if (el.dataset.name !== name) { $(".ic", el).innerHTML = ICON[name]; $("p span", el).textContent = name; el.dataset.name = name; }
  const level = name === "Volume" || name === "Brightness";
  $("b", el).textContent = level ? Math.round(v * 100) + "%" : "";
  $("i", el).style.visibility = name.endsWith("track") ? "hidden" : "";
  $("u", el).style.width = v * 100 + "%";
}

/* Which edge a point on a pad belongs to, and how far along it is. */
function edgeAt(box, x, y, reach) {
  const px = clamp((x - box.left) / box.width), py = clamp((y - box.top) / box.height);
  const d = { r: (1 - px) * box.width, l: px * box.width, t: py * box.height, b: (1 - py) * box.height }, e = Object.keys(d).sort((a, b) => d[a] - d[b])[0];
  return d[e] < reach ? e : null;
}
const along = (box, e, x, y) => (e === "l" || e === "r" ? clamp(1 - ((y - box.top) / box.height - 0.22) / 0.56) : clamp(((x - box.left) / box.width - 0.22) / 0.56));
const NAMES = { r: "Volume", l: "Brightness", t: "Seek", b: "Next track" };

/* ---------- Hero: a pad whose grid feels the pointer ---------- */
(() => {
  const pad = $("#bigpad"), c = $("canvas", pad), g = c.getContext("2d"), h = $(".hud", pad), lit = { l: $(".l", pad), r: $(".r", pad), t: $(".t", pad), b: $(".b", pad) };
  let W, H, mx = -999, my = -999, heat = 0, trail = [], held = null, raf = 0;
  const set = (e, v) => { lit[e].style.setProperty("--v", v); hud(h, e === "b" && v < 0.5 ? "Previous track" : NAMES[e], v); };
  function size() { const r = devicePixelRatio || 1; W = pad.clientWidth; H = pad.clientHeight; c.width = W * Math.min(r, 2); c.height = H * Math.min(r, 2); g.setTransform(Math.min(r, 2), 0, 0, Math.min(r, 2), 0, 0); wake(); }
  function draw() {
    raf = 0; g.clearRect(0, 0, W, H); g.fillStyle = "#e4e8ff";
    trail = trail.filter((p) => (p.a -= 0.03) > 0);
    const pts = mx > -900 ? [{ x: mx, y: my, a: 1 }, ...trail] : trail;
    for (let y = 9; y < H; y += 13) for (let x = 9; x < W; x += 13) {
      let k = 0;
      for (const p of pts) { const d = Math.hypot(p.x - x, p.y - y); if (d < 130) k = Math.max(k, (1 - d / 130) * p.a); }
      const rim = clamp(Math.hypot((x / W - 0.5) / 0.5, (y / H - 0.36) / 0.62) - 0.62);
      const a = rim * 0.34 + k * 0.9;
      if (a < 0.03) continue;
      g.globalAlpha = Math.min(a, 1); g.beginPath(); g.arc(x, y, 0.9 + k * k * 3, 0, 7); g.fill();
    }
    if (trail.length) wake();
  }
  const wake = () => { raf ||= requestAnimationFrame(draw); };
  const move = (x, y) => { if (mx > -900) trail.push({ x: mx, y: my, a: 0.75 }); if (trail.length > 14) trail.shift(); mx = x; my = y; wake(); };
  let auto = !still, t0 = performance.now(), visible = true;
  pad.addEventListener("pointermove", (e) => { auto = false; const b = pad.getBoundingClientRect(); move(e.clientX - b.left, e.clientY - b.top); if (held) set(held, along(b, held, e.clientX, e.clientY)); });
  pad.addEventListener("pointerdown", (e) => { const b = pad.getBoundingClientRect(); held = edgeAt(b, e.clientX, e.clientY, 80); if (held) { pad.setPointerCapture(e.pointerId); $(".tip", pad).style.opacity = 0; set(held, along(b, held, e.clientX, e.clientY)); } });
  const up = () => { held = null; }; pad.addEventListener("pointerup", up); pad.addEventListener("pointercancel", up);
  pad.addEventListener("pointerleave", () => { mx = -999; wake(); });
  // Until someone touches it, a finger works the right and left edges on its own.
  function demo(now) {
    if (!auto) { if (mx > -900 && !pad.matches(":hover")) { mx = -999; wake(); } return; }
    if (visible) { const s = (now - t0) / 1000, e = Math.floor(s / 5) % 2 ? "l" : "r", v = 0.52 + 0.34 * Math.sin((s % 5) * 1.257 - 1.2); set(e, v); move(e === "r" ? W - 18 : 18, H * (0.22 + 0.56 * (1 - v))); }
    requestAnimationFrame(demo);
  }
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(pad);
  new ResizeObserver(size).observe(pad);
  set("l", 0.6); set("t", 0.35); set("b", 0.5); set("r", 0.6);
  if (auto) requestAnimationFrame(demo);
})();

/* ---------- Four edges, played by scrolling ---------- */
(() => {
  const scene = $(".scene"), stick = $(".stick"), arts = $$("article", scene), tabs = $$(".steps button"), scr = $(".screen"), h = $(".hud", scr), mini = $(".minipad"), dot = $(".dot"), lits = "rltb".split("").map((k) => $("." + k, mini)), order = "rltb";
  $(".keys").innerHTML = [15, 14, 14, 13, 12, 9].map((n, r) => `<div>${Array.from({ length: n }, (_, i) => `<b style="flex:${r === 5 && i === 4 ? 5 : (r && (i === 0 || i === n - 1)) ? 1.3 + r * 0.16 : 1}"></b>`).join("")}</div>`).join("");
  let song = 7, side = 0, last = -1;
  function play(i, v) {
    const e = order[i];
    lits.forEach((l, j) => l.classList.toggle("on", j === i)); lits[i].style.setProperty("--v", v);
    dot.style.left = e === "r" ? "97%" : e === "l" ? "3%" : 14 + 72 * v + "%"; dot.style.top = e === "t" ? "5%" : e === "b" ? "95%" : 14 + 72 * (1 - v) + "%";
    stick.style.setProperty("--gx", { r: "88%", l: "52%", t: "72%", b: "72%" }[e]); stick.style.setProperty("--gy", { r: "70%", l: "70%", t: "20%", b: "95%" }[e]);
    scr.style.setProperty("--b", 0.75);
    if (i === 1) scr.style.setProperty("--b", v);
    if (i === 2) scr.style.setProperty("--s", v);
    if (i === 3) { const s = v > 0.7 ? 1 : v < 0.3 ? -1 : 0; if (s !== side && s) { song = clamp(song + s, 1, 99); $(".song b").textContent = "Track " + String(song).padStart(2, "0"); scr.style.setProperty("--n", song); hud(h, s > 0 ? "Next track" : "Previous track", 1); } side = s; if (!s && last !== i) hud(h, "Next track", 1); }
    else hud(h, ["Volume", "Brightness", "Seek"][i], v);
    last = i;
  }
  function show(i) { arts.forEach((a, j) => a.classList.toggle("on", i === j)); tabs.forEach((b, j) => { b.setAttribute("role", "tab"); b.setAttribute("aria-selected", i === j); }); }
  const span = () => scene.offsetHeight - innerHeight;
  function scroll() {
    const p = clamp(-scene.getBoundingClientRect().top / span()) * 4, i = Math.min(3, Math.floor(p)), k = p - i;
    show(i); play(i, i === 3 ? clamp(0.5 + (k - 0.2) * 1.1) : i === 1 ? 0.75 - 0.6 * Math.sin(clamp(k * 1.1) * Math.PI) : clamp(0.25 + k * 0.7));
  }
  addEventListener("scroll", scroll, { passive: true }); addEventListener("resize", scroll);
  tabs.forEach((b, i) => b.addEventListener("click", () => scrollTo({ top: scene.offsetTop + span() * (i + 0.4) / 4, behavior: still ? "auto" : "smooth" })));
  let held = null; mini.style.touchAction = "none"; mini.style.cursor = "grab";
  mini.addEventListener("pointerdown", (e) => { const x = edgeAt(mini.getBoundingClientRect(), e.clientX, e.clientY, 40); if (x) { held = x; mini.setPointerCapture(e.pointerId); show(order.indexOf(x)); play(order.indexOf(x), along(mini.getBoundingClientRect(), x, e.clientX, e.clientY)); } });
  mini.addEventListener("pointermove", (e) => { if (held) play(order.indexOf(held), along(mini.getBoundingClientRect(), held, e.clientX, e.clientY)); });
  mini.addEventListener("pointerup", () => { held = null; }); mini.addEventListener("pointercancel", () => { held = null; });
  scroll();
})();

/* ---------- The box of edges and corners ---------- */
let toastTimer;
const toast = (m) => { const t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("on"), 1600); };
$$(".cell input").forEach((r) => {
  const paint = () => { r.style.setProperty("--p", r.value + "%"); const o = $("output", r.parentNode); if (o) o.textContent = r.value; };
  r.addEventListener("input", paint); paint();
  if (r.classList.contains("spring")) r.addEventListener("change", () => { if (Math.abs(r.value - 50) > 15) toast(r.value > 50 ? "Next track" : "Previous track"); r.value = 50; paint(); });
});
$$(".cell.c").forEach((b) => {
  const hit = () => { b.classList.add("hit"); setTimeout(() => b.classList.remove("hit"), 500); toast(b.dataset.toast); };
  b.addEventListener("dblclick", hit);
  b.addEventListener("keydown", (e) => { if (e.key === "Enter") hit(); });
});

$$(".marquee p").forEach((p, i) => { p.textContent = (["Volume  Zoom  Tabs  Seek  Brightness  ", "Mute  Macros  Desktops  Snap  Opacity  "][i]).repeat(6).replace(/  /g, "\u2002\u2002"); });

// On a touch screen there is no hover, so the row nearest the middle lights up.
if (!matchMedia("(hover: hover)").matches) { const o = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("on", e.isIntersecting)), { rootMargin: "-45% 0px -45% 0px" }); $$(".feel li").forEach((l) => o.observe(l)); }

/* ---------- The real app, with made-up data ---------- */
(() => {
  const fit = $(".fit");
  // The site forbids framing its pages, so the app's HTML is handed to the frame as text rather than as an address.
  const io = new IntersectionObserver(async ([e]) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    const f = document.createElement("iframe");
    f.title = "Advanced Trackpad's settings window";
    const html = await (await fetch("/advanced-trackpad/app/index.html")).text();
    f.srcdoc = html.replace(/(href|src)="/g, '$1="/advanced-trackpad/app/');
    fit.append(f);
    const size = () => { const small = fit.clientWidth < 840, k = small ? 1 : fit.clientWidth / 1120; f.style.width = (small ? fit.clientWidth : 1120) + "px"; f.style.height = (small ? 760 : 720) + "px"; f.style.transform = `scale(${k})`; };
    size(); new ResizeObserver(size).observe(fit);
  }, { rootMargin: "600px" });
  io.observe(fit);
})();
