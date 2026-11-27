(() => {
  const root = document.documentElement;
  let stored = null;
  try {
    stored = localStorage.getItem('stork-theme');
  } catch {}
  if (stored === 'dark' || stored === 'light') root.dataset.theme = stored;
  else
    root.dataset.theme = matchMedia('(prefers-color-scheme:light)').matches
      ? 'light'
      : 'dark';
  document.querySelectorAll('.theme-toggle').forEach((b) =>
    b.addEventListener('click', () => {
      const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try {
        localStorage.setItem('stork-theme', next);
      } catch {}
    }),
  );
  const button = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.mobile-menu');
  const closeButton = document.querySelector('.mobile-nav-close');
  const mobileViewport = matchMedia('(max-width: 760px)');

  if (button && menu && closeButton) {
    const closeMenu = () => menu.close();

    button.addEventListener('click', () => {
      if (!mobileViewport.matches || menu.open) return;
      menu.showModal();
      button.setAttribute('aria-expanded', 'true');
      root.classList.add('navigation-open');
    });

    menu.addEventListener('keydown', (event) => {
      if (event.key !== 'Tab') return;
      const controls = menu.querySelectorAll('button, a[href]');
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    closeButton.addEventListener('click', closeMenu);
    menu.addEventListener('cancel', (event) => {
      event.preventDefault();
      closeMenu();
    });
    menu.addEventListener('close', () => {
      button.setAttribute('aria-expanded', 'false');
      root.classList.remove('navigation-open');
      if (mobileViewport.matches) button.focus();
    });

    // Backdrop clicks target the dialog, but clicks inside its panel do not close it.
    menu.addEventListener('click', (event) => {
      if (event.target !== menu) return;
      const bounds = menu.getBoundingClientRect();
      if (
        event.clientX < bounds.left ||
        event.clientX > bounds.right ||
        event.clientY < bounds.top ||
        event.clientY > bounds.bottom
      )
        closeMenu();
    });
    menu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });
    mobileViewport.addEventListener('change', (event) => {
      if (!event.matches && menu.open) closeMenu();
    });
  }
})();
