/* Homepage-only behavior: the hero "idea to live" stage.
   A short brief types in, the code lines light up, then the site builds in the browser and phone.
   It cycles through a few example projects (decorative, aria-hidden), runs only while on screen,
   and shows one finished example under reduced motion. Shared behavior lives in webflow.js. */
(() => {
  const stage = document.querySelector('[data-stage]');
  if (!stage) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const examples = [
    {
      brief: 'A booking site for my yoga studio, with class times and online sign-ups.',
      title: 'Find your calm.', line: 'Classes for every level', cta: 'Book a class', url: 'calmyoga.studio',
      tone: '#7a5cff', tone2: '#c06cff', soft: '#f2ecff'
    },
    {
      brief: 'An online menu for our coffee shop that staff can update in minutes.',
      title: 'Coffee, made slow.', line: 'Fresh beans, roasted daily', cta: 'See the menu', url: 'slowbrew.cafe',
      tone: '#d9822b', tone2: '#f0b429', soft: '#fff4e0'
    },
    {
      brief: 'A launch site for our SaaS app, with pricing and a free sign-up.',
      title: 'Reports in minutes.', line: 'Your data, explained', cta: 'Start free', url: 'reportly.app',
      tone: '#3448f0', tone2: '#12b886', soft: '#e8f0ff'
    }
  ];

  const q = selector => stage.querySelector(selector);
  const all = selector => Array.from(stage.querySelectorAll(selector));
  const brief = q('[data-stage-brief]');
  const codeTitle = q('[data-stage-code-title]');
  const codeLine = q('[data-stage-code-line]');
  const codeCta = q('[data-stage-code-cta]');
  const url = q('[data-stage-url]');
  const status = q('[data-stage-status]');
  const titles = all('[data-stage-title]');
  const ctas = all('[data-stage-cta]');
  const lines = all('.editor-code li');
  const builds = all('[data-build]');

  let visible = false;
  let running = false;
  let index = 0;

  const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
  // Waits that pause while the stage is off screen.
  async function wait(ms) {
    await sleep(ms);
    while (!visible) await sleep(250);
  }

  function setTone(example) {
    stage.style.setProperty('--tone', example.tone);
    stage.style.setProperty('--tone-2', example.tone2);
    stage.style.setProperty('--tone-soft', example.soft);
  }

  function fill(example) {
    setTone(example);
    brief.textContent = example.brief;
    codeTitle.textContent = example.title;
    codeLine.textContent = example.line;
    codeCta.textContent = example.cta;
    url.textContent = example.url;
    titles.forEach(el => { el.textContent = example.title; });
    ctas.forEach(el => { el.textContent = example.cta; });
    lines.forEach(el => el.classList.add('is-on'));
    builds.forEach(el => el.classList.add('is-on'));
    stage.classList.add('is-checked', 'is-live');
    status.textContent = 'Live ✓';
  }

  function reset(example) {
    setTone(example);
    [brief, codeTitle, codeLine, codeCta, ...titles, ...ctas].forEach(el => { el.textContent = ''; });
    url.textContent = example.url;
    lines.forEach(el => el.classList.remove('is-on'));
    builds.forEach(el => el.classList.remove('is-on'));
    stage.classList.remove('is-checked', 'is-live');
    status.textContent = 'Building';
  }

  async function play(example) {
    reset(example);
    for (const char of example.brief) {
      brief.textContent += char;
      await wait(char === ' ' ? 18 : 30);
    }
    await wait(300);
    for (const [i, line] of lines.entries()) {
      line.classList.add('is-on');
      if (i === 1) codeTitle.textContent = example.title;
      if (i === 2) codeLine.textContent = example.line;
      if (i === 3) codeCta.textContent = example.cta;
      await wait(220);
    }
    stage.classList.add('is-checked');
    await wait(350);
    for (const block of builds) {
      block.classList.add('is-on');
      if (block.matches('.bp-hero, .phone')) {
        block.querySelectorAll('[data-stage-title]').forEach(el => { el.textContent = example.title; });
        block.querySelectorAll('[data-stage-cta]').forEach(el => { el.textContent = example.cta; });
      }
      await wait(260);
    }
    stage.classList.add('is-live');
    status.textContent = 'Live ✓';
    await wait(2800);
    stage.classList.add('is-swapping');
    await wait(350);
    stage.classList.remove('is-swapping');
  }

  async function loop() {
    if (running) return;
    running = true;
    stage.classList.add('is-playing');
    for (;;) {
      await play(examples[index]);
      index = (index + 1) % examples.length;
    }
  }

  if (reduceMotion || !('IntersectionObserver' in window)) {
    fill(examples[0]);
    return;
  }

  fill(examples[0]);
  new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    if (visible) loop();
  }, { threshold: 0.25 }).observe(stage);
})();

/* How it works (homepage): four project paths as tabs ([data-process]).
   Tabs use roving tabindex with arrow, Home, and End keys. Panels are listed in turn without JS;
   JS hides the inactive ones. [data-process-goto] jumps to another path (migration -> redesign).
   In the active path, a progress line fills as the steps scroll past the middle of the screen and
   each step number lights up when reached. Reduced motion shows the line and numbers complete. */
(() => {
  const root = document.querySelector('[data-process]');
  if (!root) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tabs = Array.from(root.querySelectorAll('[data-process-tab]'));
  const panels = Array.from(root.querySelectorAll('[data-process-panel]'));
  let active = 0;
  let enterTimer;

  panels.forEach(panel => {
    panel.querySelectorAll('.hp-step').forEach((step, i) => step.style.setProperty('--i', i));
  });

  function select(index, { focus = false, animate = true } = {}) {
    active = (index + tabs.length) % tabs.length;
    tabs.forEach((tab, i) => {
      const selected = i === active;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panels[i].hidden = !selected;
      panels[i].classList.toggle('is-active', selected);
    });
    const panel = panels[active];
    if (animate && !reduceMotion) {
      panel.classList.remove('is-entering');
      void panel.offsetWidth; // restart the entrance animation
      panel.classList.add('is-entering');
      clearTimeout(enterTimer);
      enterTimer = setTimeout(() => panel.classList.remove('is-entering'), 1000);
    }
    if (focus) {
      tabs[active].focus({ preventScroll: true });
      tabs[active].scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
    update();
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(i));
    tab.addEventListener('keydown', event => {
      const keys = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 };
      if (!(event.key in keys)) return;
      event.preventDefault();
      select(keys[event.key], { focus: true });
    });
  });
  root.querySelectorAll('[data-process-goto]').forEach(button => {
    button.addEventListener('click', () => {
      select(Number(button.dataset.processGoto), { focus: true });
      root.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    });
  });

  /* progress line + reached numbers, for the active path only */
  let queued = false;
  function update() {
    queued = false;
    const list = panels[active].querySelector('.hp-steps');
    if (!list) return;
    const steps = list.querySelectorAll('.hp-step');
    if (reduceMotion) {
      list.style.setProperty('--hp-progress', 1);
      steps.forEach(step => step.classList.add('is-reached'));
      return;
    }
    const mark = window.innerHeight * 0.6;
    const box = list.getBoundingClientRect();
    const span = box.height - 44;
    const progress = span > 0 ? Math.min(Math.max((mark - box.top - 22) / span, 0), 1) : 1;
    list.style.setProperty('--hp-progress', progress.toFixed(3));
    steps.forEach(step => {
      step.classList.toggle('is-reached', step.getBoundingClientRect().top + 38 <= mark);
    });
  }
  const queue = () => {
    if (!queued) { queued = true; requestAnimationFrame(update); }
  };
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);

  select(0, { animate: false });
})();

/* Selected work slider ([data-work-slider]). The track scrolls natively with scroll snap; this adds
   previous/next buttons (one project per press), the "01 / 06" counter, the progress bar, and
   click-and-drag for mouse users (a drag never opens a project link). Nothing auto-advances. */
(() => {
  const slider = document.querySelector('[data-work-slider]');
  if (!slider) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const track = slider.querySelector('[data-work-track]');
  const slides = Array.from(track.children);
  const prev = slider.querySelector('[data-work-prev]');
  const next = slider.querySelector('[data-work-next]');
  const current = slider.querySelector('[data-work-current]');
  const progress = slider.querySelector('[data-work-progress]');
  const behavior = reduceMotion ? 'auto' : 'smooth';

  const padding = () => parseFloat(getComputedStyle(track).paddingLeft) || 0;
  const maxScroll = () => track.scrollWidth - track.clientWidth;
  // index of the slide whose left edge is closest to the snap line
  function nearest() {
    const line = track.scrollLeft + padding();
    let best = 0;
    slides.forEach((slide, i) => {
      if (Math.abs(slide.offsetLeft - line) < Math.abs(slides[best].offsetLeft - line)) best = i;
    });
    return track.scrollLeft >= maxScroll() - 2 ? slides.length - 1 : best;
  }
  function goTo(index) {
    const i = Math.max(0, Math.min(slides.length - 1, index));
    track.scrollTo({ left: slides[i].offsetLeft - padding(), behavior });
  }

  let queued = false;
  function update() {
    queued = false;
    const max = maxScroll();
    const ratio = max > 0 ? track.scrollLeft / max : 1;
    const visible = track.clientWidth / track.scrollWidth;
    progress.style.setProperty('--hw-progress', (visible + (1 - visible) * ratio).toFixed(3));
    current.textContent = String(nearest() + 1).padStart(2, '0');
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft >= max - 2;
  }
  const queue = () => {
    if (!queued) { queued = true; requestAnimationFrame(update); }
  };

  // step to the next card edge beyond the current position (works near the end, where the
  // last cards can't scroll all the way to the left edge)
  const edges = () => slides.map(slide => Math.min(slide.offsetLeft - padding(), maxScroll()));
  prev.addEventListener('click', () => {
    const target = edges().filter(left => left < track.scrollLeft - 2).pop();
    track.scrollTo({ left: target === undefined ? 0 : target, behavior });
  });
  next.addEventListener('click', () => {
    const target = edges().find(left => left > track.scrollLeft + 2);
    track.scrollTo({ left: target === undefined ? maxScroll() : target, behavior });
  });
  track.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);

  /* mouse drag (touch and pens already scroll natively) */
  let startX = 0;
  let startScroll = 0;
  let pointerId = null;
  let dragged = false;
  track.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    pointerId = event.pointerId;
    startX = event.clientX;
    startScroll = track.scrollLeft;
    dragged = false;
  });
  track.addEventListener('pointermove', event => {
    if (event.pointerId !== pointerId) return;
    const dx = event.clientX - startX;
    if (!dragged && Math.abs(dx) > 6) {
      dragged = true;
      track.classList.add('is-dragging');
      track.setPointerCapture(pointerId);
    }
    if (dragged) track.scrollLeft = startScroll - dx;
  });
  function endDrag(event) {
    if (event.pointerId !== pointerId) return;
    pointerId = null;
    if (!dragged) return;
    track.classList.remove('is-dragging');
    goTo(nearest()); // settle on the closest project
  }
  track.addEventListener('pointerup', endDrag);
  track.addEventListener('pointercancel', endDrag);
  // a drag must not open the link under the pointer
  track.addEventListener('click', event => {
    if (dragged) { event.preventDefault(); event.stopPropagation(); dragged = false; }
  }, true);
  track.addEventListener('dragstart', event => event.preventDefault());

  update();
})();
