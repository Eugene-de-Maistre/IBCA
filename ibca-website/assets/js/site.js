/* =====================================================================
   IBCA website — shared header, menu and footer
   ---------------------------------------------------------------------
   The header (logo + menu) and the footer are written ONCE, here, and
   added automatically to every page. To change the menu, edit the
   MENU list below; to change the contact details or social links,
   edit SITE below. Nothing else in this file needs to be touched.
   ===================================================================== */

/* ---------- 1. General information (edit freely) ---------- */
var SITE = {
  name:      "International Biological Confidence Agency",
  shortName: "IBCA",
  subtitle:  "Agence internationale de la confiance biologique",
  email:     "ibca.message@gmail.com",
  author:    "Rodolphe de Maistre",
  x:         "https://x.com/ibcagency",
  linkedin:  "https://www.linkedin.com/company/international-biological-confidence-agency-ibca/posts/?viewAsMember=true",
  footerText:"Monitor the construction and global distribution of biological facilities at risk, assess potential hazards, and keep the public informed."
};

/* ---------- 2. The menu (edit freely) ----------
   Each entry is either a single page:
       { label: "News - Information", url: "news-information.html" }
   or a group that opens a drop-down list:
       { label: "Group name", children: [ {label:..., url:...}, ... ] }
   To ADD A PAGE: create the .html file (copy _template.html) and add a
   line here. To REMOVE a page from the menu: delete its line.        */
var MENU = [
  { label: "Accueil", url: "index.html" },
  { label: "Laboratories", children: [
      { label: "BSL-4 progression in the World",                     url: "bsl-4-progression-in-the-world.html" },
      { label: "BSL-3 progression in China",                         url: "bsl-3-progression-in-china.html" },
      { label: "Biolosafety Laboratories",                           url: "biolosafety-laboratories.html" },
      { label: "Environmental Impact Assessments",                   url: "environmental-impact-assessments.html" },
      { label: "Chinese Publications on Biosafety laboratory design", url: "chinese-publications-on-biosafety-laboratory-design.html" }
  ]},
  { label: "Biosafety", children: [
      { label: "Biosafety risk",      url: "biosafety-risk.html" },
      { label: "Biosafety Standards", url: "biosafety-standards.html" }
  ]},
  { label: "Biodefense programs", children: [
      { label: "United States Biodefense program", url: "united-states-biodefense-program.html" },
      { label: "India - Biodefense program",       url: "india-biodefense-program.html" },
      { label: "Japan - Biodefense program",       url: "japan-biodefense-program.html" },
      { label: "China Biodefense program",         url: "china-biodefense-program.html" },
      { label: "French biodefense program",        url: "french-biodefense-program.html" }
  ]},
  { label: "News - Information", url: "news-information.html" },
  { label: "Publications",       url: "publications.html" }
];

/* =====================================================================
   You do not need to edit anything below this line.
   ===================================================================== */
(function () {
  "use strict";

  var ICON = {
    chevron: '<svg class="chevron" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    up: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>'
  };

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  // Which page are we on? (e.g. "publications.html"; "" or "/" means the home page)
  var here = location.pathname.split("/").pop() || "index.html";
  if (here.indexOf(".") === -1) here += ".html";            // GitHub Pages also serves /publications
  function isHere(url) { return url === here; }

  /* ---------- Header ---------- */
  function buildMenu() {
    var html = "<ul>";
    MENU.forEach(function (item, i) {
      if (item.children) {
        var active = item.children.some(function (c) { return isHere(c.url); });
        html += '<li class="' + (active ? "is-active" : "") + '">' +
          '<button type="button" aria-expanded="false" aria-controls="submenu-' + i + '">' + esc(item.label) + ICON.chevron + "</button>" +
          '<ul class="submenu" id="submenu-' + i + '">';
        item.children.forEach(function (c) {
          html += '<li><a href="' + c.url + '"' + (isHere(c.url) ? ' aria-current="page"' : "") + ">" + esc(c.label) + "</a></li>";
        });
        html += "</ul></li>";
      } else {
        html += '<li><a href="' + item.url + '"' + (isHere(item.url) ? ' aria-current="page"' : "") + ">" + esc(item.label) + "</a></li>";
      }
    });
    return html + "</ul>";
  }

  var header = document.getElementById("site-header");
  if (header) {
    header.className = "site-header";
    header.innerHTML =
      '<div class="container site-header__inner">' +
        '<a class="brand" href="index.html">' +
          '<img src="assets/img/ibca-mark-green.png" alt="" width="52" height="52">' +
          '<span class="brand__text"><span class="brand__name">' + esc(SITE.shortName) + "</span>" +
          '<span class="brand__sub">' + esc(SITE.name) + "</span></span>" +
        "</a>" +
        '<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="main-nav" aria-label="Open the menu">' + ICON.menu + "</button>" +
        '<nav class="main-nav" id="main-nav" aria-label="Main menu">' + buildMenu() + "</nav>" +
      "</div>";

    var toggle = header.querySelector(".nav-toggle");
    var nav = header.querySelector(".main-nav");
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open);
      toggle.innerHTML = open ? ICON.close : ICON.menu;
      document.body.classList.toggle("nav-open", open);
    });

    var buttons = header.querySelectorAll(".main-nav button");
    function closeAll(except) {
      buttons.forEach(function (b) {
        if (b !== except) { b.setAttribute("aria-expanded", "false"); b.nextElementSibling.classList.remove("is-open"); }
      });
    }
    buttons.forEach(function (b) {
      b.addEventListener("click", function (e) {
        e.stopPropagation();
        var open = b.getAttribute("aria-expanded") !== "true";
        closeAll(b);
        b.setAttribute("aria-expanded", open);
        b.nextElementSibling.classList.toggle("is-open", open);
      });
    });
    document.addEventListener("click", function () { closeAll(null); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeAll(null); });
  }

  /* ---------- Breadcrumb in the green title band ---------- */
  var crumb = document.querySelector("[data-breadcrumb]");
  if (crumb) {
    var trail = '<a href="index.html">' + esc(MENU[0].label) + "</a>";
    MENU.forEach(function (item) {
      (item.children || []).forEach(function (c) {
        if (isHere(c.url)) trail += '<span aria-hidden="true">/</span>' + esc(item.label);
      });
    });
    crumb.innerHTML = trail;
  }

  /* ---------- Footer ---------- */
  var footer = document.getElementById("site-footer");
  if (footer) {
    footer.className = "site-footer";
    var cols = MENU.filter(function (m) { return m.children; }).slice(0, 2).map(function (g) {
      return "<div><h2>" + esc(g.label) + "</h2><ul>" + g.children.map(function (c) {
        return '<li><a href="' + c.url + '">' + esc(c.label) + "</a></li>";
      }).join("") + "</ul></div>";
    }).join("");
    var others = [];
    MENU.forEach(function (m) { if (m.children) { if (MENU.filter(function (x) { return x.children; }).indexOf(m) >= 2) others = others.concat(m.children); } else others.push(m); });
    footer.innerHTML =
      '<div class="container site-footer__grid">' +
        '<div class="footer-brand"><img src="assets/img/ibca-mark-white.png" alt="" width="64" height="64"><div>' +
          "<strong>" + esc(SITE.name) + "</strong>" +
          "<p>" + esc(SITE.footerText) + "</p>" +
          '<p>Email: <a href="mailto:' + SITE.email + '">' + esc(SITE.email) + "</a><br>Author: " + esc(SITE.author) + "</p>" +
          '<div class="social">' +
            '<a href="' + SITE.x + '" target="_blank" rel="noopener" aria-label="IBCA on X">' + ICON.x + "</a>" +
            '<a href="' + SITE.linkedin + '" target="_blank" rel="noopener" aria-label="IBCA on LinkedIn">' + ICON.linkedin + "</a>" +
          "</div></div></div>" +
        cols +
        "<div><h2>More</h2><ul>" + others.map(function (c) { return '<li><a href="' + c.url + '">' + esc(c.label) + "</a></li>"; }).join("") + "</ul></div>" +
      "</div>" +
      '<div class="site-footer__bottom"><div class="container"><span>© ' + new Date().getFullYear() + " " + esc(SITE.name) + " (" + esc(SITE.shortName) + ")</span>" +
      '<a href="#top">Back to top ↑</a></div></div>';
  }

  /* ---------- Back-to-top button ---------- */
  var up = document.createElement("button");
  up.className = "back-to-top"; up.type = "button"; up.setAttribute("aria-label", "Back to top"); up.innerHTML = ICON.up;
  up.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  document.body.appendChild(up);
  window.addEventListener("scroll", function () { up.classList.toggle("is-visible", window.scrollY > 600); }, { passive: true });

  /* ---------- Click on an image to enlarge it ---------- */
  var box = document.createElement("div");
  box.className = "lightbox"; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", "Enlarged image");
  box.innerHTML = '<button class="lightbox__close" type="button" aria-label="Close">×</button><img alt="">';
  document.body.appendChild(box);
  function closeBox() { box.classList.remove("is-open"); }
  box.addEventListener("click", closeBox);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeBox(); });
  document.querySelectorAll(".ibca figure img").forEach(function (img) {
    if (img.closest("a")) return;                 // linked images open their link instead
    img.classList.add("zoomable");
    img.addEventListener("click", function () {
      box.querySelector("img").src = img.currentSrc || img.src;
      box.querySelector("img").alt = img.alt;
      box.classList.add("is-open");
    });
  });

  /* ---------- Search box on the News and Publications pages ----------
     Any element with data-filter="..." gets a search box that hides the
     cards (<article class="card">) that do not contain the typed words. */
  document.querySelectorAll("[data-filter]").forEach(function (list) {
    var items = list.querySelectorAll("article.card");
    var form = document.createElement("div");
    form.className = "filter";
    form.innerHTML = '<label for="filter-input">Search</label>' +
      '<input id="filter-input" type="search" placeholder="' + esc(list.getAttribute("data-filter")) + '">' +
      '<span class="filter__count" aria-live="polite"></span>';
    list.parentNode.insertBefore(form, list);
    var input = form.querySelector("input"), count = form.querySelector(".filter__count");
    function run() {
      var words = input.value.toLowerCase().split(/\s+/).filter(Boolean), shown = 0;
      items.forEach(function (it) {
        var text = it.textContent.toLowerCase();
        var ok = words.every(function (w) { return text.indexOf(w) !== -1; });
        it.hidden = !ok; if (ok) shown++;
      });
      count.textContent = words.length ? shown + " of " + items.length + " shown" : items.length + " items";
    }
    input.addEventListener("input", run); run();
  });

  /* ---------- "On this page" list for long pages ----------
     Any element with data-toc gets a clickable list of the page's
     section titles (<h2>), built automatically. */
  document.querySelectorAll("[data-toc]").forEach(function (target) {
    var heads = document.querySelectorAll(".ibca .block h2, .ibca .block h3.toc-item");
    if (heads.length < 4) return;
    var html = "<h2>On this page</h2><ol>";
    heads.forEach(function (h, i) {
      if (!h.id) h.id = "section-" + (i + 1);
      html += '<li><a href="#' + h.id + '">' + esc(h.textContent.trim()) + "</a></li>";
    });
    target.className = "toc"; target.innerHTML = html + "</ol>";
  });

  /* ---------- Home page: show the 3 latest news automatically ----------
     Reads the first three cards of news-information.html, so the home
     page is always up to date without editing it. */
  var latest = document.querySelector("[data-latest-news]");
  if (latest && window.fetch) {
    fetch("news-information.html").then(function (r) { return r.text(); }).then(function (html) {
      var doc = new DOMParser().parseFromString(html, "text/html");
      var cards = Array.prototype.slice.call(doc.querySelectorAll("article.card"), 0, 3);
      if (!cards.length) return;
      latest.innerHTML = cards.map(function (c) {
        var h = c.querySelector("h2"), img = c.querySelector("img"), p = c.querySelector("p:not(.date)");
        var d = c.querySelector(".date");
        return '<article class="card">' +
          (img ? '<img src="' + img.getAttribute("src") + '" alt="" loading="lazy">' : "") +
          '<div class="card__body">' + (d ? '<p class="date">' + esc(d.textContent) + "</p>" : "") +
          '<h3><a href="news-information.html#' + c.id + '">' + esc(h ? h.textContent : "") + "</a></h3>" +
          (p ? "<p>" + esc(p.textContent.slice(0, 160)) + (p.textContent.length > 160 ? "…" : "") + "</p>" : "") +
          "</div></article>";
      }).join("");
      latest.closest("[data-latest-wrapper]").hidden = false;
    }).catch(function () { /* opened from the hard disk: the block stays hidden */ });
  }
})();
