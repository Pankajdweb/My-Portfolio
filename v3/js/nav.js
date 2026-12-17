/* Nav section.
   Hooks: [data-nav] (header), [data-nav-toggle] (menu button),
   [data-nav-toggle-label], [data-nav-menu], [data-nav-link].
   State classes: .is-open (menu open), .is-scrolled (page scrolled). */
(function () {
  'use strict';

  function initNav() {
    const nav = document.querySelector('[data-nav]');
    if (!nav) return;
    const toggle = nav.querySelector('[data-nav-toggle]');
    const label = nav.querySelector('[data-nav-toggle-label]');
    const menu = nav.querySelector('[data-nav-menu]');

    const setScrolled = () => nav.classList.toggle('is-scrolled', window.scrollY > 8);
    setScrolled();
    window.addEventListener('scroll', setScrolled, { passive: true });

    if (!toggle || !menu) return;

    function setOpen(open) {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      if (label) label.textContent = open ? 'Close menu' : 'Open menu';
    }

    toggle.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
    nav.querySelectorAll('[data-nav-link]').forEach(link => {
      link.addEventListener('click', () => setOpen(false));
    });
    document.addEventListener('keydown', event => {
      if (event.key !== 'Escape' || !nav.classList.contains('is-open')) return;
      setOpen(false);
      toggle.focus();
    });
    document.addEventListener('click', event => {
      if (nav.classList.contains('is-open') && !nav.contains(event.target)) setOpen(false);
    });
    window.matchMedia('(min-width: 992px)').addEventListener('change', event => {
      if (event.matches) setOpen(false);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initNav);
  else initNav();
})();
