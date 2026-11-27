/* =========================================================
   FADE FACTORY — interactions
   ========================================================= */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------- Loader → hero intro ---------- */
  document.body.classList.add("is-loading");
  const loader = $(".loader");
  let started = false;
  const start = () => {
    if (started) return;
    started = true;
    loader.classList.add("is-done");
    document.body.classList.remove("is-loading");
    document.body.classList.add("is-ready");
    countUp();
  };
  window.addEventListener("load", () => setTimeout(start, reduceMotion ? 0 : 900));
  setTimeout(start, 3000); // safety net if something loads slowly

  /* ---------- Year ---------- */
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Nav: scrolled state, hide on scroll down, progress bar ---------- */
  const nav = $(".nav");
  const progress = $(".progress");
  const mobileBar = $(".mobile-bar");
  const hero = $(".hero");
  let lastY = window.scrollY;
  let ticking = false;

  const onScroll = () => {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    nav.classList.toggle("is-scrolled", y > 30);
    const menuOpen = document.body.classList.contains("menu-open");
    nav.classList.toggle("is-hidden", !menuOpen && y > lastY && y > 400);
    mobileBar.classList.toggle("is-visible", y > hero.offsetHeight * 0.6);

    // subtle hero parallax
    if (!reduceMotion && y < window.innerHeight) {
      $(".hero__content").style.transform = `translateY(${y * 0.18}px)`;
      $(".hero__content").style.opacity = String(1 - y / (window.innerHeight * 1.1));
    }
    lastY = y;
    ticking = false;
  };
  window.addEventListener("scroll", () => {
    if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();

  /* ---------- Active nav link ---------- */
  const links = $$(".nav__links a");
  const sections = links.map(a => $(a.getAttribute("href"))).filter(Boolean);
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        links.forEach(l => l.classList.toggle("is-active", l.getAttribute("href") === "#" + e.target.id));
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach(s => spy.observe(s));

  /* ---------- Mobile menu ---------- */
  const burger = $(".burger");
  const menu = $(".mobile-menu");
  const setMenu = open => {
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.classList.toggle("is-open", open);
    menu.setAttribute("aria-hidden", String(!open));
    document.body.classList.toggle("menu-open", open);
    document.body.style.overflow = open ? "hidden" : "";
    if (open) nav.classList.remove("is-hidden");
  };
  burger.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));
  $$("a", menu).forEach(a => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

  /* ---------- Scroll reveal (staggered) ---------- */
  const revealEls = $$(".reveal");
  // stagger siblings inside grids
  $$(".services__grid, .features").forEach(group => {
    $$(".reveal", group).forEach((el, i) => el.style.setProperty("--d", `${(i % 4) * 0.08}s`));
  });
  if ("IntersectionObserver" in window && !reduceMotion) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const el = e.target;
          el.classList.add("is-in");
          io.unobserve(el);
          setTimeout(() => el.style.removeProperty("--d"), 1300); // keep hover snappy afterwards
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add("is-in"));
  }

  /* ---------- Count-up stats ---------- */
  function countUp() {
    $$("[data-count]").forEach(el => {
      const target = parseFloat(el.dataset.count);
      const decimals = parseInt(el.dataset.decimals || "0", 10);
      const fmt = n => n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
      if (reduceMotion) { el.textContent = fmt(target); return; }
      const dur = 1800;
      const t0 = performance.now() + 400;
      const step = now => {
        const p = Math.min(Math.max((now - t0) / dur, 0), 1);
        const eased = 1 - Math.pow(1 - p, 4);
        el.textContent = fmt(target * eased);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }

  /* ---------- Reviews: duplicate for seamless loop ---------- */
  const track = $(".reviews__track");
  if (track && !reduceMotion) {
    $$(".review", track).forEach(r => {
      const clone = r.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      track.appendChild(clone);
    });
  } else if (track) {
    track.style.flexWrap = "wrap";
    track.style.width = "auto";
    track.style.justifyContent = "center";
  }

  /* ---------- Live "Open now" status (Richmond time) ---------- */
  // [open, close] in 24h decimal hours. null = closed. Index 0 = Sunday.
  const HOURS = [[11, 16], null, [9, 19], [9, 19], [9, 19], [9, 19], [8, 17]];
  const fmtHour = h => {
    const hr = Math.floor(h), m = Math.round((h - hr) * 60);
    const ampm = hr >= 12 ? "PM" : "AM";
    return `${((hr + 11) % 12) + 1}${m ? ":" + String(m).padStart(2, "0") : ""} ${ampm}`;
  };
  const updateStatus = () => {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York", weekday: "short", hour: "numeric", minute: "numeric", hour12: false
    }).formatToParts(new Date());
    const get = t => parts.find(p => p.type === t).value;
    const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
    const now = (parseInt(get("hour"), 10) % 24) + parseInt(get("minute"), 10) / 60;

    $$(".hours__list li").forEach(li => li.classList.toggle("is-today", +li.dataset.day === day));

    const status = $(".status");
    const text = $(".status__text");
    const today = HOURS[day];
    if (today && now >= today[0] && now < today[1]) {
      status.className = "status reveal is-in is-open";
      text.textContent = `Open now · until ${fmtHour(today[1])}`;
    } else {
      // find next opening
      let label = "";
      for (let i = 0; i < 7; i++) {
        const d = (day + i) % 7;
        const h = HOURS[d];
        if (!h) continue;
        if (i === 0 && now < h[0]) { label = `today at ${fmtHour(h[0])}`; break; }
        if (i > 0) { label = `${i === 1 ? "tomorrow" : ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"][d]} at ${fmtHour(h[0])}`; break; }
      }
      status.className = "status reveal is-in is-closed";
      text.textContent = `Closed · opens ${label}`;
    }
  };
  updateStatus();
  setInterval(updateStatus, 60000);

  /* ---------- Desktop-only flourishes ---------- */
  if (finePointer && !reduceMotion) {
    // custom cursor
    const cursor = $(".cursor");
    let cx = 0, cy = 0, tx = 0, ty = 0;
    window.addEventListener("mousemove", e => { tx = e.clientX; ty = e.clientY; cursor.classList.add("is-active"); });
    document.addEventListener("mouseleave", () => cursor.classList.remove("is-active"));
    const loop = () => {
      cx += (tx - cx) * 0.2; cy += (ty - cy) * 0.2;
      cursor.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
      requestAnimationFrame(loop);
    };
    loop();
    $$("a, button, .service").forEach(el => {
      el.addEventListener("mouseenter", () => cursor.classList.add("is-hover"));
      el.addEventListener("mouseleave", () => cursor.classList.remove("is-hover"));
    });

    // magnetic buttons
    $$(".magnetic").forEach(btn => {
      btn.addEventListener("mousemove", e => {
        const r = btn.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        btn.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
      });
      btn.addEventListener("mouseleave", () => { btn.style.transform = ""; });
    });

    // 3D tilt + spotlight on service cards
    $$(".tilt").forEach(card => {
      card.addEventListener("mousemove", e => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        card.style.setProperty("--mx", `${px * 100}%`);
        card.style.setProperty("--my", `${py * 100}%`);
        card.style.transform = `perspective(900px) rotateX(${(0.5 - py) * 8}deg) rotateY(${(px - 0.5) * 8}deg) translateY(-4px)`;
      });
      card.addEventListener("mouseleave", () => { card.style.transform = ""; });
    });
  }
})();
