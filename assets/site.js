(function () {
  var root = document.documentElement;

  /* ---------- language ---------- */

  function setLang(lang) {
    root.setAttribute('data-lang', lang);
    root.lang = lang;
    var t = document.querySelector('title');
    if (t && t.dataset[lang]) document.title = t.dataset[lang];
    document.querySelectorAll('.lang-switch button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.lang === lang ? 'true' : 'false');
    });
    labelTheme();
  }

  setLang(root.getAttribute('data-lang') || 'en');

  document.querySelectorAll('.lang-switch button').forEach(function (b) {
    b.addEventListener('click', function () {
      setLang(b.dataset.lang);
      try { localStorage.setItem('calmtap-lang', b.dataset.lang); } catch (e) {}
    });
  });

  /* ---------- light / dark skin ---------- */

  function labelTheme() {
    var dark = root.getAttribute('data-theme') === 'dark';
    var pl = root.getAttribute('data-lang') === 'pl';
    var text = pl
      ? (dark ? 'Włącz jasny wygląd' : 'Włącz ciemny wygląd')
      : (dark ? 'Switch to the light skin' : 'Switch to the dark skin');
    document.querySelectorAll('.theme-btn').forEach(function (b) {
      b.setAttribute('aria-label', text);
      b.setAttribute('title', text);
      b.setAttribute('aria-pressed', dark ? 'true' : 'false');
    });
  }

  function setTheme(theme) {
    root.setAttribute('data-theme', theme);
    labelTheme();
    try { localStorage.setItem('calmtap-theme', theme); } catch (e) {}
  }

  labelTheme();

  document.querySelectorAll('.theme-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
    });
  });

  /* ---------- support page: switch between apps ---------- */

  var chips = document.querySelectorAll('.chip[data-app]');
  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      chips.forEach(function (o) {
        var on = o === c;
        o.setAttribute('aria-pressed', on ? 'true' : 'false');
        var panel = document.getElementById('app-' + o.dataset.app);
        if (panel) panel.hidden = !on;
      });
    });
  });
})();
