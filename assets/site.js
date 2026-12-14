/* ============================================================
   FOCUS explainers: shared page behavior on top of bf.js.
   - fills #toc (nav.bf-toc) from the h2/h3 headings in main.bf-doc__main
   - fills nav.bf-crumbs[data-auto] and nav.bf-pager[data-auto] from
     window.SITE_NAV (nav.js)
   bf.js handles the on-this-page highlight.
   Load once per page at the end of <body>, after nav.js and before any
   page-local script. It runs at once (not on DOMContentLoaded) so that
   bf.js, which is deferred, finds #toc already built.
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

  /* ---------- locate the current page in the nav data ---------- */
  function locate() {
    for (var g = 0; g < NAV.length; g++) {
      for (var i = 0; i < NAV[g].items.length; i++) {
        if (basename(NAV[g].items[i].path) === HERE) return { g: g, i: i };
      }
    }
    return null;
  }

  /* ---------- on this page ---------- */
  function buildToc() {
    var host = document.getElementById("toc");
    if (!host) return;
    var scope = document.querySelector(".bf-doc__main");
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
  }

  /* ---------- breadcrumbs and pager ---------- */
  function buildCrumbs(here) {
    var host = document.querySelector("nav.bf-crumbs[data-auto]");
    if (!host || !here) return;
    var grp = NAV[here.g], it = grp.items[here.i];
    host.innerHTML = '<ol><li><a href="https://beau-finopsorg.github.io/">FOCUS community</a></li>' +
      '<li><a href="' + BASE + 'index.html">Explainers</a></li>' +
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

  function init() {
    buildToc();
    var here = locate();
    buildCrumbs(here);
    buildPager(here);
  }
  init();
})();
