/* ============================================================
   FOCUS explainers — shared docs shell behavior
   - renders the left nav from window.SITE_NAV (see nav.js)
   - builds the right "On this page" index from h2/h3 in .site-content
   - scroll-spy highlighting + mobile drawer toggle
   No dependencies. Safe to load once per page, before </body>.
   ============================================================ */
(function () {
  "use strict";

  function slug(s) {
    return s.toLowerCase().trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "") || "section";
  }
  function basename(p) {
    var b = (p || "").split("?")[0].split("#")[0].split("/").filter(Boolean).pop() || "";
    return b.toLowerCase();
  }

  /* ---------- left nav ---------- */
  function buildLeftNav() {
    var host = document.getElementById("leftnav");
    if (!host || !Array.isArray(window.SITE_NAV)) return;
    var base = window.SITE_BASE || "";              // "" at root, "../" one level deep, etc.
    var hereFile = basename(location.pathname) || "index.html";
    var html = '<div class="nav-search">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>' +
      '<input type="search" id="navq" placeholder="Search pages…" autocomplete="off" aria-label="Search pages">' +
      '</div><div id="nav-groups">';
    window.SITE_NAV.forEach(function (grp) {
      html += '<div class="grp"><p class="grp-title">' + grp.title + "</p>";
      grp.items.forEach(function (it) {
        var path = it.path || "index.html";
        var href = base + path;
        var active = basename(path) === hereFile;
        html += '<a href="' + href + '"' + (active ? ' class="active"' : "") + ">" + it.label + "</a>";
      });
      html += "</div>";
    });
    html += '<p class="nav-empty" hidden>No pages match.</p></div>';
    host.innerHTML = html;
    wireNavSearch(host);
    /* Centre the active link inside the nav's own scroller. scrollIntoView()
       walks every scrollable ancestor, so on a page whose entry sits near the
       bottom of a long nav it drags the document down too. */
    var act = host.querySelector("a.active");
    if (act && host.scrollHeight > host.clientHeight) {
      host.scrollTop = Math.max(0, act.offsetTop - host.clientHeight / 2);
    }
  }

  function wireNavSearch(host) {
    var input = host.querySelector("#navq");
    var empty = host.querySelector(".nav-empty");
    if (!input) return;
    input.addEventListener("input", function () {
      var q = input.value.trim().toLowerCase();
      var anyVisible = false;
      host.querySelectorAll(".grp").forEach(function (grp) {
        var groupHit = false;
        grp.querySelectorAll("a").forEach(function (a) {
          var hit = !q || a.textContent.toLowerCase().indexOf(q) !== -1;
          a.hidden = !hit;
          if (hit) { groupHit = true; anyVisible = true; }
        });
        grp.hidden = !groupHit;
      });
      if (empty) empty.hidden = anyVisible || !q;
    });
    input.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { input.value = ""; input.dispatchEvent(new Event("input")); }
      if (e.key === "Enter") {
        var first = host.querySelector(".grp:not([hidden]) a:not([hidden])");
        if (first) first.click();
      }
    });
  }


  /* ---------- right "on this page" ---------- */
  function buildToc() {
    var host = document.getElementById("toc");
    var content = document.querySelector(".site-content");
    if (!host || !content) return;
    var heads = content.querySelectorAll("h2, h3");
    if (!heads.length) { host.style.display = "none"; return; }
    var seen = {}, html = '<p class="toc-title">On this page</p>', items = [];
    heads.forEach(function (h) {
      if (h.offsetParent === null && h.getClientRects().length === 0) return; // skip hidden
      var txt = (h.textContent || "").trim();
      if (!txt) return;
      var id = h.id;
      if (!id) { id = slug(txt); while (seen[id]) id += "-x"; h.id = id; }
      seen[id] = 1;
      var lvl = h.tagName === "H3" ? "lvl3" : "lvl2";
      html += '<a href="#' + id + '" class="' + lvl + '" data-id="' + id + '">' + txt + "</a>";
      items.push(id);
    });
    host.innerHTML = html;

    /* scroll-spy */
    var links = {};
    host.querySelectorAll("a").forEach(function (a) { links[a.getAttribute("data-id")] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          Object.keys(links).forEach(function (k) { links[k].classList.remove("active"); });
          var cur = links[e.target.id];
          if (cur) cur.classList.add("active");
        }
      });
    }, { rootMargin: "0px 0px -75% 0px", threshold: 0 });
    items.forEach(function (id) { var el = document.getElementById(id); if (el) io.observe(el); });
  }

  /* ---------- mobile drawer ---------- */
  function wireDrawer() {
    var burger = document.querySelector(".site-header .burger");
    var nav = document.getElementById("leftnav");
    var scrim = document.querySelector(".site-scrim");
    if (!burger || !nav) return;
    function close() { nav.classList.remove("open"); if (scrim) scrim.classList.remove("show"); }
    burger.addEventListener("click", function () {
      nav.classList.toggle("open");
      if (scrim) scrim.classList.toggle("show");
    });
    if (scrim) scrim.addEventListener("click", close);
    nav.addEventListener("click", function (e) { if (e.target.tagName === "A") close(); });
  }


  function init() { buildLeftNav(); buildToc(); wireDrawer(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
