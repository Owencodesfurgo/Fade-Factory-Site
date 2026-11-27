/* =========================================================
   FADE FACTORY
   ========================================================= */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const root = document.documentElement;
  root.classList.add("js"); // in case the inline script was blocked
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) root.classList.add("no-motion");

  /* ---------- Section color themes (blend as you scroll) ---------- */
  const THEMES = {
    espresso: { bg: "#17110d", fg: "#efe6da", accent: "#c69563", surface: "#211913" },
    walnut:   { bg: "#231912", fg: "#efe6da", accent: "#c99a6b", surface: "#2e221a" },
    cream:    { bg: "#ede3d4", fg: "#21170f", accent: "#8a5a33", surface: "#e3d6c3" },
    caramel:  { bg: "#b9875a", fg: "#1a120c", accent: "#1a120c", surface: "#a87a4f" }
  };
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const RGB = Object.fromEntries(Object.entries(THEMES).map(([k, t]) =>
    [k, Object.fromEntries(Object.entries(t).map(([n, v]) => [n, hex(v)]))]));
  const themed = $$("[data-theme]");
  const KEYS = ["bg", "fg", "accent", "surface"];
  let lastPaint = "";

  function paintTheme(vh) {
    let cur = structuredClone(RGB[themed[0].dataset.theme]);
    for (let i = 1; i < themed.length; i++) {
      const top = themed[i].getBoundingClientRect().top;
      const t = clamp((vh * 0.85 - top) / (vh * 0.6));
      if (t <= 0) break;
      const next = RGB[themed[i].dataset.theme];
      const e = t * t * (3 - 2 * t); // smoothstep
      KEYS.forEach(k => { cur[k] = cur[k].map((c, j) => lerp(c, next[k][j], e)); });
    }
    const css = KEYS.map(k => `--${k}:rgb(${cur[k].map(Math.round).join(",")})`).join(";");
    if (css !== lastPaint) { root.style.cssText = css; lastPaint = css; }
  }

  /* ---------- Hero: wordmark fades away, statement lights up ---------- */
  const hero = $(".hero");
  const stage = $(".hero__stage");
  const main = $(".hero__main");
  const wordmark = $(".wordmark");
  const statementWrap = $(".hero__statement");
  const facts = $(".facts");
  const statement = $("[data-words]");
  const words = statement.textContent.trim().split(/\s+/).map(w => {
    const s = document.createElement("span");
    s.className = "w";
    s.textContent = w;
    return s;
  });
  statement.textContent = "";
  words.forEach((s, i) => { statement.append(s); if (i < words.length - 1) statement.append(" "); });
  const wordO = words.map(() => -1);

  // load-in: the wordmark fades in from the bottom
  let loadF = reduce ? -0.45 : 1;
  const loadStart = performance.now() + 150;
  function loadTick(now) {
    const t = clamp((now - loadStart) / 1800);
    loadF = lerp(1, -0.45, 1 - Math.pow(1 - t, 3));
    requestUpdate();
    if (t < 1) requestAnimationFrame(loadTick);
  }

  function paintHero() {
    const dist = hero.offsetHeight - stage.offsetHeight;
    const p = dist > 0 ? clamp(-hero.getBoundingClientRect().top / dist) : 0;
    if (p >= 1 && hero.dataset.done === "1") return;
    hero.dataset.done = p >= 1 ? "1" : "0";

    const a = clamp(p / 0.3);
    wordmark.style.setProperty("--f", Math.max(loadF, lerp(-0.45, 1, a)).toFixed(3));
    const mo = 1 - clamp((p - 0.06) / 0.22);
    main.style.opacity = mo.toFixed(3);
    main.style.transform = `translate3d(0, ${(-a * 6).toFixed(2)}vh, 0) scale(${(1 - a * 0.05).toFixed(4)})`;
    main.style.pointerEvents = mo < 0.2 ? "none" : "";
    main.toggleAttribute("inert", mo < 0.2);

    const s = clamp((p - 0.24) / 0.12);
    statementWrap.style.opacity = s.toFixed(3);
    statementWrap.style.transform = `translate3d(0, ${((1 - s) * 40).toFixed(1)}px, 0)`;
    statementWrap.style.pointerEvents = s > 0.5 ? "auto" : "none";

    const q = clamp((p - 0.36) / 0.44);
    const n = words.length;
    words.forEach((w, i) => {
      const o = Math.round((0.16 + 0.84 * clamp((q * (n + 5) - i) / 5)) * 100) / 100;
      if (o !== wordO[i]) { w.style.setProperty("--o", o); wordO[i] = o; }
    });
    facts.style.setProperty("--facts", clamp((p - 0.8) / 0.12).toFixed(3));
    stage.style.setProperty("--light", (1 + p * 0.35).toFixed(3));
  }

  /* ---------- Your visit: sideways scroll ---------- */
  const visit = $(".visit");
  const track = $(".visit__track");
  const bar = $(".visit__bar");
  function sizeVisit() {
    if (reduce) return;
    const extra = Math.max(0, track.scrollWidth - window.innerWidth);
    visit.style.setProperty("--visit-h", `${extra + window.innerHeight * 1.35}px`);
  }
  function paintVisit() {
    const r = visit.getBoundingClientRect();
    const dist = visit.offsetHeight - window.innerHeight;
    if (r.top > window.innerHeight || r.bottom < 0) return;
    const p = clamp((clamp(-r.top / dist) - 0.08) / 0.84);
    const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
    const extra = Math.max(0, track.scrollWidth - window.innerWidth);
    track.style.transform = `translate3d(${(-extra * e).toFixed(1)}px, 0, 0)`;
    bar.style.setProperty("--vp", e.toFixed(3));
  }

  /* ---------- Reviews: cards stack ---------- */
  const cards = $$(".card");
  cards.forEach((c, i) => c.style.setProperty("--i", i));
  function paintCards() {
    for (let i = 0; i < cards.length - 1; i++) {
      const r = cards[i].getBoundingClientRect();
      const nextTop = cards[i + 1].getBoundingClientRect().top;
      const t = clamp((r.top + r.height - nextTop) / r.height);
      cards[i].style.transform = `scale(${(1 - t * 0.06).toFixed(4)})`;
    }
  }

  /* ---------- Nav + dock ---------- */
  const nav = $(".nav");
  const dock = $(".dock");
  function paintChrome() {
    const y = -hero.getBoundingClientRect().top; // works whatever element is scrolling
    nav.classList.toggle("is-scrolled", y > 20);
    dock.classList.toggle("is-visible", y > window.innerHeight * 0.9 && $("#book").getBoundingClientRect().top > window.innerHeight * 0.92);
  }

  /* ---------- Frame loop (only runs when something changed) ---------- */
  let queued = false;
  function update() {
    queued = false;
    const vh = window.innerHeight;
    paintTheme(vh);
    paintChrome();
    if (!reduce) { paintHero(); paintVisit(); paintCards(); }
  }
  function requestUpdate() { if (!queued) { queued = true; requestAnimationFrame(update); } }
  // Listen for scrolling on any element (capture), not only the window,
  // so it works when the page is embedded in a preview frame.
  document.addEventListener("scroll", requestUpdate, { passive: true, capture: true });
  window.addEventListener("scroll", requestUpdate, { passive: true });
  // Safety net: if no scroll events arrive at all, notice movement by position.
  let lastTop = null;
  (function watch() {
    const t = hero.getBoundingClientRect().top;
    if (t !== lastTop) { lastTop = t; requestUpdate(); }
    requestAnimationFrame(watch);
  })();
  window.addEventListener("resize", () => { sizeVisit(); requestUpdate(); });

  if (reduce) {
    words.forEach(w => w.style.setProperty("--o", 1));
    facts.style.setProperty("--facts", 1);
  }
  sizeVisit();
  update();
  window.addEventListener("load", () => { sizeVisit(); requestUpdate(); });
  if (document.fonts) document.fonts.ready.then(() => { sizeVisit(); requestUpdate(); });

  requestAnimationFrame(() => {
    document.body.classList.add("is-loaded");
    if (!reduce) requestAnimationFrame(loadTick);
  });

  /* ---------- Reveal on scroll ---------- */
  $$(".menu-list").forEach(list => $$(".reveal", list).forEach((el, i) => el.style.setProperty("--d", `${(i % 2) * 0.08}s`)));
  const reveals = $$(".reveal");
  if ("IntersectionObserver" in window && !reduce) {
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add("is-in");
      io.unobserve(e.target);
    }), { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add("is-in"));
  }

  /* ---------- Active nav link ---------- */
  const links = $$(".nav__links a");
  const spy = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) links.forEach(l => l.classList.toggle("is-active", l.hash === "#" + e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  links.forEach(l => { const t = $(l.hash); if (t) spy.observe(t); });

  /* ---------- Mobile menu ---------- */
  const burger = $(".burger");
  const menu = $("#menu");
  function setMenu(open) {
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.style.overflow = open ? "hidden" : "";
    if (open) {
      menu.hidden = false;
      requestAnimationFrame(() => menu.classList.add("is-open"));
    } else {
      menu.classList.remove("is-open");
      setTimeout(() => { if (!menu.classList.contains("is-open")) menu.hidden = true; }, 450);
    }
  }
  burger.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));
  $$("a", menu).forEach(a => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && burger.getAttribute("aria-expanded") === "true") { setMenu(false); burger.focus(); }
  });

  /* ---------- Open / closed status (Richmond time) ---------- */
  // [opens, closes] in 24h hours, index 0 = Sunday. null = closed.
  const HOURS = [[11, 16], null, [9, 19], [9, 19], [9, 19], [9, 19], [8, 17]];
  const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const fmt = h => `${((h + 11) % 12) + 1} ${h >= 12 ? "PM" : "AM"}`;
  function updateStatus() {
    const parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", weekday: "short", hour: "numeric", minute: "numeric", hour12: false }).formatToParts(new Date());
    const get = t => parts.find(p => p.type === t).value;
    const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
    const now = (parseInt(get("hour"), 10) % 24) + parseInt(get("minute"), 10) / 60;
    $$(".hours li").forEach(li => li.classList.toggle("is-today", +li.dataset.day === day));

    const status = $(".status");
    const text = $(".status__text");
    const today = HOURS[day];
    status.classList.remove("is-open", "is-closed");
    if (today && now >= today[0] && now < today[1]) {
      status.classList.add("is-open");
      text.textContent = `Open now until ${fmt(today[1])}`;
      return;
    }
    status.classList.add("is-closed");
    for (let i = 0; i < 8; i++) {
      const d = (day + i) % 7, h = HOURS[d];
      if (!h || (i === 0 && now >= h[0])) continue;
      text.textContent = `Closed now. Opens ${i === 0 ? "today" : i === 1 ? "tomorrow" : DAYS[d]} at ${fmt(h[0])}`;
      return;
    }
  }
  updateStatus();
  setInterval(updateStatus, 60000);

  $("#year").textContent = new Date().getFullYear();
})();
