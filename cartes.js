/* ============================================================
   CARTES DE PROJET — schémas à explorer
   Toucher un élément du schéma explique son rôle dans ce projet ;
   « Suivre le trajet » les parcourt dans l'ordre. À la souris, la
   carte s'incline. Sans JavaScript, les schémas restent lisibles.
   ============================================================ */

(function () {
  "use strict";

  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function L(pair) { return pair[root.getAttribute("lang") === "en" ? 1 : 0]; }

  var HINT = ["Touchez un élément du schéma pour voir son rôle.", "Tap any part of the diagram to see what it does."];
  var PLAY = ["Suivre le trajet", "Follow the path"];
  var STOP = ["Arrêter", "Stop"];

  // un texte [français, anglais] par élément, dans l'ordre du schéma
  var ROLES = {
    gayetech: [
      ["L'interface de la boutique, construite avec Vite et publiée sur Vercel.", "The shop's interface, built with Vite and published on Vercel."],
      ["L'API Node.js, sur Render, protégée par JWT, Helmet et une limite de débit.", "The Node.js API, on Render, protected by JWT, Helmet and rate limiting."],
      ["Les données, sur MongoDB Atlas. Les images, elles, sont chez Cloudinary.", "The data, on MongoDB Atlas. Images are stored on Cloudinary."]
    ],
    communaute: [
      ["L'espace communautaire et la messagerie que voient les membres.", "The community space and messaging that members see."],
      ["L'API Node.js, à laquelle j'ai contribué et que je suis en production.", "The Node.js API, which I contributed to and monitor in production."],
      ["La base de données de la plateforme.", "The platform's database."]
    ],
    market: [
      ["La boutique, la caisse des magasins et l'espace de chaque gérant.", "The shop, the stores' point of sale and each manager's area."],
      ["L'API en Node.js : commandes, stock par lots et suivi des magasins.", "The Node.js API: orders, batch-based stock and store monitoring."],
      ["Les produits, les lots, les commandes et les magasins.", "Products, batches, orders and stores."],
      ["Le paiement mobile. Une vente n'est confirmée qu'une fois payée.", "Mobile payment. A sale is only confirmed once it is paid."]
    ],
    lms: [
      ["Les espaces de l'élève, du professeur et de l'administration.", "The student, teacher and admin areas."],
      ["L'API en Node.js : accès aux cours, documents PDF et envoi des vidéos.", "The Node.js API: course access, PDF documents and video upload."],
      ["Les formations, les comptes et les abonnements.", "Courses, accounts and subscriptions."]
    ],
    boulangerie: [
      ["L'application, à installer depuis le navigateur du téléphone.", "The app, installed from the phone's browser."],
      ["La base du téléphone. Tout y est écrit d'abord, même sans réseau.", "The phone's own database. Everything is written here first, even offline."],
      ["Le serveur : il sépare chaque boulangerie par des règles RLS.", "The server: it separates each bakery with RLS rules."]
    ],
    tailleur: [
      ["Une seule application, installable sur Android comme sur iPhone.", "A single app, installed from the browser on both Android and iPhone."],
      ["La base locale, en WebAssembly : l'atelier travaille même sans réseau.", "The local database, in WebAssembly: the workshop keeps working offline."],
      ["La sauvegarde en ligne, protégée par des règles d'accès RLS.", "The online backup, protected by RLS access rules."]
    ],
    geotopo: [
      ["L'application de terrain. Sans réseau, les points attendent dans IndexedDB.", "The field app. Points entered offline wait in IndexedDB."],
      ["Un Worker Cloudflare, placé devant l'API.", "A Cloudflare Worker, sitting in front of the API."],
      ["L'API, hébergée sur Render, qui reçoit les données synchronisées.", "The API, hosted on Render, which receives the synced data."],
      ["La base centrale, à laquelle l'API accède avec Prisma.", "The central database, which the API reaches through Prisma."]
    ],
    jom: [
      ["Les pages, en TypeScript. Tous les contenus tiennent dans un seul fichier.", "The pages, in TypeScript. All content lives in a single file."],
      ["Le site devient des pages toutes prêtes : pas de serveur à maintenir.", "The site becomes ready-made pages: no server to maintain."],
      ["L'hébergement prévu, qui recevra aussi les messages du formulaire de contact.", "The planned host, which will also receive contact form messages."]
    ],
    agachu: [
      ["Le site : boutiques, restaurants et créateurs, en français, anglais et arabe.", "The website: shops, restaurants and creators, in French, English and Arabic."],
      ["L'API, dans le même monorepo Turborepo que le site.", "The API, in the same Turborepo monorepo as the website."],
      ["Le lien entre l'API et la base de données.", "The link between the API and the database."],
      ["La base de données principale, complétée par Redis.", "The main database, alongside Redis."]
    ],
    ndimbeul: [
      ["L'application mobile, avec un mode hors-ligne et des cartes OpenStreetMap.", "The mobile app, with an offline mode and OpenStreetMap maps."],
      ["L'API en Node.js, entre l'application et les données du réseau de bus.", "The Node.js API, between the app and the bus network data."],
      ["L'extension géographique de PostgreSQL : positions et tracés.", "PostgreSQL's geographic extension, for working with positions and routes."]
    ],
    vaisselle: [
      ["La fenêtre Windows de l'application, livrée avec un installateur.", "The app's Windows window, shipped with an installer."],
      ["Le cœur : caisse, ventes à crédit, inventaire, rapports PDF et tickets.", "The core: point of sale, credit sales, inventory, PDF reports and receipts."],
      ["L'accès aux données, avec des écritures de stock atomiques.", "Data access, with atomic stock writes."]
    ]
  };

  var cards = [];

  document.querySelectorAll(".project[data-schema]").forEach(function (card) {
    var roles = ROLES[card.getAttribute("data-schema")];
    var items = Array.prototype.slice.call(card.querySelectorAll(".flow li"));
    if (!roles || roles.length !== items.length) return;

    var current = -1, timer = 0, playing = false;

    var nodes = items.map(function (li, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "flow-node";
      b.setAttribute("aria-pressed", "false");
      b.appendChild(li.firstElementChild);
      li.appendChild(b);
      b.addEventListener("click", function () { stop(); show(current === i ? -1 : i); });
      return b;
    });

    var info = document.createElement("div");
    info.className = "flow-info";
    var text = document.createElement("p");
    text.setAttribute("aria-live", "polite");
    var play = document.createElement("button");
    play.type = "button";
    play.className = "flow-play";
    info.appendChild(text); info.appendChild(play);
    card.querySelector(".project-media").appendChild(info);

    function paint() {
      text.textContent = L(current < 0 ? HINT : roles[current]);
      play.textContent = L(playing ? STOP : PLAY);
    }
    function show(i) {
      current = i;
      card.classList.toggle("exploring", i > -1);
      items.forEach(function (li, n) {
        li.classList.toggle("lit", n <= i);
        li.classList.toggle("on", n === i);
        nodes[n].setAttribute("aria-pressed", String(n === i));
      });
      paint();
    }
    function stop() { clearTimeout(timer); playing = false; paint(); }
    function step(i) {
      if (i >= items.length) return stop();
      show(i);
      timer = setTimeout(function () { step(i + 1); }, 3200);
    }
    play.addEventListener("click", function () {
      if (playing) return stop();
      show(-1);
      playing = true;
      step(0);
    });

    paint();
    cards.push(paint);
  });

  // téléphone : descriptions repliées, dépliables d'un appui
  document.querySelectorAll(".project").forEach(function (card, i) {
    var desc = card.querySelector(".project-desc"), more = document.createElement("button"), open = false;
    desc.id = desc.id || "desc-" + i;
    more.type = "button";
    more.className = "desc-more";
    more.setAttribute("aria-controls", desc.id);
    desc.insertAdjacentElement("afterend", more);
    function paint() {
      desc.classList.toggle("folded", !open);
      more.setAttribute("aria-expanded", String(open));
      more.textContent = L(open ? ["Réduire", "Show less"] : ["Lire la suite", "Read more"]);
    }
    more.addEventListener("click", function () { open = !open; paint(); });
    paint();
    cards.push(paint);
  });

  // la langue change : les textes affichés suivent
  new MutationObserver(function () { cards.forEach(function (p) { p(); }); })
    .observe(root, { attributes: true, attributeFilter: ["lang"] });

  // inclinaison légère vers le pointeur
  if (!reduce && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.querySelectorAll(".project").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--ry", ((e.clientX - r.left) / r.width - 0.5) * 5 + "deg");
        card.style.setProperty("--rx", (0.5 - (e.clientY - r.top) / r.height) * 4 + "deg");
      }, { passive: true });
      card.addEventListener("pointerleave", function () {
        card.style.removeProperty("--rx"); card.style.removeProperty("--ry");
      });
    });
  }
})();
