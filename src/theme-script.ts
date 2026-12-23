/** Where the visitor's choice of light or dark is kept. */
export const THEME_KEY = "theme";

/**
 * Runs in <head> before the first paint: the visitor's choice, or else the system's theme. It
 * keeps following the system until the visitor chooses.
 */
export const THEME_SCRIPT = `(function () {
  var dark = matchMedia("(prefers-color-scheme: dark)");
  function saved() {
    try { var t = localStorage.getItem("${THEME_KEY}"); return t === "light" || t === "dark" ? t : null; }
    catch (e) { return null; }
  }
  function apply() {
    document.documentElement.dataset.theme = saved() || (dark.matches ? "dark" : "light");
  }
  apply();
  dark.addEventListener("change", apply);
})();`;
