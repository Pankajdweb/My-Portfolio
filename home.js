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
