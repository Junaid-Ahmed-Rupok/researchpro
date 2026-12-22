// ReseArchPro site script: menu toggle and WhatsApp message forms.
(function () {
  var WHATSAPP = "8801718200525";

  // Mobile menu
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Escape closes the phone menu
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav && nav.classList.contains("open")) { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); toggle.focus(); }
  });

  // Dark and light mode; the choice is remembered on this device
  var theme = document.querySelector(".theme-toggle"), rootEl = document.documentElement;
  if (theme) theme.addEventListener("click", function () {
    var light = rootEl.getAttribute("data-theme") !== "light";
    function apply() {
      if (light) rootEl.setAttribute("data-theme", "light"); else rootEl.removeAttribute("data-theme");
      var m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = light ? "#fbf7ee" : "#171614";
      document.dispatchEvent(new Event("rp-theme"));
    }
    try { localStorage.setItem("rp-theme", light ? "light" : "dark"); } catch (e) {}
    if (document.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) document.startViewTransition(apply); else apply();
  });

  // Footer year
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  function waLink(text) {
    return "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(text);
  }

  // Any form with data-wa builds a WhatsApp message from its fields
  var forms = document.querySelectorAll("form[data-wa]");
  Array.prototype.forEach.call(forms, function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var lines = [form.getAttribute("data-wa")];
      Array.prototype.forEach.call(form.elements, function (el) {
        if (!el.name || !el.value) return;
        var label = form.querySelector('label[for="' + el.id + '"]');
        var name = label ? label.textContent.replace(/\s*\(optional\)\s*/i, "").trim() : el.name;
        lines.push(name + ": " + (el.tagName === "SELECT" ? el.options[el.selectedIndex].text : el.value).trim());
      });
      window.open(waLink(lines.join("\n")), "_blank", "noopener");
    });
  });

  // Pre-select a service when arriving from the prices page (?service=...)
  var params = new URLSearchParams(window.location.search);
  var svc = params.get("service");
  var select = document.getElementById("service");
  if (svc && select) {
    Array.prototype.forEach.call(select.options, function (o) {
      if (o.value === svc) select.value = svc;
    });
  }
  // Reading progress bar and gentle reveal on scroll
  var bar = document.createElement("div");
  bar.className = "scroll-progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);
  function progress() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    bar.style.transform = "scaleX(" + (max > 0 ? h.scrollTop / max : 0) + ")";
  }
  window.addEventListener("scroll", progress, { passive: true });
  progress();

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce && "IntersectionObserver" in window) {
    document.documentElement.classList.add("js-reveal");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    document.querySelectorAll("main section:not(:first-child) > .container").forEach(function (el) { io.observe(el); });
  }
  // FAQ search: show only the questions that match what the visitor types
  var fs = document.getElementById("faq-search");
  if (fs) {
    fs.addEventListener("input", function () {
      var q = fs.value.trim().toLowerCase(), shown = 0;
      document.querySelectorAll(".faq-group").forEach(function (g) {
        var any = false;
        g.querySelectorAll(".faq-item").forEach(function (d) {
          var hit = !q || d.textContent.toLowerCase().indexOf(q) !== -1;
          d.hidden = !hit; if (hit) { any = true; shown++; if (q) d.open = true; }
        });
        g.hidden = !any;
      });
      var empty = document.querySelector(".faq-empty");
      if (empty) empty.hidden = shown > 0;
    });
  }
  // Trail at the foot of each page: ticks the pages this visitor has opened (kept only on this device)
  var trail = document.querySelectorAll(".trail a");
  if (trail.length) {
    var here = location.pathname.split("/").pop() || "index.html", seen = [];
    try { seen = JSON.parse(localStorage.getItem("rp-seen") || "[]"); } catch (e) {}
    if (!Array.isArray(seen)) seen = [];
    if (seen.indexOf(here) < 0) seen.push(here);
    try { localStorage.setItem("rp-seen", JSON.stringify(seen)); } catch (e) {}
    Array.prototype.forEach.call(trail, function (a) {
      var h = a.getAttribute("href");
      if (seen.indexOf(h) >= 0) a.classList.add("seen");
      if (h === here) a.setAttribute("aria-current", "page");
    });
  }
})();
