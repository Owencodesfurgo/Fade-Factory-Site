/* =========================================================
   FADE FACTORY: preloader + hero
   ========================================================= */
(() => {
  const root = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const hasGsap = !!(window.gsap && window.ScrollTrigger);

  const loader = $(".loader");
  const video = $(".hero__video");
  const filmBtn = $(".hero__film");
  const title = $(".hero__title");
  let userPaused = false;
  let sources = null; // set when the film is unloaded for reduced motion

  // Phones get the vertical poster frame.
  if (window.matchMedia("(max-width: 700px)").matches) video.poster = "media/hero-mobile-poster.jpg";

  // If motion is off or GSAP failed to load, show everything in its final state.
  if (reduce || !hasGsap) {
    root.classList.add("no-motion");
    loader.classList.add("is-gone");
    if (reduce) {
      // Don't autoplay: unload the film so the still poster shows until "Play film".
      video.pause();
      sources = [...video.querySelectorAll("source")];
      sources.forEach(s => s.remove());
      video.load();
      filmBtn.setAttribute("aria-pressed", "true");
      $(".hero__film-text", filmBtn).textContent = "Play film";
    }
  }

  /* ---------- Split words into letters for the reveals ---------- */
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
  $$(".hero__word").forEach(splitLetters);
  $$(".loader__word .clip > span").forEach(splitLetters);

  /* ---------- Make the wordmark fill the screen width exactly ---------- */
  function fitTitle() {
    const words = $$(".hero__word", title);
    const stacked = getComputedStyle(title).flexDirection === "column";
    title.style.setProperty("--fit", "100px");
    const widths = words.map(w => w.scrollWidth);
    const gap = stacked ? 0 : 18; // .18em at 100px
    const need = stacked ? Math.max(...widths) : widths.reduce((a, b) => a + b, 0) + gap;
    const avail = title.parentElement.clientWidth;
    title.style.setProperty("--fit", `${Math.floor((100 * avail) / need * 0.995)}px`);
  }
  fitTitle();
  if (document.fonts) {
    document.fonts.ready.then(fitTitle);
    document.fonts.addEventListener("loadingdone", fitTitle);
    document.fonts.load('400 100px "Anton"').then(fitTitle).catch(() => {});
  }
  window.addEventListener("load", fitTitle);
  window.addEventListener("resize", fitTitle);

  /* ---------- Film play / pause ---------- */
  function setFilm(play) {
    if (play) {
      if (sources) { sources.forEach(s => video.append(s)); sources = null; video.load(); }
      const p = video.play(); if (p) p.catch(() => {});
    }
    else video.pause();
    filmBtn.setAttribute("aria-pressed", String(!play));
    $(".hero__film-text", filmBtn).textContent = play ? "Pause film" : "Play film";
  }
  filmBtn.addEventListener("click", () => {
    userPaused = !video.paused;
    setFilm(video.paused);
  });

  /* ---------- Richmond clock and open status ---------- */
  const HOURS = [[11, 16], null, [9, 19], [9, 19], [9, 19], [9, 19], [8, 17]]; // Sun..Sat
  const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const h12 = h => `${((h + 11) % 12) + 1} ${h >= 12 ? "PM" : "AM"}`;
  function tick() {
    const d = new Date();
    const time = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", hour: "numeric", minute: "2-digit" }).format(d);
    const parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", weekday: "short", hour: "numeric", minute: "numeric", hour12: false }).formatToParts(d);
    const get = t => parts.find(p => p.type === t).value;
    const day = DAYS.indexOf(get("weekday"));
    const now = (parseInt(get("hour"), 10) % 24) + parseInt(get("minute"), 10) / 60;

    const clock = $(".clock");
    clock.textContent = "";
    clock.append("Richmond", document.createElement("br"), time);

    const wrap = $(".hero__status");
    const status = $(".status");
    const today = HOURS[day];
    if (today && now >= today[0] && now < today[1]) {
      wrap.classList.add("is-open");
      status.textContent = `Open now until ${h12(today[1])}`;
      return;
    }
    wrap.classList.remove("is-open");
    for (let i = 0; i < 8; i++) {
      const dd = (day + i) % 7, h = HOURS[dd];
      if (!h || (i === 0 && now >= h[0])) continue;
      status.textContent = `Closed. Opens ${i === 0 ? "today" : i === 1 ? "tomorrow" : DAYS[dd]} ${h12(h[0])}`;
      return;
    }
  }
  tick();
  setInterval(tick, 15000);

  if (reduce || !hasGsap) return;

  /* =========================================================
     Motion (GSAP + ScrollTrigger + Lenis)
     ========================================================= */
  gsap.registerPlugin(ScrollTrigger);

  // Smooth scroll, synced with ScrollTrigger. Touch scrolling stays native.
  let lenis = null;
  if (window.Lenis) {
    lenis = new Lenis({ lerp: 0.1 });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  $$('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
    const target = $(a.getAttribute("href"));
    if (!target) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(target, { offset: -72, duration: 1.2 });
    else target.scrollIntoView({ behavior: "smooth" });
  }));

  /* ---------- Hero entrance ---------- */
  function heroIn(delay = 0) {
    const tl = gsap.timeline({ delay, defaults: { ease: "expo.out" } });
    tl.fromTo(".hero__media", { scale: 1.18 }, { scale: 1, duration: 2.2 }, 0)
      .fromTo(".hero__media", { opacity: 0 }, { opacity: 1, duration: 1.2, ease: "power2.out" }, 0)
      .to(".hero__title .ch", { yPercent: 0, duration: 1.2, stagger: 0.045 }, 0.15)
      .to(".hero__tag .line > span", { yPercent: 0, duration: 1.1, stagger: 0.08 }, 0.45)
      .fromTo(".hero__cta", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 1 }, 0.65)
      .fromTo([".nav", ".hero__labels"], { opacity: 0 }, { opacity: 1, duration: 1, ease: "power2.out" }, 0.8);
    return tl;
  }
  // CSS starts letters at translateY(105%); clear that so GSAP owns the transform.
  gsap.set(".hero__title .ch", { y: 0, yPercent: 105 });
  gsap.set(".hero__tag .line > span", { y: 0, yPercent: 110 });

  /* ---------- Preloader ---------- */
  const seen = root.classList.contains("seen");
  if (seen) {
    heroIn(0.1);
  } else {
    root.classList.add("is-loading");
    if (lenis) lenis.stop();
    window.scrollTo(0, 0);

    const count = $(".loader__count .n");
    const progress = { v: 0 };
    const videoReady = new Promise(res => {
      if (video.readyState >= 3) return res();
      video.addEventListener("canplay", res, { once: true });
      setTimeout(res, 1200); // never wait on a slow connection
    });
    const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();

    const tl = gsap.timeline();
    tl.from(".loader__word .ch", { yPercent: 110, duration: 0.9, ease: "expo.out", stagger: 0.04 }, 0.05)
      .to(progress, {
        v: 100, duration: 1.15, ease: "power2.inOut",
        onUpdate: () => {
          count.textContent = String(Math.round(progress.v)).padStart(3, "0");
          gsap.set(".loader__bar", { scaleX: progress.v / 100 });
        }
      }, 0);

    Promise.all([videoReady, fontsReady, new Promise(r => tl.eventCallback("onComplete", r))]).then(() => {
      fitTitle();
      const out = gsap.timeline({
        onComplete: () => {
          loader.classList.add("is-gone");
          root.classList.remove("is-loading");
          if (lenis) lenis.start();
          try { sessionStorage.setItem("ff-seen", "1"); } catch (e) {}
        }
      });
      out.to(".loader__word .ch", { yPercent: -110, duration: 0.4, ease: "power3.in", stagger: 0.015 }, 0)
         .to(loader, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.8, ease: "power4.inOut" }, 0.15);
      heroIn(0.4);
    });
  }

  /* ---------- Hero on scroll: slow parallax, wordmark drifts up ---------- */
  gsap.timeline({
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
  })
    .to(".hero__video", { yPercent: 14, duration: 1, ease: "none" }, 0)
    .to(".hero__title", { yPercent: -35, duration: 1, ease: "none" }, 0)
    .to(".hero__labels", { opacity: 0, duration: 0.3, ease: "none" }, 0)
    .to(".hero__row", { y: -40, opacity: 0, duration: 0.35, ease: "none" }, 0);

  // Nav: solid once past the top of the hero, hides while scrolling down.
  const nav = $(".nav");
  ScrollTrigger.create({
    start: 80, end: "max",
    onUpdate: self => {
      nav.classList.toggle("is-solid", self.scroll() > window.innerHeight * 0.7);
      nav.classList.toggle("is-hidden", self.direction === 1 && self.scroll() > window.innerHeight * 0.7);
    },
    onLeaveBack: () => nav.classList.remove("is-solid", "is-hidden")
  });

  // Save battery: pause the film when the hero is off screen.
  ScrollTrigger.create({
    trigger: ".hero", start: "top top", end: "bottom top",
    onLeave: () => video.pause(),
    onEnterBack: () => { if (!userPaused) setFilm(true); }
  });

  /* ---------- Marquee: drifts left, speeds up and follows scroll direction ---------- */
  const marquee = $(".marquee");
  const track = $(".marquee__track");
  [...track.children].forEach(n => track.append(n.cloneNode(true)));
  let mx = 0, boost = 0, dir = 1, marqueeOn = true;
  new IntersectionObserver(([e]) => { marqueeOn = e.isIntersecting; }).observe(marquee);
  ScrollTrigger.create({
    onUpdate: self => {
      dir = self.direction;
      boost = Math.min(Math.abs(self.getVelocity()) / 220, 14);
    }
  });
  gsap.ticker.add((time, delta) => {
    if (!marqueeOn) return;
    const half = track.scrollWidth / 2;
    mx -= dir * (0.6 + boost) * (delta / 16.67);
    boost *= 0.92;
    if (mx <= -half) mx += half;
    if (mx > 0) mx -= half;
    track.style.transform = `translate3d(${mx}px,0,0)`;
  });

  /* ---------- Services: orange floods in, then the list is set ---------- */
  gsap.to(".services__flood", {
    clipPath: "circle(150% at 50% 0%)", ease: "none",
    scrollTrigger: { trigger: ".services", start: "top 90%", end: "top 10%", scrub: 0.6 }
  });
  gsap.timeline({
    scrollTrigger: { trigger: ".services__head", start: "top 75%", once: true },
    defaults: { ease: "expo.out" }
  })
    .from(".services__label", { opacity: 0, x: -16, duration: 0.8 }, 0)
    .from(".services__title .mask > span", { yPercent: 110, duration: 1.2, stagger: 0.1 }, 0.05)
    .from(".services__lead", { opacity: 0, y: 24, filter: "blur(4px)", duration: 1.1 }, 0.35)
    .from(".services__book", { opacity: 0, scale: 0.95, duration: 0.9 }, 0.5);

  $$(".menu__row").forEach(row => {
    gsap.timeline({
      scrollTrigger: { trigger: row, start: "top 88%", once: true },
      defaults: { ease: "expo.out" }
    })
      .from(row, { clipPath: "inset(0% 0% 100% 0%)", y: 24, duration: 1 }, 0)
      .from($(".menu__price", row), { xPercent: 30, opacity: 0, duration: 1 }, 0.1);
  });

  /* ---------- Magnetic Book button (desktop only) ---------- */
  if (finePointer) {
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
      btn.addEventListener("pointerleave", () => {
        gsap.to([btn, label], { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.4)" });
      });
    });
  }
})();
