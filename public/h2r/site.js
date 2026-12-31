{
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const all = (s, r = document) => [...r.querySelectorAll(s)];

  // One employee: the switches follow what HR records
  const stages = [
    { say: "James joins. Access switches on.", job: "Sales associate", team: "Sales", status: "Starting", on: [1, 1, 1, 1, 0] },
    { say: "James changes team. Access follows.", job: "Marketing manager", team: "Marketing", status: "Active", on: [1, 1, 1, 0, 1] },
    { say: "James leaves. Access switches off.", job: "Marketing manager", team: "Marketing", status: "Left", on: [0, 0, 0, 0, 0] },
  ];
  all(".scene").forEach((scene) => {
    const buttons = all("[data-go]", scene), hold = scene.querySelector(".hold");
    let now = 0, seen = false;
    const show = (i) => {
      now = i; const s = stages[i]; scene.dataset.stage = i;
      all("[data-t]", scene).forEach((e) => { const d = e.closest("dd"); if (d) { d.classList.remove("new"); void d.offsetWidth; d.classList.toggle("new", e.textContent !== s[e.dataset.t]); } e.textContent = s[e.dataset.t]; });
      all(".sw", scene).forEach((e, n) => setTimeout(() => { if (now !== i) return; e.classList.toggle("on", !!s.on[n]); e.textContent = s.on[n] ? "On" : "Off"; }, calm ? 0 : 350 + n * 170));
      buttons.forEach((b, n) => b.setAttribute("aria-pressed", n === i));
    };
    const pause = (p) => { scene.classList.toggle("paused", p); hold.setAttribute("aria-label", p ? "Play animation" : "Pause animation"); };
    buttons.forEach((b, i) => b.addEventListener("click", () => { pause(true); show(i); }));
    hold.addEventListener("click", () => pause(!scene.classList.contains("paused")));
    if (calm) { hold.hidden = true; return; }
    new IntersectionObserver((e) => (seen = e[0].isIntersecting)).observe(scene);
    setInterval(() => { if (seen && !scene.classList.contains("paused")) show((now + 1) % 3); }, 4200);
  });

  // Drop-down menus: hover, tap or keyboard
  all(".bar button").forEach((b) => {
    const li = b.parentNode, mouse = matchMedia("(hover: hover)").matches, set = (o) => b.setAttribute("aria-expanded", o);
    b.addEventListener("click", () => { const o = b.getAttribute("aria-expanded") === "false"; all(".bar button").forEach((x) => x.setAttribute("aria-expanded", false)); set(o); });
    if (mouse) { li.addEventListener("mouseenter", () => set(true)); li.addEventListener("mouseleave", () => set(false)); }
    li.addEventListener("focusout", (e) => { if (li.contains(e.relatedTarget) === false) set(false); });
    li.addEventListener("keydown", (e) => { if (e.key === "Escape") { set(false); b.focus(); } });
  });

  // Movement on scroll
  if (!calm) {
    document.documentElement.classList.add("mo");
    const watch = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      watch.unobserve(e.target); e.target.classList.add("in");
      all("[data-count]", e.target).forEach((n) => { const end = +n.dataset.count, t0 = performance.now(); const tick = (t) => { const p = Math.min(1, (t - t0) / 1500); n.textContent = Math.round(end * (1 - (1 - p) ** 3)); if (p < 1) requestAnimationFrame(tick); }; requestAnimationFrame(tick); });
      all(".sw[data-off]", e.target).forEach((s) => setTimeout(() => { s.classList.remove("on"); s.textContent = "Off"; }, 900));
    }), { rootMargin: "0px 0px -9% 0px" });
    all("section:not(.top) h2, .cost li, .plat > *, .nums > div, .gains > *, .groups > div, .story, .pair figure, blockquote, .badges img, .cash, .track, .net, .leave li, .grid li, .maps li, .desk, .inc li, .faq details, .facts p, .believe li, .mx > *, .ask > *").forEach((e) => {
      e.classList.add("rv"); e.style.setProperty("--d", Math.min(5, [...e.parentNode.children].indexOf(e))); watch.observe(e);
    });
    all(".sw[data-off]").forEach((s) => { s.classList.add("on"); s.textContent = "On"; });
    const rows = all(".rows ul");
    const slide = () => rows.forEach((r, i) => { const b = r.parentNode.getBoundingClientRect(); if (b.bottom > 0 && b.top < innerHeight) { const p = 1 - b.bottom / (innerHeight + b.height), over = Math.max(0, r.scrollWidth - innerWidth + 40); r.style.setProperty("--x", (i ? p - 1 : -p) * over + (i ? 144 : 0)); } });
    addEventListener("scroll", () => requestAnimationFrame(slide), { passive: true }); addEventListener("hashchange", slide); slide();
  }

  // Find an HR system
  all("#find").forEach((f) => f.addEventListener("input", () => {
    const q = f.value.trim().toLowerCase(); let n = 0;
    all("[data-name]").forEach((t) => { const hit = t.dataset.name.toLowerCase().includes(q); t.hidden = !hit; n += hit; if (hit) t.classList.add("in"); });
    document.querySelector(".found").textContent = !q ? "" : n ? `${n} found` : "Not listed here. Talk to us and we’ll check it with you.";
  }));

  // Price estimate
  all("#people").forEach((num) => {
    const range = document.querySelector("#slide"), out = document.querySelector("#total");
    const set = (v) => { out.textContent = "$" + (Math.max(0, Math.round(+v || 0)) * 5).toLocaleString("en-US"); };
    num.addEventListener("input", () => { range.value = num.value; set(num.value); });
    range.addEventListener("input", () => { num.value = range.value; set(range.value); });
  });

  // Contact: opens a ready-written email
  all("#ask").forEach((f) => f.addEventListener("submit", (e) => {
    e.preventDefault(); const v = (i) => document.getElementById(i).value.trim() || "Not sure yet";
    location.href = `mailto:${f.dataset.to}?subject=${encodeURIComponent("Hire2Retire")}&body=${encodeURIComponent(`Hello,\n\nI would like to talk about Hire2Retire.\n\nHR system: ${v("hr")}\nIdentity platform: ${v("idp")}\nEmployees: ${v("size")}\n`)}`;
  }));
}

// New sections: movement on scroll
if (document.documentElement.classList.contains("mo")) {
  const see = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { see.unobserve(e.target); e.target.classList.add("in"); } }), { rootMargin: "0px 0px -9% 0px" });
  document.querySelectorAll(".mr").forEach((e) => see.observe(e));
}

// Swipe logos: finger, trackpad or mouse drag, in an endless loop
document.querySelectorAll(".rows ul").forEach((r, i) => {
  const first = [...r.children], calm = matchMedia("(prefers-reduced-motion: reduce)").matches; let ready = false, held = false, touch = false, rest, last = scrollY, vx = 0, px = 0;
  for (let n = 0; n < 2; n++) first.forEach((t) => { const c = t.cloneNode(true); c.setAttribute("aria-hidden", "true"); r.append(c); });
  r.tabIndex = 0; r.setAttribute("aria-label", "HR systems, scroll sideways for more");
  const set = () => r.children[first.length].offsetLeft - r.children[0].offsetLeft;
  const loop = () => { const w = set(); if (w && r.scrollLeft < w * .5) r.scrollLeft += w; else if (w && r.scrollLeft > w * 1.5) r.scrollLeft -= w; };
  new ResizeObserver(() => { if (ready || set() === 0) return; ready = true; r.scrollLeft = set() + i * 108; }).observe(r);
  r.addEventListener("scroll", () => { clearTimeout(rest); rest = setTimeout(() => { if (held || touch) return; loop(); }, 140); }, { passive: true });
  r.addEventListener("touchstart", () => { touch = true; }, { passive: true });
  ["touchend", "touchcancel"].forEach((k) => r.addEventListener(k, () => { touch = false; clearTimeout(rest); rest = setTimeout(loop, 700); }, { passive: true }));
  r.addEventListener("pointerdown", (e) => { if (e.pointerType === "mouse" && e.button === 0) { held = true; px = e.clientX; vx = 0; r.setPointerCapture(e.pointerId); r.classList.add("held"); } });
  r.addEventListener("pointermove", (e) => { if (held) { vx = px - e.clientX; px = e.clientX; r.scrollLeft += vx; loop(); } });
  const drop = () => { if (held === false) return; held = false; r.classList.remove("held"); const glide = () => { if (held || calm || Math.abs(vx) < .5) return; r.scrollLeft += vx; vx *= .94; loop(); requestAnimationFrame(glide); }; glide(); };
  r.addEventListener("pointerup", drop); r.addEventListener("pointercancel", drop);
  addEventListener("scroll", () => { const d = scrollY - last; last = scrollY; if (calm || held || touch || Math.abs(d) > 300) return; const b = r.getBoundingClientRect(); if (b.height && b.bottom > 0 && b.top < innerHeight) r.scrollLeft += d * (i ? -.35 : .35); }, { passive: true });
});

// Extra pages: movement on scroll and the savings calculator
if (document.documentElement.classList.contains("mo")) {
  const look = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { look.unobserve(e.target); e.target.classList.add("in"); } }), { rootMargin: "0px 0px -6% 0px" });
  document.querySelectorAll(".ex > *").forEach((e) => { e.classList.add("rv"); e.style.setProperty("--d", [...e.parentNode.children].indexOf(e)); look.observe(e); });
}
document.querySelectorAll("#roi").forEach((box) => {
  const get = (k) => Math.max(0, +box.querySelector(`[type=number][data-roi=${k}]`).value || 0), put = (k, v) => { box.querySelector(`[data-out=${k}]`).textContent = "$" + Math.round(v).toLocaleString("en-US"); };
  box.addEventListener("input", (e) => { box.querySelectorAll(`[data-roi=${e.target.dataset.roi}]`).forEach((i) => { if (i === e.target) return; i.value = e.target.value; }); const now = get("people") * get("hours") * get("rate"); put("now", now); put("then", now * .4); put("save", now * .6); });
});

// Footer lists: always open on a computer, tap to open on a phone
{
  const small = matchMedia("(max-width: 48rem)"), lists = document.querySelectorAll(".ft details");
  const fit = () => lists.forEach((d) => { d.open = !small.matches; d.firstElementChild.tabIndex = small.matches ? 0 : -1; });
  small.addEventListener("change", fit); fit();
}
