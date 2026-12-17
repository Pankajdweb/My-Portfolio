/* FAQ section.
   Hooks: [data-faq] (list), [data-faq-item] (each native <details>).
   Opening one question closes the others. Native <details> keeps the
   answers usable without JavaScript. */
(function () {
  'use strict';

  function initFaq() {
    document.querySelectorAll('[data-faq]').forEach(list => {
      const items = Array.from(list.querySelectorAll('[data-faq-item]'));
      items.forEach(item => {
        item.addEventListener('toggle', () => {
          if (!item.open) return;
          items.forEach(other => {
            if (other !== item) other.open = false;
          });
        });
      });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initFaq);
  else initFaq();
})();
