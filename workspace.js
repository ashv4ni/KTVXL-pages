(() => {
  'use strict';

  const covers = {
    ktvxl: { title: ['Kỹ thuật', 'Vi xử lý'], topics: 'ARM, vi điều khiển 8051, hợp ngữ và ngoại vi.', photo: 'processor' },
    tthcm: { title: ['Tư tưởng', 'Hồ Chí Minh'], topics: 'Cơ sở hình thành, độc lập dân tộc và đại đoàn kết.', photo: 'history' },
    vldc: { title: ['Vật lý', 'đại cương'], topics: 'Giao thoa, nhiễu xạ, quang lượng tử và cơ học lượng tử.', photo: 'physics' },
    xstk: { title: ['Xác suất', 'thống kê'], topics: 'Biến ngẫu nhiên, phân phối, ước lượng và kiểm định.', photo: 'statistics' },
  };

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const header = document.querySelector('.app-header');
  const photograph = document.getElementById('course-photograph');
  const title = document.getElementById('course-title');
  const copy = document.querySelector('.course-copy');
  let currentPhoto = 'processor';
  let revision = 0;
  let copyTransition;

  new ResizeObserver(() => {
    document.documentElement.style.setProperty('--header-offset', `${Math.ceil(header.getBoundingClientRect().height)}px`);
  }).observe(header);

  async function setPhotograph(photo, request) {
    if (currentPhoto === photo) return;
    const image = new Image();
    image.className = 'course-image';
    image.alt = '';
    image.decoding = 'async';
    image.src = `assets/workspace-${photo}.webp`;
    try { await image.decode(); } catch (_) { return; }
    if (request !== revision) return;

    currentPhoto = photo;
    const outgoing = photograph.lastElementChild;
    photograph.replaceChildren(outgoing, image);
    if (motion.matches || !image.animate) {
      outgoing.remove();
      return;
    }
    const dissolve = image.animate([
      { opacity: 0, transform: 'scale(1.035)' },
      { opacity: 1, transform: 'scale(1)' },
    ], { duration: 540, easing: 'cubic-bezier(.22,.72,.28,1)' });
    await dissolve.finished.catch(() => {});
    if (request === revision) outgoing.remove();
  }

  window.addEventListener('kma:study-subject', ({ detail: { subject } }) => {
    const cover = covers[subject];
    title.replaceChildren(document.createTextNode(cover.title[0]), document.createElement('br'), document.createTextNode(cover.title[1]));
    document.getElementById('course-topics').textContent = cover.topics;
    document.getElementById('course-question-count').textContent = document.querySelector(`#btn-subj-${subject} .subject-count`).textContent;
    document.getElementById('course-exam-time').textContent = `Thi thử ${window.KMA_EXAMS.subjects[subject].minutes} phút`;
    copyTransition?.cancel();
    if (revision && !motion.matches && copy.animate) {
      copyTransition = copy.animate([{opacity: .58, transform: 'translateY(5px)'}, {opacity: 1, transform: 'translateY(0)'}], { duration: 290, easing: 'cubic-bezier(.2,.7,.2,1)' });
    }
    setPhotograph(cover.photo, ++revision);
  });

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
