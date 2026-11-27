// Strawberry Needlepoint — small helpers (menu, class filter, forms)
(function () {
  // Mobile menu
  var toggle = document.querySelector(".nav-toggle");
  var links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Footer year
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Class catalog filter
  var filterBtns = document.querySelectorAll(".filter-bar button");
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var f = btn.getAttribute("data-filter");
      filterBtns.forEach(function (b) { b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
      document.querySelectorAll("[data-tags]").forEach(function (card) {
        var show = f === "all" || card.getAttribute("data-tags").split(" ").indexOf(f) !== -1;
        card.classList.toggle("hidden", !show);
      });
    });
  });

  // Pre-select a class in the booking form when arriving from ?class=...
  var params = new URLSearchParams(window.location.search);
  var wanted = params.get("class");
  var classField = document.getElementById("classes-interest");
  if (wanted && classField) { classField.value = wanted; }

  // Forms: send to Formspree without leaving the page.
  // Until a real Formspree address is pasted into the form's "action", show a friendly note.
  document.querySelectorAll("form[data-ajax]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var status = form.querySelector(".form-status");
      var action = form.getAttribute("action") || "";
      if (action.indexOf("YOUR_FORM_ID") !== -1) {
        if (status) status.textContent = "This form is not connected yet. (Setup step: create a free Formspree form and paste its address here.)";
        return;
      }
      if (status) status.textContent = "Sending…";
      fetch(action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
        .then(function (r) {
          if (r.ok) {
            form.reset();
            if (status) status.textContent = form.getAttribute("data-success") || "Thank you! Your message was sent.";
          } else {
            if (status) status.textContent = "Sorry, something went wrong. Please email me directly instead.";
          }
        })
        .catch(function () {
          if (status) status.textContent = "Sorry, something went wrong. Please email me directly instead.";
        });
    });
  });
})();
