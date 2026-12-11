(() => {
  'use strict';

  const sheets = {
    ktvxl: ['ARM, vi điều khiển 8051, hợp ngữ và ngoại vi.', 'Vi điều khiển 8051', 'Sơ đồ chân'],
    tthcm: ['Cơ sở hình thành, độc lập dân tộc và đại đoàn kết.', 'Các mốc 1911–1969', 'Dòng thời gian'],
    vldc: ['Giao thoa, nhiễu xạ, quang lượng tử và cơ học lượng tử.', 'Ánh sáng qua khe hẹp', 'Nhiễu xạ'],
    xstk: ['Biến ngẫu nhiên, phân phối, ước lượng và kiểm định.', 'Phân phối chuẩn', 'Mật độ xác suất'],
  };
  const canvas = document.getElementById('course-drawing');
  const ink = canvas.getContext('2d');
  const white = '#dbeafe';
  const signal = '#83c9ff';

  function line(points, width = 1.2, color = white) {
    ink.beginPath();
    points.forEach(([x, y], index) => index ? ink.lineTo(x, y) : ink.moveTo(x, y));
    ink.lineWidth = width;
    ink.strokeStyle = color;
    ink.stroke();
  }

  function text(value, x, y, size = 12, color = white, align = 'left') {
    ink.font = `600 ${size}px ui-monospace, monospace`;
    ink.textAlign = align;
    ink.fillStyle = color;
    ink.fillText(value, x, y);
  }

  function dot(x, y, radius = 2.7) {
    ink.beginPath();
    ink.arc(x, y, radius, 0, Math.PI * 2);
    ink.fillStyle = signal;
    ink.fill();
  }

  function drawProcessor() {
    const left = 192;
    const right = 367;
    for (let pin = 0; pin < 20; pin++) {
      const y = 43 + pin * 8;
      line([[left - 18, y], [left, y]], 0.9);
      line([[right, y], [right + 18, y]], 0.9);
    }
    line([[left, 33], [269, 33], [275, 39], [284, 39], [290, 33], [right, 33], [right, 205], [left, 205], [left, 33]], 2.2);
    ink.strokeStyle = '#8db4e0';
    ink.lineWidth = 0.7;
    ink.strokeRect(left + 16, 52, right - left - 32, 133);
    dot(217, 66);
    text('8051', 279, 125, 34, white, 'center');
    text('MCS-51', 280, 151, 11, signal, 'center');
    line([[174, 43], [134, 43], [112, 66], [67, 66]], 0.7, signal);
    line([[385, 43], [428, 43], [450, 64], [504, 64]], 0.7, signal);
    line([[174, 195], [124, 195], [110, 181], [67, 181]], 0.7, signal);
    dot(174, 43); dot(385, 43); dot(174, 195);
    text('01 · P1.0', 67, 57, 11, signal);
    text('40 · VCC', 504, 54, 11, signal, 'right');
    text('20 · GND', 67, 171, 11, signal);
    line([[174, 210], [174, 242]], 0.7, signal);
    line([[385, 210], [385, 242]], 0.7, signal);
    line([[174, 230], [385, 230]], 0.7, signal);
    line([[169, 235], [179, 225]], 1.2, signal);
    line([[380, 235], [390, 225]], 1.2, signal);
    text('DIP-40', 280, 224, 10, signal, 'center');
  }

  function drawTimeline() {
    const milestones = [['1911', 'Ra đi tìm đường cứu nước'], ['1930', 'Thành lập Đảng'], ['1945', 'Tuyên ngôn Độc lập'], ['1969', 'Di chúc']];
    line([[42, 131], [514, 131], [504, 124]], 2.2);
    line([[514, 131], [504, 138]], 2.2);
    milestones.forEach(([year, label], index) => {
      const x = 105 + index * 115;
      const upward = index % 2 === 0;
      const y = upward ? 64 : 198;
      line([[x, 131], [x, y + (upward ? 10 : -27)]], 0.7, signal);
      dot(x, 131, 4);
      text(year, x, y, 25, white, 'center');
      text(label, x, upward ? 83 : 218, 10, signal, 'center');
    });
  }

  function drawDiffraction() {
    line([[55, 128], [506, 128]], 0.65, signal);
    line([[234, 33], [234, 113]], 2.2);
    line([[234, 143], [234, 225]], 2.2);
    for (let x = 92; x <= 206; x += 28) line([[x, 66], [x, 191]], 1.1);
    for (const r of [34, 64, 94, 124]) {
      ink.beginPath();
      ink.arc(234, 128, r, -1.03, 1.03);
      ink.strokeStyle = white;
      ink.lineWidth = 1.25;
      ink.stroke();
    }
    line([[447, 36], [447, 223]], 2.2);
    for (const [y, width] of [[53, 8], [78, 16], [102, 29], [128, 58], [154, 29], [178, 16], [203, 8]]) {
      line([[447, y], [447 + width, y]], y === 128 ? 2.2 : 0.9, signal);
    }
    text('Sóng tới', 62, 51, 11, signal);
    text('Khe hẹp', 234, 22, 11, signal, 'center');
    text('Màn quan sát', 447, 246, 11, signal, 'center');
  }

  function drawDistribution() {
    const baseline = 207;
    const center = 284;
    const spread = 69;
    const height = x => baseline - 163 * Math.exp(-0.5 * ((x - center) / spread) ** 2);
    line([[67, 213], [67, 27], [62, 36]], 1.2);
    line([[67, 27], [72, 36]], 1.2);
    line([[63, baseline], [504, baseline], [496, 202]], 1.2);
    line([[504, baseline], [496, 212]], 1.2);
    const curve = [];
    for (let x = 74; x <= 492; x += 3) curve.push([x, height(x)]);
    const interval = curve.filter(([x]) => Math.abs(x - center) <= spread);
    ink.beginPath();
    ink.moveTo(center - spread, baseline);
    interval.forEach(([x, y]) => ink.lineTo(x, y));
    ink.lineTo(center + spread, baseline);
    ink.closePath();
    ink.fillStyle = '#83c9ff32';
    ink.fill();
    line(curve, 2.2);
    for (const [x, label] of [[center - spread, 'μ − σ'], [center, 'μ'], [center + spread, 'μ + σ']]) {
      line([[x, height(x)], [x, baseline + 6]], 0.7, signal);
      text(label, x, 231, 12, signal, 'center');
    }
    text('f(x)', 84, 37, 12, signal);
    text('≈ 68,3%', 283, 168, 16, white, 'center');
  }

  const drawings = { ktvxl: drawProcessor, tthcm: drawTimeline, vldc: drawDiffraction, xstk: drawDistribution };

  function setSheet(subject) {
    const [topics, label, type] = sheets[subject];
    document.getElementById('course-title').textContent = window.KMA_EXAMS.subjects[subject].name;
    document.getElementById('course-topics').textContent = topics;
    document.getElementById('course-drawing-label').textContent = label;
    document.getElementById('course-drawing-type').textContent = type;
    if (!ink) return;
    ink.setTransform(2, 0, 0, 2, 0, 0);
    ink.clearRect(0, 0, 560, 260);
    drawings[subject]();
  }

  window.addEventListener('kma:study-subject', event => setSheet(event.detail.subject));
  const filterButton = document.getElementById('toggle-practice-filters');
  filterButton.addEventListener('click', () => {
    const expanded = filterButton.getAttribute('aria-expanded') === 'true';
    filterButton.setAttribute('aria-expanded', String(!expanded));
    document.getElementById('practice-advanced-filters').classList.toggle('is-expanded', !expanded);
  });

  const compact = matchMedia('(max-width: 800px)');
  const index = document.getElementById('practice-index');
  const setIndex = () => { index.open = !compact.matches; };
  setIndex();
  compact.addEventListener('change', setIndex);

  for (const trigger of document.querySelectorAll('[data-open-tab]')) {
    trigger.addEventListener('click', () => {
      document.getElementById(`btn-tab-${trigger.dataset.openTab}`).click();
      const pane = document.getElementById(`tab-${trigger.dataset.openTab}`);
      const heading = pane.querySelector('h1, h2');
      if (heading) {
        heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
      }
    });
  }
})();
