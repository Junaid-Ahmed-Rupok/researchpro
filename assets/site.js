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
        lines.push(name + ": " + el.value.trim());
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
})();
