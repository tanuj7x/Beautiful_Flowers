onload = () => {
  document.body.classList.remove("container");

  const THEME_KEY = "theme-preference";
  const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;

  const getStoredTheme = () => {
    try { return localStorage.getItem(THEME_KEY); } catch (_) { return null; }
  };

  const setStoredTheme = (value) => {
    try { localStorage.setItem(THEME_KEY, value); } catch (_) {}
  };

  const applyTheme = (theme) => {
    const body = document.body;
    const btn = document.getElementById('theme-toggle');
    const icon = btn ? btn.querySelector('.toggle-icon') : null;
    const text = btn ? btn.querySelector('.toggle-text') : null;

    if (theme === 'light') {
      body.classList.add('theme-light');
      if (btn) {
        btn.setAttribute('aria-pressed', 'true');
        btn.setAttribute('aria-label', 'Enable dark theme');
      }
      if (icon) icon.textContent = '☀️';
      if (text) text.textContent = 'Light';
    } else {
      body.classList.remove('theme-light');
      if (btn) {
        btn.setAttribute('aria-pressed', 'false');
        btn.setAttribute('aria-label', 'Enable light theme');
      }
      if (icon) icon.textContent = '🌙';
      if (text) text.textContent = 'Dark';
    }
  };

  const initTheme = () => {
    const stored = getStoredTheme();
    const initial = stored ? stored : (prefersLight ? 'light' : 'dark');
    applyTheme(initial);
  };

  initTheme();

  const toggle = document.getElementById('theme-toggle');
  if (toggle) {
    toggle.addEventListener('click', () => {
      const isLight = document.body.classList.contains('theme-light');
      const next = isLight ? 'dark' : 'light';
      applyTheme(next);
      setStoredTheme(next);
    });
  }

  if (window.matchMedia) {
    try {
      const mq = window.matchMedia('(prefers-color-scheme: light)');
      mq.addEventListener('change', (e) => {
        const stored = getStoredTheme();
        if (!stored) {
          applyTheme(e.matches ? 'light' : 'dark');
        }
      });
    } catch (_) {
      // older browsers
    }
  }
};
