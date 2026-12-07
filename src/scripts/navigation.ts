// Mobilne menu + subtelny stan przewinięcia nagłówka.
export function initNavigation(): void {
  const header = document.querySelector<HTMLElement>('[data-header]');
  const toggle = document.querySelector<HTMLButtonElement>('[data-nav-toggle]');
  const menu = document.querySelector<HTMLElement>('[data-nav-menu]');

  if (!header || !toggle || !menu) return;

  const setOpen = (open: boolean): void => {
    toggle.setAttribute('aria-expanded', String(open));
    menu.hidden = !open;
    toggle.dataset.open = String(open);
    const iconMenu = toggle.querySelector<SVGElement>('[data-icon-menu]');
    const iconClose = toggle.querySelector<SVGElement>('[data-icon-close]');
    if (iconMenu && iconClose) {
      iconMenu.classList.toggle('hidden', open);
      iconClose.classList.toggle('hidden', !open);
    }
  };

  setOpen(false);

  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    setOpen(!isOpen);
  });

  // Zamknij po kliknięciu dowolnego odnośnika w menu.
  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  // Zamknij klawiszem Escape i zwróć fokus na przycisk.
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });

  // Przy powrocie na szeroki ekran menu musi być złożone.
  const desktopQuery = window.matchMedia('(min-width: 768px)');
  desktopQuery.addEventListener('change', (event) => {
    if (event.matches) setOpen(false);
  });

  // Delikatny cień nagłówka po przewinięciu.
  const onScroll = (): void => {
    header.dataset.scrolled = String(window.scrollY > 8);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}
