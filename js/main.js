/* Presbyterian Medical Board – shared site script (header, menus, footer, data, pages) */
(function () {
  "use strict";

  const CFG = window.PMBP_CONFIG || {};
  const PAGE = document.body.dataset.page || "home";
  const HOME = PAGE === "home" ? "" : "index.html"; // prefix for in-page links on the home page

  /* ================= Static data ================= */

  // The 17 UN Sustainable Development Goals with their official colours.
  const SDG_LIST = [
    [1, "No Poverty", "#E5243B"], [2, "Zero Hunger", "#DDA63A"], [3, "Good Health and Well-being", "#4C9F38"],
    [4, "Quality Education", "#C5192D"], [5, "Gender Equality", "#FF3A21"], [6, "Clean Water and Sanitation", "#26BDE2"],
    [7, "Affordable and Clean Energy", "#FCC30B"], [8, "Decent Work and Economic Growth", "#A21942"],
    [9, "Industry, Innovation and Infrastructure", "#FD6925"], [10, "Reduced Inequalities", "#DD1367"],
    [11, "Sustainable Cities and Communities", "#FD9D24"], [12, "Responsible Consumption and Production", "#BF8B2E"],
    [13, "Climate Action", "#3F7E44"], [14, "Life Below Water", "#0A97D9"], [15, "Life on Land", "#56C02B"],
    [16, "Peace, Justice and Strong Institutions", "#00689D"], [17, "Partnerships for the Goals", "#19486A"]
  ].map(([num, title, color]) => ({ num, title, color }));
  const SDG_BY_NUM = Object.fromEntries(SDG_LIST.map((s) => [s.num, s]));

  // Built-in fallback, used when the page is opened straight from disk (file://),
  // where browsers block fetch() of local JSON files.
  const FALLBACK = {
    events: [
      { title: "Free Eye Camp", date: "2027-01-20", location: "Christian Hospital, Taxila", hospital: "Christian Hospital Taxila", description: "Sample event: free eye screening and cataract assessment for the community. Replace with real events from the Taxila site." },
      { title: "Maternal Health Awareness Day", date: "2027-02-08", location: "Memorial Christian Hospital, Sialkot", hospital: "Memorial Christian Hospital Sialkot", description: "Sample event: prenatal care talks and free check-ups for expecting mothers." },
      { title: "Annual Board Meeting", date: "2026-11-15", location: "Presbyterian Church of Pakistan", hospital: "Presbyterian Medical Board", description: "Sample event: annual review of hospital operations and community health programs." }
    ],
    sdgs: [
      { number: 3, description: "General medicine, specialized eye care and blindness treatment, and community health programs across Punjab." },
      { number: 4, description: "Training of nurses, health workers and medical staff in our hospitals." },
      { number: 5, description: "Prenatal and maternal care that protects the health of women and mothers." },
      { number: 6, description: "Hygiene and sanitation awareness through community health outreach." },
      { number: 10, description: "Affordable care for poor and marginalized communities, regardless of faith or background." },
      { number: 17, description: "Long-standing ties with international partners such as the Presbyterian Church (USA)." }
    ]
  };

  /* ================= Helpers ================= */
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const stripHtml = (s) => { const d = document.createElement("div"); d.innerHTML = String(s || ""); return d.textContent || ""; };
  const truncate = (s, n) => (s.length > n ? s.slice(0, n).trimEnd() + "…" : s);
  const pick = (obj, keys) => { for (const k of keys || []) if (obj[k] != null && obj[k] !== "") return obj[k]; return ""; };
  const slugify = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const absUrl = (u) => {
    if (!u) return "";
    if (typeof u === "object") u = u.url || u.src || "";
    try { return new URL(u, CFG.remoteBaseUrl || window.location.href).href; } catch { return ""; }
  };
  const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const icon = {
    grid: '<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="currentColor"><circle cx="5" cy="5" r="2"/><circle cx="12" cy="5" r="2"/><circle cx="19" cy="5" r="2"/><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="12" cy="19" r="2"/><circle cx="19" cy="19" r="2"/></g></svg>',
    search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20 20l-4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    chevron: '<svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  /* ================= Header & footer ================= */
  function renderHeader() {
    const sdgItems = SDG_LIST.map((s) => `
      <a href="sdgs.html#sdg-${s.num}" class="sdg-item" role="menuitem">
        <span class="sdg-badge" style="--c:${s.color}">SDG-${s.num}</span><span>${esc(s.title)}</span>
      </a>`).join("");

    $("#site-header").outerHTML = `
    <div class="topbar">
      <div class="container topbar-inner">
        <span>✚ Serving Pakistan with compassionate care since 1886</span>
        <span class="topbar-right">Under the umbrella of the Presbyterian Church of Pakistan</span>
      </div>
    </div>
    <header class="header" id="header">
      <div class="container header-inner">
        <a href="index.html" class="brand">
          <img src="images/logo.png" alt="Presbyterian Medical Board Pakistan emblem" />
          <span class="brand-text"><strong>Presbyterian Medical Board</strong><small>Presbyterian Church of Pakistan</small></span>
        </a>
        <nav class="nav" id="nav" aria-label="Main navigation">
          <a href="${HOME || "index.html"}#home" class="nav-link" data-section="home">Home</a>
          <a href="${HOME}#about" class="nav-link" data-section="about">About</a>

          <div class="has-drop" data-section="hospitals">
            <button class="nav-link drop-toggle" aria-expanded="false" aria-haspopup="true">Hospitals ${icon.chevron}</button>
            <div class="dropdown" role="menu">
              <a href="${HOME}#hospitals" class="drop-link" role="menuitem"><strong>Christian Hospital, Taxila</strong><small>Est. 1920 · Eye care &amp; blindness treatment</small></a>
              <a href="${HOME}#hospitals" class="drop-link" role="menuitem"><strong>Memorial Christian Hospital, Sialkot</strong><small>Est. 1886 · 350-bed general hospital</small></a>
              <hr />
              <a href="${HOME}#institutions" class="drop-action" role="menuitem">${icon.grid}<span>Key Institutions</span></a>
            </div>
          </div>

          <div class="has-drop" data-section="events">
            <button class="nav-link drop-toggle" aria-expanded="false" aria-haspopup="true">Events ${icon.chevron}</button>
            <div class="dropdown events-drop" role="menu">
              <div id="navEvents" class="nav-events"><p class="drop-empty">Loading events…</p></div>
              <hr />
              <a href="events.html" class="drop-action accent" role="menuitem">${icon.grid}<span>All Events</span></a>
              <a href="events.html#search" class="drop-action" role="menuitem">${icon.search}<span>Events Search</span></a>
            </div>
          </div>

          <div class="has-drop mega" data-section="sdgs">
            <button class="nav-link drop-toggle" aria-expanded="false" aria-haspopup="true">SDGs ${icon.chevron}</button>
            <div class="dropdown sdg-mega" role="menu">
              <div class="sdg-cols">
                ${sdgItems}
                <a href="sdgs.html" class="sdg-item sdg-all" role="menuitem">${icon.grid}<span>All SDGs overview</span></a>
              </div>
            </div>
          </div>

          <a href="#contact" class="nav-link header-cta" data-section="contact">Contact Us</a>
        </nav>
        <button class="nav-toggle" id="navToggle" aria-label="Open menu" aria-expanded="false"><span></span><span></span><span></span></button>
      </div>
      <div class="scroll-progress" id="scrollProgress"></div>
    </header>`;
    document.body.insertAdjacentHTML("afterbegin", '<a class="skip-link" href="#main">Skip to content</a>');
  }

  function renderFooter() {
    $("#site-footer").outerHTML = `
    <footer class="footer" id="contact">
      <div class="container footer-grid">
        <div>
          <div class="brand footer-brand">
            <img src="images/logo.png" alt="" />
            <span class="brand-text"><strong>Presbyterian Medical Board</strong><small>Presbyterian Church of Pakistan</small></span>
          </div>
          <p>The healthcare governing body of the Presbyterian Church of Pakistan, overseeing historic missionary hospitals and community health programs.</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <ul>
            <li><a href="${HOME}#about">Overview &amp; Leadership</a></li>
            <li><a href="${HOME}#hospitals">Affiliated Hospitals</a></li>
            <li><a href="events.html">All Events</a></li>
            <li><a href="sdgs.html">All SDGs</a></li>
          </ul>
        </div>
        <div>
          <h4>Our Hospitals</h4>
          <ul><li>Christian Hospital, Taxila</li><li>Memorial Christian Hospital, Sialkot</li></ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            <li>Presbyterian Church of Pakistan</li>
            <li>Punjab, Pakistan</li>
            <li><a href="mailto:info@example.org">info@example.org</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom"><div class="container">&copy; ${new Date().getFullYear()} Presbyterian Medical Board, Presbyterian Church of Pakistan. All rights reserved.</div></div>
    </footer>`;
  }

  renderHeader();
  renderFooter();

  /* ================= Menu behaviour ================= */
  const nav = $("#nav"), toggle = $("#navToggle");
  const isMobile = () => window.matchMedia("(max-width: 992px)").matches;
  const closeDrops = (except) => $$(".has-drop.open").forEach((d) => {
    if (d !== except) { d.classList.remove("open"); $(".drop-toggle", d).setAttribute("aria-expanded", "false"); }
  });
  const setMenu = (open) => {
    nav.classList.toggle("open", open);
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("menu-open", open);
    if (!open) closeDrops();
  };
  toggle.addEventListener("click", () => setMenu(!nav.classList.contains("open")));

  $$(".has-drop").forEach((drop) => {
    const btn = $(".drop-toggle", drop);
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = !drop.classList.contains("open");
      closeDrops(drop);
      drop.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", String(open));
    });
    // desktop: open on hover
    drop.addEventListener("mouseenter", () => { if (!isMobile()) { closeDrops(drop); drop.classList.add("open"); btn.setAttribute("aria-expanded", "true"); } });
    drop.addEventListener("mouseleave", () => { if (!isMobile()) { drop.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); } });
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".has-drop")) closeDrops();
    if (nav.classList.contains("open") && !e.target.closest("#nav, #navToggle")) setMenu(false);
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeDrops(); setMenu(false); } });
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });

  /* ================= Global UI ================= */
  window.addEventListener("load", () => setTimeout(() => $("#preloader")?.classList.add("hide"), 300));
  setTimeout(() => $("#preloader")?.classList.add("hide"), 3000); // never get stuck

  const header = $("#header"), toTop = $("#toTop");
  const markActive = (section) => $$("[data-section]", nav).forEach((el) => el.classList.toggle("active", el.dataset.section === section));
  const progress = $("#scrollProgress"), timeline = $(".timeline");
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle("scrolled", y > 40);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
    if (timeline) {
      const r = timeline.getBoundingClientRect();
      const p = (window.innerHeight * 0.75 - r.top) / r.height;
      timeline.style.setProperty("--tl", Math.max(0, Math.min(p, 1)).toFixed(3));
    }
    toTop?.classList.toggle("show", y > 500);
    if (PAGE === "home") {
      let current = "home";
      $$("main section[id], footer[id]").forEach((sec) => { if (y + 140 >= sec.offsetTop) current = sec.id; });
      if (current === "institutions") current = "hospitals";
      if (current === "history" || current === "chairman") current = "about";
      markActive(current);
    }
  };
  if (PAGE !== "home") markActive(PAGE);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); revealObs.unobserve(e.target); } });
  }, { threshold: 0.12 });
  const observeReveal = (root = document) => $$(".reveal:not(.visible)", root).forEach((el) => revealObs.observe(el));
  observeReveal();

  const counterObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target, target = +el.dataset.target, suffix = el.dataset.suffix || "";
      const start = performance.now(), dur = 1800;
      const tick = (t) => {
        const p = Math.min((t - start) / dur, 1);
        el.textContent = Math.floor(target * (1 - Math.pow(1 - p, 3))) + (p === 1 ? suffix : "");
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      counterObs.unobserve(el);
    });
  }, { threshold: 0.5 });
  $$(".counter").forEach((c) => counterObs.observe(c));

  /* ================= Data loading ================= */
  async function fetchJson(url) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), CFG.requestTimeoutMs || 8000);
    try {
      const res = await fetch(url, { signal: ctrl.signal, headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error("HTTP " + res.status);
      return await res.json();
    } finally { clearTimeout(timer); }
  }

  // Accepts a plain array or common wrappers: {data:[]}, {events:[]}, {items:[]}, {results:[]}
  function toArray(json) {
    if (Array.isArray(json)) return json;
    if (json && typeof json === "object") {
      for (const k of ["data", "events", "sdgs", "items", "results", "records"]) {
        if (Array.isArray(json[k])) return json[k];
        if (json[k] && Array.isArray(json[k].data)) return json[k].data; // e.g. Laravel paginator
      }
    }
    return [];
  }

  // Remote (chtaxila) → local JSON → built-in. Returns { items, source }.
  async function loadData(remoteUrl, localUrl, fallback) {
    const sources = [];
    if (remoteUrl) sources.push({ url: remoteUrl, label: "Christian Hospital Taxila" });
    if (localUrl) sources.push({ url: localUrl, label: "local data file" });
    for (const s of sources) {
      try {
        const json = await fetchJson(s.url);
        // An empty list from the real endpoint is valid ("no events published yet").
        return { items: toArray(json), source: s.label };
      } catch (err) {
        console.warn("[PMBP] Could not load " + s.url + ":", err.message);
      }
    }
    return { items: fallback, source: "built-in sample data" };
  }

  function normalizeEvent(raw) {
    const m = (CFG.fieldMap && CFG.fieldMap.event) || {};
    const dateStr = pick(raw, m.date);
    const date = dateStr ? new Date(dateStr) : null;
    const title = stripHtml(pick(raw, m.title)) || "Untitled event";
    const fullText = stripHtml(pick(raw, m.description));
    return {
      id: "event-" + slugify(title + "-" + (dateStr || "")),
      title,
      date: date && !isNaN(date) ? date : null,
      location: stripHtml(pick(raw, m.location)),
      hospital: stripHtml(pick(raw, m.hospital)),
      fullText,
      description: truncate(fullText, 160),
      image: absUrl(pick(raw, m.image)),
      link: absUrl(pick(raw, m.link))
    };
  }

  function sortEvents(list) {
    const t = today();
    return list.sort((a, b) => {
      // upcoming first (soonest first), then past (most recent first), undated last
      if (!a.date) return 1; if (!b.date) return -1;
      const au = a.date >= t, bu = b.date >= t;
      if (au !== bu) return au ? -1 : 1;
      return au ? a.date - b.date : b.date - a.date;
    });
  }

  let eventsCache = null;
  async function getEvents() {
    const { items, source } = await loadData(CFG.eventsUrl, CFG.localEventsUrl, FALLBACK.events);
    eventsCache = { events: sortEvents(items.map(normalizeEvent)), source };
    return eventsCache;
  }

  async function getSdgs() {
    const { items, source } = await loadData(CFG.sdgsUrl, CFG.localSdgsUrl, FALLBACK.sdgs);
    const m = (CFG.fieldMap && CFG.fieldMap.sdg) || {};
    const contrib = {};
    items.forEach((r) => {
      const num = parseInt(String(pick(r, m.number)).replace(/\D/g, ""), 10);
      if (!num) return;
      contrib[num] = {
        num,
        title: stripHtml(pick(r, m.title)) || SDG_BY_NUM[num]?.title || "SDG " + num,
        description: stripHtml(pick(r, m.description)),
        color: pick(r, m.color) || SDG_BY_NUM[num]?.color || "#0a2463"
      };
    });
    return { contrib, source };
  }

  /* ================= Rendering ================= */
  const fmtDate = (d) => d ? d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "Date to be announced";

  function eventCard(e, i) {
    const past = e.date && e.date < today();
    const day = e.date ? e.date.getDate() : "—";
    const mon = e.date ? e.date.toLocaleString("en", { month: "short" }) + " " + e.date.getFullYear() : "TBA";
    const meta = e.location || e.hospital;
    return `
      <article class="card event reveal delay-${i % 3}" id="${esc(e.id)}">
        <div class="event-img">
          ${e.image ? `<img src="${esc(e.image)}" alt="${esc(e.title)}" loading="lazy" onerror="this.remove()">` : '<div class="placeholder">✚</div>'}
          <div class="event-date"><strong>${day}</strong><span>${esc(mon)}</span></div>
          ${e.date ? `<span class="event-status ${past ? "past" : ""}">${past ? "Past" : "Upcoming"}</span>` : ""}
        </div>
        <div class="event-body">
          ${meta ? `<div class="event-meta">📍 ${esc(meta)}</div>` : ""}
          <h3>${esc(e.title)}</h3>
          <p>${esc(e.description)}</p>
          ${e.link ? `<a class="event-link" href="${esc(e.link)}" target="_blank" rel="noopener">Read more →</a>` : ""}
        </div>
      </article>`;
  }

  function renderNavEvents({ events }) {
    const box = $("#navEvents");
    const latest = events.slice(0, 3);
    if (!latest.length) { box.innerHTML = '<p class="drop-empty">No events published yet</p>'; return; }
    box.innerHTML = latest.map((e) => `
      <a href="${e.link ? esc(e.link) : "events.html#" + esc(e.id)}" class="nav-event" role="menuitem" ${e.link ? 'target="_blank" rel="noopener"' : ""}>
        <span class="ne-date"><strong>${e.date ? e.date.getDate() : "—"}</strong>${e.date ? e.date.toLocaleString("en", { month: "short" }) : "TBA"}</span>
        <span class="ne-text"><strong>${esc(truncate(e.title, 48))}</strong><small>${esc(e.location || e.hospital || fmtDate(e.date))}</small></span>
      </a>`).join("");
  }

  function setupEventFilters(state, render) {
    $$("#eventFilters .chip").forEach((btn) => btn.addEventListener("click", () => {
      $$("#eventFilters .chip").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.filter = btn.dataset.filter;
      render();
    }));
  }

  function filterByTime(list, filter) {
    const t = today();
    if (filter === "all") return list;
    return list.filter((e) => e.date && (filter === "upcoming" ? e.date >= t : e.date < t));
  }

  /* ---- Home page ---- */
  function homeEvents(data, state) {
    const grid = $("#eventsGrid");
    const list = filterByTime(data.events, state.filter).slice(0, CFG.maxEvents || 6);
    grid.innerHTML = list.length ? list.map(eventCard).join("") : '<p class="empty">No events published yet.</p>';
    observeReveal(grid);
    $("#eventsSource").textContent = "Source: " + data.source + " · updated " + new Date().toLocaleTimeString();
  }

  function sdgCard(s, i, extra = "") {
    return `
      <article class="card sdg reveal delay-${i % 4} ${extra}" id="sdg-${s.num}" style="--sdg:${esc(s.color)}">
        <div class="sdg-num">${s.num}</div>
        <h3>${esc(s.title)}</h3>
        <p>${esc(s.description)}</p>
      </article>`;
  }

  /* ---- Events page ---- */
  function eventsPage(data, state) {
    const q = state.q.trim().toLowerCase();
    let list = filterByTime(data.events, state.filter);
    if (state.hospital) list = list.filter((e) => (e.hospital || e.location) === state.hospital);
    if (q) list = list.filter((e) => [e.title, e.location, e.hospital, e.fullText].join(" ").toLowerCase().includes(q));
    const grid = $("#eventsGrid");
    grid.innerHTML = list.length ? list.map(eventCard).join("")
      : `<p class="empty">${data.events.length ? "No events match your search." : "No events published yet."}</p>`;
    $("#eventCount").textContent = data.events.length ? `Showing ${list.length} of ${data.events.length} events` : "";
    observeReveal(grid);
    $("#eventsSource").textContent = "Source: " + data.source + " · updated " + new Date().toLocaleTimeString();
  }

  /* ================= Hero slider ================= */
  function initSlider() {
    const root = $("#heroSlider");
    if (!root) return;
    const slides = $$(".slide", root), dots = $$(".slider-dot", root);
    const bar = $("#slideProgress"), now = $("#slideNow");
    const DURATION = CFG.slideDurationMs || 6500;
    root.style.setProperty("--slide-ms", DURATION + "ms");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let index = 0, timer = null, started = 0, remaining = DURATION, paused = false;

    const animateBar = (ms) => {
      if (!bar) return;
      bar.style.transition = "none";
      bar.style.width = ((1 - ms / DURATION) * 100) + "%";
      requestAnimationFrame(() => requestAnimationFrame(() => {
        bar.style.transition = `width ${ms}ms linear`;
        bar.style.width = "100%";
      }));
    };
    const schedule = (ms = DURATION) => {
      clearTimeout(timer);
      if (reduce) return;
      remaining = ms; started = performance.now();
      timer = setTimeout(() => go(index + 1), ms);
      animateBar(ms);
    };
    function go(n) {
      const next = (n + slides.length) % slides.length;
      if (next === index) return schedule();
      const prev = slides[index];
      prev.classList.remove("is-active");
      prev.classList.add("is-leaving");
      setTimeout(() => prev.classList.remove("is-leaving"), 900);
      slides[next].classList.add("is-active");
      dots.forEach((d, i) => {
        d.classList.toggle("is-active", i === next);
        // restart the fill animation
        const span = d.firstElementChild; span.style.animation = "none"; void span.offsetWidth; span.style.animation = "";
      });
      index = next;
      now.textContent = String(index + 1).padStart(2, "0");
      schedule();
    }
    const pause = () => {
      if (paused || reduce) return;
      paused = true; root.classList.add("paused");
      clearTimeout(timer);
      remaining -= performance.now() - started;
      if (bar) { bar.style.width = getComputedStyle(bar).width; bar.style.transition = "none"; }
    };
    const resume = () => { if (!paused) return; paused = false; root.classList.remove("paused"); schedule(Math.max(remaining, 400)); };

    $$(".slider-arrow", root).forEach((b) => b.addEventListener("click", () => go(index + (+b.dataset.dir))));
    dots.forEach((d) => d.addEventListener("click", () => go(+d.dataset.go)));
    root.addEventListener("mouseenter", pause);
    root.addEventListener("mouseleave", resume);
    root.addEventListener("focusin", pause);
    root.addEventListener("focusout", resume);
    document.addEventListener("visibilitychange", () => (document.hidden ? pause() : resume()));
    root.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") go(index + 1);
      if (e.key === "ArrowLeft") go(index - 1);
    });
    // swipe on touch screens
    let x0 = null;
    root.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    root.addEventListener("touchend", (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
      x0 = null;
    });
    schedule();
  }
  initSlider();

  /* ================= Page boot ================= */
  async function boot() {
    const evState = { filter: "all", q: "", hospital: "" };
    let evRender = () => {};

    if (PAGE === "home") evRender = () => eventsCache && homeEvents(eventsCache, evState);
    if (PAGE === "events") {
      evRender = () => eventsCache && eventsPage(eventsCache, evState);
      const input = $("#eventSearch"), sel = $("#eventHospital");
      evState.q = new URLSearchParams(location.search).get("q") || "";
      input.value = evState.q;
      input.addEventListener("input", () => { evState.q = input.value; evRender(); });
      sel.addEventListener("change", () => { evState.hospital = sel.value; evRender(); });
      if (location.hash === "#search") setTimeout(() => input.focus({ preventScroll: true }), 400);
    }
    if ($("#eventFilters")) setupEventFilters(evState, evRender);

    const loadEvents = async () => {
      const data = await getEvents();
      renderNavEvents(data);
      if (PAGE === "events") {
        const sel = $("#eventHospital"), current = sel.value;
        const names = [...new Set(data.events.map((e) => e.hospital || e.location).filter(Boolean))].sort();
        sel.innerHTML = '<option value="">All hospitals</option>' + names.map((n) => `<option ${n === current ? "selected" : ""}>${esc(n)}</option>`).join("");
      }
      evRender();
      if (PAGE === "events" && location.hash.startsWith("#event-")) $(location.hash)?.scrollIntoView({ block: "center" });
    };
    loadEvents();
    if (CFG.autoRefreshMinutes > 0) setInterval(loadEvents, CFG.autoRefreshMinutes * 60000);

    if (PAGE === "home" || PAGE === "sdgs") {
      const { contrib, source } = await getSdgs();
      if (PAGE === "home") {
        const list = Object.values(contrib).sort((a, b) => a.num - b.num);
        $("#sdgGrid").innerHTML = list.length ? list.map((s, i) => sdgCard(s, i)).join("") : '<p class="empty">No SDG information published yet.</p>';
        observeReveal($("#sdgGrid"));
      } else {
        $("#sdgFull").innerHTML = SDG_LIST.map((s, i) => {
          const c = contrib[s.num];
          return sdgCard({ ...s, color: c?.color || s.color, description: c?.description || "Contribution details coming soon." }, i, c ? "has-contrib" : "no-contrib");
        }).join("");
        observeReveal($("#sdgFull"));
        const target = location.hash && $(location.hash);
        if (target) { target.classList.add("visible", "highlight"); setTimeout(() => target.scrollIntoView({ block: "center", behavior: "smooth" }), 200); }
      }
      $("#sdgSource").textContent = "Source: " + source;
    }
  }

  // On the SDGs page, picking another SDG from the menu only changes the hash.
  window.addEventListener("hashchange", () => {
    if (PAGE !== "sdgs") return;
    $$(".sdg.highlight").forEach((el) => el.classList.remove("highlight"));
    const t = location.hash && $(location.hash);
    if (t) { t.classList.add("visible", "highlight"); t.scrollIntoView({ block: "center", behavior: "smooth" }); }
  });

  boot();
})();
