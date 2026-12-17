/* Selected work section.
   Hooks: [data-work] (wrapper), [data-work-extra] (projects shown after
   "View more work"), [data-work-more] (button), [data-work-more-label].
   Without JavaScript every project is visible and the button stays hidden. */
(function () {
  'use strict';

  function initWork() {
    document.querySelectorAll('[data-work]').forEach(root => {
      const extras = Array.from(root.querySelectorAll('[data-work-extra]'));
      const button = root.querySelector('[data-work-more]');
      if (!extras.length || !button) return;
      const label = button.querySelector('[data-work-more-label]');

      function setExpanded(expanded, moveFocus) {
        extras.forEach(item => {
          item.hidden = !expanded;
          if (expanded) item.classList.add('is-visible');
        });
        button.setAttribute('aria-expanded', String(expanded));
        if (label) label.textContent = expanded ? 'Show less work' : 'View more work';
        if (expanded && moveFocus) {
          const link = extras[0].querySelector('a');
          if (link) link.focus({ preventScroll: true });
        }
      }

      setExpanded(false, false);
      button.hidden = false;
      button.addEventListener('click', () => {
        setExpanded(button.getAttribute('aria-expanded') !== 'true', true);
      });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initWork);
  else initWork();
})();
