/* ============================================================
   TERMINAL — de vraies commandes pour explorer le portfolio
   Les réponses sont lues dans la page : une seule source, et la
   langue active suit. `services` et `git log` interrogent le réseau.
   ============================================================ */

(function () {
  "use strict";

  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function en() { return root.getAttribute("lang") === "en"; }
  function L(fr, eng) { return en() ? eng : fr; }
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function all(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function txt(el) { return el ? el.textContent.replace(/\s+/g, " ").trim() : ""; }
  function plain(s) { return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }

  var box = document.getElementById("terminal");
  if (!box) return;
  var screen = $(".term-screen", box), out = $(".term-out", box), form = $(".term-line", box), input = $("input", box);
  var history = [], cursor = 0, touched = false;

  /* ---------- 1. AFFICHAGE ---------- */

  function print(text, cls) {
    var p = document.createElement("div");
    if (cls) p.className = cls;
    p.textContent = text;
    out.appendChild(p);
    screen.scrollTop = screen.scrollHeight;
    return p;
  }
  function row(name, text, href) {
    var p = print("", "term-row");
    var a = document.createElement("span"), b = document.createElement(href ? "a" : "span");
    a.className = "term-key"; a.textContent = name; b.textContent = text;
    if (href) { b.href = href; if (/^http/.test(href)) { b.target = "_blank"; b.rel = "noopener"; } }
    p.appendChild(a); p.appendChild(b);
    screen.scrollTop = screen.scrollHeight;
    return b;
  }

  /* ---------- 2. DONNÉES LUES DANS LA PAGE ---------- */

  function projects() {
    return all(".project").map(function (el) {
      var link = $(".plink-primary", el);
      return {
        el: el, title: txt($(".project-title", el)), role: txt($(".project-role", el)), desc: txt($(".project-desc", el)),
        state: txt($(".project-status span[data-i18n]", el)), flow: all(".flow span", el).map(txt).join(" -> "), href: link && link.href
      };
    });
  }
  function find(name) {
    var q = plain(name || "");
    return q && projects().filter(function (p) { return plain(p.title).indexOf(q) > -1; })[0];
  }
  function go(id) { $(id).scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); }
  function measure(url) {
    var t = performance.now(), ctrl = new AbortController(), timer = setTimeout(function () { ctrl.abort(); }, 8000);
    return fetch(url, { mode: "no-cors", cache: "no-store", signal: ctrl.signal })
      .then(function () { return Math.round(performance.now() - t); })
      .finally(function () { clearTimeout(timer); });
  }

  // le portrait converti en caractères, calculé dans le navigateur
  function ascii() {
    var img = $(".hero-photo img"), cols = 84, rows = 51, c = document.createElement("canvas");
    c.width = cols; c.height = rows;
    var x = c.getContext("2d");
    var w = img.naturalWidth, h = img.naturalHeight;
    x.drawImage(img, w * 0.23, h * 0.05, w * 0.55, h * 0.55, 0, 0, cols, rows); // cadré sur le visage
    var d = x.getImageData(0, 0, cols, rows).data, ramp = " .:-=+*#%@", s = "";
    if (root.getAttribute("data-theme") === "light") ramp = ramp.split("").reverse().join("");
    for (var i = 0; i < cols * rows; i++) {
      var l = (d[i * 4] * 0.35 + d[i * 4 + 1] * 0.5 + d[i * 4 + 2] * 0.15) / 255;
      s += ramp[Math.max(0, Math.min(9, Math.floor((l - 0.07) / 0.55 * 10)))]; // contraste renforcé, fond noir effacé
      if ((i + 1) % cols === 0) s += "\n";
    }
    return s;
  }

  /* ---------- 3. COMMANDES ---------- */

  var COMMANDS = {
    aide: { alias: ["help", "?"], fr: "la liste des commandes", en: "this list", run: function () {
      Object.keys(COMMANDS).forEach(function (n) {
        var c = COMMANDS[n];
        if (c.fr) row(en() && c.alias ? c.alias[0] : n, L(c.fr, c.en));
      });
    } },
    whoami: { fr: "qui je suis", en: "who I am", run: function () {
      print("Mamadou Alpha Balde", "term-strong"); print(txt($(".hero-lead"))); print(txt($(".hero-sub")), "term-soft");
    } },
    projets: { alias: ["projects", "ls"], fr: "mes projets et leur état", en: "my projects and their status", run: function () {
      projects().forEach(function (p) { row(p.title.split(" — ")[0], p.state); });
      print(L("Détail : projet geotopo", "Details: project geotopo"), "term-soft");
    } },
    projet: { alias: ["project", "cat"], fr: "le détail d'un projet, ex. projet tailleur", en: "one project in detail, e.g. project tailleur", run: function (arg) {
      var p = find(arg);
      if (!p) return print(L("Projet introuvable. Tapez projets pour voir les noms.", "No such project. Type projects to see the names."), "term-soft");
      print(p.title, "term-strong"); print(p.role, "term-soft"); print(p.flow, "term-blue"); print(p.desc);
      if (p.href) row(L("lien", "link"), p.href, p.href);
    } },
    stack: { fr: "mes technologies", en: "my technologies", run: function () {
      all(".stack-card").forEach(function (c) { row(txt($("h3", c)), all(".chip", c).map(txt).join(", ")); });
    } },
    services: { alias: ["ping"], fr: "teste mes services en direct", en: "tests my services live", run: function () {
      return Promise.all(all("[data-service]").map(function (el) {
        var v = row(txt($("a", el)), "...");
        return measure(el.getAttribute("data-service"))
          .then(function (ms) { v.textContent = L("répond en ", "responds in ") + ms + " ms"; v.className = "term-blue"; })
          .catch(function () { v.textContent = L("non vérifié", "not verified"); });
      }));
    } },
    "git log": { alias: ["git"], fr: "les derniers commits de ce site, lus sur GitHub", en: "latest commits of this site, read from GitHub", run: function () {
      return fetch("https://api.github.com/repos/alpha-do-code/alpha-do-code.github.io/commits?per_page=5")
        .then(function (r) { if (!r.ok) throw 0; return r.json(); })
        .then(function (list) {
          list.forEach(function (c) { row(c.sha.slice(0, 7), c.commit.author.date.slice(0, 10) + "  " + c.commit.message.split("\n")[0], c.html_url); });
        })
        .catch(function () { print(L("GitHub ne répond pas ou limite les requêtes. Réessayez plus tard.", "GitHub is unreachable or rate limiting. Try again later."), "term-soft"); });
    } },
    portrait: { alias: ["neofetch"], fr: "ma photo en caractères", en: "my photo in characters", run: function () { print(ascii(), "term-ascii"); } },
    parcours: { alias: ["background"], fr: "formation et certifications", en: "education and certifications", run: function () {
      all(".tl-item").forEach(function (i) { row(txt($(".tl-date", i)), txt($(".tl-title", i))); });
      all(".cert strong").forEach(function (c) { row(L("certifié", "certified"), txt(c)); });
    } },
    contact: { fr: "comment me joindre", en: "how to reach me", run: function () {
      all("a.contact-card").forEach(function (a) { row(txt($(".contact-label", a)), txt($(".contact-value", a)), a.getAttribute("href")); });
    } },
    cv: { fr: "ouvre mon CV", en: "opens my CV", run: function () { row("cv", L("ouvrir le PDF", "open the PDF"), $("#cvLink").getAttribute("href")); } },
    theme: { fr: "clair ou sombre", en: "light or dark", run: function () { $("#themeToggle").click(); print("theme: " + root.getAttribute("data-theme")); } },
    clear: { fr: "vide l'écran", en: "clears the screen", run: function () { out.textContent = ""; } },
    sudo: { run: function () { print(L("Alpha n'est pas dans le fichier sudoers. Enfin si, mais pas pour vous.", "Nice try. This incident will not be reported."), "term-soft"); } },
    aller: { alias: ["cd"], run: function (arg) {
      var el = arg && document.getElementById({ projets: "projects", methode: "method", parcours: "path" }[plain(arg)] || plain(arg));
      if (el) go("#" + el.id); else print(L("Section inconnue.", "Unknown section."), "term-soft");
    } }
  };

  function resolve(line) {
    var parts = line.trim().split(/\s+/), first = plain(parts[0]), arg = parts.slice(1).join(" "), hit;
    Object.keys(COMMANDS).forEach(function (n) {
      if (n.split(" ")[0] === first || (COMMANDS[n].alias || []).indexOf(first) > -1) hit = hit || COMMANDS[n];
    });
    return { cmd: hit, arg: arg };
  }
  function run(line) {
    var p = print(line, "term-cmd");
    if (!line.trim()) return;
    var r = resolve(line);
    if (!r.cmd) return print(L("Commande inconnue. Tapez aide.", "Unknown command. Type help."), "term-soft");
    r.cmd.run(r.arg);
    // garder la commande visible quand la réponse est longue
    screen.scrollTop = Math.min(screen.scrollHeight, p.offsetTop - 12);
  }

  /* ---------- 4. SAISIE ---------- */

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var v = input.value;
    touched = true; input.value = "";
    if (v.trim()) history.push(v);
    cursor = history.length;
    run(v);
  });
  input.addEventListener("keydown", function (e) {
    touched = true;
    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      cursor = Math.max(0, Math.min(history.length, cursor + (e.key === "ArrowUp" ? -1 : 1)));
      input.value = history[cursor] || "";
    } else if (e.key === "Tab" && !e.shiftKey && input.value.trim()) {
      // Tab complète ; sur un champ vide, il quitte le terminal normalement
      var q = plain(input.value), names = [];
      Object.keys(COMMANDS).forEach(function (n) { names = names.concat(n, COMMANDS[n].alias || []); });
      var m = names.filter(function (n) { return n.indexOf(q) === 0 && n !== q; })[0];
      if (m) { e.preventDefault(); input.value = m; }
    }
  });
  // le texte que la démonstration était en train de taper ne doit pas se mêler à la saisie
  input.addEventListener("focus", function () { if (!touched) { touched = true; input.value = ""; } });
  screen.addEventListener("click", function (e) {
    if (e.target.tagName !== "A" && !String(window.getSelection())) input.focus({ preventScroll: true });
  });
  all("[data-cmd]", box).forEach(function (b) {
    b.addEventListener("click", function () { touched = true; input.value = ""; run(b.getAttribute(en() ? "data-cmd-en" : "data-cmd")); });
  });

  /* ---------- 5. DÉMONSTRATION : s'arrête dès que le visiteur prend la main ---------- */

  function type(line, done) {
    var i = 0;
    (function next() {
      if (touched) { if (document.activeElement !== input) input.value = ""; return; }
      input.value = line.slice(0, i++);
      if (i <= line.length + 1) return setTimeout(next, 55 + Math.random() * 60);
      setTimeout(function () { if (touched) return; input.value = ""; run(line); setTimeout(done, 2600); }, 260);
    })();
  }
  function demo() {
    if (reduce) return run("whoami");
    // téléphone : une seule commande, qui tient dans l'écran ; sinon le terminal retiendrait le défilement au doigt
    if (window.matchMedia("(max-width: 680px)").matches) return type("whoami", function () {});
    type("whoami", function () { type(L("projets", "projects"), function () { type(L("projet geotopo", "project geotopo"), function () {}); }); });
  }

  /* ---------- 6. DÉMARRAGE : journal réel, une fois par visite ---------- */

  function boot(done) {
    if (!root.classList.contains("boot")) return done();
    var el = document.createElement("div"), over = false, t0 = performance.now();
    el.className = "bootlog"; el.setAttribute("aria-hidden", "true");
    document.body.appendChild(el);
    function log(name, value) {
      if (over) return;
      var p = document.createElement("div"), v = document.createElement("span");
      p.textContent = "[" + ((performance.now() - t0) / 1000).toFixed(3) + "] " + name + " ";
      v.textContent = value; p.appendChild(v); el.appendChild(p);
    }
    function end() {
      if (over) return;
      over = true;
      try { sessionStorage.setItem("boot", "1"); } catch (e) {}
      root.classList.add("boot-out");
      setTimeout(function () { root.classList.remove("boot", "boot-out"); el.remove(); }, 700);
      ["keydown", "pointerdown", "wheel"].forEach(function (n) { window.removeEventListener(n, end); });
      done();
    }
    ["keydown", "pointerdown", "wheel"].forEach(function (n) { window.addEventListener(n, end, { passive: true }); });
    log("alpha@thies", L("démarrage", "starting"));
    setTimeout(function () { log("particules", window.WebGLRenderingContext ? "WebGL ok" : L("indisponible", "unavailable")); }, 220);
    setTimeout(function () { log("projets", projects().length + L(" chargés", " loaded")); }, 430);
    if (document.fonts) document.fonts.ready.then(function () { setTimeout(function () { log("polices", "ok"); }, 620); });
    all("[data-service]").forEach(function (s) {
      var name = txt($("a", s));
      new MutationObserver(function (m, o) {
        if (s.classList.contains("ok")) { log(name, txt($(".ms", s))); o.disconnect(); }
      }).observe(s, { attributes: true });
    });
    setTimeout(function () { log("interface", L("prête", "ready")); }, 1250);
    setTimeout(end, 1650);
  }

  boot(function () {
    if (!("IntersectionObserver" in window)) return demo();
    var o = new IntersectionObserver(function (e) {
      if (!e[0].isIntersecting) return;
      o.disconnect(); setTimeout(function () { if (!touched) demo(); }, 900);
    }, { threshold: 0.1 });
    o.observe(box);
  });
})();
