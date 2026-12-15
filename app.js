// KTVXL & TTHCM PRO MASTER MULTI-SUBJECT APPLICATION LOGIC
(function() {
  'use strict';

  const examConfig = window.KMA_EXAMS;
  function readLocal(key) {
    try { return localStorage.getItem(key); } catch (_) { return null; }
  }
  function writeLocal(key, value) {
    try { localStorage.setItem(key, value); } catch (_) { /* Practice remains usable without storage. */ }
  }
  const savedSubject = readLocal('kma_active_subject');
  let currentSubject = examConfig.subjects[savedSubject] ? savedSubject : 'ktvxl';
  const selectedExamCodes = { ktvxl: '1', tthcm: 'TTHCM_FULL_A', vldc: 'NOTION_DE_CUOI', xstk: 'RANDOM' };

  // State Management
  let questions = [];
  let knowledge = null;
  let userAnswers = {}; // { [qId]: { answer, isCorrect, inputVal } }
  let starredQuestions = new Set();

  // Filter state
  let currentSource = 'ALL';
  let currentClo = 'ALL';
  let currentStatus = 'ALL';
  let searchKeyword = '';

  // Exam simulator state
  let examActive = false;
  let examQuestions = [];
  let examTimeRemaining = 60 * 60; // seconds
  let examTimerInterval = null;
  let examUserAnswers = {};
  let currentExamCode = '1';
  let examDurationSeconds = 3600;
  let examDeadline = 0;

  let practiceDisplayLimit = 100;

  // Initialize App
  function init() {
    const requested = new URLSearchParams(location.search).get('mon');
    if (requested && Object.hasOwn(examConfig.subjects, requested)) currentSubject = requested;
    setupSubjectSwitcher();
    loadSubjectData(currentSubject);
    setupApp();
  }

  function getStorageKeyAnswers() {
    return `kma_user_answers_${currentSubject}_v2`;
  }

  function getStorageKeyStars() {
    return `kma_starred_questions_${currentSubject}_v2`;
  }

  function loadSavedState() {
    userAnswers = {};
    starredQuestions = new Set();
    const ids = new Set(questions.map(q => q.id));
    try {
      const saved = JSON.parse(readLocal(getStorageKeyAnswers()) || '{}');
      if (saved && !Array.isArray(saved) && typeof saved === 'object') {
        for (const [id, answer] of Object.entries(saved)) {
          if (ids.has(id) && answer && typeof answer === 'object' && typeof answer.isCorrect === 'boolean') {
            userAnswers[id] = answer;
          }
        }
      }
    } catch (_) { /* Ignore malformed saved answers. */ }
    try {
      const saved = JSON.parse(readLocal(getStorageKeyStars()) || '[]');
      if (Array.isArray(saved)) starredQuestions = new Set(saved.filter(id => ids.has(id)));
    } catch (_) { /* Ignore malformed saved stars. */ }
  }

  function saveState() {
    try {
      localStorage.setItem(getStorageKeyAnswers(), JSON.stringify(userAnswers));
      localStorage.setItem(getStorageKeyStars(), JSON.stringify([...starredQuestions]));
    } catch (e) {
      console.warn('Failed to save to localStorage:', e);
    }
    updateStatsBar();
  }

  function loadSubjectData(subject) {
    currentSubject = subject;
    writeLocal('kma_active_subject', subject);

    if (subject === 'xstk') {
      questions = (window.XSTK_QUESTIONS_DATA || []).map((q, idx) => ({
        ...q,
        num: q.num || (idx + 1),
        answer: q.answer || q.correct_answer,
        chapter: q.chapter_id || (typeof q.chapter === 'number' ? q.chapter : parseInt(String(q.chapter).replace(/\D+/g, ''), 10)) || 1,
        source_title: q.source_title || 'XSTK Chuẩn',
        source: q.source || 'KMA_STANDARD'
      }));
      knowledge = window.XSTK_KNOWLEDGE_DATA || null;
      currentSource = 'ALL';
      currentExamCode = 'RANDOM';
    } else if (subject === 'vldc') {
      questions = (window.VLDC_QUESTIONS_DATA || []).map((q, idx) => ({
        ...q,
        num: q.num || (idx + 1),
        answer: q.answer || q.correct_answer,
        chapter: q.chapter_id || (typeof q.chapter === 'number' ? q.chapter : parseInt(String(q.chapter).replace(/\D+/g, ''), 10)) || 1,
        source_title: q.source_title || 'VLDC Chuẩn',
        source: q.source || 'VLDC_STANDARD'
      }));
      knowledge = window.VLDC_KNOWLEDGE_DATA || null;
      currentSource = 'ALL';
      currentExamCode = 'RANDOM';
    } else if (subject === 'tthcm') {
      questions = window.TTHCM_QUESTIONS_DATA || [];
      knowledge = window.TTHCM_KNOWLEDGE_DATA || null;
      currentSource = 'ALL';
      currentExamCode = 'RANDOM';
    } else {
      questions = window.KTVXL_QUESTIONS || window.QUESTIONS_DATABASE || [];
      knowledge = window.KTVXL_KNOWLEDGE || null;
      currentSource = 'ALL_EXAMS';
      currentExamCode = '1';
    }

    loadSavedState();
    currentExamCode = selectedExamCodes[subject];
    const subjectData = { ktvxl: window.KTVXL_QUESTIONS, tthcm: window.TTHCM_QUESTIONS_DATA, vldc: window.VLDC_QUESTIONS_DATA, xstk: window.XSTK_QUESTIONS_DATA };
    const formatter = new Intl.NumberFormat('vi-VN');
    for (const [key, data] of Object.entries(subjectData)) {
      const button = document.getElementById('btn-subj-' + key);
      const active = key === subject;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
      button.querySelector('.subject-count').textContent = formatter.format((data || []).length) + ' câu';
    }
    document.title = examConfig.subjects[subject].name + ' • Ôn luyện KMA';

    // Update Lab Tab button and Lab containers (Bỏ phần Mô phỏng vật lý và xác suất theo yêu cầu)
    const btnLab = document.getElementById('btn-tab-visualize');
    const labVldc = document.getElementById('lab-container-vldc');
    const labXstk = document.getElementById('lab-container-xstk');
    const hasLab = false;
    if (btnLab) {
      btnLab.hidden = true;
      btnLab.style.display = 'none';
      if (labVldc) labVldc.style.display = 'none';
      if (labXstk) labXstk.style.display = 'none';
    }
    const tabViz = document.getElementById('tab-visualize');
    if (!hasLab && tabViz && tabViz.classList.contains('active')) {
      const btnPractice = document.getElementById('btn-tab-practice');
      if (btnPractice) btnPractice.click();
    }

    updateFilterUI();
    updateExamSetupUI();
    window.dispatchEvent(new CustomEvent('kma:study-subject', { detail: { subject } }));
  }

  function setupSubjectSwitcher() {
    const btnKtvxl = document.getElementById('btn-subj-ktvxl');
    const btnTthcm = document.getElementById('btn-subj-tthcm');
    const btnVldc = document.getElementById('btn-subj-vldc');
    const btnXstk = document.getElementById('btn-subj-xstk');

    if (btnKtvxl) {
      btnKtvxl.addEventListener('click', () => {
        if (currentSubject !== 'ktvxl') {
          switchSubject('ktvxl');
        }
      });
    }

    if (btnTthcm) {
      btnTthcm.addEventListener('click', () => {
        if (currentSubject !== 'tthcm') {
          switchSubject('tthcm');
        }
      });
    }

    if (btnVldc) {
      btnVldc.addEventListener('click', () => {
        if (currentSubject !== 'vldc') {
          switchSubject('vldc');
        }
      });
    }

    if (btnXstk) {
      btnXstk.addEventListener('click', () => {
        if (currentSubject !== 'xstk') {
          switchSubject('xstk');
        }
      });
    }
  }

  function switchSubject(subject) {
    if (examActive && !confirm('Bạn đang trong bài thi. Chuyển môn học sẽ hủy bài thi hiện tại. Tiếp tục?')) return;
    if (window.KMA_CHAPTER_DIAGRAMS) window.KMA_CHAPTER_DIAGRAMS.close();
    if (focusIndex >= 0) setFocusMode(-1, false);
    resetExamView();
    currentStatus = 'ALL';
    searchKeyword = '';
    const search = document.getElementById('search-input');
    if (search) search.value = '';
    document.querySelectorAll('[data-status]').forEach(btn => btn.classList.toggle('active', btn.dataset.status === 'ALL'));
    const url = new URL(location.href);
    url.searchParams.set('mon', subject);
    if (location.protocol !== 'file:') history.replaceState(history.state, '', url);
    loadSubjectData(subject);
    practiceDisplayLimit = 100;
    renderPracticeQuestions();
    if (document.getElementById('tab-knowledge').classList.contains('active')) setupKnowledgeHub();
    updateStatsBar();
    document.getElementById('panel-q-title').textContent = 'Phương pháp và mẹo nhớ';
    document.getElementById('panel-q-badge').textContent = 'Đang xem';
    document.getElementById('panel-content').innerHTML = '<p class="panel-placeholder">Chọn một câu để xem phương pháp làm bài.</p>';
  }

  function updateFilterUI() {
    const sourceSelect = document.getElementById('filter-source');
    if (!sourceSelect) return;
    sourceSelect.innerHTML = '';
    const byChapter = currentSubject !== 'ktvxl';
    const chapters = byChapter ? [...new Set(questions.map(q => q.chapter))].filter(Number.isInteger).sort((a, b) => a - b) : [];
    function group(label, entries) {
      const optgroup = document.createElement('optgroup');
      optgroup.label = label;
      for (const [value, text] of entries) {
        const option = document.createElement('option');
        option.value = value;
        option.textContent = text;
        optgroup.appendChild(option);
      }
      sourceSelect.appendChild(optgroup);
    }
    if (currentSubject === 'ktvxl') {
      group('Đề thi chính thức KMA', [['ALL_EXAMS', 'Tất cả 12 đề'],
        ...[1,2,3,4,5,6,7,8,9,10,11,12].map(n => {
          const code = 'DE_' + String(n).padStart(3, '0');
          return [code, 'Đề ' + String(n).padStart(3, '0') + ' (' + questions.filter(q => q.exam_id === code).length + ' câu)'];
        })]);
      group('Toàn bộ ngân hàng', [['ALL', 'Tất cả câu hỏi']]);
      const parts = [...new Set(questions.map(q => q.exam_id).filter(code => code && code.startsWith('PART_')))];
      group('Chuyên đề bài tập', parts.map(code => [code, questions.find(q => q.exam_id === code).exam_title + ' (' + questions.filter(q => q.exam_id === code).length + ' câu)']));
      currentSource = 'ALL_EXAMS';
    } else {
      group('Toàn bộ ngân hàng', [['ALL', 'Tất cả câu hỏi']]);
      const codes = [...new Set(questions.map(q => q.source))];
      const exams = examConfig.catalog(currentSubject, questions);
      group('Nguồn đề thi & đề cương', codes.map(code => {
        const exam = exams.find(item => item.code === code);
        const question = questions.find(q => q.source === code);
        return [code, (exam ? exam.title : question.source_title || code) + ' (' + questions.filter(q => q.source === code).length + ' câu)'];
      }));
      group('Lọc theo chương', chapters.map(chapter => {
        const inChapter = questions.filter(q => q.chapter === chapter);
        return ['CHAP_' + chapter, (inChapter[0] ? inChapter[0].chapter_title : 'Chương ' + chapter) + ' (' + inChapter.length + ' câu)'];
      }));
      currentSource = 'ALL';
    }
    sourceSelect.value = currentSource;
    const search = document.getElementById('search-input');
    if (search) search.placeholder = 'Tìm câu hỏi…';
    const btnGroup = document.querySelector('.filter-btn-group');
    if (btnGroup) {
      const secLabel = document.getElementById('filter-secondary-label') || btnGroup.previousElementSibling;
      if (secLabel) secLabel.textContent = byChapter ? 'Chương:' : 'Chuẩn đầu ra:';
      const entries = byChapter ? chapters.map(chapter => [String(chapter), 'Chương ' + chapter]) : [['CLO1','CLO1: Tổng quan'],['CLO2','CLO2: Phần cứng & Tập lệnh'],['CLO3','CLO3: Lập trình & Ứng dụng']];
      btnGroup.innerHTML = [['ALL', 'Tất cả'], ...entries].map(([code, text]) => '<button class="neo-filter-btn' + (code === 'ALL' ? ' active' : '') + '" data-clo="' + code + '">' + text + '</button>').join('');
      currentClo = 'ALL';
      btnGroup.querySelectorAll('[data-clo]').forEach(btn => btn.addEventListener('click', () => {
        btnGroup.querySelectorAll('[data-clo]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentClo = btn.dataset.clo;
        practiceDisplayLimit = 100;
        renderPracticeQuestions();
      }));
    }
  }

  function updateStartExamButton() {
    const btnStart = document.getElementById('btn-start-exam');
    if (!btnStart) return;
    const exam = examConfig.catalog(currentSubject, questions).find(item => item.code === currentExamCode);
    const timeMins = examConfig.subjects[currentSubject].minutes;
    btnStart.textContent = exam ? 'Bắt đầu ' + exam.title + ' (' + timeMins + ' phút)' : 'Chưa có đề thi';
  }

  function updateExamSetupUI() {
    const examGrid = document.getElementById('exam-select-grid');
    const exams = examConfig.catalog(currentSubject, questions);
    if (!examGrid) return;
    if (!exams.some(exam => exam.code === currentExamCode && exam.count)) {
      currentExamCode = (exams.find(exam => exam.count) || {}).code;
    }
    selectedExamCodes[currentSubject] = currentExamCode;
    document.getElementById('exam-setup-title').textContent = 'Thi thử ' + examConfig.subjects[currentSubject].name;
    examGrid.innerHTML = '';
    for (const exam of exams) {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'exam-card-choice';
      card.dataset.examCode = exam.code;
      card.disabled = exam.count === 0;
      const description = exam.code === 'RANDOM' ? exam.description : `${exam.count} câu`;
      card.innerHTML = '<span class="exam-code-badge neo-badge ' + (exam.code === 'RANDOM' ? 'badge-clo3' : 'badge-exam') + '">' + escapeHtml(exam.badge) + '</span><span class="exam-title-choice">' + escapeHtml(exam.title) + '</span><span class="exam-desc-choice">' + escapeHtml(description) + '</span>';
      examGrid.appendChild(card);
    }
    updateExamSummary();
    renderExamHistory();
  }

  function updateExamSummary() {
    document.querySelectorAll('.exam-card-choice').forEach(card => {
      const selected = card.dataset.examCode === currentExamCode;
      card.classList.toggle('selected', selected);
      card.setAttribute('aria-pressed', String(selected));
    });
    const exam = examConfig.catalog(currentSubject, questions).find(item => item.code === currentExamCode);
    const minutes = examConfig.subjects[currentSubject].minutes;
    document.getElementById('exam-setup-description').textContent = exam ? exam.title + ' • ' + exam.count + ' câu • ' + minutes + ' phút' : 'Chưa có câu hỏi cho môn học này.';
    const start = document.getElementById('btn-start-exam');
    updateStartExamButton();
    start.disabled = !exam || !exam.count;
  }

  function resetExamView() {
    clearInterval(examTimerInterval);
    examActive = false;
    examQuestions = [];
    examUserAnswers = {};
    document.getElementById('exam-active-view').style.display = 'none';
    document.getElementById('exam-setup-view').style.display = 'block';
    document.getElementById('exam-result-modal').classList.remove('active');
    document.getElementById('exam-questions-list').innerHTML = '';
    document.getElementById('btn-submit-exam').disabled = false;
    document.getElementById('btn-back-exam').hidden = true;
    document.getElementById('btn-exit-exam').hidden = false;
    const filterContainer = document.getElementById('exam-review-filter-container');
    if (filterContainer) filterContainer.style.display = 'none';
    const legend = document.getElementById('exam-palette-legend');
    if (legend) {
      legend.innerHTML = `
        <span class="legend-answered">Đã làm</span>
        <span>Chưa làm</span>
        <span class="legend-current">Đang xem</span>
      `;
    }
    renderExamHistory();
  }

  function setupApp() {
    setupFocusMode();
    setupTabNavigation();
    setupFilters();
    setupExamSimulator();
    updateExamSetupUI();
    setupImageLightbox();
    renderPracticeQuestions();
    updateStatsBar();
  }

  function openImageLightbox(src) {
    const modal = document.getElementById('image-lightbox-modal');
    const img = document.getElementById('lightbox-img');
    if (modal && img) {
      img.src = src;
      modal.style.display = 'flex';
    }
  }

  function closeImageLightbox() {
    const modal = document.getElementById('image-lightbox-modal');
    if (modal) {
      modal.style.display = 'none';
    }
  }

  function setupImageLightbox() {
    const btnClose = document.getElementById('btn-close-lightbox');
    if (btnClose) {
      btnClose.addEventListener('click', closeImageLightbox);
    }
    const modal = document.getElementById('image-lightbox-modal');
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeImageLightbox();
      });
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeImageLightbox();
    });
  }

  // Stats Bar
  function updateStatsBar() {
    const answeredCount = Object.keys(userAnswers).length;
    const totalCount = questions.length;
    let correctCount = 0;
    for (const id in userAnswers) {
      if (userAnswers[id].isCorrect) correctCount++;
    }
    const accuracy = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;

    const elAns = document.getElementById('stat-answered-count');
    const elTot = document.getElementById('stat-total-count');
    const elAcc = document.getElementById('stat-accuracy');

    const percent = totalCount ? Math.round(answeredCount / totalCount * 100) : 0;
    document.querySelector('.progress-ring').style.setProperty('--percent', percent + '%');
    document.getElementById('progress-percent').textContent = percent + '%';
    document.getElementById('mobile-progress').textContent = answeredCount + ' / ' + totalCount;
    if (elAns) elAns.textContent = answeredCount;
    if (elTot) elTot.textContent = totalCount;
    if (elAcc) elAcc.textContent = accuracy + '%';
    const progress = document.getElementById('course-progress');
    if (progress) {
      progress.max = Math.max(totalCount, 1);
      progress.value = answeredCount;
    }
  }

  // Tab Navigation
  function setupTabNavigation() {
    const tabBtns = document.querySelectorAll('.nav-tab-btn');
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetTab = btn.getAttribute('data-tab');
        if (focusIndex >= 0) setFocusMode(-1, false);

        tabBtns.forEach(b => {
          b.classList.toggle('active', b === btn);
          if (b === btn) b.setAttribute('aria-current', 'page');
          else b.removeAttribute('aria-current');
        });

        document.querySelectorAll('.tab-pane').forEach(pane => {
          pane.classList.remove('active');
        });
        const targetPane = document.getElementById(targetTab);
        if (targetPane) targetPane.classList.add('active');
        if (targetTab === 'tab-knowledge') setupKnowledgeHub();
        if (targetTab === 'tab-visualize') renderMath(targetPane);

        window.scrollTo({ top: 0 });
      });
    });
  }

  // Filter Setup
  function setupFilters() {
    const sourceSelect = document.getElementById('filter-source');
    if (sourceSelect) {
      sourceSelect.addEventListener('change', (e) => {
        currentSource = e.target.value;
        practiceDisplayLimit = 100;
        renderPracticeQuestions();
      });
    }

    const statusBtns = document.querySelectorAll('[data-status]');
    statusBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        statusBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentStatus = btn.getAttribute('data-status');
        practiceDisplayLimit = 100;
        renderPracticeQuestions();
      });
    });

    const searchInput = document.getElementById('search-input');
    if (searchInput) {
      let timeout = null;
      searchInput.addEventListener('input', (e) => {
        clearTimeout(timeout);
        timeout = setTimeout(() => {
          searchKeyword = e.target.value.trim().toLowerCase();
          practiceDisplayLimit = 100;
          renderPracticeQuestions();
        }, 200);
      });
    }

    const btnReset = document.getElementById('btn-reset-progress');
    if (btnReset) {
      btnReset.addEventListener('click', () => {
        if (confirm(`Bạn có chắc muốn xóa lịch sử làm bài môn ${examConfig.subjects[currentSubject].name} không?`)) {
          userAnswers = {};
          saveState();
          renderPracticeQuestions();
        }
      });
    }
  }

  // Filter Logic
  function getFilteredQuestions() {
    return questions.filter(q => {
      // Source filter
      if (currentSubject === 'xstk') {
        if (currentSource !== 'ALL') {
          if (currentSource.startsWith('CHAP_')) {
            const chapNum = parseInt(currentSource.replace('CHAP_', ''), 10);
            if (q.chapter !== chapNum) return false;
          } else {
            if (q.source !== currentSource) return false;
          }
        }
      } else if (currentSubject === 'vldc') {
        if (currentSource !== 'ALL') {
          if (currentSource.startsWith('CHAP_')) {
            const chapNum = parseInt(currentSource.replace('CHAP_', ''), 10);
            if (q.chapter !== chapNum) return false;
          } else {
            if (q.source !== currentSource) return false;
          }
        }
      } else if (currentSubject === 'tthcm') {
        if (currentSource !== 'ALL') {
          if (currentSource.startsWith('CHAP_')) {
            const chapNum = parseInt(currentSource.replace('CHAP_', ''), 10);
            if (q.chapter !== chapNum) return false;
          } else {
            if (q.source !== currentSource) return false;
          }
        }
      } else {
        if (currentSource === 'ALL_EXAMS') {
          if (!q.exam_id || !q.exam_id.startsWith('DE_')) return false;
        } else if (currentSource !== 'ALL') {
          if (q.exam_id !== currentSource) return false;
        }
      }

      // CLO / Chapter filter
      if (currentClo !== 'ALL') {
        if (currentSubject === 'xstk' || currentSubject === 'vldc' || currentSubject === 'tthcm') {
          if (String(q.chapter) !== currentClo) return false;
        } else {
          if (q.clo !== currentClo) return false;
        }
      }

      // Status filter
      const userState = userAnswers[q.id];
      if (currentStatus === 'UNANSWERED') {
        if (userState) return false;
      } else if (currentStatus === 'CORRECT') {
        if (!userState || !userState.isCorrect) return false;
      } else if (currentStatus === 'WRONG') {
        if (!userState || userState.isCorrect) return false;
      } else if (currentStatus === 'STARRED') {
        if (!starredQuestions.has(q.id)) return false;
      }

      // Keyword search
      if (searchKeyword) {
        const fullContent = (q.prompt + ' ' + (q.extra_lines || []).join(' ') + ' ' + (q.options || []).join(' ') + ' ' + (q.topic_name || '') + ' ' + (q.chapter_title || '')).toLowerCase();
        if (!fullContent.includes(searchKeyword)) return false;
      }

      return true;
    });
  }

  // Reuse the list nodes in single-question mode to preserve selections, notes and highlights.
  let focusIndex = -1;
  let practiceMatches = [];
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const icon = name => `<svg class="icon" aria-hidden="true"><use href="vendor/phosphor.svg#${name}"/></svg>`;

  // Keep prompts and answer buttons searchable throughout the list. Typeset nearby
  // questions ahead of the viewport, with an immediate path for index/keyboard jumps.
  const pendingMath = new WeakSet();
  const reader = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting && entry.target.isConnected) prepareQuestion(entry.target);
    }
  }, { rootMargin: '800px 0px' });

  function prepareQuestion(card) {
    if (!pendingMath.delete(card)) return;
    reader.unobserve(card);
    renderMath(card);
  }

  function scrollToCard(card) {
    prepareQuestion(card);
    card.focus({ preventScroll: true });
    card.scrollIntoView({ behavior: reducedMotion.matches ? 'instant' : 'smooth', block: 'start' });
  }

  function setFocusMode(index, navigate = true) {
    const stream = document.getElementById('questions-container');
    const previous = stream.querySelector('.is-current');
    const enabled = index >= 0 && index < practiceMatches.length;
    document.body.classList.toggle('single-practice', enabled);
    document.querySelector('.focus-bar').hidden = !enabled;
    document.querySelector('.focus-hint').hidden = !enabled;
    previous?.classList.remove('is-current');
    const direction = index < focusIndex ? -1 : 1;
    focusIndex = enabled ? index : -1;
    if (!enabled) {
      if (navigate && previous) scrollToCard(previous);
      return;
    }
    const card = stream.children[index];
    prepareQuestion(card);
    card.classList.add('is-current');
    document.getElementById('focus-position').textContent = `Câu ${index + 1} / ${practiceMatches.length}`;
    document.getElementById('focus-prev').disabled = index === 0;
    document.getElementById('focus-next').disabled = index === practiceMatches.length - 1;
    if (!navigate) return;
    card.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (!reducedMotion.matches && card.animate) {
      card.animate([
        { opacity: .45, transform: `translateX(${18 * direction}px) scale(.99)` },
        { opacity: 1, transform: 'none' }
      ], { duration: 280, easing: 'cubic-bezier(.16,.75,.23,1)' });
    }
  }

  function moveToQuestion(index) {
    if (index < 0 || index >= practiceMatches.length) return;
    if (index >= practiceDisplayLimit) {
      practiceDisplayLimit += 100;
      renderPracticeQuestions(true);
    }
    if (focusIndex >= 0) setFocusMode(index);
    else {
      const card = document.getElementById('questions-container').children[index];
      highlightActiveCard(card);
      scrollToCard(card);
    }
  }

  function setupFocusMode() {
    const start = document.getElementById('start-focus');
    start.addEventListener('click', () => {
      const first = practiceMatches.findIndex(q => !userAnswers[q.id]);
      const index = Math.max(first, 0);
      if (index >= practiceDisplayLimit) {
        practiceDisplayLimit = Math.ceil((index + 1) / 100) * 100;
        renderPracticeQuestions(true);
      }
      setFocusMode(index);
    });
    document.getElementById('exit-focus').addEventListener('click', () => setFocusMode(-1));
    document.getElementById('focus-prev').addEventListener('click', () => moveToQuestion(focusIndex - 1));
    document.getElementById('focus-next').addEventListener('click', () => moveToQuestion(focusIndex + 1));
    document.addEventListener('keydown', event => {
      if (focusIndex < 0 || event.defaultPrevented || event.ctrlKey || event.altKey || event.metaKey ||
          event.isComposing || event.repeat || event.target.closest('input,textarea,select,[contenteditable]') ||
          document.querySelector('dialog[open],.modal-overlay.active,.side-planner-drawer.open,.side-notes-drawer.open,#highlight-popover:not([hidden])') ||
          window.getSelection()?.toString().trim()) return;
      const key = event.key;
      if (key === 'Escape') setFocusMode(-1);
      else if (key === 'ArrowLeft') moveToQuestion(focusIndex - 1);
      else if (key === 'ArrowRight') moveToQuestion(focusIndex + 1);
      else if (/^[1-4]$/.test(key)) {
        document.querySelectorAll('#questions-container .is-current .option-btn')[Number(key) - 1]?.click();
      } else return;
      event.preventDefault();
    });
  }

  // When loading another page, keep the existing cards (including unsaved drafts) in place.
  function renderPracticeQuestions(append = false) {
    const container = document.getElementById('questions-container');
    if (!container) return;
    const currentId = focusIndex >= 0 ? practiceMatches[focusIndex]?.id : null;
    if (!append) {
      reader.disconnect();
      container.replaceChildren();
      practiceMatches = getFilteredQuestions();
      document.getElementById('details-side-panel').hidden = true;
    }
    container.querySelector('.more-questions')?.remove();
    const filtered = practiceMatches;
    const shown = Math.min(filtered.length, practiceDisplayLimit);
    document.getElementById('start-focus').disabled = !shown;
    document.getElementById('practice-result-count').textContent = filtered.length.toLocaleString('vi-VN') + ' câu';
    document.getElementById('toggle-practice-filters').classList.toggle('filtered', currentStatus !== 'ALL' || currentClo !== 'ALL');

    if (!shown) {
      setFocusMode(-1, false);
      container.innerHTML = `<div class="empty-practice neo-box">
        ${icon('magnifying-glass')}
        <h3>Không tìm thấy câu hỏi</h3>
        <p>Thử đổi nguồn đề, bộ lọc hoặc từ khóa tìm kiếm.</p>
      </div>`;
      renderPracticeNavigator([]);
      return;
    }

    const displayList = filtered.slice(0, shown);
    const batch = document.createDocumentFragment();
    const start = container.childElementCount;
    for (let i = start; i < shown; i++) {
      const card = createQuestionCard(displayList[i], i + 1, false);
      batch.appendChild(card);
      pendingMath.add(card);
      if (i >= start + 3) reader.observe(card);
    }
    container.appendChild(batch);
    if (shown < filtered.length) {
      const more = document.createElement('button');
      more.className = 'neo-btn more-questions';
      more.innerHTML = `Xem thêm ${Math.min(100, filtered.length - shown)} câu ${icon('caret-down')}`;
      more.addEventListener('click', () => moveToQuestion(shown));
      container.appendChild(more);
    }
    for (let i = start; i < Math.min(shown, start + 3); i++) prepareQuestion(container.children[i]);
    renderPracticeNavigator(displayList);
    if (focusIndex >= 0) {
      const restored = displayList.findIndex(q => q.id === currentId);
      setFocusMode(restored < 0 ? Math.min(focusIndex, shown - 1) : restored, false);
    }
  }

  // Practice Question Navigator (Mục lục các câu trong trang hiện tại)
  function renderPracticeNavigator(displayList) {
    const navGrid = document.getElementById('practice-nav-grid');
    const badgeTotal = document.getElementById('practice-nav-total-badge');
    const statUnanswered = document.getElementById('nav-stat-unanswered');
    const statCorrect = document.getElementById('nav-stat-correct');
    const statWrong = document.getElementById('nav-stat-wrong');
    if (!navGrid) return;

    if (!displayList || displayList.length === 0) {
      navGrid.innerHTML = '<div style="grid-column: 1 / -1; text-align: center; color: #888; font-size: 0.82rem; padding: 12px; font-weight: 700;">Không có câu hỏi phù hợp</div>';
      if (badgeTotal) badgeTotal.textContent = '0 câu';
      if (statUnanswered) statUnanswered.textContent = '0';
      if (statCorrect) statCorrect.textContent = '0';
      if (statWrong) statWrong.textContent = '0';
      return;
    }

    if (badgeTotal) badgeTotal.textContent = `${displayList.length} câu`;

    let countUnanswered = 0;
    let countCorrect = 0;
    let countWrong = 0;

    navGrid.innerHTML = '';

    displayList.forEach((q, idx) => {
      const qNum = idx + 1;
      const userState = userAnswers[q.id];
      let status = 'unanswered';
      if (userState) {
        if (userState.isCorrect) {
          status = 'correct';
          countCorrect++;
        } else {
          status = 'wrong';
          countWrong++;
        }
      } else {
        countUnanswered++;
      }

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `practice-nav-btn status-${status}`;
      btn.id = `nav-btn-${q.id}`;
      btn.textContent = qNum;
      btn.title = `Câu ${qNum}: ${status === 'correct' ? 'Làm đúng ✅' : (status === 'wrong' ? 'Làm sai ❌' : 'Chưa làm ⚪')}`;

      btn.addEventListener('click', () => {
        const targetCard = document.getElementById(`q-card-${q.id}`);
        if (targetCard) {
          if (matchMedia('(max-width: 820px)').matches) document.getElementById('practice-index').open = false;
          scrollToCard(targetCard);
          highlightActiveCard(targetCard);
        }

      });

      navGrid.appendChild(btn);
    });

    if (statUnanswered) statUnanswered.textContent = countUnanswered;
    if (statCorrect) statCorrect.textContent = countCorrect;
    if (statWrong) statWrong.textContent = countWrong;
  }

  function updatePracticeNavigatorItem(qId, isCorrect) {
    const btn = document.getElementById(`nav-btn-${qId}`);
    if (btn) {
      btn.classList.remove('status-unanswered', 'status-correct', 'status-wrong');
      btn.classList.add(isCorrect ? 'status-correct' : 'status-wrong');
      btn.title = `Câu ${btn.textContent}: ${isCorrect ? 'Làm đúng ✅' : 'Làm sai ❌'}`;
    }
    updatePracticeNavigatorCounts();
  }

  function updatePracticeNavigatorCounts() {
    const navGrid = document.getElementById('practice-nav-grid');
    if (!navGrid) return;
    const allBtns = navGrid.querySelectorAll('.practice-nav-btn');
    let correct = 0, wrong = 0, unanswered = 0;
    allBtns.forEach(btn => {
      if (btn.classList.contains('status-correct')) correct++;
      else if (btn.classList.contains('status-wrong')) wrong++;
      else unanswered++;
    });
    const statUnanswered = document.getElementById('nav-stat-unanswered');
    const statCorrect = document.getElementById('nav-stat-correct');
    const statWrong = document.getElementById('nav-stat-wrong');
    if (statUnanswered) statUnanswered.textContent = unanswered;
    if (statCorrect) statCorrect.textContent = correct;
    if (statWrong) statWrong.textContent = wrong;
  }

  // Create Question Card DOM
  function createQuestionCard(q, displayIndex, isExamMode) {
    const card = document.createElement('div');
    card.className = 'question-card neo-box';
    card.id = `${isExamMode ? 'exam-' : ''}q-card-${q.id}`;
    card.dataset.questionId = q.id;

    const isStarred = starredQuestions.has(q.id);
    const userState = isExamMode ? examUserAnswers[q.id] : userAnswers[q.id];

    // Meta Header
    const metaHeader = document.createElement('div');
    metaHeader.className = 'q-meta-header';

    const badges = document.createElement('div');
    badges.className = 'q-badges';

    card.tabIndex = -1;
    card.setAttribute('role', 'group');
    card.setAttribute('aria-label', 'Câu ' + displayIndex);
    const number = document.createElement('strong');
    number.className = 'question-number';
    number.textContent = 'Câu ' + String(displayIndex).padStart(2, '0');
    metaHeader.appendChild(number);
    const source = (q.source_title || q.exam_title || q.source || '').replace('Đề Kiểm Tra', 'Đề kiểm tra');
    const provenance = q.num && Number(q.num) !== displayIndex ? source + ' · Câu ' + q.num : source;
    const level = currentSubject === 'ktvxl' ? [q.clo, q.level].filter(Boolean).join(' · ') : 'Chương ' + (q.chapter || 1);
    for (const item of [provenance, level, q.topic_name].filter(Boolean)) {
      const label = document.createElement('span');
      label.textContent = item;
      badges.appendChild(label);
    }
    metaHeader.appendChild(badges);

    if (!isExamMode) {
      const starBtn = document.createElement('button');
      starBtn.className = `q-star-btn ${isStarred ? 'starred' : ''}`;
      starBtn.title = isStarred ? 'Bỏ đánh dấu' : 'Gắn sao câu hỏi này';
      starBtn.setAttribute('aria-label', starBtn.title);
      starBtn.setAttribute('aria-pressed', String(isStarred));
      starBtn.innerHTML = icon(isStarred ? 'star-fill' : 'star');
      starBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (starredQuestions.has(q.id)) {
          starredQuestions.delete(q.id);
          starBtn.classList.remove('starred');
          starBtn.innerHTML = icon('star');
        } else {
          starredQuestions.add(q.id);
          starBtn.classList.add('starred');
          starBtn.innerHTML = icon('star-fill');
        }
        saveState();
        starBtn.title = starredQuestions.has(q.id) ? 'Bỏ đánh dấu' : 'Gắn sao câu hỏi này';
        starBtn.setAttribute('aria-pressed', String(starredQuestions.has(q.id)));
        starBtn.setAttribute('aria-label', starBtn.title);
        if (currentStatus === 'STARRED') renderPracticeQuestions();
      });
      const actions = document.createElement('div');
      actions.className = 'q-meta-actions';
      actions.appendChild(starBtn);
      metaHeader.appendChild(actions);
    }

    card.appendChild(metaHeader);

    // Prompt Box
    const promptBox = document.createElement('div');
    promptBox.className = 'q-prompt-box';
    if (!isExamMode) promptBox.dataset.hlRoot = window.KMA_HIGHLIGHTS_STORE.key(currentSubject, 'practice', q.id, 'prompt');

    const promptTitle = document.createElement('div');
    promptTitle.className = 'q-title';
    // Retain the leading space in the stored text-highlight anchors.
    promptTitle.innerHTML = ' ' + formatMarkdownText(numberAnswerReferences(q, q.prompt));
    promptBox.appendChild(promptTitle);

    // Extra lines / Code
    if (q.extra_lines && q.extra_lines.length > 0) {
      const hasCode = q.extra_lines.some(l => /^(ORG|MOV|ADD|SUBB|INC|DEC|CPL|SETB|JMP|LJMP|SJMP|AJMP|DJNZ|CJNE|JNZ|JZ|CLR|RET|RETI|DB|DW|EQU|END|TIMER|UART|START|LAP|LOOP|DL|TAB)/i.test(l.trim()));

      if (hasCode) {
        const codeBlock = document.createElement('pre');
        codeBlock.className = 'q-extra-code';
        codeBlock.textContent = q.extra_lines.join('\n');
        promptBox.appendChild(codeBlock);
      } else {
        const extraText = document.createElement('div');
        extraText.className = 'q-extra-text';
        extraText.innerHTML = q.extra_lines.map(l => escapeHtml(l)).join('<br/>');
        promptBox.appendChild(extraText);
      }
    }

    // Images
    const images = [...new Set([...(q.images || []), ...(q.image ? [q.image] : [])])];
    if (images.length > 0) {
      images.forEach(imgSrc => {
        const imgWrap = document.createElement('div');
        imgWrap.className = 'q-image-container';
        const imgEl = document.createElement('img');
        imgEl.src = imgSrc;
        imgEl.alt = 'Sơ đồ mạch minh họa';
        imgEl.loading = 'lazy';
        imgEl.style.cursor = 'zoom-in';
        imgEl.title = 'Click để xem phóng to sơ đồ';
        imgEl.onclick = () => openImageLightbox(imgSrc);
        imgWrap.appendChild(imgEl);
        promptBox.appendChild(imgWrap);
      });
    }

    card.appendChild(promptBox);

    // Options Grid
    if (q.type === 'mcq' && q.options && q.options.length > 0) {
      const optsGrid = document.createElement('div');
      optsGrid.className = 'options-grid';
      if (q.options.every(option => option.length <= 35 && !/[\\$]/.test(option))) {
        optsGrid.classList.add('short-options');
        if (q.options.every(option => option.length <= 11)) optsGrid.classList.add('tiny-options');
      }

      q.options.forEach((optStr, optIdx) => {
        // Keep bank keys, saved attempts and highlight anchors unchanged.
        const letter = String.fromCharCode(65 + optIdx);
        const optBtn = document.createElement('button');
        optBtn.className = 'option-btn';
        optBtn.setAttribute('data-letter', letter);
        optBtn.setAttribute('aria-pressed', String(userState?.answer === letter));

        let cleanOptText = optStr;
        if (cleanOptText.startsWith(`${letter}.`)) {
          cleanOptText = cleanOptText.substring(2).trim();
        }

        optBtn.innerHTML = `
          <span class="option-letter">${optIdx + 1}</span>
          <span class="q-option-text">${formatMarkdownText(numberAnswerReferences(q, cleanOptText))}</span>
        `;
        if (!isExamMode) optBtn.querySelector('.q-option-text').dataset.hlRoot = window.KMA_HIGHLIGHTS_STORE.key(currentSubject, 'practice', q.id, 'option-' + letter.toLowerCase());

        // Check if already answered
        if (userState) {
          if (userState.answer === letter) {
            optBtn.classList.add(userState.isCorrect ? 'selected-correct' : 'selected-wrong');
          }
          if (!isExamMode && !userState.isCorrect && q.answer === letter) {
            optBtn.classList.add('highlight-correct');
          }
        }

        optBtn.addEventListener('click', () => {
          // Selecting answer text to highlight it must not submit an answer.
          const selection = window.getSelection();
          if (!isExamMode && selection?.toString().trim() && optBtn.contains(selection.anchorNode)) return;
          handleSelectMCQ(q, letter, card, optsGrid, isExamMode);
        });

        optsGrid.appendChild(optBtn);
      });

      card.appendChild(optsGrid);
    } else {
      // Fill-in-the-blank (FIB)
      const fibBox = document.createElement('div');
      fibBox.className = 'fib-box';

      const input = document.createElement('input');
      input.type = 'text';
      input.className = 'fib-input';
      input.placeholder = 'Nhập kết quả…';
      input.setAttribute('aria-label', 'Kết quả câu ' + displayIndex);

      if (userState && userState.inputVal) {
        input.value = userState.inputVal;
      }

      const checkBtn = document.createElement('button');
      checkBtn.className = 'neo-btn neo-btn-sm';
      checkBtn.textContent = isExamMode ? 'Ghi nhận' : 'Kiểm tra';

      const feedback = document.createElement('span');
      feedback.className = 'fib-feedback';
      feedback.setAttribute('role', 'status');

      if (userState) {
        feedback.className = `fib-feedback ${userState.isCorrect ? 'correct' : 'wrong'}`;
        feedback.textContent = userState.isCorrect ? 'Chính xác' : `Chưa đúng · Đáp án ${q.answer}`;
      }

      const triggerCheck = () => {
        const val = input.value.trim();
        if (!val && !isExamMode) return;
        handleCheckFIB(q, val, feedback, card, isExamMode);
      };

      if (isExamMode) input.addEventListener('input', triggerCheck);
      checkBtn.addEventListener('click', triggerCheck);
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') triggerCheck();
      });

      fibBox.appendChild(input);
      fibBox.appendChild(checkBtn);
      fibBox.appendChild(feedback);
      card.appendChild(fibBox);
    }

    // Action Row & Inline Explanation (Practice Mode)
    if (!isExamMode) {
      const actionRow = document.createElement('div');
      actionRow.className = 'q-action-row';

      const toggle = document.createElement('button');
      toggle.className = 'btn-toggle-exp';
      toggle.setAttribute('aria-controls', 'inline-exp-' + q.id);
      const feedback = document.createElement('span');
      feedback.className = 'answer-status';
      feedback.setAttribute('role', 'status');
      actionRow.append(toggle, feedback);
      const next = document.createElement('button');
      next.className = 'next-question';
      const last = displayIndex === practiceMatches.length;
      next.innerHTML = last ? icon('arrow-counter-clockwise') + 'Về đầu' : 'Câu tiếp ' + icon('arrow-right');
      next.addEventListener('click', () => {
        if (last && focusIndex >= 0) setFocusMode(0);
        else if (last) document.getElementById('practice-questions-heading').scrollIntoView();
        else moveToQuestion(displayIndex);
      });
      actionRow.appendChild(next);
      card.appendChild(actionRow);

      const inlineExp = document.createElement('div');
      inlineExp.className = 'card-inline-explanation';
      inlineExp.id = 'inline-exp-' + q.id;
      inlineExp.hidden = true;
      card.appendChild(inlineExp);
      setExplanation(card, q, Boolean(userState), false);
      if (userState && q.type === 'mcq') showVerdict(card, userState.isCorrect);
      toggle.addEventListener('click', () => {
        prepareQuestion(card);
        const open = inlineExp.hidden;
        if (open) openSideDetails(q);
        else document.getElementById('details-side-panel').hidden = true;
        highlightActiveCard(card);
        setExplanation(card, q, open);
      });
    }

    // Click card to highlight active card without auto-opening explanation
    card.addEventListener('click', (e) => {
      if (isExamMode) return;
      if (!e.target.closest('button, input, textarea, img, .card-inline-explanation, .note-editor, .q-note-preview')) {
        highlightActiveCard(card);
      }
    });

    if (!isExamMode && window.KMA_QUESTION_NOTES) {
      const noteButton = window.KMA_QUESTION_NOTES.attach(card, currentSubject, q, () => {
        openSideDetails(q);
        highlightActiveCard(card);
      });
      if (noteButton) {
        noteButton.innerHTML = icon('note-pencil');
        card.querySelector('.q-meta-actions').prepend(noteButton);
      }
    }
    return card;
  }

  function showVerdict(card, correct) {
    const feedback = card.querySelector('.answer-status');
    feedback.classList.toggle('correct', correct);
    feedback.textContent = correct ? 'Chính xác' : 'Chưa đúng';
  }

  function setExplanation(card, q, open, animate = true) {
    const panel = card.querySelector('.card-inline-explanation');
    const toggle = card.querySelector('.btn-toggle-exp');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.innerHTML = icon('lightbulb') + (open ? 'Ẩn lời giải' : 'Xem lời giải') + icon(open ? 'caret-up' : 'caret-down');
    if (open === !panel.hidden && animate) return;
    if (open && !panel.hasChildNodes()) {
      panel.innerHTML = renderInlineExplanationHTML(q);
      panel.querySelectorAll('.inline-exp-sec-body').forEach(body => {
        const section = body.closest('.inline-exp-section');
        const part = section.classList.contains('exp-main') ? 'explanation'
          : section.classList.contains('exp-method') ? (q.solution_method ? 'method' : 'methodology')
          : q.casio_tip ? 'tip' : 'side-tip';
        body.dataset.hlRoot = window.KMA_HIGHLIGHTS_STORE.key(currentSubject, 'practice', q.id, part);
      });
      if (card.isConnected) renderMath(panel);
    }
    panel.hidden = !open;
    if (open && animate && !reducedMotion.matches && panel.animate) {
      panel.animate([
        { opacity: 0, height: '0px' },
        { opacity: 1, height: panel.scrollHeight + 'px' }
      ], { duration: 320, easing: 'cubic-bezier(.22,.8,.2,1)' });
    }
  }

  // Only convert explicit choice references. A and B can also be registers or variables.
  function numberAnswerReferences(q, text) {
    if (q.type !== 'mcq' || !text) return text;
    return text.replace(/((?:[Đđ]áp án|[Pp]hương án|[Cc]họn) )([A-D]\b(?:, [A-D]\b)*)/g,
      (_, prefix, keys) => prefix + keys.replace(/[A-D]/g, key => 'ABCD'.indexOf(key) + 1));
  }

  function renderInlineExplanationHTML(q) {
    const index = q.type === 'mcq' ? 'ABCD'.indexOf(q.answer) : -1;
    const tip = currentSubject === 'tthcm' ? 'Mẹo ghi nhớ' : 'Mẹo làm nhanh';
    const section = (type, title, text) => text ? `
      <div class="inline-exp-section ${type}">
        <div class="inline-exp-sec-title">${title}</div>
        <div class="inline-exp-sec-body">${formatMarkdownText(numberAnswerReferences(q, text))}</div>
      </div>` : '';
    return `
      <div class="inline-exp-body">
        <div class="inline-exp-header">Đáp án đúng <strong>${index < 0 ? escapeHtml(q.answer) : index + 1}</strong></div>
        ${section('exp-main', 'Lời giải', q.explanation || 'Chưa có lời giải chi tiết cho câu hỏi này.')}
        ${section('exp-method', 'Phương pháp', q.solution_method || q.methodology)}
        ${section('exp-casio', tip, q.casio_tip || q.tips_casio || q.tips)}
      </div>`;
  }

  function highlightActiveCard(card) {
    card.parentElement.querySelector('.active-selected')?.classList.remove('active-selected');
    card.classList.add('active-selected');
    if (card.id.startsWith('exam-')) {
      document.querySelectorAll('.palette-btn').forEach(btn => btn.classList.toggle('current', btn.id === 'palette-btn-' + card.dataset.questionId));
    } else {
      const grid = document.getElementById('practice-nav-grid');
      grid.querySelector('.is-active')?.classList.remove('is-active');
      const active = document.getElementById('nav-btn-' + card.dataset.questionId);
      active?.classList.add('is-active');
      if (active && grid.clientHeight) {
        const top = active.offsetTop - grid.offsetTop;
        if (top < grid.scrollTop || top + active.offsetHeight > grid.scrollTop + grid.clientHeight) {
          grid.scrollTo({ top: top - grid.clientHeight / 2, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
        }
      }
    }
  }

  function canRecordAnswer() {
    if (window.KMA_ACCOUNT?.requireLearningAccount)
      return window.KMA_ACCOUNT.requireLearningAccount();
    // Authoring previews stay local. The public site fails closed if auth cannot load.
    const publicSite = location.protocol === 'https:' && location.hostname === 'ashv4ni.github.io' &&
      (location.pathname === '/KTVXL-pages' || location.pathname.startsWith('/KTVXL-pages/'));
    if (!publicSite && !window.KMA_CLOUD_CONFIG) return true;
    alert('Chưa tải được đăng nhập. Hãy tải lại trang để đăng nhập và bảo vệ tiến trình.');
    return false;
  }

  // Handle MCQ selection
  function handleSelectMCQ(q, letter, card, optsGrid, isExamMode) {
    if (isExamMode && !examActive) return;
    if (!canRecordAnswer()) return;
    prepareQuestion(card);
    const isCorrect = (letter.toUpperCase() === String(q.answer).toUpperCase());

    if (isExamMode) {
      examUserAnswers[q.id] = { answer: letter, isCorrect };
      optsGrid.querySelectorAll('.option-btn').forEach(btn => {
        btn.setAttribute('aria-pressed', String(btn.dataset.letter === letter));
        btn.classList.remove('selected-exam');
        if (btn.getAttribute('data-letter') === letter) {
          btn.classList.add('selected-exam');
        }
      });
      highlightActiveCard(card);
      updateExamProgress();
      return;
    }

    // Practice Mode
    userAnswers[q.id] = { answer: letter, isCorrect };
    saveState();

    optsGrid.querySelectorAll('.option-btn').forEach(btn => {
      btn.classList.remove('selected-correct', 'selected-wrong', 'highlight-correct');
      const bLetter = btn.getAttribute('data-letter');
      btn.setAttribute('aria-pressed', String(bLetter === letter));
      if (bLetter === letter) {
        btn.classList.add(isCorrect ? 'selected-correct' : 'selected-wrong');
      }
      if (!isCorrect && bLetter === q.answer) {
        btn.classList.add('highlight-correct');
      }
    });

    showVerdict(card, isCorrect);
    setExplanation(card, q, true);
    updatePracticeNavigatorItem(q.id, isCorrect);
    openSideDetails(q);
    highlightActiveCard(card);
  }

  // Handle FIB input
  function handleCheckFIB(q, val, feedbackEl, card, isExamMode) {
    if (isExamMode && !examActive) return;
    if (!canRecordAnswer()) return;
    const norm = val.trim().toUpperCase().replace(/H$/, '');
    let isCorrect = false;

    if (q.acceptable_answers && q.acceptable_answers.length > 0) {
      isCorrect = q.acceptable_answers.some(ans => {
        const aNorm = String(ans).trim().toUpperCase().replace(/H$/, '');
        return norm === aNorm;
      });
    } else {
      isCorrect = norm === String(q.answer).trim().toUpperCase().replace(/H$/, '');
    }

    if (isExamMode) {
      if (val) examUserAnswers[q.id] = { inputVal: val, isCorrect };
      else delete examUserAnswers[q.id];
      feedbackEl.className = 'fib-feedback';
      feedbackEl.textContent = val ? 'Đã ghi nhận' : '';
      updateExamProgress();
      return;
    }

    userAnswers[q.id] = { inputVal: val, isCorrect };
    saveState();

    feedbackEl.className = `fib-feedback ${isCorrect ? 'correct' : 'wrong'}`;
    feedbackEl.textContent = isCorrect ? 'Chính xác' : `Chưa đúng · Đáp án ${q.answer}`;

    setExplanation(card, q, true);
    updatePracticeNavigatorItem(q.id, isCorrect);
    openSideDetails(q);
    highlightActiveCard(card);
  }

  // Side Drawer Display
  function openSideDetails(q) {
    const titleEl = document.getElementById('panel-q-title');
    const badgeEl = document.getElementById('panel-q-badge');
    const contentEl = document.getElementById('panel-content');

    if (!titleEl || !contentEl) return;

    document.getElementById('details-side-panel').hidden = false;
    titleEl.textContent = 'Gợi ý · Câu ' + q.num;
    badgeEl.textContent = q.source_title || q.exam_title || q.source || 'Chi Tiết';

    let html = '';
    const methodContent = q.methodology || q.solution_method;

    if (methodContent) {
      html += `
        <div class="panel-section sec-meth">
          <div class="panel-section-title">
            <span>Phương pháp</span>
          </div>
          <div class="panel-text">
            <p>${formatMarkdownText(numberAnswerReferences(q, methodContent))}</p>
          </div>
        </div>
      `;
    }

    const tipContent = q.tips_casio || q.tips || q.casio_tip;
    if (tipContent) {
      const tipHeader = currentSubject === 'tthcm' ? 'Mẹo ghi nhớ' : 'Mẹo làm nhanh';
      html += `
        <div class="panel-section sec-casio">
          <div class="panel-section-title">
            <span>${tipHeader}</span>
          </div>
          <div class="panel-text">
            <p>${formatMarkdownText(numberAnswerReferences(q, tipContent))}</p>
          </div>
        </div>
      `;
    }

    contentEl.innerHTML = html || '<div class="panel-placeholder"><p>Câu này chưa có phương pháp hoặc mẹo riêng.</p></div>';
    contentEl.querySelectorAll('.panel-text').forEach(body => {
      const method = body.closest('.sec-meth');
      const part = method ? (methodContent === q.solution_method ? 'method' : 'methodology') : (tipContent === q.casio_tip ? 'tip' : 'side-tip');
      body.dataset.hlRoot = window.KMA_HIGHLIGHTS_STORE.key(currentSubject, 'practice', q.id, part);
    });
    renderMath(contentEl);
  }

  // Setup Knowledge Hub Cards
  function setupKnowledgeHub() {
    const container = document.getElementById('knowledge-chapters-container');
    const index = document.getElementById('knowledge-index');
    if (!container || container.dataset.subject === currentSubject) return;
    container.dataset.subject = currentSubject;
    container.replaceChildren();
    index.replaceChildren();
    if (!knowledge || !knowledge.chapters) return;
    document.querySelector('#tab-knowledge .knowledge-hero h1').textContent = 'Kiến thức ' + examConfig.subjects[currentSubject].name;
    document.querySelector('#tab-knowledge .knowledge-hero p').textContent = 'Tổng hợp theo các chương trong ngân hàng câu hỏi, kèm công thức, phương pháp và mẹo ôn tập.';

    const chapters = [...knowledge.chapters];
    if (knowledge.casio_guide) {
      chapters.push({ id: 'casio_guide', clo: 'CASIO', title: 'Sổ tay Casio', sections: knowledge.casio_guide.map(item => ({ title: item.title, content: item.steps })) });
    }
    chapters.forEach(chap => {
      const card = document.createElement('div');
      card.className = 'chapter-card';
      card.dataset.chapterId = String(chap.id);

      const header = document.createElement('div');
      const chapterTheme = Number.isInteger(chap.num) ? 'chap' + chap.num : typeof chap.id === 'number' ? 'chap' + chap.id : chap.id;
      header.className = `chapter-header ${chapterTheme}`;
      header.innerHTML = `
        <div>
          <span class="neo-badge badge-exam">${escapeHtml(chap.clo || `Chương ${chap.num || chap.id}`)}</span>
          <h3 class="chapter-title">${escapeHtml(chap.title)}</h3>
        </div>
        <span style="font-size: 1.2rem;">▼</span>
      `;

      const body = document.createElement('div');
      body.className = 'chapter-body';

      if (chap.summary) {
        const sumP = document.createElement('p');
        sumP.style.cssText = 'font-weight: 700; margin-bottom: 16px; color: #333; font-size: 0.95rem;';
        sumP.textContent = chap.summary;
        body.appendChild(sumP);
      }

      if (chap.sections && chap.sections.length > 0) {
        chap.sections.forEach(sec => {
          const secDiv = document.createElement('div');
          secDiv.className = 'section-item';

          const secTitle = document.createElement('h4');
          secTitle.className = 'section-title';
          secTitle.textContent = sec.title;
          secDiv.appendChild(secTitle);

          const secContent = document.createElement('div');
          secContent.className = 'section-content';

          if (Array.isArray(sec.content)) {
            sec.content.forEach(pText => {
              const p = document.createElement('p');
              p.innerHTML = formatMarkdownText(pText);
              secContent.appendChild(p);
            });
          } else {
            const p = document.createElement('p');
            p.innerHTML = formatMarkdownText(sec.content);
            secContent.appendChild(p);
          }

          secDiv.appendChild(secContent);
          body.appendChild(secDiv);
        });
      } else {
        // VLDC & XSTK Chapter structure
        if (chap.core_formulas && chap.core_formulas.length > 0) {
          const secDiv = document.createElement('div');
          secDiv.className = 'section-item';
          const secTitle = document.createElement('h4');
          secTitle.className = 'section-title';
          secTitle.textContent = '📐 Công Thức Cốt Lõi';
          secDiv.appendChild(secTitle);

          const secContent = document.createElement('div');
          secContent.className = 'section-content';
          chap.core_formulas.forEach(cf => {
            const fBox = document.createElement('div');
            fBox.style.cssText = 'background: #F8FAFC; border: 1.5px solid #000; border-radius: 6px; padding: 12px; margin-bottom: 10px;';
            const formulaText = String(cf.formula || '').trim();
            const mathDisplay = '$$' + formulaText.replace(/^\$+|\$+$/g, '') + '$$';
            fBox.innerHTML = `
              <div style="font-weight: 800; color: #1E3A8A; font-size: 0.98rem; margin-bottom: 6px;">${escapeHtml(cf.name)}</div>
              <div class="knowledge-formula-box" style="font-size: 1.05rem; font-weight: 700; background: #FEF08A; padding: 8px 12px; border: 1.5px solid #000; border-radius: 4px; margin-bottom: 8px; overflow-x: auto;">${mathDisplay}</div>
              <div style="font-size: 0.88rem; color: #334155; line-height: 1.5;">${formatMarkdownText(cf.desc)}</div>
            `;
            secContent.appendChild(fBox);
          });
          secDiv.appendChild(secContent);
          body.appendChild(secDiv);
        }

        if (chap.problem_types && chap.problem_types.length > 0) {
          const secDiv = document.createElement('div');
          secDiv.className = 'section-item';
          const secTitle = document.createElement('h4');
          secTitle.className = 'section-title';
          secTitle.textContent = '🎯 Các Dạng Bài & Phương Pháp Giải Nhanh';
          secDiv.appendChild(secTitle);

          const secContent = document.createElement('div');
          secContent.className = 'section-content';
          chap.problem_types.forEach(pt => {
            const ptBox = document.createElement('div');
            ptBox.style.cssText = 'background: #F0FDF4; border: 1.5px solid #16A34A; border-radius: 6px; padding: 12px; margin-bottom: 10px;';
            ptBox.innerHTML = `
              <div style="font-weight: 800; color: #166534; font-size: 0.98rem; margin-bottom: 6px;">📌 ${escapeHtml(pt.type)}</div>
              <div style="font-size: 0.9rem; color: #1E293B; margin-bottom: 6px; line-height: 1.5;"><strong>Phương pháp:</strong> ${formatMarkdownText(pt.method)}</div>
              <div style="font-size: 0.88rem; color: #92400E; background: #FEF3C7; padding: 8px 10px; border-radius: 4px; border: 1px dashed #D97706; line-height: 1.4;">💡 <strong>Mẹo trắc nghiệm & Casio:</strong> ${formatMarkdownText(pt.tips)}</div>
            `;
            secContent.appendChild(ptBox);
          });
          secDiv.appendChild(secContent);
          body.appendChild(secDiv);
        }

        if (chap.magic_rules && chap.magic_rules.length > 0) {
          const secDiv = document.createElement('div');
          secDiv.className = 'section-item';
          const secTitle = document.createElement('h4');
          secTitle.className = 'section-title';
          secTitle.textContent = '⚡ Quy Tắc Vàng & Mẹo Nhận Diện';
          secDiv.appendChild(secTitle);

          const secContent = document.createElement('div');
          secContent.className = 'section-content';
          chap.magic_rules.forEach(mr => {
            const p = document.createElement('p');
            p.style.cssText = 'font-weight: 700; margin-bottom: 6px; color: #065F46; font-size: 0.9rem;';
            p.innerHTML = `• ${formatMarkdownText(mr)}`;
            secContent.appendChild(p);
          });
          secDiv.appendChild(secContent);
          body.appendChild(secDiv);
        }

        if (chap.casio_shortcuts && chap.casio_shortcuts.length > 0) {
          const secDiv = document.createElement('div');
          secDiv.className = 'section-item';
          const secTitle = document.createElement('h4');
          secTitle.className = 'section-title';
          secTitle.textContent = '📟 Bấm Máy Casio fx-580VNX';
          secDiv.appendChild(secTitle);

          const secContent = document.createElement('div');
          secContent.className = 'section-content';
          chap.casio_shortcuts.forEach(cs => {
            const p = document.createElement('p');
            p.style.cssText = 'font-family: monospace; background: #FEF3C7; padding: 6px 10px; border: 1px dashed #B45309; border-radius: 4px; margin-bottom: 6px; font-weight: 800; color: #92400E; font-size: 0.85rem;';
            p.textContent = cs;
            secContent.appendChild(p);
          });
          secDiv.appendChild(secContent);
          body.appendChild(secDiv);
        }
      }

      if (chap.magic_keywords && chap.magic_keywords.length) {
        const keywords = document.createElement('div');
        keywords.className = 'section-item';
        keywords.innerHTML = '<h4 class="section-title">⚡ Từ Khóa & Dấu Hiệu Nhận Diện</h4>' + chap.magic_keywords.map(item => `
          <div style="padding: 6px 10px; margin-bottom: 6px; background: #F8FAFC; border-left: 4px solid #2563EB; border-radius: 0 4px 4px 0;">
            <strong style="color: #1E3A8A;">${escapeHtml(item.kw)}</strong>: <span>${formatMarkdownText(item.meaning)}</span>
          </div>
        `).join('');
        body.appendChild(keywords);
      }

      card.appendChild(header);
      if (window.KMA_CHAPTER_DIAGRAMS?.has(currentSubject, chap.id)) {
        const actions = document.createElement('div');
        actions.className = 'chapter-diagram-actions';
        const diagramButton = document.createElement('button');
        diagramButton.type = 'button';
        diagramButton.className = 'neo-btn neo-btn-sm chapter-diagram-button';
        diagramButton.textContent = 'Xem đồ thị';
        diagramButton.setAttribute('aria-label', 'Xem đồ thị: ' + chap.title);
        diagramButton.setAttribute('aria-haspopup', 'dialog');
        diagramButton.addEventListener('click', () => window.KMA_CHAPTER_DIAGRAMS.open(chap, {
          subject: currentSubject, trigger: diagramButton, formatText: formatMarkdownText, renderMath
        }));
        actions.append(diagramButton);
        card.appendChild(actions);
      }
      card.appendChild(body);
      container.appendChild(card);
    });

    // If TTHCM, add Timeline & Magic Keywords table cards
    if (currentSubject === 'tthcm' && knowledge.timeline) {
      const timelineCard = document.createElement('div');
      timelineCard.className = 'chapter-card';
      timelineCard.innerHTML = `
        <div class="chapter-header tthcm-timeline">
          <div>
            <span class="neo-badge" style="background:#EF4444; color:#fff; font-size: 0.75rem; margin-bottom: 4px;">BIÊN NIÊN SỬ</span>
            <h3 class="chapter-title">Biên Niên Sử Hoạt Động Cách Mạng (1890 - 1969)</h3>
          </div>
          <span style="font-size: 1.2rem;">▼</span>
        </div>
        <div class="chapter-body">
          <table class="table-custom" style="width: 100%; border-collapse: collapse;">
            <thead>
              <tr style="background: #FFE600; font-weight: 800;">
                <th style="padding: 8px 10px; border: 2px solid #000; width: 15%;">Mốc Năm</th>
                <th style="padding: 8px 10px; border: 2px solid #000;">Sự Kiện Lịch Sử Trọng Đại</th>
              </tr>
            </thead>
            <tbody>
              ${knowledge.timeline.map(t => `
                <tr>
                  <td style="padding: 8px 10px; border: 1.5px solid #000; font-weight: 800;">${escapeHtml(t.year)}</td>
                  <td style="padding: 8px 10px; border: 1.5px solid #000;">${escapeHtml(t.event)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
      container.appendChild(timelineCard);

      const kwCard = document.createElement('div');
      kwCard.className = 'chapter-card';
      kwCard.innerHTML = `
        <div class="chapter-header tthcm-keywords">
          <div>
            <span class="neo-badge" style="background:#10B981; color:#fff; font-size: 0.75rem; margin-bottom: 4px;">MẸO THI TRẮC NGHIỆM</span>
            <h3 class="chapter-title">Bảng "Từ Khóa Vàng" Làm Trắc Nghiệm Nhanh</h3>
          </div>
          <span style="font-size: 1.2rem;">▼</span>
        </div>
        <div class="chapter-body">
          <table class="table-custom" style="width: 100%; border-collapse: collapse;">
            <thead>
              <tr style="background: #FFE600; font-weight: 800;">
                <th style="padding: 8px 10px; border: 2px solid #000; width: 50%;">Cụm Từ Khóa Xuất Hiện</th>
                <th style="padding: 8px 10px; border: 2px solid #000;">Đáp Án Khớp Trực Tiếp</th>
              </tr>
            </thead>
            <tbody>
              ${(knowledge.magic_keywords || []).map(mk => `
                <tr>
                  <td style="padding: 8px 10px; border: 1.5px solid #000; font-weight: 700;">${escapeHtml(mk.keyword)}</td>
                  <td style="padding: 8px 10px; border: 1.5px solid #000; color: #065F46; font-weight: 800;">${escapeHtml(mk.match)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
      container.appendChild(kwCard);
    }

    // If VLDC, add Magic Keywords table card
    if (currentSubject === 'vldc' && knowledge.magic_keywords) {
      const kwCard = document.createElement('div');
      kwCard.className = 'chapter-card';
      kwCard.innerHTML = `
        <div class="chapter-header" style="background: #93C5FD;">
          <div>
            <span class="neo-badge" style="background:#1D4ED8; color:#fff; font-size: 0.75rem; margin-bottom: 4px;">TỪ KHÓA & CÔNG THỨC VÀNG</span>
            <h3 class="chapter-title">Bảng "Từ Khóa Vàng" & Công Thức Tính Nhanh VLDC</h3>
          </div>
          <span style="font-size: 1.2rem;">▼</span>
        </div>
        <div class="chapter-body">
          <table class="table-custom" style="width: 100%; border-collapse: collapse;">
            <thead>
              <tr style="background: #FFE600; font-weight: 800;">
                <th style="padding: 8px 10px; border: 2px solid #000; width: 42%;">Dạng Đề / Hiện Tượng</th>
                <th style="padding: 8px 10px; border: 2px solid #000;">Công Thức Khóa & Chú Ý</th>
              </tr>
            </thead>
            <tbody>
              ${knowledge.magic_keywords.map(mk => `
                <tr>
                  <td style="padding: 8px 10px; border: 1.5px solid #000; font-weight: 700;">${escapeHtml(mk.keyword)}</td>
                  <td style="padding: 8px 10px; border: 1.5px solid #000; color: #1E3A8A; font-weight: 800;">${escapeHtml(mk.match)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
      container.appendChild(kwCard);
    }

    // Casio Handbook table card (VLDC & XSTK)
    if (knowledge && knowledge.casio_handbook) {
      const isXstk = currentSubject === 'xstk';
      const casioCard = document.createElement('div');
      casioCard.className = 'chapter-card';
      casioCard.innerHTML = `
        <div class="chapter-header" style="background: #A7F3D0;">
          <div>
            <span class="neo-badge" style="background:#065F46; color:#fff; font-size: 0.75rem; margin-bottom: 4px;">SỔ TAY CASIO fx-580VNX</span>
            <h3 class="chapter-title">${isXstk ? 'Thủ Thuật Thống Kê, Phân Phối Chuẩn & Phím Bấm Casio fx-580VNX' : 'Tra Cứu Hằng Số & Chuyển Đổi Đơn Vị (CONST & CONV)'}</h3>
          </div>
          <span style="font-size: 1.2rem;">▼</span>
        </div>
        <div class="chapter-body">
          <table class="table-custom" style="width: 100%; border-collapse: collapse;">
            <thead>
              <tr style="background: #FFE600; font-weight: 800;">
                <th style="padding: 8px 10px; border: 2px solid #000; width: 35%;">${isXstk ? 'Chức Năng Thống Kê' : 'Đại Lượng Vật Lý'}</th>
                <th style="padding: 8px 10px; border: 2px solid #000; width: 32%;">Phím Bấm Casio</th>
                <th style="padding: 8px 10px; border: 2px solid #000;">${isXstk ? 'Ý Nghĩa / Kết Quả' : 'Giá Trị Chuẩn SI'}</th>
              </tr>
            </thead>
            <tbody>
              ${knowledge.casio_handbook.map(c => `
                <tr>
                  <td style="padding: 8px 10px; border: 1.5px solid #000; font-weight: 700;">${escapeHtml(c.name)}</td>
                  <td style="padding: 8px 10px; border: 1.5px solid #000; font-family: monospace; font-weight: 800; color: #991B1B;">${escapeHtml(c.shortcut)}</td>
                  <td style="padding: 8px 10px; border: 1.5px solid #000; font-weight: 700;">${escapeHtml(c.value)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
      container.appendChild(casioCard);
    }
    container.querySelectorAll('.chapter-body').forEach((body, index) => {
      const id = body.closest('.chapter-card').dataset.chapterId || 'extra-' + index;
      body.dataset.hlRoot = window.KMA_HIGHLIGHTS_STORE.key(currentSubject, 'knowledge', id);
    });
    container.querySelectorAll('.chapter-header').forEach((header, position) => {
      const body = header.closest('.chapter-card').querySelector('.chapter-body');
      if (!body) return;
      header.setAttribute('role', 'button');
      header.tabIndex = 0;
      header.setAttribute('aria-expanded', 'true');
      body.id = 'knowledge-chapter-' + position;
      header.setAttribute('aria-controls', body.id);
      const jump = document.createElement('button');
      jump.type = 'button';
      jump.className = 'knowledge-index-item';
      jump.textContent = header.querySelector('.chapter-title').textContent.trim();
      jump.addEventListener('click', () => {
        body.hidden = false;
        header.setAttribute('aria-expanded', 'true');
        header.focus({ preventScroll: true });
        header.scrollIntoView({ block: 'start' });
      });
      index.appendChild(jump);
      const toggle = () => {
        body.hidden = !body.hidden;
        header.setAttribute('aria-expanded', String(!body.hidden));
      };
      header.addEventListener('click', toggle);
      header.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); toggle(); }
      });
    });
    if (index.childElementCount) {
      const heading = document.createElement('h2');
      heading.className = 'knowledge-index-title';
      heading.textContent = 'Mục lục';
      index.prepend(heading);
    }
    renderMath(container);
  }

  // Exam Simulator Logic & Exam History
  let examHistoryFilterMode = 'subject'; // 'subject' | 'all'
  let currentReviewFilter = 'all';

  function getExamHistory() {
    try {
      const raw = readLocal('kma_exam_history_v1');
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function saveExamAttempt(attempt) {
    try {
      const history = getExamHistory();
      history.unshift(attempt);
      if (history.length > 50) history.length = 50;
      writeLocal('kma_exam_history_v1', JSON.stringify(history));
      return true;
    } catch (err) {
      console.warn('Failed to save exam attempt:', err);
      return false;
    }
  }

  function deleteExamAttempt(attemptId) {
    try {
      const history = getExamHistory().filter(item => item.id !== attemptId);
      writeLocal('kma_exam_history_v1', JSON.stringify(history));
      return true;
    } catch (_) {
      return false;
    }
  }

  function clearExamHistory(subject = null) {
    try {
      let history = getExamHistory();
      if (subject) {
        history = history.filter(item => item.subject !== subject);
      } else {
        history = [];
      }
      writeLocal('kma_exam_history_v1', JSON.stringify(history));
      return true;
    } catch (_) {
      return false;
    }
  }

  function formatHistoryDate(timestamp) {
    if (!timestamp) return '';
    const d = new Date(timestamp);
    const pad = n => String(n).padStart(2, '0');
    return `${pad(d.getHours())}:${pad(d.getMinutes())} • ${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
  }

  function formatHistoryDuration(seconds) {
    if (!seconds || seconds < 0) return '00:00';
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  function renderExamHistory() {
    const listEl = document.getElementById('exam-history-list');
    const badgeEl = document.getElementById('exam-history-count-badge');
    const clearBtn = document.getElementById('btn-clear-exam-history');
    if (!listEl) return;

    const allHistory = getExamHistory();
    const filteredHistory = examHistoryFilterMode === 'subject'
      ? allHistory.filter(item => item.subject === currentSubject)
      : allHistory;

    if (badgeEl) {
      badgeEl.textContent = `${filteredHistory.length} bài đã làm`;
    }

    if (clearBtn) {
      clearBtn.style.display = filteredHistory.length > 0 ? 'inline-block' : 'none';
      clearBtn.textContent = examHistoryFilterMode === 'subject' ? 'Xóa lịch sử môn này' : 'Xóa tất cả lịch sử';
    }

    if (filteredHistory.length === 0) {
      listEl.innerHTML = `
        <div class="exam-history-empty">
          ${icon('exam')}
          <strong>Chưa có bài thi thử ${examHistoryFilterMode === 'subject' ? 'cho môn này' : ''}</strong>
          <p>Kết quả và các câu cần xem lại sẽ xuất hiện ở đây sau khi bạn nộp bài.</p>
        </div>
      `;
      return;
    }

    listEl.innerHTML = '';
    filteredHistory.forEach(item => {
      const card = document.createElement('div');
      card.className = 'exam-history-item';
      card.dataset.attemptId = item.id;

      const subName = item.subjectName || (examConfig.subjects[item.subject] && examConfig.subjects[item.subject].name) || item.subject.toUpperCase();
      const examTitle = item.examTitle || 'Đề thi thử';
      const timeSpentStr = formatHistoryDuration(item.timeSpentSeconds);
      const dateStr = formatHistoryDate(item.timestamp);

      card.innerHTML = `
        <div class="exam-history-item-top">
          <div class="exam-history-meta">
            <span class="neo-badge badge-exam">${escapeHtml(examTitle)}</span>
            <span class="neo-badge" style="background: var(--neo-gray);">${escapeHtml(subName)}</span>
            <span class="exam-history-date">${dateStr}</span>
          </div>
          <div class="exam-history-score">
            <span>${item.score}</span><span class="score-max">/10đ</span>
          </div>
        </div>
        <div class="exam-history-item-stats">
          <span class="stat-pill stat-correct">Đúng <strong>${item.correctCount}</strong>/${item.totalCount}</span>
          <span class="stat-pill stat-wrong">Sai <strong>${item.wrongCount}</strong></span>
          ${item.unansweredCount > 0 ? `<span class="stat-pill stat-unanswered">Chưa làm: <strong>${item.unansweredCount}</strong></span>` : ''}
          <span class="stat-pill stat-time">Thời gian <strong>${timeSpentStr}</strong></span>
        </div>
        <div class="exam-history-item-actions">
          <button type="button" class="neo-btn neo-btn-yellow neo-btn-sm btn-history-review" data-attempt-id="${item.id}" style="font-weight: 800; font-size: 0.85rem; padding: 6px 14px;">
            Xem lại bài làm
          </button>
          <button type="button" class="neo-btn neo-btn-white neo-btn-sm btn-history-delete" data-attempt-id="${item.id}" style="font-size: 0.82rem; padding: 6px 12px;" title="Xóa kết quả này khỏi lịch sử">
            Xóa
          </button>
        </div>
      `;
      listEl.appendChild(card);
    });
  }

  function loadExamReview(attempt) {
    if (!attempt || !attempt.questions || !attempt.questions.length) {
      alert('Không thể tải bài làm này. Dữ liệu có thể đã bị hỏng.');
      return;
    }
    clearInterval(examTimerInterval);
    examActive = false;
    examQuestions = attempt.questions;
    examUserAnswers = attempt.userAnswers || {};
    examTimeRemaining = 0;

    document.getElementById('exam-setup-view').style.display = 'none';
    document.getElementById('exam-active-view').style.display = 'block';
    document.getElementById('btn-submit-exam').disabled = true;
    document.getElementById('btn-back-exam').hidden = false;
    document.getElementById('btn-exit-exam').hidden = true;

    const subName = attempt.subjectName || (examConfig.subjects[attempt.subject] && examConfig.subjects[attempt.subject].name) || '';
    document.getElementById('exam-current-name').textContent = `${attempt.examTitle} (${subName} • ${attempt.score}/10đ)`;
    document.getElementById('exam-palette-title').textContent = 'Mục lục · ' + examQuestions.length + ' câu';
    document.getElementById('exam-progress-text').textContent = `${attempt.correctCount}/${attempt.totalCount} đúng`;
    document.getElementById('exam-progress-bar').style.width = '100%';

    const timerDisplay = document.getElementById('exam-timer-display');
    timerDisplay.textContent = 'ĐÃ NỘP';
    timerDisplay.classList.remove('urgent');

    renderExamQuestions();
    renderExamPalette();

    document.querySelectorAll('#exam-questions-list button, #exam-questions-list input').forEach(el => el.disabled = true);

    reviewExamQuestions('all');
    window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
  }

  function setupExamSimulator() {
    document.getElementById('exam-select-grid').addEventListener('click', event => {
      const card = event.target.closest('.exam-card-choice');
      if (!card || card.disabled) return;
      currentExamCode = card.dataset.examCode;
      selectedExamCodes[currentSubject] = currentExamCode;
      updateExamSummary();
    });
    document.getElementById('btn-exit-exam').addEventListener('click', () => {
      if (examActive && !confirm('Thoát bài thi hiện tại để chọn đề khác? Bài làm này sẽ bị hủy.')) return;
      resetExamView();
    });
    document.getElementById('btn-start-exam').addEventListener('click', startExam);
    document.getElementById('btn-submit-exam').addEventListener('click', () => {
      if (!examActive) return;
      const answeredCount = Object.keys(examUserAnswers).length;
      if (answeredCount < examQuestions.length && !confirm('Bạn mới làm ' + answeredCount + ' / ' + examQuestions.length + ' câu. Nộp bài thi ngay?')) return;
      finishExam();
    });
    document.getElementById('btn-close-modal').addEventListener('click', resetExamView);
    document.getElementById('btn-back-exam').addEventListener('click', resetExamView);
    document.getElementById('btn-review-exam').addEventListener('click', () => {
      document.getElementById('exam-result-modal').classList.remove('active');
      reviewExamQuestions('all');
    });

    const btnReviewWrong = document.getElementById('btn-review-wrong-exam');
    if (btnReviewWrong) {
      btnReviewWrong.addEventListener('click', () => {
        document.getElementById('exam-result-modal').classList.remove('active');
        reviewExamQuestions('wrong');
      });
    }

    const histFilterSubj = document.getElementById('btn-hist-filter-subj');
    const histFilterAll = document.getElementById('btn-hist-filter-all');
    if (histFilterSubj && histFilterAll) {
      histFilterSubj.addEventListener('click', () => {
        examHistoryFilterMode = 'subject';
        histFilterSubj.classList.add('is-active');
        histFilterSubj.style.background = '';
        histFilterSubj.style.color = '';
        histFilterAll.classList.remove('is-active');
        histFilterAll.style.background = '#fff';
        histFilterAll.style.color = '#000';
        renderExamHistory();
      });
      histFilterAll.addEventListener('click', () => {
        examHistoryFilterMode = 'all';
        histFilterAll.classList.add('is-active');
        histFilterAll.style.background = '';
        histFilterAll.style.color = '';
        histFilterSubj.classList.remove('is-active');
        histFilterSubj.style.background = '#fff';
        histFilterSubj.style.color = '#000';
        renderExamHistory();
      });
    }

    const btnClearHist = document.getElementById('btn-clear-exam-history');
    if (btnClearHist) {
      btnClearHist.addEventListener('click', () => {
        const msg = examHistoryFilterMode === 'subject'
          ? 'Bạn có chắc chắn muốn xóa toàn bộ lịch sử thi thử của môn này?'
          : 'Bạn có chắc chắn muốn xóa TOÀN BỘ lịch sử thi thử của tất cả các môn?';
        if (confirm(msg)) {
          clearExamHistory(examHistoryFilterMode === 'subject' ? currentSubject : null);
          renderExamHistory();
        }
      });
    }

    const historyList = document.getElementById('exam-history-list');
    if (historyList) {
      historyList.addEventListener('click', event => {
        const revBtn = event.target.closest('.btn-history-review');
        if (revBtn) {
          const attemptId = revBtn.dataset.attemptId;
          const attempt = getExamHistory().find(item => item.id === attemptId);
          if (attempt) loadExamReview(attempt);
          return;
        }
        const delBtn = event.target.closest('.btn-history-delete');
        if (delBtn) {
          const attemptId = delBtn.dataset.attemptId;
          if (confirm('Xóa kết quả bài thi này khỏi lịch sử?')) {
            deleteExamAttempt(attemptId);
            renderExamHistory();
          }
        }
      });
    }

    renderExamHistory();

    window.addEventListener('beforeunload', event => {
      if (examActive) { event.preventDefault(); event.returnValue = ''; }
    });
  }

  function startExam() {
    if (!canRecordAnswer()) return;
    if (examActive) return;
    const selected = examConfig.select(currentSubject, questions, currentExamCode);
    if (!selected.length) { alert('Đề đã chọn chưa có câu hỏi. Vui lòng chọn đề khác.'); return; }
    examQuestions = selected;
    examUserAnswers = {};
    examActive = true;
    examDurationSeconds = examConfig.subjects[currentSubject].minutes * 60;
    examTimeRemaining = examDurationSeconds;
    examDeadline = Date.now() + examDurationSeconds * 1000;
    document.getElementById('exam-setup-view').style.display = 'none';
    document.getElementById('exam-active-view').style.display = 'block';
    document.getElementById('btn-submit-exam').disabled = false;
    document.getElementById('btn-back-exam').hidden = true;
    document.getElementById('btn-exit-exam').hidden = false;

    const filterContainer = document.getElementById('exam-review-filter-container');
    if (filterContainer) filterContainer.style.display = 'none';

    const legend = document.getElementById('exam-palette-legend');
    if (legend) {
      legend.innerHTML = `
        <span class="legend-answered">Đã làm</span>
        <span>Chưa làm</span>
        <span class="legend-current">Đang xem</span>
      `;
    }

    const exam = examConfig.catalog(currentSubject, questions).find(item => item.code === currentExamCode);
    document.getElementById('exam-current-name').textContent = exam.title;
    document.getElementById('exam-palette-title').textContent = 'Mục lục · ' + examQuestions.length + ' câu';
    renderExamQuestions();
    renderExamPalette();
    updateExamProgress();
    startExamTimer();
    window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
  }

  function startExamTimer() {
    clearInterval(examTimerInterval);
    const timerDisplay = document.getElementById('exam-timer-display');
    function tick() {
      examTimeRemaining = Math.max(0, Math.ceil((examDeadline - Date.now()) / 1000));
      const mins = Math.floor(examTimeRemaining / 60);
      const secs = examTimeRemaining % 60;
      timerDisplay.textContent = String(mins).padStart(2, '0') + ':' + String(secs).padStart(2, '0');
      timerDisplay.classList.toggle('urgent', examTimeRemaining <= 300);
      if (examTimeRemaining === 0 && examActive) {
        finishExam();
        alert('Hết giờ làm bài! Hệ thống đã tự động thu bài thi của bạn.');
      }
    }
    tick();
    examTimerInterval = setInterval(tick, 1000);
  }

  function renderExamQuestions() {
    const list = document.getElementById('exam-questions-list');
    if (!list) return;
    list.innerHTML = '';

    examQuestions.forEach((q, idx) => {
      const card = createQuestionCard(q, idx + 1, true);
      list.appendChild(card);
    });

    renderMath(list);
  }

  function renderExamPalette() {
    const grid = document.getElementById('exam-palette-grid');
    if (!grid) return;
    grid.innerHTML = '';

    examQuestions.forEach((q, idx) => {
      const btn = document.createElement('button');
      btn.className = 'palette-btn';
      btn.id = `palette-btn-${q.id}`;
      btn.textContent = idx + 1;
      btn.addEventListener('click', () => {
        const targetCard = document.getElementById(`exam-q-card-${q.id}`);
        if (targetCard) {
          if (!examActive && targetCard.style.display === 'none') {
            applyExamReviewFilter('all');
          }
          scrollToCard(targetCard);
          highlightActiveCard(targetCard);
        }
      });
      grid.appendChild(btn);
    });
  }

  function updateExamProgress() {
    const total = examQuestions.length;
    const answered = Object.keys(examUserAnswers).length;
    document.getElementById('exam-progress-text').textContent = answered + '/' + total;
    const bar = document.getElementById('exam-progress-bar');
    bar.style.width = (total ? Math.round(answered / total * 100) : 0) + '%';
    for (const q of examQuestions) {
      const button = document.getElementById('palette-btn-' + q.id);
      if (button) button.classList.toggle('answered', !!examUserAnswers[q.id]);
    }
  }

  function finishExam() {
    if (!examActive) return;
    clearInterval(examTimerInterval);
    examTimeRemaining = Math.max(0, Math.ceil((examDeadline - Date.now()) / 1000));
    examActive = false;
    document.getElementById('btn-submit-exam').disabled = true;
    document.getElementById('btn-back-exam').hidden = false;
    document.getElementById('btn-exit-exam').hidden = true;
    document.querySelectorAll('#exam-questions-list button, #exam-questions-list input').forEach(el => el.disabled = true);

    let correctCount = 0;
    let wrongCount = 0;
    let unansweredCount = 0;
    const total = examQuestions.length;

    examQuestions.forEach(q => {
      const userAns = examUserAnswers[q.id];
      if (!userAns) {
        unansweredCount++;
      } else if (userAns.isCorrect) {
        correctCount++;
      } else {
        wrongCount++;
      }
    });

    const score = total > 0 ? (correctCount / total) * 10 : 0;
    const scoreFormatted = (Math.round(score * 10) / 10).toFixed(1);
    const minsSpent = Math.floor((examDurationSeconds - examTimeRemaining) / 60);
    const secsSpent = (examDurationSeconds - examTimeRemaining) % 60;
    const timeSpentSeconds = examDurationSeconds - examTimeRemaining;

    // Save exam attempt to localStorage
    const exam = examConfig.catalog(currentSubject, questions).find(item => item.code === currentExamCode);
    const attempt = {
      id: 'exam_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7),
      subject: currentSubject,
      subjectName: (examConfig.subjects[currentSubject] && examConfig.subjects[currentSubject].name) || currentSubject,
      examCode: currentExamCode,
      examTitle: (exam && exam.title) || 'Đề thi thử',
      timestamp: Date.now(),
      score: scoreFormatted,
      correctCount: correctCount,
      wrongCount: wrongCount,
      unansweredCount: unansweredCount,
      totalCount: total,
      timeSpentSeconds: timeSpentSeconds,
      durationMinutes: Math.round(examDurationSeconds / 60),
      questions: examQuestions,
      userAnswers: { ...examUserAnswers }
    };
    saveExamAttempt(attempt);
    renderExamHistory();

    const modalScore = document.getElementById('modal-score-val');
    const modalDetail = document.getElementById('modal-score-detail');
    const modalWrongCount = document.getElementById('modal-wrong-count');
    if (modalScore) {
      modalScore.textContent = scoreFormatted;
      modalScore.parentElement.style.setProperty('--percent', score * 10 + '%');
    }
    if (modalWrongCount) modalWrongCount.textContent = wrongCount;
    if (modalDetail) {
      modalDetail.textContent = `${correctCount} đúng · ${wrongCount} sai · ${unansweredCount} chưa làm · ${minsSpent.toString().padStart(2, '0')}:${secsSpent.toString().padStart(2, '0')}`;
    }

    const btnReviewWrong = document.getElementById('btn-review-wrong-exam');
    if (btnReviewWrong) {
      if (wrongCount === 0) {
        btnReviewWrong.style.display = 'none';
      } else {
        btnReviewWrong.style.display = 'inline-block';
        const countSpan = document.getElementById('modal-wrong-count');
        if (countSpan) {
          countSpan.textContent = wrongCount;
        } else {
          btnReviewWrong.innerHTML = `Xem câu sai (<span id="modal-wrong-count">${wrongCount}</span>)`;
        }
      }
    }

    // Modal breakdown
    const clo1Stat = document.getElementById('clo1-result-stat');
    const clo1Bar = document.getElementById('clo1-progress-bar');
    const clo2Stat = document.getElementById('clo2-result-stat');
    const clo2Bar = document.getElementById('clo2-progress-bar');
    const clo3Stat = document.getElementById('clo3-result-stat');
    const clo3Bar = document.getElementById('clo3-progress-bar');

    if (clo1Stat && clo1Bar && clo2Stat && clo2Bar && clo3Stat && clo3Bar) {
      if (currentSubject === 'xstk') {
        const c123 = examQuestions.filter(q => q.chapter <= 3);
        const c45 = examQuestions.filter(q => q.chapter === 4 || q.chapter === 5);
        const c678 = examQuestions.filter(q => q.chapter >= 6);

        const corr123 = c123.filter(q => examUserAnswers[q.id] && examUserAnswers[q.id].isCorrect).length;
        const corr45 = c45.filter(q => examUserAnswers[q.id] && examUserAnswers[q.id].isCorrect).length;
        const corr678 = c678.filter(q => examUserAnswers[q.id] && examUserAnswers[q.id].isCorrect).length;

        clo1Stat.previousElementSibling.textContent = 'Chương 1-3: Biến cố, Xác suất & Rời rạc';
        clo1Stat.textContent = `${corr123}/${c123.length} câu`;
        clo1Bar.style.width = c123.length > 0 ? `${(corr123/c123.length)*100}%` : '0%';

        clo2Stat.previousElementSibling.textContent = 'Chương 4-5: Biến liên tục & 2 chiều';
        clo2Stat.textContent = `${corr45}/${c45.length} câu`;
        clo2Bar.style.width = c45.length > 0 ? `${(corr45/c45.length)*100}%` : '0%';

        clo3Stat.previousElementSibling.textContent = 'Chương 6-8: Lý thuyết mẫu, Ước lượng & Kiểm định';
        clo3Stat.textContent = `${corr678}/${c678.length} câu`;
        clo3Bar.style.width = c678.length > 0 ? `${(corr678/c678.length)*100}%` : '0%';
      } else if (currentSubject === 'vldc') {
        const c12 = examQuestions.filter(q => q.chapter === 1 || q.chapter === 2);
        const c34 = examQuestions.filter(q => q.chapter === 3 || q.chapter === 4);
        const c56 = examQuestions.filter(q => q.chapter === 5 || q.chapter === 6);

        const corr12 = c12.filter(q => examUserAnswers[q.id] && examUserAnswers[q.id].isCorrect).length;
        const corr34 = c34.filter(q => examUserAnswers[q.id] && examUserAnswers[q.id].isCorrect).length;
        const corr56 = c56.filter(q => examUserAnswers[q.id] && examUserAnswers[q.id].isCorrect).length;

        clo1Stat.previousElementSibling.textContent = 'Chương 1 & 2: Dao động, Sóng & Quang học sóng';
        clo1Stat.textContent = `${corr12}/${c12.length} câu`;
        clo1Bar.style.width = c12.length > 0 ? `${(corr12/c12.length)*100}%` : '0%';

        clo2Stat.previousElementSibling.textContent = 'Chương 3 & 4: Quang học lượng tử & Cơ học lượng tử';
        clo2Stat.textContent = `${corr34}/${c34.length} câu`;
        clo2Bar.style.width = c34.length > 0 ? `${(corr34/c34.length)*100}%` : '0%';

        clo3Stat.previousElementSibling.textContent = 'Chương 5 & 6: Vật lý nguyên tử & Hạt nhân';
        clo3Stat.textContent = `${corr56}/${c56.length} câu`;
        clo3Bar.style.width = c56.length > 0 ? `${(corr56/c56.length)*100}%` : '0%';
      } else if (currentSubject === 'tthcm') {
        const c12 = examQuestions.filter(q => q.chapter === 1 || q.chapter === 2);
        const c34 = examQuestions.filter(q => q.chapter === 3 || q.chapter === 4);
        const c56 = examQuestions.filter(q => q.chapter === 5 || q.chapter === 6);

        const corr12 = c12.filter(q => examUserAnswers[q.id] && examUserAnswers[q.id].isCorrect).length;
        const corr34 = c34.filter(q => examUserAnswers[q.id] && examUserAnswers[q.id].isCorrect).length;
        const corr56 = c56.filter(q => examUserAnswers[q.id] && examUserAnswers[q.id].isCorrect).length;

        clo1Stat.previousElementSibling.textContent = 'Chương 1 & 2: Khái niệm & Cơ sở hình thành';
        clo1Stat.textContent = `${corr12}/${c12.length} câu`;
        clo1Bar.style.width = c12.length > 0 ? `${(corr12/c12.length)*100}%` : '0%';

        clo2Stat.previousElementSibling.textContent = 'Chương 3 & 4: Độc lập dân tộc, Đảng & Nhà nước';
        clo2Stat.textContent = `${corr34}/${c34.length} câu`;
        clo2Bar.style.width = c34.length > 0 ? `${(corr34/c34.length)*100}%` : '0%';

        clo3Stat.previousElementSibling.textContent = 'Chương 5 & 6: Đại đoàn kết, Văn hóa & Đạo đức';
        clo3Stat.textContent = `${corr56}/${c56.length} câu`;
        clo3Bar.style.width = c56.length > 0 ? `${(corr56/c56.length)*100}%` : '0%';
      } else {
        const qClo1 = examQuestions.filter(q => q.clo === 'CLO1');
        const qClo2 = examQuestions.filter(q => q.clo === 'CLO2');
        const qClo3 = examQuestions.filter(q => q.clo === 'CLO3');

        const corrClo1 = qClo1.filter(q => examUserAnswers[q.id] && examUserAnswers[q.id].isCorrect).length;
        const corrClo2 = qClo2.filter(q => examUserAnswers[q.id] && examUserAnswers[q.id].isCorrect).length;
        const corrClo3 = qClo3.filter(q => examUserAnswers[q.id] && examUserAnswers[q.id].isCorrect).length;

        clo1Stat.previousElementSibling.textContent = 'CLO1: Khái niệm & Kiến trúc tổng quan';
        clo1Stat.textContent = `${corrClo1}/${qClo1.length} câu`;
        clo1Bar.style.width = qClo1.length > 0 ? `${(corrClo1/qClo1.length)*100}%` : '0%';

        clo2Stat.previousElementSibling.textContent = 'CLO2: Phần cứng 89C51 & Tập lệnh';
        clo2Stat.textContent = `${corrClo2}/${qClo2.length} câu`;
        clo2Bar.style.width = qClo2.length > 0 ? `${(corrClo2/qClo2.length)*100}%` : '0%';

        clo3Stat.previousElementSibling.textContent = 'CLO3: Lập trình, Timer, UART & Ngắt';
        clo3Stat.textContent = `${corrClo3}/${qClo3.length} câu`;
        clo3Bar.style.width = qClo3.length > 0 ? `${(corrClo3/qClo3.length)*100}%` : '0%';
      }
    }

    const modal = document.getElementById('exam-result-modal');
    if (modal) {
      modal.classList.add('active');
      document.getElementById('btn-review-exam').focus({ preventScroll: true });
    }
  }

  function setupReviewFilterBar(currentFilter, wrongCount, correctCount, unansweredCount) {
    let filterContainer = document.getElementById('exam-review-filter-container');
    if (!filterContainer) return;
    filterContainer.style.display = 'block';
    const total = examQuestions.length;
    const choices = [['all', 'Tất cả', total], ['wrong', 'Câu sai', wrongCount],
      ['unanswered', 'Chưa làm', unansweredCount], ['correct', 'Đúng', correctCount]];
    filterContainer.innerHTML = `<div class="exam-review-filter-bar">
      ${choices.filter(([, , count]) => count).map(([key, label, count]) =>
        `<button type="button" class="neo-btn neo-btn-sm exam-review-filter-btn ${key === currentFilter ? 'active' : ''}"
          aria-pressed="${key === currentFilter}" data-filter="${key}">${label} (${count})</button>`).join('')}
    </div>`;
    filterContainer.querySelectorAll('.exam-review-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        applyExamReviewFilter(btn.dataset.filter);
      });
    });
  }

  function applyExamReviewFilter(filter) {
    currentReviewFilter = filter;
    const filterContainer = document.getElementById('exam-review-filter-container');
    if (filterContainer) {
      filterContainer.querySelectorAll('.exam-review-filter-btn').forEach(btn => {
        const isActive = btn.dataset.filter === filter;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));
      });
    }

    let firstVisible = null;
    examQuestions.forEach(q => {
      const card = document.getElementById(`exam-q-card-${q.id}`);
      const btn = document.getElementById(`palette-btn-${q.id}`);
      if (!card) return;

      const userAns = examUserAnswers[q.id];
      const isCorrect = Boolean(userAns && userAns.isCorrect);
      const isWrong = Boolean(userAns && !userAns.isCorrect);
      const isUnanswered = !userAns;

      let visible = true;
      if (filter === 'wrong') visible = isWrong;
      else if (filter === 'correct') visible = isCorrect;
      else if (filter === 'unanswered') visible = isUnanswered;

      card.style.display = visible ? 'block' : 'none';
      if (btn) {
        btn.style.opacity = visible ? '1' : '0.35';
      }

      if (visible && !firstVisible) {
        firstVisible = card;
      }
    });

    if (firstVisible) {
      scrollToCard(firstVisible);
    }
  }

  function reviewExamQuestions(initialFilter = 'all') {
    if (!examQuestions.length) return;

    let wrongCount = 0;
    let correctCount = 0;
    let unansweredCount = 0;

    examQuestions.forEach(q => {
      const userAns = examUserAnswers[q.id];
      if (!userAns) unansweredCount++;
      else if (userAns.isCorrect) correctCount++;
      else wrongCount++;
    });

    examQuestions.forEach(q => {
      const card = document.getElementById(`exam-q-card-${q.id}`);
      if (!card) return;

      const userAns = examUserAnswers[q.id];
      const isCorrect = Boolean(userAns && userAns.isCorrect);
      const isWrong = Boolean(userAns && !userAns.isCorrect);

      // Status class on card
      card.classList.remove('exam-card-wrong', 'exam-card-correct', 'exam-card-unanswered');
      if (isWrong) card.classList.add('exam-card-wrong');
      else if (isCorrect) card.classList.add('exam-card-correct');
      else card.classList.add('exam-card-unanswered');

      // Add status badge in q-badges
      let statusBadge = card.querySelector('.exam-review-status-badge');
      if (!statusBadge) {
        statusBadge = document.createElement('span');
        statusBadge.className = 'neo-badge exam-review-status-badge';
        const badgesContainer = card.querySelector('.q-badges');
        if (badgesContainer) badgesContainer.prepend(statusBadge);
      }
      statusBadge.className = 'exam-review-status-badge ' + (isWrong ? 'badge-wrong' : isCorrect ? 'badge-correct' : 'badge-unanswered');
      statusBadge.textContent = isWrong ? 'Chưa đúng' : isCorrect ? 'Chính xác' : 'Chưa làm';

      if (q.type === 'mcq') {
        const optBtns = card.querySelectorAll('.option-btn');
        optBtns.forEach(btn => {
          btn.classList.remove('selected-exam', 'selected-correct', 'selected-wrong', 'highlight-correct');
          const letter = btn.getAttribute('data-letter');
          if (userAns && userAns.answer === letter) {
            btn.classList.add(userAns.isCorrect ? 'selected-correct' : 'selected-wrong');
          }
          if (String(q.answer).toUpperCase() === letter) {
            btn.classList.add('highlight-correct');
          }
        });
      } else {
        const feedback = card.querySelector('.fib-feedback');
        if (feedback) {
          feedback.className = 'fib-feedback ' + (!userAns ? 'unanswered' : userAns.isCorrect ? 'correct' : 'wrong');
          feedback.textContent = !userAns ? 'Chưa làm' : userAns.isCorrect ? 'Chính xác' : 'Chưa đúng';
        }
      }

      // Add review explanation row
      let revRow = card.querySelector('.exam-review-row');
      if (!revRow) {
        revRow = document.createElement('div');
        revRow.className = 'exam-review-row';
        revRow.innerHTML = renderInlineExplanationHTML(q);
        card.appendChild(revRow);
      }
    });

    // Update palette buttons
    examQuestions.forEach((q, idx) => {
      const btn = document.getElementById(`palette-btn-${q.id}`);
      if (!btn) return;
      const userAns = examUserAnswers[q.id];
      btn.classList.remove('answered', 'current', 'status-wrong', 'status-correct', 'status-unanswered');
      if (!userAns) {
        btn.classList.add('status-unanswered');
        btn.title = `Câu ${idx + 1}: Chưa làm ⚠️`;
      } else if (userAns.isCorrect) {
        btn.classList.add('status-correct');
        btn.title = `Câu ${idx + 1}: Làm đúng ✅`;
      } else {
        btn.classList.add('status-wrong');
        btn.title = `Câu ${idx + 1}: Làm sai ❌`;
      }
    });

    const legend = document.getElementById('exam-palette-legend');
    if (legend) legend.replaceChildren();

    setupReviewFilterBar(initialFilter, wrongCount, correctCount, unansweredCount);
    applyExamReviewFilter(initialFilter);

    const list = document.getElementById('exam-questions-list');
    if (list) renderMath(list);
  }

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str).normalize('NFC')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function formatMarkdownText(str) {
    if (str === null || str === undefined) return '';
    // Keep math intact: Markdown's emphasis markers must not split formulas.
    const math = [];
    let text = String(str).normalize('NFC').replace(/\$\$[\s\S]*?\$\$|\$[^$\n]+?\$|\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]/g, value => {
      math.push(escapeHtml(value));
      return '\u0000MATH' + (math.length - 1) + '\u0000';
    });
    text = escapeHtml(text).replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\n/g, '<br/>');
    return text.replace(/\u0000MATH(\d+)\u0000/g, (_, index) => math[index]);
  }

  // KaTeX Math Formula Rendering Helper
  function renderMath(container) {
    const target = container || document.body;
    if (typeof renderMathInElement === 'function') {
      try {
        renderMathInElement(target, {
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '$', right: '$', display: false },
            { left: '\\[', right: '\\]', display: true },
            { left: '\\(', right: '\\)', display: false }
          ],
          throwOnError: false,
          ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code'],
          ignoredClasses: ['q-note-card', 'q-note-preview', 'note-editor']
        });
      } catch (err) {
        console.warn('KaTeX render error:', err);
      }
    }
    window.KMA_TEXT_HIGHLIGHTS?.mount(target);
  }

  // Expose switchSubject for external tabs/modules
  window.switchSubject = switchSubject;

  // A cloud refresh must not switch subjects, clear filters or reset an active exam.
  let savedProgressRefreshPending = false;
  function repaintSavedProgress() {
    if (!savedProgressRefreshPending || document.querySelector('.note-editor, input:focus, textarea:focus')) return;
    savedProgressRefreshPending = false;
    renderPracticeQuestions();
  }
  window.refreshSavedProgress = () => {
    loadSavedState();
    updateStatsBar();
    savedProgressRefreshPending = true;
    repaintSavedProgress();
  };
  window.addEventListener('kma:cloud-updated', repaintSavedProgress);
  document.addEventListener('focusout', () => setTimeout(repaintSavedProgress, 0));

  // Start app on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
