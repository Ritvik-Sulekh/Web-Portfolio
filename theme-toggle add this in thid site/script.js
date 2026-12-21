/* Theme Toggle Switch — drop-in widget logic.
   Toggles data-theme="dark"/"light" on <html>, persists the choice,
   and fires a "themechange" event so a host site can react. */
(function () {
  const toggle = document.getElementById("theme-toggle");
  const root = document.documentElement;

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    toggle.setAttribute("aria-pressed", theme === "dark");
    localStorage.setItem("theme", theme);
    root.dispatchEvent(new CustomEvent("themechange", { detail: { theme } }));
  }

  applyTheme(localStorage.getItem("theme") || "light");

  toggle.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  });
})();
