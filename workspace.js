(() => {
  'use strict';

  // Native motion studies inspired by https://reactbits.dev/get-started/index.
  // Keep DOM text, keyboard controls, and cloud listeners independent of animations.
  const covers = {
    ktvxl: 'Kỹ thuật Vi xử lý',
    tthcm: 'Tư tưởng Hồ Chí Minh',
    vldc: 'Vật lý đại cương',
    xstk: 'Xác suất thống kê',
  };
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const header = document.querySelector('.app-header');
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

  // Split Text and Blur Text. Split whole words to preserve Vietnamese diacritics.
  window.addEventListener('kma:study-subject', ({ detail: { subject } }) => {
    const label = covers[subject];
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
  });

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
