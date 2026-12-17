/* Global behaviour for the v3 homepage.
   Hooks: [data-reveal] (scroll reveal), [data-draw] (hand-drawn stroke draws in; adds .is-drawn),
   [data-year] (current year). */
(function () {
  'use strict';

  function initReveal() {
    const items = document.querySelectorAll('[data-reveal]');
    if (!items.length) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
      items.forEach(item => item.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(item => observer.observe(item));
  }

  // Draw the hand-drawn number circles when they come into view.
  // Circles inside a hidden process panel are drawn by js/process.js when their tab opens.
  function initDraw() {
    const items = document.querySelectorAll('[data-draw]');
    if (!items.length) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
      items.forEach(item => item.classList.add('is-drawn'));
      return;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const root = entry.rootBounds ? entry.rootBounds.height : window.innerHeight;
        if (entry.intersectionRatio < 0.6 && entry.intersectionRect.height < root * 0.4) return;
        entry.target.classList.add('is-drawn');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: [0, 0.2, 0.4, 0.6, 0.8, 1] });
    items.forEach(item => observer.observe(item));
  }

  function initYear() {
    document.querySelectorAll('[data-year]').forEach(node => {
      node.textContent = String(new Date().getFullYear());
    });
  }

  function init() {
    initReveal();
    initDraw();
    initYear();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
