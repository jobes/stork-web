(() => {
  const root = document.documentElement;
  const stored = localStorage.getItem('stork-theme');
  if (stored === 'dark' || stored === 'light') root.dataset.theme = stored;
  else
    root.dataset.theme = matchMedia('(prefers-color-scheme:light)').matches
      ? 'light'
      : 'dark';
  document.querySelectorAll('.theme-toggle').forEach((b) =>
    b.addEventListener('click', () => {
      const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      localStorage.setItem('stork-theme', next);
    }),
  );
  const btn = document.querySelector('.menu-toggle'),
    nav = document.querySelector('.mobile-nav');
  if (btn && nav) {
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open));
      nav.hidden = !open;
      btn.textContent = open ? '✕' : '☰';
    });
  }
})();
