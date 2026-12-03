/**
 * Runs before first paint. Applies the saved color mode, or the system
 * preference, and the plain-view choice.
 */
export const themeInitScript = `
(function () {
  try {
    var root = document.documentElement;
    var storedMode = null;
    var plain = null;
    try {
      storedMode = localStorage.getItem('vp-mode');
      plain = localStorage.getItem('vp-plain');
    } catch (e) {}
    var mode = storedMode === 'light' || storedMode === 'dark'
      ? storedMode
      : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    root.setAttribute('data-mode', mode);
    root.style.colorScheme = mode;
    if (plain === '1') root.setAttribute('data-plain', 'true');
  } catch (e) {}
})();
`.trim()
