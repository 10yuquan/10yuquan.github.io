(function () {
  var root = document.documentElement;
  var buttons = document.querySelectorAll("[data-set-theme]");
  var status = document.getElementById("theme-status");
  var meta = document.getElementById("theme-color");
  var seal = document.getElementById("seal");
  var topbar = document.querySelector(".top");

  function paint(theme, announce) {
    root.setAttribute("data-theme", theme);
    if (meta) meta.setAttribute("content", theme === "dark" ? "#12100e" : "#e7dcc8");
    buttons.forEach(function (button) {
      button.setAttribute("aria-pressed", button.getAttribute("data-set-theme") === theme ? "true" : "false");
    });
    if (announce && status) {
      status.textContent = theme === "dark" ? "当前是墨色" : "当前是纸色";
    }
  }

  paint(root.getAttribute("data-theme") === "dark" ? "dark" : "light", false);

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      var theme = button.getAttribute("data-set-theme");
      try { localStorage.setItem("theme", theme); } catch (e) {}
      paint(theme, true);
    });
  });

  var media;
  try { media = window.matchMedia("(prefers-color-scheme: dark)"); } catch (e) {}
  if (media && media.addEventListener) {
    media.addEventListener("change", function (event) {
      var saved = null;
      try { saved = localStorage.getItem("theme"); } catch (e) {}
      if (saved === "light" || saved === "dark") return;
      if (new URLSearchParams(location.search).get("theme")) return;
      paint(event.matches ? "dark" : "light", false);
    });
  }

  function stamp() {
    if (!seal) return;
    seal.classList.remove("is-stamping");
    void seal.offsetWidth;
    seal.classList.add("is-stamping");
  }

  if (seal) {
    seal.addEventListener("click", stamp);
    if (window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
      stamp();
    }
  }

  function onScroll() {
    if (!topbar) return;
    topbar.classList.toggle("is-scrolled", window.scrollY > 6);
  }

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
})();
