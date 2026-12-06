/* Keeps an embedded prototype's light/dark theme in step with the portfolio page around it.
   Standalone, it follows the theme the visitor chose on the portfolio (or their device setting). */
(function () {
  var root = document.documentElement;
  function isDark() { return root.classList.contains('dark'); }
  function set(dark) {
    if (isDark() !== dark) {
      var b = document.getElementById('px-theme') || document.getElementById('esco-theme-toggle');
      if (b) b.click(); else root.classList.toggle('dark', dark);
    }
    root.style.colorScheme = dark ? 'dark' : 'light';
  }
  window.addEventListener('message', function (e) {
    if (e.source !== window.parent) return;
    var m = e.data;
    if (m && m.type === 'dl-theme') set(!!m.dark);
  });
  if (self !== top) {
    try { parent.postMessage({ type: 'proto-ready' }, '*'); } catch (err) {}
  } else {
    var t = null;
    try { t = localStorage.getItem('dl-theme'); } catch (err) {}
    set(t ? t === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches);
  }
})();
