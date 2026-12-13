(() => {
  const root = document.documentElement;
  const themeButtons = document.querySelectorAll('.theme-toggle');
  const nextTheme = () => (root.dataset.theme === 'dark' ? 'light' : 'dark');
  const syncThemeLabels = () => {
    const label = `Switch to ${nextTheme()} theme`;
    themeButtons.forEach((button) => {
      const visibleLabel = button.querySelector('[data-theme-label]');
      if (visibleLabel) {
        visibleLabel.textContent = label;
      } else {
        button.setAttribute('aria-label', label);
        button.title = label;
      }
    });
  };
  syncThemeLabels();
  new MutationObserver(syncThemeLabels).observe(root, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });

  themeButtons.forEach((button) =>
    button.addEventListener('click', () => {
      const next = nextTheme();
      root.dataset.theme = next;
      try {
        localStorage.setItem('starlight-theme', next);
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

  if (
    'IntersectionObserver' in window &&
    matchMedia('(prefers-reduced-motion: no-preference)').matches
  ) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, intersectionRatio } of entries) {
          if (intersectionRatio < 0.15) continue;
          target.setAttribute('data-in-view', 'true');
          observer.unobserve(target);
        }
      },
      { threshold: 0.15 },
    );
    document
      .querySelectorAll('[data-scroll-reveal], [data-route-draw]')
      .forEach((element) => {
        if (element.hasAttribute('data-route-draw')) {
          element.setAttribute('data-in-view', 'false');
        }
        observer.observe(element);
      });
  }
})();
