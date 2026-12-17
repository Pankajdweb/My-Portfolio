/* How it works section.
   Hooks: [data-process] (wrapper), [data-process-tab="id"] (tab buttons),
   [data-process-panel="id"] (panels).
   State class: .is-active on the selected tab and panel; the panel's [data-draw] track replays its sequence on open.
   Keyboard: Left/Right arrows, Home and End move between tabs. */
(function () {
  'use strict';

  function initProcess() {
    document.querySelectorAll('[data-process]').forEach(root => {
      const tabs = Array.from(root.querySelectorAll('[data-process-tab]'));
      const panels = Array.from(root.querySelectorAll('[data-process-panel]'));
      if (!tabs.length || !panels.length) return;

      // Replay the step sequence ([data-draw] track: cards, circles and connector) each time a panel opens.
      function redraw(panel) {
        const items = panel.querySelectorAll('[data-draw]');
        items.forEach(item => item.classList.remove('is-drawn'));
        void panel.offsetWidth;
        requestAnimationFrame(() => items.forEach(item => item.classList.add('is-drawn')));
      }

      function select(id, focus) {
        tabs.forEach(tab => {
          const active = tab.dataset.processTab === id;
          tab.classList.toggle('is-active', active);
          tab.setAttribute('aria-selected', String(active));
          tab.tabIndex = active ? 0 : -1;
          if (active && focus) tab.focus();
          if (active && tab.scrollIntoView) tab.scrollIntoView({ block: 'nearest', inline: 'center' });
        });
        panels.forEach(panel => {
          const active = panel.dataset.processPanel === id;
          const wasHidden = panel.hidden;
          panel.hidden = !active;
          panel.classList.toggle('is-active', active);
          if (active && wasHidden) redraw(panel);
        });
      }

      tabs.forEach((tab, index) => {
        tab.addEventListener('click', () => select(tab.dataset.processTab, false));
        tab.addEventListener('keydown', event => {
          let next = null;
          if (event.key === 'ArrowRight') next = tabs[(index + 1) % tabs.length];
          else if (event.key === 'ArrowLeft') next = tabs[(index - 1 + tabs.length) % tabs.length];
          else if (event.key === 'Home') next = tabs[0];
          else if (event.key === 'End') next = tabs[tabs.length - 1];
          if (!next) return;
          event.preventDefault();
          select(next.dataset.processTab, true);
        });
      });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initProcess);
  else initProcess();
})();
