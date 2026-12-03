/**
 * Runs before first paint. Sets data-theme and data-mode on <html> from the
 * query string, then localStorage, then the system color scheme.
 */
export const themeInitScript = `
(function () {
  try {
    var root = document.documentElement;
    var allowed = ['drafting', 'ledger', 'bench'];
    var params = new URLSearchParams(window.location.search);
    var fromQuery = params.get('theme');
    var storedTheme = null;
    var storedMode = null;
    try {
      storedTheme = localStorage.getItem('vp-theme');
      storedMode = localStorage.getItem('vp-mode');
    } catch (e) {}
    var theme = allowed.indexOf(fromQuery) !== -1
      ? fromQuery
      : (allowed.indexOf(storedTheme) !== -1 ? storedTheme : 'drafting');
    if (allowed.indexOf(fromQuery) !== -1) {
      try { localStorage.setItem('vp-theme', fromQuery); } catch (e) {}
    }
    var mode = storedMode === 'light' || storedMode === 'dark'
      ? storedMode
      : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    root.setAttribute('data-theme', theme);
    root.setAttribute('data-mode', mode);
    root.style.colorScheme = mode;
  } catch (e) {}
})();
`.trim()
