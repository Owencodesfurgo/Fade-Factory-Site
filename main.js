/* =========================================================
   FADE FACTORY
   Desktop gets the full cinematic version. Phones and tablets
   ("lite") get the same look with lighter, transform-only motion.
   ========================================================= */
(() => {
  const root = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const mq = q => window.matchMedia(q).matches;
  const reduce = mq("(prefers-reduced-motion: reduce)");
  const lite = mq("(max-width: 900px), (hover: none)");
  const finePointer = mq("(hover: hover) and (pointer: fine)");
  const hasGsap = !!(window.gsap && window.ScrollTrigger);
  const motion = !reduce && hasGsap;

  const loader = $(".loader");
  const video = $(".hero__video");
  const filmBtn = $(".hero__film");
  let userPaused = false;
  let sources = null;

  if (mq("(max-width: 700px)")) video.poster = "media/hero-mobile-poster.jpg";

  if (!motion) {
    root.classList.add("no-motion");
    loader.classList.add("is-gone");
    if (reduce) {
      video.pause();
      sources = $$("source", video);
      sources.forEach(s => s.remove());
      video.load();
      filmBtn.setAttribute("aria-pressed", "true");
      $(".hero__film-text", filmBtn).textContent = "Play film";
    }
  }

  $$(".year").forEach(el => { el.textContent = new Date().getFullYear(); });

  /* ---------- Letters ---------- */
  function splitLetters(el) {
    const nodes = [...el.childNodes];
    el.textContent = "";
    nodes.forEach(n => {
      if (n.nodeType === 3) {
        [...n.textContent].forEach(c => {
          const s = document.createElement("span");
          s.className = "ch";
          s.textContent = c;
          el.append(s);
        });
      } else {
        n.classList.add("ch");
        el.append(n);
      }
    });
  }
  $$(".hero__word, .fit__word").forEach(splitLetters);
  $$(".loader__word .clip > span").forEach(splitLetters);

  /* ---------- Wordmarks that fill the width exactly ---------- */
  function fit(el, wordSel) {
    const words = $$(wordSel, el);
    const stacked = getComputedStyle(el).flexDirection === "column";
    el.style.setProperty("--fit", "100px");
    const widths = words.map(w => w.scrollWidth);
    const need = stacked ? Math.max(...widths) : widths.reduce((a, b) => a + b, 0) + 18;
    const ps = getComputedStyle(el.parentElement);
    const avail = el.parentElement.clientWidth - parseFloat(ps.paddingLeft) - parseFloat(ps.paddingRight);
    el.style.setProperty("--fit", `${Math.floor((100 * avail) / need * 0.995)}px`);
  }
  const fitAll = () => {
    fit($(".hero__title"), ".hero__word");
    fit($(".footer__mark"), ".fit__word");
  };
  fitAll();
  if (document.fonts) {
    document.fonts.ready.then(fitAll);
    document.fonts.addEventListener("loadingdone", fitAll);
  }
  window.addEventListener("load", fitAll);
  let lastW = window.innerWidth;
  window.addEventListener("resize", () => {
    if (window.innerWidth === lastW) return; // ignore phone toolbar show/hide
    lastW = window.innerWidth;
    fitAll();
  });

  /* ---------- Film play / pause ---------- */
  function setFilm(play) {
    if (play) {
      if (sources) { sources.forEach(s => video.append(s)); sources = null; video.load(); }
      const p = video.play(); if (p) p.catch(() => {});
    } else video.pause();
    filmBtn.setAttribute("aria-pressed", String(!play));
    $(".hero__film-text", filmBtn).textContent = play ? "Pause film" : "Play film";
  }
  filmBtn.addEventListener("click", () => { userPaused = !video.paused; setFilm(video.paused); });

  /* ---------- Hours: clock, open status, split-flap board ---------- */
  // [opens, closes] in 24h, index 0 = Sunday. null = closed. CHANGE here if hours change.
  const HOURS = [[11, 16], null, [9, 19], [9, 19], [9, 19], [9, 19], [8, 17]];
  const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const h12 = h => `${((h + 11) % 12) + 1} ${h >= 12 ? "PM" : "AM"}`;
  const fmtFlap = h => `${((h + 11) % 12) + 1}${h >= 12 ? "PM" : "AM"}`;
  let today = -1;

  function tick() {
    const d = new Date();
    const time = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", hour: "numeric", minute: "2-digit" }).format(d);
    const parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", weekday: "short", hour: "numeric", minute: "numeric", hour12: false }).formatToParts(d);
    const get = t => parts.find(p => p.type === t).value;
    const day = DAYS.indexOf(get("weekday"));
    const now = (parseInt(get("hour"), 10) % 24) + parseInt(get("minute"), 10) / 60;
    today = day;

    const clock = $(".clock");
    clock.textContent = "";
    clock.append("Richmond", document.createElement("br"), time);

    let text = "", open = false;
    const t = HOURS[day];
    if (t && now >= t[0] && now < t[1]) { open = true; text = `Open now until ${h12(t[1])}`; }
    else {
      for (let i = 0; i < 8; i++) {
        const dd = (day + i) % 7, h = HOURS[dd];
        if (!h || (i === 0 && now >= h[0])) continue;
        text = `Closed. Opens ${i === 0 ? "today" : i === 1 ? "tomorrow" : DAYS[dd]} ${h12(h[0])}`;
        break;
      }
    }
    $$(".status").forEach(el => { el.textContent = text; });
    $$(".hero__status, .visit__status").forEach(el => el.classList.toggle("is-open", open));
    $$(".board__row").forEach(r => r.classList.toggle("is-today", +r.dataset.day === day));
  }

  // Build the board rows (Monday first). Each row is 13 tiles.
  const board = $(".board");
  const ORDER = [1, 2, 3, 4, 5, 6, 0];
  const rows = ORDER.map(d => {
    const h = HOURS[d];
    const s = h ? `${DAYS[d]} ${fmtFlap(h[0]).padStart(4)} ${fmtFlap(h[1]).padStart(4)}` : `${DAYS[d]}   CLOSED  `;
    return { day: d, text: s.toUpperCase().padEnd(13).slice(0, 13) };
  });
  const tiles = [];
  rows.forEach((r, ri) => {
    const row = document.createElement("div");
    row.className = "board__row";
    row.dataset.day = r.day;
    [...r.text].forEach((c, ci) => {
      const f = document.createElement("span");
      f.className = "flap" + (c === " " ? " blank" : "");
      f.textContent = c === " " ? "" : (motion ? "" : c);
      row.append(f);
      if (c !== " ") tiles.push({ el: f, final: c, steps: 4 + ci + ri * 2 });
    });
    board.append(row);
  });
  function flipBoard() {
    const CH = "ABCDEFGHIKLMNOPRSTUVWXYZ0123456789";
    let frame = 0;
    const id = setInterval(() => {
      frame++;
      let busy = false;
      tiles.forEach(t => {
        if (frame < t.steps) { t.el.textContent = CH[(Math.random() * CH.length) | 0]; busy = true; }
        else if (t.el.textContent !== t.final) t.el.textContent = t.final;
      });
      if (!busy) clearInterval(id);
    }, 55);
  }
  tick();
  setInterval(tick, 15000);

  /* ---------- Mobile menu ---------- */
  const burger = $(".burger");
  const panel = $("#menu");
  let lenis = null;
  function setMenu(open) {
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.style.overflow = open ? "hidden" : "";
    if (lenis) open ? lenis.stop() : lenis.start();
    if (open) {
      panel.hidden = false;
      requestAnimationFrame(() => requestAnimationFrame(() => panel.classList.add("is-open")));
      $(".nav").classList.remove("is-hidden");
    } else {
      panel.classList.remove("is-open");
      setTimeout(() => { if (!panel.classList.contains("is-open")) panel.hidden = true; }, 220);
    }
    dock.classList.toggle("is-menu", open);
    paintDock();
  }
  burger.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));
  $$("a", panel).forEach(a => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && burger.getAttribute("aria-expanded") === "true") { setMenu(false); burger.focus(); }
  });

  /* ---------- Sticky book bar (phones): after the hero, hidden near the booking section ---------- */
  const dock = $(".dock");
  let pastHero = false;
  const inView = new Set();
  function paintDock() {
    dock.classList.toggle("is-visible", pastHero && inView.size === 0 && !dock.classList.contains("is-menu"));
  }
  new IntersectionObserver(([e]) => { pastHero = !e.isIntersecting; paintDock(); }, { rootMargin: "0px 0px -40% 0px" }).observe($(".hero"));
  const endIO = new IntersectionObserver(es => {
    es.forEach(e => e.isIntersecting ? inView.add(e.target) : inView.delete(e.target));
    paintDock();
  });
  [$(".book"), $(".footer")].forEach(el => endIO.observe(el));

  if (!motion) return;

  /* =========================================================
     Motion
     ========================================================= */
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });

  if (!lite && window.Lenis) {
    lenis = new Lenis({ lerp: 0.1 });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  $$('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
    const target = $(a.getAttribute("href"));
    if (!target) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(target, { offset: -64, duration: 1.2 });
    else target.scrollIntoView({ behavior: "smooth" });
  }));

  /* ---------- Hero entrance ---------- */
  gsap.set(".hero__title .ch", { y: 0, yPercent: 105 });
  gsap.set(".hero__tag .line > span", { y: 0, yPercent: 110 });
  function heroIn(delay = 0) {
    gsap.timeline({ delay, defaults: { ease: "expo.out" } })
      .fromTo(".hero__media", { scale: 1.15 }, { scale: 1, duration: 2.2 }, 0)
      .fromTo(".hero__media", { opacity: 0 }, { opacity: 1, duration: 1.2, ease: "power2.out" }, 0)
      .to(".hero__title .ch", { yPercent: 0, duration: 1.2, stagger: 0.045 }, 0.15)
      .to(".hero__tag .line > span", { yPercent: 0, duration: 1.1, stagger: 0.08 }, 0.45)
      .fromTo(".hero__cta", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 1 }, 0.65)
      .fromTo([".nav", ".hero__labels"], { opacity: 0 }, { opacity: 1, duration: 1, ease: "power2.out" }, 0.8);
  }

  /* ---------- Preloader ---------- */
  if (root.classList.contains("seen")) {
    heroIn(0.1);
  } else {
    root.classList.add("is-loading");
    if (lenis) lenis.stop();
    window.scrollTo(0, 0);
    const count = $(".loader__count .n");
    const bar = $(".loader__bar");
    const progress = { v: 0 };
    const videoReady = new Promise(res => {
      if (video.readyState >= 3) return res();
      video.addEventListener("canplay", res, { once: true });
      setTimeout(res, 1200);
    });
    const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
    const tl = gsap.timeline();
    tl.from(".loader__word .ch", { yPercent: 110, duration: 0.9, ease: "expo.out", stagger: 0.04 }, 0.05)
      .to(progress, {
        v: 100, duration: 1.15, ease: "power2.inOut",
        onUpdate: () => {
          count.textContent = String(Math.round(progress.v)).padStart(3, "0");
          bar.style.transform = `scaleX(${progress.v / 100})`;
        }
      }, 0);
    Promise.all([videoReady, fontsReady, new Promise(r => tl.eventCallback("onComplete", r))]).then(() => {
      fitAll();
      const out = gsap.timeline({
        onComplete: () => {
          loader.classList.add("is-gone");
          root.classList.remove("is-loading");
          if (lenis) lenis.start();
          ScrollTrigger.refresh();
          try { sessionStorage.setItem("ff-seen", "1"); } catch (e) {}
        }
      });
      out.to(".loader__word .ch", { yPercent: -110, duration: 0.4, ease: "power3.in", stagger: 0.015 }, 0);
      // Phones slide the curtain up (transform only); desktop wipes it with a clip.
      if (lite) out.to(loader, { yPercent: -100, duration: 0.8, ease: "power4.inOut" }, 0.15);
      else out.to(loader, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.8, ease: "power4.inOut" }, 0.15);
      heroIn(0.4);
    });
  }

  /* ---------- Hero on scroll ---------- */
  const heroScroll = gsap.timeline({ scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: lite ? true : 0.4 } });
  if (!lite) heroScroll.to(".hero__video", { yPercent: 14, duration: 1, ease: "none" }, 0);
  heroScroll
    .to(".hero__title", { yPercent: -35, duration: 1, ease: "none" }, 0)
    .to(".hero__labels", { opacity: 0, duration: 0.3, ease: "none" }, 0)
    .to(".hero__row", { y: -40, opacity: 0, duration: 0.35, ease: "none" }, 0);

  ScrollTrigger.create({
    trigger: ".hero", start: "top top", end: "bottom top",
    onLeave: () => video.pause(),
    onEnterBack: () => { if (!userPaused) setFilm(true); }
  });

  /* ---------- Nav: solid after the hero, hides on the way down ---------- */
  const nav = $(".nav");
  ScrollTrigger.create({
    start: 0, end: "max",
    onUpdate: self => {
      const past = self.scroll() > window.innerHeight * 0.7;
      nav.classList.toggle("is-solid", past);
      if (burger.getAttribute("aria-expanded") !== "true") nav.classList.toggle("is-hidden", past && self.direction === 1);
    }
  });

  /* ---------- Marquee ---------- */
  const marquee = $(".marquee");
  const track = $(".marquee__track");
  [...track.children].forEach(n => track.append(n.cloneNode(true)));
  let half = track.scrollWidth / 2;
  window.addEventListener("resize", () => { half = track.scrollWidth / 2; });
  if (document.fonts) document.fonts.ready.then(() => { half = track.scrollWidth / 2; });
  let mx = 0, boost = 0, dir = 1, marqueeOn = false;
  new IntersectionObserver(([e]) => { marqueeOn = e.isIntersecting; }).observe(marquee);
  ScrollTrigger.create({
    onUpdate: self => {
      dir = self.direction;
      boost = Math.min(Math.abs(self.getVelocity()) / (lite ? 400 : 220), lite ? 6 : 14);
    }
  });
  gsap.ticker.add((time, delta) => {
    if (!marqueeOn) return;
    mx -= dir * (0.6 + boost) * (delta / 16.67);
    boost *= 0.92;
    if (mx <= -half) mx += half;
    if (mx > 0) mx -= half;
    track.style.transform = `translate3d(${mx.toFixed(1)}px,0,0)`;
  });

  /* ---------- Color floods (services and book) ---------- */
  function flood(section, layer) {
    if (lite) {
      gsap.fromTo(layer, { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: section, start: "top 95%", end: "top 30%", scrub: true } });
    } else {
      gsap.set(layer, { scaleY: 1, clipPath: "circle(0% at 50% 0%)" });
      gsap.to(layer, { clipPath: "circle(150% at 50% 0%)", ease: "none", scrollTrigger: { trigger: section, start: "top 90%", end: "top 10%", scrub: 0.6 } });
    }
  }
  flood(".services", ".services__flood");
  flood(".book", ".book__flood");

  /* ---------- Section heads: label, masked title, lead ---------- */
  $$(".head, .services__head, .book__inner").forEach(head => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: head, start: "top 80%", once: true }, defaults: { ease: "expo.out" } });
    const label = $(".head__label, .services__label, .book__inner > .mono", head);
    if (label) tl.from(label, { opacity: 0, x: -16, duration: 0.8 }, 0);
    tl.from($$(".mask > span", head), { yPercent: 110, duration: 1.2, stagger: 0.1 }, 0.05);
    const lead = $$(".head__lead, .services__lead, .book__sub, .visit__status", head);
    if (lead.length) tl.from(lead, { opacity: 0, y: 20, duration: 1 }, 0.35);
    const cta = $$(".services__book, .book__actions", head);
    if (cta.length) tl.from(cta, { opacity: 0, y: 12, duration: 0.9 }, 0.5);
  });

  /* ---------- Lists: rows, barbers, gallery, reviews ---------- */
  function batchIn(selector, vars = {}) {
    gsap.set(selector, { opacity: 0, y: 28 });
    ScrollTrigger.batch(selector, {
      start: "top 90%", once: true,
      onEnter: els => gsap.to(els, { opacity: 1, y: 0, duration: 0.9, ease: "expo.out", stagger: 0.08, overwrite: true, ...vars })
    });
  }

  if (lite) {
    batchIn(".menu__row");
    batchIn(".barber");
    batchIn(".tile");
    batchIn(".review");
  } else {
    $$(".menu__row").forEach(row => {
      gsap.timeline({ scrollTrigger: { trigger: row, start: "top 88%", once: true }, defaults: { ease: "expo.out" } })
        .from(row, { clipPath: "inset(0% 0% 100% 0%)", y: 24, duration: 1 }, 0)
        .from($(".menu__price", row), { xPercent: 30, opacity: 0, duration: 1 }, 0.1);
    });

    // Photos wipe up into their frames, then drift slower than the page.
    $$(".barber .frame, .tile .frame").forEach((frame, i) => {
      const img = $("img", frame);
      gsap.from(frame, { clipPath: "inset(100% 0% 0% 0%)", duration: 1.3, ease: "expo.out", scrollTrigger: { trigger: frame, start: "top 88%", once: true } });
      gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: 0.5 } });
    });
    $$(".barber").forEach(b => {
      gsap.from($$(".barber__tag, h3, .barber__meta, .barber__book", b), { opacity: 0, y: 16, duration: 0.9, ease: "expo.out", stagger: 0.06, scrollTrigger: { trigger: b, start: "top 70%", once: true } });
    });

    gsap.from(".review", { opacity: 0, y: 40, duration: 1.1, ease: "expo.out", stagger: 0.12, scrollTrigger: { trigger: ".reviews__grid", start: "top 80%", once: true } });
  }
  gsap.from(".review .stars i", { scale: 0.4, opacity: 0, duration: 0.5, ease: "back.out(3)", stagger: 0.04, scrollTrigger: { trigger: ".reviews__grid", start: "top 80%", once: true } });

  /* ---------- Hours board flips in once ---------- */
  ScrollTrigger.create({ trigger: board, start: "top 85%", once: true, onEnter: flipBoard });

  /* ---------- Footer wordmark rises ---------- */
  gsap.from(".footer__mark .ch", { yPercent: 100, duration: 1.1, ease: "expo.out", stagger: 0.04, scrollTrigger: { trigger: ".footer__mark", start: "top 95%", once: true } });

  /* ---------- Magnetic buttons (desktop only) ---------- */
  if (finePointer && !lite) {
    $$(".magnetic").forEach(btn => {
      const label = btn.firstElementChild;
      const xTo = gsap.quickTo(btn, "x", { duration: 0.5, ease: "power3.out" });
      const yTo = gsap.quickTo(btn, "y", { duration: 0.5, ease: "power3.out" });
      const lxTo = gsap.quickTo(label, "x", { duration: 0.5, ease: "power3.out" });
      const lyTo = gsap.quickTo(label, "y", { duration: 0.5, ease: "power3.out" });
      btn.addEventListener("pointermove", e => {
        const r = btn.getBoundingClientRect();
        const x = e.clientX - (r.left + r.width / 2), y = e.clientY - (r.top + r.height / 2);
        xTo(x * 0.3); yTo(y * 0.4); lxTo(x * 0.12); lyTo(y * 0.15);
      });
      btn.addEventListener("pointerleave", () => gsap.to([btn, label], { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.4)" }));
    });
  }

  if (document.fonts) document.fonts.ready.then(() => ScrollTrigger.refresh());
  window.addEventListener("load", () => ScrollTrigger.refresh());
})();
