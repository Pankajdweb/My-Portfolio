/* Campaign page behavior (webflow.html only). One init function per feature;
   each returns early when its markup is absent. Motion respects reduced motion. */
(function () {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  function onVisible(el, callback, options) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => callback(entry.isIntersecting, entry));
    }, options);
    observer.observe(el);
    return observer;
  }

  /* Header shadow + scroll progress bar, batched per animation frame. */
  function initScrollChrome() {
    const header = document.querySelector('[data-header]');
    const bar = document.querySelector('[data-scroll-progress]');
    if (!header && !bar) return;
    let queued = false;
    function update() {
      queued = false;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar) bar.style.transform = 'scaleX(' + (max > 0 ? window.scrollY / max : 0) + ')';
      if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
    }
    window.addEventListener('scroll', () => {
      if (!queued) { queued = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  /* One-shot entrance; siblings are staggered. */
  function initReveal() {
    const items = document.querySelectorAll('[data-anim]');
    if (!items.length) return;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach(el => el.classList.add('is-visible'));
      return;
    }
    items.forEach(el => {
      const siblings = Array.from(el.parentElement.children).filter(child => child.hasAttribute('data-anim'));
      el.style.setProperty('--delay', (siblings.indexOf(el) * 0.08) + 's');
    });
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    items.forEach(el => observer.observe(el));
  }

  /* Hero headline word rotator. The full phrase is in an sr-only span. */
  function initRotator() {
    const rotator = document.querySelector('[data-rotator]');
    if (!rotator || reduceMotion) return;
    const words = rotator.querySelectorAll('.hero-rotator-word');
    let index = 0;
    setInterval(() => {
      if (document.hidden) return;
      const current = words[index];
      index = (index + 1) % words.length;
      current.classList.remove('is-active');
      current.classList.add('is-leaving');
      words[index].classList.remove('is-leaving');
      words[index].classList.add('is-active');
      setTimeout(() => current.classList.remove('is-leaving'), 650);
    }, 2600);
  }

  /* Hero build pipeline: reveal blocks and log lines step by step, then loop. */
  function initPipeline() {
    const pipeline = document.querySelector('[data-pipeline]');
    if (!pipeline || reduceMotion) return;
    const live = pipeline.querySelector('[data-pipeline-live]');
    const cursor = pipeline.querySelector('.wf-cursor');
    const steps = pipeline.querySelectorAll('[data-step]');
    const cursorPath = [[12, 8], [40, 30], [62, 58], [30, 80], [78, 70], [70, 66]];
    let step = 0;
    let timer = null;

    function render() {
      steps.forEach(el => el.classList.toggle('is-done', Number(el.dataset.step) <= step));
      const point = cursorPath[Math.min(step, cursorPath.length - 1)];
      cursor.style.left = point[0] + '%';
      cursor.style.top = point[1] + '%';
      const done = step >= 5;
      live.textContent = done ? 'Live' : 'Building';
      live.classList.toggle('is-live', done);
    }
    function tick() {
      step = step >= 5 ? 0 : step + 1;
      render();
      timer = setTimeout(tick, step === 5 ? 3600 : step === 0 ? 700 : 1100);
    }
    pipeline.classList.add('is-running');
    render();
    onVisible(pipeline, visible => {
      clearTimeout(timer);
      if (visible) timer = setTimeout(tick, 600);
    });
  }

  /* Pointer-follow spotlight in the hero and glow inside bento cards. */
  function initPointerLights() {
    if (!finePointer || reduceMotion) return;
    const hero = document.querySelector('[data-spotlight]');
    if (hero) {
      const bg = hero.querySelector('.hero-bg');
      hero.addEventListener('pointermove', event => {
        const rect = hero.getBoundingClientRect();
        bg.style.setProperty('--mx', (event.clientX - rect.left) + 'px');
        bg.style.setProperty('--my', (event.clientY - rect.top) + 'px');
      });
    }
    document.querySelectorAll('[data-glow]').forEach(card => {
      card.addEventListener('pointermove', event => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--gx', (event.clientX - rect.left) + 'px');
        card.style.setProperty('--gy', (event.clientY - rect.top) + 'px');
      });
    });
  }

  /* 3D tilt for the hero visual and a gentle pull on the primary CTA. */
  function initTiltAndMagnet() {
    if (!finePointer || reduceMotion) return;
    document.querySelectorAll('[data-tilt]').forEach(zone => {
      const target = zone.firstElementChild;
      zone.addEventListener('pointermove', event => {
        const rect = zone.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        target.style.setProperty('--ry', (x * 10).toFixed(2) + 'deg');
        target.style.setProperty('--rx', (y * -8).toFixed(2) + 'deg');
      });
      zone.addEventListener('pointerleave', () => {
        target.style.setProperty('--ry', '0deg');
        target.style.setProperty('--rx', '0deg');
      });
    });
    document.querySelectorAll('[data-magnetic]').forEach(button => {
      button.addEventListener('pointermove', event => {
        const rect = button.getBoundingClientRect();
        const x = (event.clientX - rect.left - rect.width / 2) * 0.18;
        const y = (event.clientY - rect.top - rect.height / 2) * 0.3;
        button.style.translate = x.toFixed(1) + 'px ' + y.toFixed(1) + 'px';
      });
      button.addEventListener('pointerleave', () => { button.style.translate = ''; });
    });
  }

  /* Tabs shared by How it works and the work showcase: click / arrow keys, optional autoplay
     while in view (paused on hover or focus, stopped after the first interaction). */
  function initAutoTabs(options) {
    const root = document.querySelector(options.root);
    if (!root) return null;
    const tabs = Array.from(root.querySelectorAll(options.tab));
    const panels = Array.from(root.querySelectorAll(options.panel));
    const duration = options.duration || 6000;
    let active = 0;
    let autoplay = !reduceMotion && options.autoplay !== false;
    let paused = false;
    let inView = false;
    let elapsed = 0;
    let last = 0;
    let frame = 0;

    function select(index, focus) {
      active = (index + tabs.length) % tabs.length;
      elapsed = 0;
      tabs.forEach((tab, i) => {
        const selected = i === active;
        tab.setAttribute('aria-selected', String(selected));
        tab.tabIndex = selected ? 0 : -1;
        tab.style.setProperty('--progress', selected && autoplay ? 0 : 1);
        if (options.useHidden) panels[i].hidden = !selected;
        panels[i].classList.toggle('is-active', selected);
      });
      if (focus) tabs[active].focus();
      if (options.onSelect) options.onSelect(panels[active], active);
    }
    function stopAutoplay() {
      if (!autoplay) return;
      autoplay = false;
      cancelAnimationFrame(frame);
      tabs[active].style.setProperty('--progress', 1);
    }
    function loop(now) {
      if (!autoplay) return;
      if (!paused && inView && !document.hidden) {
        elapsed += Math.min(now - last, 100);
        tabs[active].style.setProperty('--progress', Math.min(elapsed / duration, 1));
        if (elapsed >= duration) select(active + 1, false);
      }
      last = now;
      frame = requestAnimationFrame(loop);
    }

    const keys = options.vertical
      ? { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }
      : { ArrowRight: 1, ArrowLeft: -1 };
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => { stopAutoplay(); select(i, false); });
      tab.addEventListener('keydown', event => {
        const target = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1
          : event.key in keys ? i + keys[event.key] : null;
        if (target === null) return;
        event.preventDefault();
        stopAutoplay();
        select(target, true);
      });
      if (options.hoverSelect && finePointer) {
        tab.addEventListener('pointerenter', () => {
          if (i === active) return;
          stopAutoplay();
          select(i, false);
        });
      }
    });
    root.addEventListener('pointerenter', () => { paused = true; });
    root.addEventListener('pointerleave', () => { paused = false; });
    root.addEventListener('focusin', () => { paused = true; });
    root.addEventListener('focusout', () => { paused = false; });

    select(0, false);
    if (autoplay) {
      onVisible(root, visible => { inView = visible; }, { threshold: 0.35 });
      frame = requestAnimationFrame(now => { last = now; loop(now); });
    }
    return { root, select(index) { stopAutoplay(); select(index, true); } };
  }

  /* How it works: four project paths, chosen by the visitor (no autoplay).
     Each path "plays" when the section first comes into view and again on every tab change:
     one line draws from the first number past the last, a rocket rides its tip, and each step
     appears as the tip reaches its number. measure() reads the number positions (horizontal,
     or vertical below 900px) and sets the CSS variables the animation uses.
     [data-workflow-goto] buttons jump to another path, e.g. migration -> redesign. */
  function initWorkflowTabs() {
    const root = document.querySelector('[data-workflow]');
    if (!root) return;
    const perStep = 0.5;
    let started = false;
    const rocketSvg = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<path d="M8 9.2 4.5 5.5l6.2 2.4zM8 14.8l-3.5 3.7 6.2-2.4z" fill="#7a5cff"/>' +
      '<path d="M5 12c3-3.6 8.4-4.6 14.6-2.4L22.5 12l-2.9 2.4C13.4 16.6 8 15.6 5 12z" fill="#fff"/>' +
      '<circle cx="15" cy="12" r="1.9" fill="#3448f0"/></svg>';

    root.querySelectorAll('[data-workflow-panel] .path').forEach(path => {
      const steps = Array.from(path.querySelectorAll(':scope > .path-step'));
      steps.forEach((step, i) => step.style.setProperty('--delay', (i * perStep).toFixed(2) + 's'));
      const rail = document.createElement('span');
      rail.className = 'path-rail';
      rail.setAttribute('aria-hidden', 'true');
      rail.innerHTML = '<span class="path-fill"></span>';
      const rocket = document.createElement('span');
      rocket.className = 'path-rocket';
      rocket.setAttribute('aria-hidden', 'true');
      rocket.innerHTML = rocketSvg;
      path.prepend(rail);
      path.append(rocket);
    });

    function measure(panel) {
      const path = panel && panel.querySelector('.path');
      if (!path || panel.hidden) return;
      const steps = Array.from(path.querySelectorAll(':scope > .path-step'));
      const box = path.getBoundingClientRect();
      const centers = steps.map(step => {
        const r = step.getBoundingClientRect();
        const node = getComputedStyle(step, '::before');
        return { x: r.left - box.left + parseFloat(node.left) + 20, y: r.top - box.top + parseFloat(node.top) + 20 };
      });
      const vertical = centers.length > 1 && centers[1].y > centers[0].y + 1;
      path.classList.toggle('path--vertical', vertical);
      const start = centers[0];
      const pos = centers.map(c => vertical ? c.y - start.y : c.x - start.x);
      const end = vertical ? box.height - start.y - 4 : box.width - start.x - 6;
      const time = Math.max(1.2, steps.length * perStep + 0.3);
      path.style.setProperty('--rail-x', (vertical ? start.x - 1 : start.x) + 'px');
      path.style.setProperty('--rail-y', (vertical ? start.y : start.y - 1) + 'px');
      path.style.setProperty('--rail-w', (vertical ? 2 : end) + 'px');
      path.style.setProperty('--rail-h', (vertical ? end : 2) + 'px');
      path.style.setProperty('--dx', (vertical ? 0 : end) + 'px');
      path.style.setProperty('--dy', (vertical ? end : 0) + 'px');
      path.style.setProperty('--rail-time', time.toFixed(2) + 's');
      // eased progress (matches the CSS curve closely enough): find when the tip passes each number
      const ease = t => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      steps.forEach((step, i) => {
        const target = pos[i] / end;
        let t = 0;
        while (t < 1 && ease(t) < target) t += 0.01;
        step.style.setProperty('--delay', Math.max(0, t * time - 0.15).toFixed(2) + 's');
      });
    }

    function play(panel) {
      if (reduceMotion) { measure(panel); panel.classList.add('is-playing'); return; }
      panel.classList.remove('is-playing');
      measure(panel);
      panel.classList.add('is-playing');
    }

    const tabs = initAutoTabs({
      root: '[data-workflow]', tab: '[data-workflow-tab]', panel: '[data-workflow-panel]',
      useHidden: true, autoplay: false,
      onSelect(panel) { if (started) play(panel); }
    });
    tabs.root.querySelectorAll('[data-workflow-goto]').forEach(button => {
      button.addEventListener('click', () => tabs.select(Number(button.dataset.workflowGoto)));
    });

    const start = () => {
      if (started) return;
      started = true;
      play(root.querySelector('[data-workflow-panel].is-active'));
    };
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => measure(root.querySelector('[data-workflow-panel].is-active')), 150);
    });
    if (reduceMotion || !('IntersectionObserver' in window)) {
      root.querySelectorAll('[data-workflow-panel]').forEach(panel => panel.classList.add('is-playing'));
      measure(root.querySelector('[data-workflow-panel].is-active'));
      started = true;
      return;
    }
    const observer = onVisible(root.querySelector('.workflow-panels'), visible => {
      if (!visible) return;
      observer.disconnect();
      start();
    }, { threshold: 0.3 });
  }

  /* Work showcase: project list drives stacked previews; stage glow takes the project's tones. */
  function initShowcase() {
    const stage = document.querySelector('[data-showcase-stage]');
    const tabs = initAutoTabs({
      root: '[data-showcase]',
      tab: '[data-showcase-tab]',
      panel: '[data-showcase-panel]',
      duration: 5000,
      vertical: true,
      hoverSelect: true,
      onSelect(panel) {
        const tones = getComputedStyle(panel);
        stage.style.setProperty('--stage-tone', tones.getPropertyValue('--tone'));
        stage.style.setProperty('--stage-tone-2', tones.getPropertyValue('--tone-2'));
      }
    });
    if (!tabs || !finePointer || reduceMotion) return;
    stage.addEventListener('pointermove', event => {
      const frame = stage.querySelector('.sc-panel.is-active [data-sc-frame]');
      const rect = stage.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      frame.style.setProperty('--ry', (x * 6).toFixed(2) + 'deg');
      frame.style.setProperty('--rx', (y * -5).toFixed(2) + 'deg');
    });
    stage.addEventListener('pointerleave', () => {
      stage.querySelectorAll('[data-sc-frame]').forEach(frame => {
        frame.style.setProperty('--ry', '0deg');
        frame.style.setProperty('--rx', '0deg');
      });
    });
  }

  /* Count-up numbers in the proof panel. */
  function initCounters() {
    const counters = document.querySelectorAll('[data-count]');
    if (!counters.length || reduceMotion || !('IntersectionObserver' in window)) return;
    counters.forEach(el => {
      const target = parseFloat(el.dataset.count);
      const decimals = Number(el.dataset.decimals || 0);
      el.textContent = (0).toFixed(decimals);
      const observer = onVisible(el, visible => {
        if (!visible) return;
        observer.disconnect();
        const start = performance.now();
        (function step(now) {
          const t = Math.min((now - start) / 1400, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          el.textContent = (target * eased).toFixed(decimals);
          if (t < 1) requestAnimationFrame(step);
        })(start);
      }, { threshold: 0.6 });
    });
  }

  /* Sticky mobile CTA: visible after the hero, hidden while the inquiry is on screen. */
  function initStickyCta() {
    const bar = document.querySelector('[data-sticky-cta]');
    const hero = document.querySelector('.campaign-hero');
    const inquiry = document.getElementById('inquiry');
    if (!bar || !hero || !inquiry) return;
    let pastHero = false;
    let atForm = false;
    const update = () => bar.classList.toggle('is-visible', pastHero && !atForm);
    onVisible(hero, visible => { pastHero = !visible; update(); });
    onVisible(inquiry, visible => { atForm = visible; update(); });
  }

  /* Choose the project type in the inquiry form (used by CTAs and the plan finder). */
  function selectProjectType(value) {
    const form = document.querySelector('[data-campaign-form]');
    if (!form) return;
    const input = Array.from(form.querySelectorAll('input[name="project_type"]')).find(radio => radio.value === value);
    if (!input) return;
    input.checked = true;
    const pills = form.querySelector('.type-pills');
    pills.classList.remove('is-flash');
    void pills.offsetWidth;
    pills.classList.add('is-flash');
  }

  /* Pricing plan finder: one question highlights a plan and preselects it in the form. */
  function initPlanFinder() {
    const finder = document.querySelector('[data-plan-finder]');
    if (!finder) return;
    const result = finder.querySelector('[data-plan-result]');
    const plans = {
      project: { name: 'One-month Webflow development', type: 'One-month Webflow development' },
      week: { name: 'Webflow Development Week', type: 'Webflow Development Week' },
      care: { name: 'Webflow Care', type: 'Webflow Care' }
    };
    finder.addEventListener('change', event => {
      const plan = plans[event.target.value];
      if (!plan) return;
      document.querySelectorAll('[data-plan]').forEach(card => {
        card.classList.toggle('is-recommended', card.dataset.plan === event.target.value);
      });
      const grid = document.querySelector('[data-pricing]');
      if (grid) grid.classList.add('has-pick');
      result.textContent = 'Best fit: ' + plan.name + '. It’s highlighted below and preselected in the inquiry form.';
      selectProjectType(plan.type);
    });
    finder.hidden = false;
  }

  function initCampaignInquiry() {
    const form = document.querySelector('[data-campaign-form]');
    if (!form) return;
    const endpoint = form.dataset.endpoint.trim();
    const subjectPrefix = form.dataset.subject || 'Webflow inquiry';
    const leadSource = form.dataset.leadSource || 'webflow_campaign';
    const submit = form.querySelector('[data-inquiry-submit]');
    const note = form.querySelector('[data-inquiry-note]');
    const status = form.querySelector('[data-inquiry-status]');
    const query = new URLSearchParams(window.location.search);
    const attributionKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid'];
    const labels = {
      name: 'Name',
      email: 'Email',
      project_type: 'Project type',
      project_url: 'Site or Figma link',
      details: 'Project details'
    };

    document.querySelectorAll('[data-project-type]').forEach(link => {
      link.addEventListener('click', () => selectProjectType(link.dataset.projectType));
    });

    if (endpoint) {
      submit.textContent = 'Send inquiry →';
      note.textContent = 'Your details will be used to respond to this inquiry.';
    }

    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (submit.disabled) return;
      const fields = Object.fromEntries(new FormData(form));
      fields.name = (fields.name || '').trim();
      if (!fields.name) {
        status.textContent = 'Please enter your name.';
        form.elements.name.focus();
        return;
      }

      if (!endpoint) {
        const body = Object.entries(labels)
          .filter(([key]) => (fields[key] || '').trim())
          .map(([key, label]) => label + ': ' + fields[key].trim())
          .join('\n');
        status.textContent = 'Send the draft from your email app. If nothing opens, email hello@pankajbuilds.com directly.';
        window.location.href = 'mailto:hello@pankajbuilds.com?subject=' +
          encodeURIComponent(subjectPrefix + ': ' + fields.project_type) + '&body=' + encodeURIComponent(body);
        return;
      }

      const attribution = Object.fromEntries(attributionKeys
        .filter(key => query.has(key))
        .map(key => [key, query.get(key)]));
      submit.disabled = true;
      status.textContent = 'Sending your inquiry…';
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ ...fields, attribution }),
          signal: AbortSignal.timeout(12000)
        });
        if (!response.ok || (await response.json()).accepted !== true) {
          throw new Error('Lead was not confirmed');
        }
        form.reset();
        status.textContent = 'Your inquiry was received. I’ll review it and reply by email.';
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ event: 'generate_lead', lead_source: leadSource });
      } catch {
        status.textContent = 'I couldn’t confirm receipt. Try again or email hello@pankajbuilds.com.';
      } finally {
        submit.disabled = false;
      }
    });

    form.hidden = false;
  }

  initScrollChrome();
  initReveal();
  initRotator();
  initPipeline();
  initPointerLights();
  initTiltAndMagnet();
  initWorkflowTabs();
  initShowcase();
  initCounters();
  initStickyCta();
  initPlanFinder();
  initCampaignInquiry();
})();
