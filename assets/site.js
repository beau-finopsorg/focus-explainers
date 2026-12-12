/* ============================================================
   FOCUS explainers: shared page behavior on top of bf.js.
   - fills #leftnav (inside details.bf-sidenav) from window.SITE_NAV (nav.js)
   - fills #toc (nav.bf-toc) from the h2/h3 headings in main.bf-doc__main
   - fills nav.bf-crumbs[data-auto] and nav.bf-pager[data-auto]
   bf.js handles the side-nav collapse and the on-this-page highlight.
   Load once per page at the end of <body>, after nav.js and before any
   page-local script. It runs at once (not on DOMContentLoaded) so that
   bf.js, which is deferred, finds #toc already built.
   Pages that still use the legacy .site-* chrome get the old behavior.
   No dependencies. Every fill has static fallback markup in the page.
   ============================================================ */
(function () {
  "use strict";

  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function slug(s) {
    return s.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "") || "section";
  }
  function basename(p) {
    return ((p || "").split("?")[0].split("#")[0].split("/").filter(Boolean).pop() || "").toLowerCase();
  }
  var BASE = window.SITE_BASE || "";
  var HERE = basename(location.pathname) || "index.html";
  var NAV = Array.isArray(window.SITE_NAV) ? window.SITE_NAV : [];
  var isBf = !!document.querySelector(".bf-doc");

  /* ---------- locate the current page in the nav data ---------- */
  function locate() {
    for (var g = 0; g < NAV.length; g++) {
      for (var i = 0; i < NAV[g].items.length; i++) {
        if (basename(NAV[g].items[i].path) === HERE) return { g: g, i: i };
      }
    }
    return null;
  }

  /* ---------- left nav ---------- */
  function buildLeftNav() {
    var host = document.getElementById("leftnav");
    if (!host || !NAV.length) return;
    var html;
    if (isBf) {
      html = '<label class="bf-sr" for="navq">Search pages</label>' +
        '<input class="bf-input" type="search" id="navq" placeholder="Search pages" autocomplete="off" style="width:100%">' +
        '<div id="nav-groups">';
      NAV.forEach(function (grp) {
        html += '<section class="grp"><h2>' + esc(grp.title) + "</h2><ul>";
        grp.items.forEach(function (it) {
          var path = it.path || "index.html";
          var cur = basename(path) === HERE ? ' aria-current="page"' : "";
          html += '<li><a href="' + BASE + path + '"' + cur + ">" + esc(it.label) + "</a></li>";
        });
        html += "</ul></section>";
      });
      html += '<p class="nav-empty" hidden>No pages match.</p></div>';
    } else {
      html = '<div class="nav-search"><input type="search" id="navq" placeholder="Search pages…" autocomplete="off" aria-label="Search pages"></div><div id="nav-groups">';
      NAV.forEach(function (grp) {
        html += '<div class="grp"><p class="grp-title">' + esc(grp.title) + "</p>";
        grp.items.forEach(function (it) {
          var path = it.path || "index.html";
          html += '<a href="' + BASE + path + '"' + (basename(path) === HERE ? ' class="active"' : "") + ">" + esc(it.label) + "</a>";
        });
        html += "</div>";
      });
      html += '<p class="nav-empty" hidden>No pages match.</p></div>';
    }
    host.innerHTML = html;
    wireNavSearch(host);
    /* Centre the current link inside the nav's own scroller (not the document). */
    var scroller = isBf ? host.closest(".bf-sidenav") : host;
    var act = host.querySelector('[aria-current="page"], a.active');
    if (scroller && act && scroller.scrollHeight > scroller.clientHeight) {
      var top = act.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop;
      scroller.scrollTop = Math.max(0, top - scroller.clientHeight / 2);
    }
  }

  function wireNavSearch(host) {
    var input = host.querySelector("#navq");
    var empty = host.querySelector(".nav-empty");
    if (!input) return;
    input.addEventListener("input", function () {
      var q = input.value.trim().toLowerCase(), any = false;
      host.querySelectorAll(".grp").forEach(function (grp) {
        var groupHit = false;
        grp.querySelectorAll("a").forEach(function (a) {
          var hit = !q || a.textContent.toLowerCase().indexOf(q) !== -1;
          (isBf ? a.parentNode : a).hidden = !hit;
          if (hit) { groupHit = true; any = true; }
        });
        grp.hidden = !groupHit;
      });
      if (empty) empty.hidden = any || !q;
    });
    input.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { input.value = ""; input.dispatchEvent(new Event("input")); }
      if (e.key === "Enter") {
        var first = host.querySelector(".grp:not([hidden]) a:not([hidden])");
        if (first && first.offsetParent !== null) first.click();
      }
    });
  }

  /* ---------- on this page ---------- */
  function buildToc() {
    var host = document.getElementById("toc");
    if (!host) return;
    var scope = document.querySelector(".bf-doc__main") || document.querySelector(".site-content");
    if (!scope) return;
    var heads = [].slice.call(scope.querySelectorAll("h2, h3")).filter(function (h) {
      return !h.closest(".bf-callout, .bf-panel, .bf-footnotes, .bf-tooltip, [data-toc='off']") && h.getAttribute("data-toc") !== "off";
    });
    if (!heads.length) return;
    var seen = {}, items = [];
    heads.forEach(function (h) {
      var txt = (h.textContent || "").trim();
      if (!txt) return;
      var id = h.id;
      if (!id) { id = slug(txt); while (seen[id] || document.getElementById(id)) id += "-x"; h.id = id; }
      seen[id] = 1;
      items.push({ id: id, txt: txt, lvl: h.tagName === "H3" ? 3 : 2 });
    });
    if (isBf) {
      var groups = [];
      items.forEach(function (it) {
        if (it.lvl === 2 || !groups.length) groups.push({ it: it, kids: [] });
        else groups[groups.length - 1].kids.push(it);
      });
      var html = "<b>On this page</b><ol>";
      groups.forEach(function (g) {
        html += '<li><a href="#' + g.it.id + '">' + esc(g.it.txt) + "</a>";
        if (g.kids.length) {
          html += "<ol>";
          g.kids.forEach(function (k) { html += '<li><a href="#' + k.id + '">' + esc(k.txt) + "</a></li>"; });
          html += "</ol>";
        }
        html += "</li>";
      });
      html += "</ol>";
      host.innerHTML = html;
      host.hidden = false;
      return;
    }
    var h = '<p class="toc-title">On this page</p>';
    items.forEach(function (it) { h += '<a href="#' + it.id + '" class="lvl' + it.lvl + '" data-id="' + it.id + '">' + esc(it.txt) + "</a>"; });
    host.innerHTML = h;
    var links = {};
    host.querySelectorAll("a").forEach(function (a) { links[a.getAttribute("data-id")] = a; });
    if (!("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        Object.keys(links).forEach(function (k) { links[k].classList.remove("active"); });
        if (links[e.target.id]) links[e.target.id].classList.add("active");
      });
    }, { rootMargin: "0px 0px -75% 0px", threshold: 0 });
    items.forEach(function (it) { var el = document.getElementById(it.id); if (el) io.observe(el); });
  }

  /* ---------- breadcrumbs and pager ---------- */
  function buildCrumbs(here) {
    var host = document.querySelector("nav.bf-crumbs[data-auto]");
    if (!host || !here) return;
    var grp = NAV[here.g], it = grp.items[here.i];
    host.innerHTML = '<ol><li><a href="' + BASE + 'index.html">Explainers</a></li>' +
      '<li><a href="' + BASE + "index.html#" + esc(grp.id) + '">' + esc(grp.title) + "</a></li>" +
      '<li aria-current="page">' + esc(it.label) + "</li></ol>";
  }
  function buildPager(here) {
    var host = document.querySelector("nav.bf-pager[data-auto]");
    if (!host || !here) return;
    var items = NAV[here.g].items, prev = items[here.i - 1], next = items[here.i + 1], html = "";
    if (prev) html += '<a class="bf-pager__prev" href="' + BASE + prev.path + '" rel="prev"><small>Previous</small><b>' + esc(prev.label) + "</b></a>";
    if (next) html += '<a class="bf-pager__next" href="' + BASE + next.path + '" rel="next"><small>Next</small><b>' + esc(next.label) + "</b></a>";
    if (!html) { host.hidden = true; return; }
    host.innerHTML = html;
  }

  /* ---------- legacy drawer (pages not yet converted) ---------- */
  function wireDrawer() {
    var burger = document.querySelector(".site-header .burger");
    var nav = document.getElementById("leftnav");
    var scrim = document.querySelector(".site-scrim");
    if (!burger || !nav) return;
    function close() { nav.classList.remove("open"); if (scrim) scrim.classList.remove("show"); }
    burger.addEventListener("click", function () { nav.classList.toggle("open"); if (scrim) scrim.classList.toggle("show"); });
    if (scrim) scrim.addEventListener("click", close);
    nav.addEventListener("click", function (e) { if (e.target.tagName === "A") close(); });
  }

  function init() {
    buildLeftNav();
    buildToc();
    var here = locate();
    buildCrumbs(here);
    buildPager(here);
    if (!isBf) wireDrawer();
  }
  if (document.getElementById("leftnav") || document.readyState !== "loading") init();
  else document.addEventListener("DOMContentLoaded", init);
})();
