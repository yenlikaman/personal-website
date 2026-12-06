(function () {
  "use strict";

  var SUPPORTED = ["kk", "ru", "en"];
  var DEFAULT_LANG = "en";
  var STORAGE_KEY = "site-lang";
  var dict = window.I18N || {};
  var current = DEFAULT_LANG;

  /* ---------- helpers ---------- */
  function get(obj, path) {
    return path.split(".").reduce(function (o, k) { return o == null ? undefined : o[k]; }, obj);
  }
  function isTodo(s) { return typeof s === "string" && (s.indexOf("TODO") === 0 || s.indexOf("TODO_") !== -1); }
  function safeStore(action, value) {
    try {
      if (action === "get") return window.localStorage.getItem(STORAGE_KEY);
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch (e) { /* storage may be blocked: language still works for this visit */ }
    return null;
  }
  function setText(el, text) {
    el.textContent = text;
    el.classList.toggle("todo", isTodo(text));
  }
  function safeHref(href) {
    // only allow https:, mailto: and same-page links
    return /^(https:\/\/|mailto:|#)/.test(href) && !isTodo(href) ? href : null;
  }

  /* ---------- language detection ---------- */
  function detectLanguage() {
    var fromUrl = new URLSearchParams(window.location.search).get("lang");
    if (SUPPORTED.indexOf(fromUrl) !== -1) return fromUrl;
    var stored = safeStore("get");
    if (SUPPORTED.indexOf(stored) !== -1) return stored;
    return DEFAULT_LANG; // English by default; visitors switch with the selector
  }

  /* ---------- rendering ---------- */
  function renderList(ul, items) {
    ul.textContent = "";
    (items || []).forEach(function (item) {
      var li = document.createElement("li");
      if (typeof item === "string") {
        setText(li, item);
      } else if (ul.classList.contains("steps")) {
        var n = document.createElement("span"); n.className = "step-num"; n.setAttribute("aria-hidden", "true");
        n.textContent = ("0" + (ul.children.length + 1)).slice(-2);
        var tx = document.createElement("span"); tx.textContent = item.title;
        li.appendChild(n); li.appendChild(tx);
      } else if (ul.classList.contains("stats")) {
        var num = document.createElement("strong"); num.textContent = item.title;
        var lab = document.createElement("span"); lab.textContent = item.text;
        li.appendChild(num); li.appendChild(lab);
      } else if (ul.classList.contains("links")) {
        var href = safeHref(item.href);
        var node = document.createElement(href ? "a" : "span");
        if (href) {
          node.href = href;
          if (href.indexOf("https://") === 0) { node.target = "_blank"; node.rel = "noopener noreferrer"; }
          node.textContent = item.title;
        } else {
          setText(node, item.title + " — TODO");
        }
        li.appendChild(node);
      } else {
        if (item.image) {
          var im = document.createElement("img");
          im.src = item.image; im.alt = item.alt || ""; im.loading = "lazy";
          im.width = 480; im.height = 920; im.className = "card-photo";
          li.appendChild(im); li.classList.add("has-photo");
        }
        var h = document.createElement("h3");
        setText(h, item.title);
        li.appendChild(h);
        if (item.text) { var p = document.createElement("p"); setText(p, item.text); li.appendChild(p); }
        if (item.tags) { var tg = document.createElement("p"); tg.className = "tags"; tg.textContent = item.tags.join(" · "); li.appendChild(tg); }
        var link = item.href && safeHref(item.href);
        if (link) {
          var a = document.createElement("a");
          a.href = link; a.textContent = item.link || "Link";
          a.target = "_blank"; a.rel = "noopener noreferrer";
          li.appendChild(a);
        }
      }
      ul.appendChild(li);
    });
  }

  function applyLanguage(lang) {
    var t = dict[lang];
    if (!t) return;
    current = lang;
    document.documentElement.lang = lang;
    document.title = t.meta.title;
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", t.meta.description);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var val = get(t, el.getAttribute("data-i18n"));
      if (typeof val === "string") setText(el, val);
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var val = get(t, el.getAttribute("data-i18n-alt"));
      if (val) el.setAttribute("alt", val);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var val = get(t, el.getAttribute("data-i18n-aria"));
      if (val) el.setAttribute("aria-label", val);
    });
    document.querySelectorAll("[data-list]").forEach(function (ul) {
      renderList(ul, get(t, ul.getAttribute("data-list")));
    });
    document.querySelectorAll(".lang-switch button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });
    var nav = document.getElementById("site-nav");
    if (nav) nav.setAttribute("aria-label", t.menu);

    // keep the language in the URL so links can be shared, keep the #section
    var url = new URL(window.location.href);
    url.searchParams.set("lang", lang);
    try { history.replaceState(null, "", url.pathname + url.search + url.hash); } catch (e) {}
    safeStore("set", lang);
    clearFormErrors();
  }

  /* ---------- mobile menu ---------- */
  function initMenu() {
    var btn = document.querySelector(".menu-toggle");
    var nav = document.getElementById("site-nav");
    if (!btn || !nav) return;
    function setOpen(open) {
      btn.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("open", open);
    }
    btn.addEventListener("click", function () { setOpen(btn.getAttribute("aria-expanded") !== "true"); });
    nav.addEventListener("click", function (e) { if (e.target.tagName === "A") setOpen(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) { setOpen(false); btn.focus(); }
    });
  }

  /* ---------- scroll reveal + active nav ---------- */
  function initObservers() {
    var sections = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      sections.forEach(function (s) { s.classList.add("visible"); });
      return;
    }
    var revealer = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("visible"); revealer.unobserve(en.target); }
      });
    }, { threshold: 0.08 });
    sections.forEach(function (s) { revealer.observe(s); });

    var links = document.querySelectorAll(".site-nav a");
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) {
          a.setAttribute("aria-current", String(a.getAttribute("href") === "#" + en.target.id));
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main section[id]").forEach(function (s) { spy.observe(s); });
  }

  /* ---------- contact form (mailto, no server) ---------- */
  function clearFormErrors() {
    ["cf-name", "cf-msg"].forEach(function (id) {
      var input = document.getElementById(id);
      if (!input) return;
      input.removeAttribute("aria-invalid");
      document.getElementById(id + "-err").textContent = "";
    });
    var status = document.getElementById("cf-status");
    if (status) status.textContent = "";
  }
  function initForm() {
    var form = document.getElementById("contact-form");
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var t = dict[current].form;
      var name = form.elements.name.value.trim();
      var msg = form.elements.message.value.trim();
      clearFormErrors();
      var firstBad = null;
      if (name.length < 2 || name.length > 80) {
        form.elements.name.setAttribute("aria-invalid", "true");
        document.getElementById("cf-name-err").textContent = t.errName;
        firstBad = firstBad || form.elements.name;
      }
      if (msg.length < 10 || msg.length > 1000) {
        form.elements.message.setAttribute("aria-invalid", "true");
        document.getElementById("cf-msg-err").textContent = t.errMsg;
        firstBad = firstBad || form.elements.message;
      }
      if (firstBad) { firstBad.focus(); return; }

      var emailLink = (dict[current].contact.links || []).filter(function (l) { return /^mailto:/.test(l.href); })[0];
      if (!emailLink || isTodo(emailLink.href)) {
        document.getElementById("cf-status").textContent = "TODO: email address is not configured yet.";
        return;
      }
      var href = emailLink.href +
        "?subject=" + encodeURIComponent(t.subject + " — " + name) +
        "&body=" + encodeURIComponent(msg + "\n\n— " + name);
      document.getElementById("cf-status").textContent = t.ok;
      window.location.href = href;
    });
  }

  /* ---------- init ---------- */
  document.documentElement.classList.remove("no-js");

  /* ---------- profile photo: show initials if the image is missing ---------- */
  function initPhoto() {
    var img = document.getElementById("profile-photo");
    if (!img) return;
    function fail() { img.closest(".hero-photo").classList.add("no-photo"); }
    if (img.complete && img.naturalWidth === 0) fail();
    img.addEventListener("error", fail);
  }
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".lang-switch button").forEach(function (b) {
      b.addEventListener("click", function () { applyLanguage(b.getAttribute("data-lang")); });
    });
    initMenu();
    initForm();
    initPhoto();
    applyLanguage(detectLanguage());
    initObservers();
  });
})();
