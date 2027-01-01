// One set of links and language buttons, moved into a native modal on small screens.
(() => {
  'use strict';
  const header = document.querySelector('header');
  const bar = header?.querySelector('.nav-wrap');
  const nav = bar?.querySelector('nav');
  const languages = bar?.querySelector('.languages');
  const toggle = bar?.querySelector('.menu-toggle');
  const drawer = header?.querySelector('#bbz-mobile-menu');
  const closeButton = drawer?.querySelector('.menu-close');
  const content = drawer?.querySelector('.drawer-content');
  if (!bar || !nav || !languages || !toggle || !drawer ||
      !closeButton || !content || typeof drawer.showModal !== 'function') return;

  const mobile = window.matchMedia('(max-width: 950px)');
  const root = document.documentElement;

  function updateLabels() {
    const english = root.lang === 'en';
    nav.setAttribute('aria-label', english ? 'Main navigation' : 'Navegación principal');
    languages.setAttribute('aria-label', english ? 'Language' : 'Idioma');
    toggle.setAttribute('aria-label', english ? 'Open menu' : 'Abrir menú');
    closeButton.setAttribute('aria-label', english ? 'Close menu' : 'Cerrar menú');
    drawer.setAttribute('aria-label', english ? 'Navigation menu' : 'Menú de navegación');
  }

  function openMenu() {
    if (!mobile.matches || drawer.open) return;
    drawer.showModal();
    toggle.setAttribute('aria-expanded', 'true');
    root.classList.add('bbz-menu-open');
    closeButton.focus({ preventScroll: true });
  }
  function closeMenu() {
    if (drawer.open) drawer.close();
  }
  function resetMenu() {
    if (drawer.open) return;
    root.classList.remove('bbz-menu-open');
    toggle.setAttribute('aria-expanded', 'false');
    if (mobile.matches && !toggle.hidden) toggle.focus({ preventScroll: true });
  }

  function syncLayout() {
    if (mobile.matches) {
      if (nav.parentElement !== content) content.append(nav, languages);
      toggle.hidden = false;
    } else {
      const wasOpen = drawer.open;
      closeMenu();
      toggle.hidden = true;
      if (nav.parentElement !== bar) {
        bar.insertBefore(nav, toggle);
        bar.insertBefore(languages, toggle);
      }
      root.classList.remove('bbz-menu-open');
      toggle.setAttribute('aria-expanded', 'false');
      if (wasOpen) nav.querySelector('[aria-current="page"]')?.focus({ preventScroll: true });
    }
  }

  toggle.addEventListener('click', openMenu);
  closeButton.addEventListener('click', closeMenu);
  drawer.addEventListener('close', resetMenu);
  drawer.addEventListener('cancel', event => {
    event.preventDefault();
    closeMenu();
  });
  // A click on the native backdrop closes the drawer, not clicks in empty panel space.
  drawer.addEventListener('click', event => {
    if (event.target !== drawer) return;
    const rect = drawer.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) closeMenu();
  });
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => { if (drawer.open) closeMenu(); });
  });
  if (typeof mobile.addEventListener === 'function') mobile.addEventListener('change', syncLayout);
  else mobile.addListener(syncLayout);
  new MutationObserver(updateLabels).observe(root, { attributes: true, attributeFilter: ['lang'] });
  updateLabels();
  syncLayout();
})();
