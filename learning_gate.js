(() => {
  'use strict';
  const gate = document.getElementById('login-gate');
  const pages = {index:'index.html', reader:'hoc.html', passport:'passport.html'};
  const page = gate.dataset.page;
  const variant = page === 'index' ? (document.documentElement.classList.contains('spring-home') ? 'home' : 'archive') : page;
  const originalTitle = document.title;
  const returnKey = 'kma_signin_page';
  let account, loading, unlocked = false, revision = 0, watchdog;
  // A restored session must never paint the guest form, even on a slow connection.
  gate.hidden = true;
  const waiting = document.createElement('div');
  waiting.id = 'study-loading';
  waiting.innerHTML = `
    <div class="study-progress" aria-hidden="true"></div>
    <div class="study-loading-body">
      <div id="loading-label" role="status"></div>
      <button type="button" id="gate-action" hidden></button>
      <p id="gate-status" role="status"></p>
      <button type="button" id="gate-out" hidden>Đăng xuất</button>
    </div>`;
  gate.before(waiting);
  const label = waiting.querySelector('#loading-label');
  const action = waiting.querySelector('#gate-action');
  const status = waiting.querySelector('#gate-status');
  const logout = waiting.querySelector('#gate-out');

  function initGuest() {
    if (gate.querySelector('.gate-stage')) return;
    const ornament = name => `<svg class="tet-${name}" aria-hidden="true" focusable="false"><use href="assets/tet-motifs.svg#${name}"/></svg>`;
    const corner = (name, ...layers) => `<div class="gate-corner tet-${name}" data-motif="${name}">${[name, ...layers].map(ornament).join('')}</div>`;
    gate.innerHTML = `
      <div class="gate-stage">
        <div class="gate-decor" aria-hidden="true">
          <div class="gate-drum"></div>
          ${ornament('cloud')}${ornament('cloud')}
          ${corner('mai')}${corner('lantern')}${corner('lantern')}
          ${corner('cakes','slice','garnish')}${corner('peach','vase','oranges','melon')}
          <div class="gate-petals"><i></i><i></i><i></i><i></i><i></i><i></i></div>
        </div>
        <div class="gate-top">
          <div class="gate-brand"><img src="assets/xuan.svg" width="42" height="42" alt="">
            <div>KTVXL<small>Ôn luyện KMA</small></div>
          </div>
          <button type="button" id="gate-theme"><svg aria-hidden="true"><use href="vendor/phosphor.svg#moon"/></svg></button>
        </div>
        <div class="gate-envelope">
          <div class="gate-pocket" aria-hidden="true">
            <div class="gate-note">${ornament('cloud')}Vạn sự như ý${ornament('cloud')}</div>
          </div>
          ${ornament('flap')}${ornament('seal')}
          <div class="gate-body">
            <h1 id="gate-title">Đăng nhập</h1>
            <div class="gate-controls"></div>
            <div class="gate-club">Thành viên câu lạc bộ
              <a href="https://kcsc.vn/" target="_blank" rel="noopener noreferrer">KCSC<svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 13 13 3M4 3H13V12"/></svg></a>
            </div>
          </div>
          ${ornament('waves')}
        </div>
        <footer class="gate-footer">
          <span>Biên soạn &amp; Phát triển: <strong>ashv4ni</strong> &amp; <strong>henise</strong></span>
          <a class="gate-privacy" href="privacy.html" target="_blank" rel="noopener">
            <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/></svg>
            Quyền riêng tư và dữ liệu học tập
          </a>
        </footer>
      </div>`;
    // Only animate near the five illustrations. No document-wide pointer tracking.
    const motion = matchMedia('(prefers-reduced-motion: no-preference)');
    for (const spot of gate.querySelectorAll('.gate-corner')) {
      const flowers = ['mai','peach'].includes(spot.dataset.motif);
      let lastX, lastY, lastTime;
      const scatter = event => {
        if (event.pointerType === 'touch' || !motion.matches) return;
        const {offsetX:x,offsetY:y,timeStamp:now} = event;
        const entering = event.type === 'pointerenter';
        if (!entering && (now - lastTime < 80 || Math.hypot(x - lastX, y - lastY) < 14)) return;
        lastX = x; lastY = y; lastTime = now;
        const count = entering ? 7 : 2;
        for (let i = 0; i < count; i++) {
          const petal = flowers && i % 3 !== 0;
          const bit = document.createElement('i');
          bit.className = petal ? 'falling-petal' : 'gold-spark';
          bit.style.left = x + 'px';
          bit.style.top = y + 'px';
          spot.append(bit);
          const angle = (i + Math.random()) * Math.PI * 2 / count;
          const dx = Math.cos(angle) * (50 + Math.random() * 58);
          const dy = Math.sin(angle) * 60 - 32;
          const flight = bit.animate([
            { transform:'scale(.25)', opacity:0 },
            { transform:`translate(${dx * .58}px,${dy}px) rotate(50deg)`, opacity:1, offset:.3 },
            { opacity:.95, offset:.56 },
            { transform:`translate(${dx}px,${dy + (petal ? 135 : -48)}px) rotate(240deg) scale(.45)`, opacity:0 }
          ], {duration:(petal ? 1480 : 860) + Math.random() * 450, easing:'ease-out'});
          flight.onfinish = flight.oncancel = () => bit.remove();
        }
      };
      spot.addEventListener('pointerenter', scatter);
      spot.addEventListener('pointermove', scatter);
    }
    const theme = gate.querySelector('#gate-theme');
    window.KMA_THEME.bind(theme, dark => {
      theme.setAttribute('aria-label', dark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối');
      theme.querySelector('use').setAttribute('href', 'vendor/phosphor.svg#' + (dark ? 'sun' : 'moon'));
    });
  }

  function showGuest() {
    initGuest();
    document.title = 'Đăng nhập · KTVXL';
    gate.querySelector('.gate-controls').append(action, status);
    waiting.hidden = true;
    gate.hidden = false;
    action.hidden = false;
  }

  function showLoading(text) {
    document.title = originalTitle;
    gate.hidden = true;
    if (!waiting.contains(action)) label.after(action, status);
    action.hidden = logout.hidden = true;
    status.textContent = '';
    label.textContent = text;
    waiting.classList.remove('load-error');
    waiting.hidden = false;
  }

  function rememberPage() {
    try {
      const params = new URLSearchParams(location.search);
      for (const key of ['code', 'error', 'error_code', 'error_description']) params.delete(key);
      sessionStorage.setItem(returnKey, pages[page] + (params.size ? '?' + params : '') + location.hash);
    } catch { /* The registered root is also a valid destination. */ }
  }
  function returnPage() {
    try {
      const saved = sessionStorage.getItem(returnKey);
      sessionStorage.removeItem(returnKey);
      if (!saved) return;
      const url = new URL(saved, location.href);
      const allowed = Object.values(pages).map(name => new URL(name, location.href).pathname);
      if (url.origin === location.origin && allowed.includes(url.pathname) && !url.searchParams.has('code'))
        return url.pathname + url.search + url.hash;
    } catch {}
  }
  function setAction(text, run) {
    clearTimeout(watchdog);
    status.textContent = '';
    action.replaceChildren(text);
    action.disabled = !run;
    action.onclick = run || null;
  }
  function pending(text) {
    clearTimeout(watchdog);
    showLoading(text);
    watchdog = setTimeout(() => retry('Kết nối mất nhiều thời gian hơn dự kiến.'), 18000);
  }
  function retry(message) {
    showLoading(message);
    waiting.classList.add('load-error');
    action.hidden = false;
    setAction('Thử lại', async () => {
      if (!account || loading) return location.reload();
      pending('Đang kiểm tra tài khoản…');
      await account.checkSession();
    });
    logout.hidden = !window.KMA_ACCOUNT?.getState().authenticated;
  }
  function googleIcon() {
    const s = document.createElement("span");
    s.className = "sync-google-icon";
    s.setAttribute("aria-hidden", "true");
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    for (const [color, path] of [
      [
        "#4285F4",
        "M22 12.2c0-.7-.1-1.4-.2-2.1H12v4h5.6a4.8 4.8 0 0 1-2.1 3.2v2.6h3.4c2-1.8 3.1-4.5 3.1-7.7z",
      ],
      [
        "#34A853",
        "M12 22c2.8 0 5.1-.9 6.9-2.5l-3.4-2.6c-.9.6-2.1 1-3.5 1-2.7 0-5-1.8-5.8-4.3H2.7v2.7A10.4 10.4 0 0 0 12 22z",
      ],
      [
        "#FBBC05",
        "M6.2 13.6a6.4 6.4 0 0 1 0-3.2V7.7H2.7a10.4 10.4 0 0 0 0 8.6l3.5-2.7z",
      ],
      [
        "#EA4335",
        "M12 6.1c1.5 0 2.9.5 4 1.6l3-3A10 10 0 0 0 12 2a10.4 10.4 0 0 0-9.3 5.7l3.5 2.7C7 7.9 9.3 6.1 12 6.1z",
      ],
    ]) {
      const p = document.createElementNS(svg.namespaceURI, "path");
      p.setAttribute("fill", color);
      p.setAttribute("d", path);
      svg.append(p);
    }
    s.append(svg);
    return s;
  }
  function login() {
    showGuest();
    setAction('Tiếp tục với Google', async () => {
      setAction('Đang mở Google…');
      watchdog = setTimeout(() => retry('Chưa mở được Google. Hãy thử lại.'), 18000);
      try { await account.signIn(); }
      catch {
        login();
        status.textContent = 'Chưa mở được Google. Hãy thử lại.';
      }
    });
    action.prepend(googleIcon());
    if (location.search.includes('error=') || location.hash.includes('error='))
      status.textContent = 'Bạn chưa hoàn tất đăng nhập. Hãy thử lại.';
  }
  logout.onclick = async () => {
    logout.disabled = true;
    try {
      if ((await account.signOut()).error) throw new Error();
    } catch {
      logout.disabled = false;
      status.textContent = 'Chưa đăng xuất được. Hãy thử lại.';
    }
  };

  function lock() {
    revision++;
    clearTimeout(watchdog);
    // Account changes always reload. Conceal mounted content immediately, including print.
    if (unlocked || loading) {
      document.documentElement.classList.add('study-locked');
      for (const dialog of document.querySelectorAll('dialog[open]')) dialog.close();
      showLoading('Đang kiểm tra tài khoản…');
    }
  }
  function current(id) {
    return id === revision && window.KMA_ACCOUNT?.getLearningAccess() === 'ready';
  }
  function localScripts() {
    const groups = page === 'index' ? ['base',variant,'shared'] : [variant];
    return groups.flatMap(name => Array.from(document.getElementById(name+'-files').content.querySelectorAll('script')));
  }
  function loadScript(entry) {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.async = false;
      script.onload = resolve;
      script.onerror = reject;
      script.src = entry.src;
      document.body.append(script);
    });
  }
  async function privateBundle(hash) {
    const blob = await account.downloadMaterial(hash + '.gz');
    const bytes = await blob.arrayBuffer();
    const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
    if (Array.from(digest, n => n.toString(16).padStart(2,'0')).join('') !== hash)
      throw new Error('Unexpected study bundle');
    const stream = blob.stream().pipeThrough(new DecompressionStream('gzip'));
    return new Response(stream).json();
  }
  function bindDownloads(pdfs, id) {
    document.addEventListener('click', async event => {
      const link = event.target.closest('a[download]');
      if (!link || !Object.hasOwn(pdfs,link.getAttribute('href'))) return;
      event.preventDefault();
      if (!current(id) || link.hasAttribute('aria-busy')) return;
      link.setAttribute('aria-busy','true');
      const path = link.getAttribute('href');
      try {
        const file = await account.downloadMaterial(pdfs[path]);
        if (!current(id)) return;
        const save = document.createElement('a');
        save.href = URL.createObjectURL(file);
        save.download = path.split('/').pop();
        save.click();
        setTimeout(() => URL.revokeObjectURL(save.href), 30000);
      } catch {
        if (current(id)) alert('Chưa tải được tài liệu. Hãy kiểm tra kết nối rồi thử lại.');
      } finally { link.removeAttribute('aria-busy'); }
    });
  }
  async function mount(id) {
    const hash = gate.dataset[variant];
    const bundle = hash ? await privateBundle(hash) : null;
    if (!current(id)) return;
    const template = bundle ? document.createElement('template') : document.getElementById('learning-page');
    if (bundle) {
      template.innerHTML = bundle.html;
      bindDownloads(bundle.pdfs, id);
    }
    document.title = originalTitle;
    gate.after(template.content);
    window.dispatchEvent(new Event('kma:workspace-mounted'));
    if (bundle) {
      for (const source of bundle.scripts) {
        if (!current(id)) return;
        const script = document.createElement('script');
        script.textContent = source;
        document.body.append(script);
        script.remove();
      }
    } else {
      // Source checkout only. Published pages contain no lesson templates or scripts.
      await Promise.all(localScripts().map(loadScript));
    }
    if (!current(id)) return;
    clearTimeout(watchdog);
    unlocked = true;
    waiting.hidden = gate.hidden = true;
    window.dispatchEvent(new Event('resize'));
  }
  function update(state, error) {
    if (state !== 'ready' && (unlocked || loading)) {
      lock();
      location.reload();
      return;
    }
    if (state === 'ready') {
      if (loading || unlocked) return;
      pending('Đang mở góc học…');
      const id = ++revision;
      loading = mount(id).catch(() => {
        if (!current(id)) return;
        document.documentElement.classList.add('study-locked');
        retry('Chưa tải được học liệu. Hãy kiểm tra kết nối và thử lại.');
      });
    } else if (state === 'guest') login();
    else if (state === 'username') {
      clearTimeout(watchdog);
      showLoading('Chọn biệt danh để tiếp tục');
    }
    else if (error) retry('Chưa xác nhận được tài khoản. Hãy kiểm tra kết nối rồi thử lại.');
  }
  window.KMA_GATE = {
    connect(actions) { account = actions; },
    update, lock, rememberPage, returnPage, googleIcon,
  };
  window.addEventListener('pagehide', e => { if (e.persisted) lock(); });
  window.addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
  pending('Đang kiểm tra tài khoản…');
  if (!window.KMA_ACCOUNT) {
    if (!window.KMA_CLOUD_CONFIG && ['localhost','127.0.0.1'].includes(location.hostname)) {
      showGuest();
      setAction('Tiếp tục với Google', () => {
        status.textContent = 'Bản xem trước trên máy không kết nối với Google. Hãy đăng nhập trên trang KTVXL chính thức.';
      });
      action.prepend(googleIcon());
    } else retry('Chưa kết nối được với dịch vụ đăng nhập.');
  }
})();
