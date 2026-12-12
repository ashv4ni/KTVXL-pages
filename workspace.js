(() => {
  'use strict';

  // Native motion studies inspired by https://reactbits.dev/get-started/index.
  // Keep DOM text, keyboard controls, and cloud listeners independent of animations.
  const covers = {
    ktvxl: ['Kỹ thuật Vi xử lý', 'processor'],
    tthcm: ['Tư tưởng Hồ Chí Minh', 'history'],
    vldc: ['Vật lý đại cương', 'physics'],
    xstk: ['Xác suất thống kê', 'statistics'],
  };
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const header = document.querySelector('.app-header');
  const photograph = document.getElementById('course-photograph');
  const band = document.querySelector('.course-band');
  const title = document.getElementById('course-title');
  const easing = 'cubic-bezier(.16,.82,.27,1)';
  const play = (element, frames, duration, delay = 0) => {
    if (!motion.matches && element?.animate) {
      return element.animate(frames, { duration, delay, easing, fill: 'backwards' });
    }
  };

  new ResizeObserver(() => {
    document.documentElement.style.setProperty('--header-offset', Math.ceil(header.getBoundingClientRect().height) + 'px');
  }).observe(header);

  // Slide between actual button bounds, including the second subject row on phones.
  function selectionTrack(parent, underline) {
    const place = () => {
      const active = parent.querySelector('.active');
      if (!active?.offsetWidth) return;
      const top = underline ? active.offsetTop + active.offsetHeight - 3 : active.offsetTop;
      parent.style.setProperty('--selection-width', active.offsetWidth + 'px');
      parent.style.setProperty('--selection-height', active.offsetHeight + 'px');
      parent.style.setProperty('--selection-x', active.offsetLeft + 'px');
      parent.style.setProperty('--selection-y', top + 'px');
      if (!parent.classList.contains('selection-ready')) {
        requestAnimationFrame(() => parent.classList.add('selection-ready'));
      }
    };
    const resize = new ResizeObserver(place);
    resize.observe(parent);
    for (const button of parent.children) resize.observe(button);
    new MutationObserver(place).observe(parent, { attributes: true, attributeFilter: ['aria-current', 'aria-pressed'], subtree: true });
    place();
  }
  const folder = document.getElementById('legacy-folder');
  folder.addEventListener('click', () => {
    const switcher = document.getElementById('subject-switcher');
    switcher.hidden = !switcher.hidden;
    folder.setAttribute('aria-expanded', String(!switcher.hidden));
  });
  selectionTrack(document.querySelector('.nav-tabs'), true);
  selectionTrack(document.getElementById('subject-switcher'), false);

  let revision = 0;
  async function showPlate(name, request) {
    const path = 'assets/plate-' + name + '.webp';
    const previous = photograph.lastElementChild;
    if (previous.getAttribute('src') === path) return;
    const plate = new Image();
    plate.className = 'course-image';
    plate.alt = '';
    plate.src = path;
    try { await plate.decode(); } catch { return; }
    if (request !== revision) return;
    photograph.replaceChildren(previous, plate);
    const enter = play(plate, [
      { opacity: 0, transform: 'translateX(30px) scale(.97)', clipPath: 'inset(0 0 0 85%)' },
      { opacity: 1, transform: 'none', clipPath: 'inset(0)' }
    ], 680);
    play(previous, [{ opacity: 1 }, { opacity: 0 }], 290);
    if (enter) await enter.finished.catch(() => {});
    previous.remove();
  }

  // Split Text and Blur Text. Split whole words to preserve Vietnamese diacritics.
  window.addEventListener('kma:study-subject', ({ detail: { subject } }) => {
    const [label, image] = covers[subject];
    title.setAttribute('aria-label', label);
    title.replaceChildren();
    label.split(' ').forEach((word, i) => {
      const span = document.createElement('span');
      span.textContent = word;
      if (i) title.append(' ');
      title.append(span);
      play(span, [
        { transform: 'translateY(.26em)', filter: 'blur(5px)', opacity: .15 },
        { transform: 'none', filter: 'blur(0)', opacity: 1 }
      ], 510, i * 43);
    });
    document.getElementById('course-question-count').textContent = document.querySelector('#btn-subj-' + subject + ' .subject-count').textContent + ' hỏi';
    document.getElementById('course-exam-time').textContent = 'Thi thử ' + window.KMA_EXAMS.subjects[subject].minutes + ' phút';
    play(document.querySelector('.course-catalog'), [{ opacity: .35, translate: '0 6px' }, { opacity: 1, translate: 'none' }], 370, 105);
    showPlate(image, ++revision);
  });

  // Dot Grid. Only draw while the pointer is moving or its wake is settling.
  const canvas = document.getElementById('course-grid');
  const context = canvas.getContext('2d');
  let point, frame, width, height;
  function draw(now) {
    frame = 0;
    context.clearRect(0, 0, width, height);
    if (!point || motion.matches || !fine.matches) return;
    const age = Math.max(0, now - point.time) / 850;
    if (age >= 1) return;
    const step = 17;
    const radius = 170;
    const power = (1 - age) ** 2;
    const dark = document.body.classList.contains('dark-mode');
    context.fillStyle = dark ? '#94c4ff' : '#174cd1';
    for (let x = Math.floor((point.x - radius) / step) * step; x < point.x + radius; x += step) {
      for (let y = Math.floor((point.y - radius) / step) * step; y < point.y + radius; y += step) {
        const dx = x - point.x, dy = y - point.y;
        const d = Math.hypot(dx, dy);
        if (d > radius) continue;
        const strength = (1 - d / radius) * power;
        const offset = Math.cos(d * .038 - age * 8) * strength * .26;
        context.globalAlpha = strength * .44;
        context.beginPath();
        context.arc(x + dx * offset, y + dy * offset, .8 + strength * 1.3, 0, Math.PI * 2);
        context.fill();
      }
    }
    frame = requestAnimationFrame(draw);
  }
  if (context) {
    new ResizeObserver(() => {
      const ratio = Math.min(devicePixelRatio, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.scale(ratio, ratio);
    }).observe(canvas);
    band.addEventListener('pointermove', event => {
      if (motion.matches || !fine.matches || !width || event.pointerType === 'touch') return;
      const bounds = canvas.getBoundingClientRect();
      point = { x: event.clientX - bounds.left, y: event.clientY - bounds.top, time: performance.now() };
      if (!frame) frame = requestAnimationFrame(draw);
      const x = point.x / width - .5, y = point.y / height - .5;
      photograph.style.transform = `perspective(950px) translate3d(${x * 14}px,${y * 9}px,0) rotateX(${-y * 5}deg) rotateY(${x * 6}deg)`;
    });
    band.addEventListener('pointerleave', () => photograph.style.removeProperty('transform'));
  }

  // Animated List. Observe new cards once and disconnect old batches on filter changes.
  const entrance = new IntersectionObserver(entries => {
    let delay = 0;
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entrance.unobserve(entry.target);
      if (document.body.classList.contains('single-practice')) continue;
      play(entry.target, [{ opacity: .6, translate: '0 13px' }, { opacity: 1, translate: 'none' }], 360, delay);
      delay = Math.min(delay + 48, 140);
    }
  }, { rootMargin: '0px 0px 45px' });
  const listChanges = new MutationObserver(mutations => {
    for (const mutation of mutations) {
      for (const node of mutation.removedNodes) if (node.nodeType === 1) entrance.unobserve(node);
      for (const node of mutation.addedNodes) {
        if (node.nodeType === 1 && !motion.matches && node.matches('.question-card,.exam-card-choice,.chapter-card,.download-card,.exam-schedule-card')) entrance.observe(node);
      }
    }
  });
  document.querySelectorAll('.questions-stream,.exam-select-grid,.knowledge-grid').forEach(list => listChanges.observe(list, { childList: true }));
  if (!motion.matches) {
    document.querySelectorAll('.download-card,.exam-grid-container .exam-schedule-card').forEach(card => entrance.observe(card));
  }

  // Spotlight follows the pointer only within one answer or exam option.
  document.addEventListener('pointermove', event => {
    if (motion.matches || !fine.matches || event.pointerType === 'touch') return;
    const target = event.target.closest('.option-btn:not(:disabled),.exam-card-choice,.course-actions button');
    if (!target) return;
    const box = target.getBoundingClientRect();
    const dx = event.clientX - box.left, dy = event.clientY - box.top;
    if (target.closest('.course-actions')) {
      target.style.setProperty('--pull-x', (dx - box.width / 2) * .07 + 'px');
      target.style.setProperty('--pull-y', (dy - box.height / 2) * .12 + 'px');
    } else {
      target.style.setProperty('--spot-x', dx + 'px');
      target.style.setProperty('--spot-y', dy + 'px');
    }
  }, { passive: true });

  // Click Spark. Short radial strokes on an accepted correct answer or a saved star.
  function spark(anchor) {
    if (motion.matches || !anchor?.animate) return;
    const box = anchor.getBoundingClientRect();
    const burst = document.createElement('div');
    burst.className = 'ink-spark';
    burst.setAttribute('aria-hidden', 'true');
    burst.style.left = box.left + box.width / 2 + 'px';
    burst.style.top = box.top + box.height / 2 + 'px';
    burst.style.color = getComputedStyle(anchor.parentElement).color;
    document.body.appendChild(burst);
    for (let i = 0; i < 8; i++) {
      const ray = document.createElement('i');
      ray.style.rotate = i * 45 + 'deg';
      burst.appendChild(ray);
    }
    const effect = play(burst, [{ scale: .45, opacity: 1 }, { scale: 1.22, opacity: 0 }], 480);
    effect.finished.catch(() => {}).finally(() => burst.remove());
  }
  document.addEventListener('click', event => {
    const target = event.target.closest('.option-btn,.q-star-btn,.exam-card-choice,.practice-nav-btn,.palette-btn');
    if (!target || motion.matches) return;
    requestAnimationFrame(() => {
      if (!target.isConnected) return;
      if (target.matches('.option-btn') && (!target.matches('[aria-pressed=true]') || window.getSelection()?.toString())) return;
      const item = target.querySelector('.option-letter,.icon') || target;
      play(item, [{ scale: .88 }, { scale: 1.1, offset: .45 }, { scale: 1 }], 375);
      if (target.matches('.selected-correct,.starred')) spark(item);
    });
  }, true);

  // Numeric readouts slide in place. Keep their accessible value current at every frame.
  const numbers = new MutationObserver(changes => {
    for (const { target } of changes) {
      if (target.dataset.value === target.textContent) continue;
      target.dataset.value = target.textContent;
      play(target, [{ opacity: .5, translate: '0 4px' }, { opacity: 1, translate: 'none' }], 270);
    }
  });
  document.querySelectorAll('#stat-answered-count,#stat-accuracy,#progress-percent,#exam-progress-text,#modal-score-val').forEach(node => numbers.observe(node, { childList: true }));

  const filterButton = document.getElementById('toggle-practice-filters');
  const advancedFilters = document.getElementById('practice-advanced-filters');
  filterButton.addEventListener('click', () => {
    const open = advancedFilters.hidden;
    advancedFilters.hidden = !open;
    filterButton.setAttribute('aria-expanded', String(open));
  });

  const smallViewport = matchMedia('(max-width: 820px)');
  const index = document.getElementById('practice-index');
  const fitIndex = () => { index.open = !smallViewport.matches; };
  fitIndex();
  smallViewport.addEventListener('change', fitIndex);

  document.querySelectorAll('[data-open-tab]').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const tab = trigger.dataset.openTab;
      document.getElementById(`btn-tab-${tab}`).click();
      const heading = document.querySelector(`#tab-${tab} :is(h1, h2)`);
      if (heading) {
        heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
      }
    });
  });
})();
