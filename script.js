/* ============================================================
   PORTFOLIO — Mamadou Alpha BALDE
   Thème · langue (FR/EN) · navigation · animations
   Le français est la source (dans le HTML). L'anglais vit ici.
   ============================================================ */

(function () {
  "use strict";

  var root = document.documentElement;

  /* ---------- 1. THÈME ---------- */

  var themeToggle = document.getElementById("themeToggle");

  function currentTheme() {
    return root.getAttribute("data-theme") === "light" ? "light" : "dark";
  }

  function setTheme(theme) {
    root.setAttribute("data-theme", theme);
    try { localStorage.setItem("theme", theme); } catch (e) {}
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "light" ? "#FFFFFF" : "#000000");
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      setTheme(currentTheme() === "light" ? "dark" : "light");
    });
  }

  /* ---------- 2. LANGUE / i18n ---------- */

  var EN = {
    "a11y.skip": "Skip to content",

    "board.title": "My live services, tested just now from your browser",
    "board.wait": "checking",
    "board.ok": "responds in",
    "board.ko": "not verified",

    "term.hint": "This terminal is real: type a command, or pick one.",
    "term.help": "help",
    "term.projects": "projects",

    "stack.ml": "Machine learning (certified)",
    "stack.analysis": "Data analysis",
    "stack.docker": "Docker (basics)",

    "nav.about": "About",
    "nav.stack": "Stack",
    "nav.projects": "Projects",
    "nav.method": "Method",
    "nav.path": "Background",
    "nav.contact": "Contact",

    "hero.eyebrow": "Full Stack Developer · Thiès, Senegal",
    "hero.lead": "I design and run transactional web platforms, from the front end to production.",
    "hero.sub": "Full stack <strong>React</strong> / <strong>Node.js</strong> / <strong>TypeScript</strong> at FEVEO 2050. Certified in <strong>artificial intelligence and machine learning</strong>, I am extending that foundation toward intelligent systems applied to digital finance.",
    "hero.cta_projects": "See the projects",
    "hero.cta_cv": "Download CV",

    "stats.degree": "BSc in Software Engineering",
    "stats.job": "Full stack developer at FEVEO 2050",
    "stats.prod": "Products shipped solo, from design to deployment",
    "stats.certs": "Certifications, including AI & machine learning",

    "about.kicker": "About",
    "about.title": "A software-engineering foundation, heading toward AI",
    "about.p1": "I am a full stack developer with a BSc in Software Engineering from Université Iba Der Thiam in Thiès. Since November 2025 I have been working at <strong>FEVEO 2050 SAS</strong>, where I build and maintain an ecosystem of transactional platforms for a community of members: a marketplace, an electronic wallet, an online learning platform and a community space.",
    "about.p2": "I am one of the team's permanent developers. I shipped the first version of the community platform, I monitor every platform in production, and I fix the incidents reported directly by users, from diagnosis to patch.",
    "about.p3": "Certified in artificial intelligence and machine learning, I want to extend this foundation toward designing intelligent systems applied to digital finance, while keeping both feet in development.",
    "about.card_edu_t": "BSc, Software Engineering",
    "about.card_edu_d": "UIDT Thiès · 2022-2025",
    "about.card_loc_t": "Thiès, Senegal",
    "about.card_loc_d": "From Dakar · UTC+0 timezone",
    "about.card_lang_t": "French, English, Wolof, Pulaar",
    "about.card_lang_d": "English: solid academic level, technical docs",
    "about.card_ai_t": "Toward AI & data",
    "about.card_ai_d": "Force-N certified · active watch · master's planned",

    "stack.kicker": "Tech stack",
    "stack.title": "What I build with",
    "stack.desc": "My production foundation is in bold. The rest I have used in academic projects, personal work or ongoing learning.",
    "stack.front": "Front-end",
    "stack.back": "Back-end",
    "stack.data": "Databases",
    "stack.mobile": "Mobile & desktop",
    "stack.ops": "Deployment & tooling",
    "stack.ai": "AI & data",
    "stack.deepening": "deepening",
    "stack.langs_label": "Languages:",

    "projects.kicker": "Projects",
    "projects.title": "Things shipped, not just started",
    "projects.live": "In production",
    "projects.demo": "Live demo",
    "projects.code": "Source code",
    "projects.company": "Company project",
    "projects.internal": "Internal code, not public",
    "projects.wip": "In development",
    "projects.repo_soon": "Repo public soon",
    "projects.repo_private": "Private GitHub repo",
    "projects.multiplatform": "Android & iOS",
    "projects.live_beta": "Live · beta",
    "projects.app": "Open the app",
    "projects.verified": "checked just now",

    "projects.gaye_role": "E-commerce · built solo, concept to production · 2026",
    "projects.gaye_desc": "A full online store. Client / server architecture: React + Vite on the front, Node.js + Express + TypeScript on the API, MongoDB for storage. Shipped a multi-service architecture with no hosting budget (Vercel, Render, MongoDB Atlas, Cloudinary). Security: JWT, bcrypt, Helmet, rate limiting.",
    "projects.gaye_note": "Wave mobile payment is still being integrated, disabled in the UI until it works end to end.",

    "projects.comm_title": "Community platform",
    "projects.comm_role": "Front-end & API contribution · v1 shipped · 2026",
    "projects.comm_desc": "First version of a community and messaging space for a community of members in financial inclusion, designed to plug into the group's electronic wallet. Contributed to the front end and the API, then production monitoring and user-incident fixes.",

    "projects.ndim_role": "Urban mobility app · personal project",
    "projects.ndim_desc": "Trip assistance for the TATA AFTU bus network in Dakar: route search, fare by segment, offline mode. Flutter mobile app, Node.js + Express API with PostgreSQL and PostGIS, OpenStreetMap tiles with no proprietary key.",

    "projects.desktop": "Windows app",
    "projects.online": "Live",
    "projects.market_title": "Marketplace",
    "projects.market_role": "Team contribution · improvements and bug fixes · 2026",
    "projects.market_desc": "The community's online shop and physical stores: catalogue, orders, point of sale, warehouses, stock and Wave payment. I helped improve the platform and fix its bugs, notably on point of sale, stock, store monitoring and mobile ordering.",
    "projects.lms_title": "Online learning",
    "projects.lms_role": "Team contribution · improvements and bug fixes · 2026",
    "projects.lms_desc": "Platform for selling and following online courses. I helped improve the platform and fix its bugs, notably on the interface, the student and teacher areas, PDF documents and video upload.",
    "projects.boulangerie_role": "Management PWA, usable offline · solo project · 2026",
    "projects.boulangerie_desc": "Deliveries to resellers, unsold goods, payments and customer debts, production, counter sales, expenses and results, in CFA francs. Each entry is saved on the phone, then sent to the server once the network is back. Several bakeries can sign up, each in its own space separated by RLS rules. Owner and manager have different rights, and every change is logged.",
    "projects.jom_static": "Static export",
    "projects.jom_role": "Website for a project management consultancy · 2026",
    "projects.jom_desc": "Website for a consultancy based in Rufisque: three service areas with their own pages, training offer, references, and a two-step contact form. Next.js and TypeScript, exported as static pages and set up for Netlify. All content lives in a single file, so it can be updated without touching the pages.",
    "projects.jom_note": "Some text and images are placeholders until the firm provides its final content.",
    "projects.sen_role": "Point of sale & stock management for a tableware shop · full rewrite · 2026",
    "projects.sen_desc": "Took over an old desktop app and rewrote it entirely: point of sale, credit sales with deposits, returns and cancellations, stock-in batches, physical inventory, expenses, PDF reports and 58/80 mm receipts. Flask, SQLAlchemy and Alembic migrations, argon2-hashed passwords, atomic stock writes. Shipped as an installable Windows program (pywebview, PyInstaller, Inno Setup), built and tested by GitHub Actions, with an automatic backup on every launch.",
    "projects.sen_note": "Data from the old version migrated and reconciled with zero discrepancies.",

    "projects.tail_role": "Tailoring workshop management · built solo · 2026",
    "projects.tail_desc": "App for tailoring workshops: clients and measurement sheets, five-step orders, deposits and PDF receipts shared on WhatsApp. Installable web app (PWA) on Android and iPhone, usable offline thanks to SQLite in WebAssembly. Accounts by phone number and 6-digit code, online backup on Supabase protected by RLS, hosted on Cloudflare, GitHub Actions CI.",
    "projects.tail_note": "Free beta, open to the first tailors testing it.",
    "projects.geo_role": "Land surveying work tracking · built solo · 2026",
    "projects.geo_desc": "App for surveying and geodesy teams, from the field to acceptance: specification requirements, offline point entry, deviation and RMSE computation, acceptability verdict approved by the controller, printable report. Site management with a Gantt schedule, RACI matrix and results indicators. Next.js PWA with a local IndexedDB database, synced with a NestJS, Prisma and PostgreSQL API. Cloudflare Worker in front of the API on Render. 20-point security audit.",
    "projects.geo_note": "First version live; thresholds and standards still to be validated with practising surveyors.",
    "projects.aga_role": "Multi-vertical commerce platform · personal project built with a partner · 2026",
    "projects.aga_desc": "“The market in your pocket”: shops, restaurants and designers in one catalogue, single cart and checkout, seller space, admin dashboard, delivery with live tracking and ride-hailing. Turborepo monorepo: NestJS API, Next.js web app, Prisma and PostgreSQL, Redis, interface in French, English and Arabic. 20-point security audit.",
    "projects.aga_note": "Payments are simulated until a real provider is connected; not live yet.",

    "projects.more_title": "Other work",
    "projects.more_parr_t": "Sponsorship management, Senegal",
    "projects.more_parr": "Sponsorship validation workflows. Original version in HTML/CSS/JS, rebuild in progress with Next.js.",
    "projects.more_bfem_t": "BFEM exam deliberation software",
    "projects.more_bfem": "Data management and deliberation for candidates of the BFEM exam in Senegal.",
    "projects.more_evt_t": "Event management platform",
    "projects.more_evt": "Event creation, registrations, ticketing. Full stack academic project.",
    "projects.more_ansible_t": "Multi-server configuration deployment",
    "projects.more_ansible": "Configuration-management system, reusable playbooks, modular roles.",

    "method.kicker": "How I work",
    "method.title": "What a demo doesn't show",
    "method.desc": "An interface can be copied. The rigour behind it can't. These are the rules I apply to my projects.",
    "method.sec_t": "Security verified in the code",
    "method.sec_d": "Before going to production, I run the project through a 20-point checklist: hashed passwords, server-side authorization, validated input, CORS, rate limiting, signed webhooks. Every point is proven in the code, not assumed.",
    "method.sec_m": "20 checks",
    "method.ship_t": "Ship, then improve",
    "method.ship_d": "A product that is live beats a perfect architecture. GayeTech Store runs on free multi-service tiers, and Tailleur 2.0 shipped as an installable web app instead of waiting for the app stores.",
    "method.run_t": "Still there after launch",
    "method.run_d": "At FEVEO 2050 I monitor the platforms in production and handle the incidents reported by users, from diagnosis to fix. The work does not stop at deployment.",
    "method.proof_t": "Nothing claimed without proof",
    "method.proof_d": "An unfinished feature is disabled, not showcased. This site follows the same rule: the “live” badges on the projects are checked in real time from your browser.",

    "path.kicker": "Background & certifications",
    "path.title": "Education and credentials",
    "path.devops_date": "Since October 2026 · in progress",
    "path.devops_t": "Self-taught DevOps",
    "path.devops_org": "Personal learning path, not a degree",
    "path.devops_d": "Hands-on Linux administration on an Ubuntu lab server: permissions, accounts, processes and systemd services. Next on the list: networking, Docker in depth, continuous integration and deployment.",
    "path.lic_t": "BSc in Computer Science, Software Engineering track",
    "path.lic_d": "Software design, databases, web and mobile development.",
    "path.bac_t": "Scientific Baccalaureate, S2 stream",
    "path.certs_title": "Certifications",

    "contact.kicker": "Contact",
    "contact.title": "Let's talk about your project",
    "contact.desc": "For a project, a collaboration or a question, drop me a line. I reply within 24 hours.",
    "contact.phone": "Phone",
    "contact.location": "Location",
    "contact.location_v": "Thiès, Senegal · UTC+0",

    "footer.built": "Developer at FEVEO 2050 SAS",
    "footer.top": "Back to top"
  };

  var i18nNodes = [];
  document.querySelectorAll("[data-i18n], [data-i18n-html]").forEach(function (el) {
    var html = el.hasAttribute("data-i18n-html");
    var key = el.getAttribute(html ? "data-i18n-html" : "data-i18n");
    i18nNodes.push({ el: el, key: key, html: html, fr: html ? el.innerHTML : el.textContent });
  });

  var langToggle = document.getElementById("langToggle");

  function applyLang(lang) {
    i18nNodes.forEach(function (n) {
      var value = lang === "en" ? (EN[n.key] != null ? EN[n.key] : n.fr) : n.fr;
      if (n.html) n.el.innerHTML = value;
      else n.el.textContent = value;
    });
    root.setAttribute("lang", lang);
    try { localStorage.setItem("lang", lang); } catch (e) {}

    if (langToggle) {
      langToggle.querySelector(".lang-label").textContent = lang === "en" ? "FR" : "EN";
      langToggle.setAttribute("aria-label", lang === "en" ? "Passer en français" : "Switch to English");
      langToggle.setAttribute("title", lang === "en" ? "Français" : "English");
    }
  }

  var startLang = "fr";
  try { startLang = localStorage.getItem("lang") || "fr"; } catch (e) {}
  if (startLang === "en") applyLang("en");
  else if (langToggle) langToggle.querySelector(".lang-label").textContent = "EN";

  if (langToggle) {
    langToggle.addEventListener("click", function () {
      applyLang(root.getAttribute("lang") === "en" ? "fr" : "en");
    });
  }

  /* ---------- 3. NAVIGATION MOBILE ---------- */

  var burger = document.getElementById("navBurger");
  var nav = document.getElementById("primaryNav");

  function closeNav() {
    if (!nav) return;
    nav.classList.remove("open");
    if (burger) burger.setAttribute("aria-expanded", "false");
  }

  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      burger.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") closeNav();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeNav();
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 680) closeNav();
    });
  }

  /* ---------- 4. HEADER AU SCROLL ---------- */

  var header = document.getElementById("siteHeader");
  function onScroll() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- 5. SCROLLSPY ---------- */

  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav a"));
  var spied = document.querySelectorAll("main section[id]");

  if ("IntersectionObserver" in window && navLinks.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.id;
        navLinks.forEach(function (a) {
          a.classList.toggle("active", a.getAttribute("href") === "#" + id);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    spied.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- 6. RÉVÉLATION AU SCROLL ---------- */

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var reveals = document.querySelectorAll(".reveal");

  if (reduce || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("in"); });
  } else {
    var revObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          revObs.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    reveals.forEach(function (el) { revObs.observe(el); });
  }

  /* ---------- 7. EFFETS ---------- */

  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  // Barre de progression de lecture
  var progress = document.getElementById("scrollProgress");
  var ticking = false;
  function paintProgress() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = "scaleX(" + (max > 0 ? Math.min(window.scrollY / max, 1) : 0) + ")";
    ticking = false;
  }
  if (progress) {
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(paintProgress); }
    }, { passive: true });
    paintProgress();
  }

  if (finePointer) {
    // Cartes : projecteur qui suit le pointeur
    document.addEventListener("pointermove", function (e) {
      var card = e.target.closest && e.target.closest(".spot");
      if (!card) return;
      var r = card.getBoundingClientRect();
      card.style.setProperty("--x", (e.clientX - r.left) + "px");
      card.style.setProperty("--y", (e.clientY - r.top) + "px");
    }, { passive: true });
  }

  // Le nom se décode lettre par lettre
  if (!reduce) {
    var GLYPHS = "ABEFHKLNPRSTXZ0123456789";
    document.querySelectorAll("[data-decode]").forEach(function (el, line) {
      var text = el.textContent;
      var start = null;
      function frame(t) {
        if (start === null) start = t;
        var solved = Math.floor((t - start - line * 250) / 65);
        if (solved >= text.length) { el.textContent = text; return; }
        // les glyphes changent toutes les 50 ms environ, pas à chaque image
        if (!frame.last || t - frame.last > 50) {
          frame.last = t;
          el.textContent = text.split("").map(function (c, i) {
            return i <= solved || c === " " ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          }).join("");
        }
        requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    });
  }

  // Flux des projets : animés seulement quand la carte est à l'écran
  if (!reduce && "IntersectionObserver" in window) {
    var liveObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { e.target.classList.toggle("live", e.isIntersecting); });
    }, { threshold: 0.15 });
    document.querySelectorAll(".project").forEach(function (el) { liveObs.observe(el); });
  }

  document.querySelectorAll(".stack-card .chips").forEach(function (list) {
    Array.prototype.forEach.call(list.children, function (chip, i) { chip.style.setProperty("--n", i); });
  });

  // Liste de contrôle : les segments s'allument l'un après l'autre
  document.querySelectorAll(".checkbar i").forEach(function (seg, i) {
    seg.style.setProperty("--n", i);
  });

  // Chiffres clés : comptage à l'apparition
  var counters = document.querySelectorAll("[data-count]");
  if (!reduce && "IntersectionObserver" in window) {
    var countObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        countObs.unobserve(entry.target);
        var el = entry.target;
        var to = Number(el.getAttribute("data-count"));
        var start = null;
        function step(t) {
          if (start === null) start = t;
          var k = Math.min((t - start) / 1100, 1);
          el.textContent = String(Math.round(to * (1 - Math.pow(1 - k, 3))));
          if (k < 1) requestAnimationFrame(step);
        }
        el.textContent = "0";
        requestAnimationFrame(step);
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { countObs.observe(el); });
  }

  // Projets en ligne : vérification réelle depuis le navigateur du visiteur.
  // En cas d'échec on n'affiche rien de plus : un bloqueur ou le réseau du
  // visiteur ne prouve pas que le service est tombé.
  // Une seule requête par service, partagée entre le tableau du hero et les badges.
  document.querySelectorAll("[data-service]").forEach(function (row) {
    var url = row.getAttribute("data-service");
    var ctrl = "AbortController" in window ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 8000);
    var t0 = performance.now();

    function show(state) {
      row.classList.add(state);
      row.querySelectorAll("[data-state]").forEach(function (el) {
        el.hidden = el.getAttribute("data-state") !== state;
      });
    }

    fetch(url, { mode: "no-cors", cache: "no-store", signal: ctrl ? ctrl.signal : undefined })
      .then(function () {
        row.querySelector(".ms").textContent = Math.round(performance.now() - t0) + " ms";
        show("ok");
        document.querySelectorAll('[data-live="' + url + '"] .live-check').forEach(function (el) { el.hidden = false; });
      })
      .catch(function () { show("ko"); })
      .finally(function () { clearTimeout(timer); });
  });

  /* ---------- 8. DÉTAILS ---------- */

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Masquer le bouton CV tant que le PDF n'est pas en ligne
  var cvLink = document.getElementById("cvLink");
  if (cvLink) {
    fetch(cvLink.getAttribute("href"), { method: "HEAD" })
      .then(function (r) { if (r.status === 404) cvLink.hidden = true; })
      .catch(function () { /* réseau indisponible : on garde le bouton */ });
  }
})();
